import json
import logging
import uuid
from datetime import datetime
from typing import Optional, Dict, Any, List, Set
import httpx

from app.core.config import settings
from app.services.destination_grounding import (
    find_destination_doc,
    build_grounded_gemini_prompt,
    ground_and_verify_activities,
    generate_grounded_fallback_days,
    get_grounded_metadata
)
from app.services.food_trail_service import enhance_or_generate_food_trails
from app.services.destination_catalog import generate_unique_day_plans, get_destination_metadata
from app.schemas.itinerary import (
    TripPlanRequest,
    ItineraryResponse,
    BudgetBreakdown,
    DayPlan,
    ActivityItem,
    StaySuggestion,
    FoodSuggestion,
    RouteStop
)

logger = logging.getLogger("yatraverse.ai")

class GeminiItineraryService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.model_name = settings.GEMINI_MODEL or "gemini-1.5-flash"
        self._sdk_client = None

        if self.api_key and self.api_key.strip():
            try:
                import google.generativeai as genai
                genai.configure(api_key=self.api_key)
                self._sdk_client = genai.GenerativeModel(self.model_name)
                logger.info(f"Initialized Google Gemini SDK with model: {self.model_name}")
            except Exception as e:
                logger.info(f"Google Gemini SDK not initialized ({e}). Using direct REST client.")

    async def generate_itinerary(self, req: TripPlanRequest) -> ItineraryResponse:
        """
        Dynamically grounds the requested destination in MongoDB (or in-memory seed catalog),
        retrieving verified Must-Visit Attractions, ticket fees, food specialties, and cultural notes.
        Uses Google Gemini API if configured, or the grounded rule synthesizer as a seamless fallback.
        """
        # 1. Dynamically retrieve destination document from MongoDB
        dest_doc = await find_destination_doc(req.destination)
        if dest_doc:
            logger.info(
                f"Successfully grounded destination '{req.destination}' in MongoDB record: "
                f"'{dest_doc.get('name')}' (slug: {dest_doc.get('slug')}, "
                f"{len(dest_doc.get('must_visit_attractions', []))} verified attractions)"
            )
        else:
            logger.warning(
                f"Destination '{req.destination}' was not found in MongoDB or seed catalog. "
                f"Proceeding with strict real-world knowledge grounding."
            )

        # 2. Try Gemini AI generation with grounded context
        if self.api_key and self.api_key.strip():
            try:
                logger.info(f"Generating grounded itinerary via Google Gemini API for: {req.destination}")
                ai_result = await self._call_gemini_api(req, dest_doc)
                if ai_result:
                    return ai_result
            except Exception as e:
                logger.error(f"Gemini API generation failed: {e}. Falling back to verified grounded engine.")

        # 3. Fallback to grounded local synthesizer
        return self._build_fallback_itinerary(req, dest_doc)

    async def _call_gemini_api(self, req: TripPlanRequest, dest_doc: Optional[Dict[str, Any]] = None) -> Optional[ItineraryResponse]:
        prompt = build_grounded_gemini_prompt(req, dest_doc)

        text = ""
        # 1. Try SDK if initialized
        if self._sdk_client:
            try:
                response = self._sdk_client.generate_content(
                    prompt,
                    generation_config={"temperature": 0.3, "max_output_tokens": 8192}
                )
                if response and hasattr(response, "text"):
                    text = response.text.strip()
            except Exception as sdk_err:
                logger.warning(f"Gemini SDK invocation failed ({sdk_err}), trying direct REST client...")

        # 2. Try Direct REST via httpx if SDK didn't return text
        if not text:
            endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{self.model_name}:generateContent?key={self.api_key}"
            payload = {
                "contents": [{"parts": [{"text": prompt}]}],
                "generationConfig": {
                    "temperature": 0.3,
                    "maxOutputTokens": 8192,
                    "responseMimeType": "application/json"
                }
            }
            async with httpx.AsyncClient(timeout=50.0) as client:
                res = await client.post(endpoint, json=payload)
                res.raise_for_status()
                res_json = res.json()
                text = res_json["candidates"][0]["content"]["parts"][0]["text"].strip()

        # Sanitize markdown wrapper if present
        if text.startswith("```json"):
            text = text[7:]
        if text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
        text = text.strip()

        data = json.loads(text)

        # Post-Processing: Guarantee Non-Repetition, Verification Tagging & Grounding
        raw_days = data.get("days", [])
        if not raw_days:
            raise ValueError("Gemini returned empty days array.")

        # Ground activities against MongoDB document
        raw_days = ground_and_verify_activities(raw_days, dest_doc, req.adults_count, req.children_count)

        used_titles: Set[str] = set()
        processed_days: List[DayPlan] = []
        total_act_cost = 0.0
        verified_count = 0

        daily_rate_stay = 1200.0 if req.travel_style == "budget" else 4500.0 if req.travel_style == "premium" else 2500.0
        per_pax_food = 400.0 if req.travel_style == "budget" else 1400.0 if req.travel_style == "premium" else 800.0
        base_transport = 500.0 if req.travel_style == "budget" else 2200.0 if req.travel_style == "premium" else 1000.0
        daily_food = round(req.adults_count * per_pax_food + req.children_count * (per_pax_food * 0.6))
        daily_transport = round(base_transport * (1.0 if req.traveller_count <= 4 else 1.0 + (req.traveller_count - 4) * 0.12))

        for idx, d_data in enumerate(raw_days, start=1):
            day_act_items: List[ActivityItem] = []
            day_act_cost = 0.0

            for act in d_data.get("activities", []):
                title = act.get("title", f"Discovery in {req.destination}")
                if title in used_titles:
                    title = f"{title} (District Section {idx})"
                used_titles.add(title)

                cost = float(act.get("estimated_cost_inr", 300.0 * req.traveller_count))
                day_act_cost += cost

                is_v = bool(act.get("is_verified", True))
                if is_v:
                    verified_count += 1

                day_act_items.append(ActivityItem(
                    time_slot=act.get("time_slot", "morning"),
                    title=title,
                    description=act.get("description", "Authentic regional discovery."),
                    location=act.get("location", f"Central {req.destination}"),
                    estimated_cost_inr=cost,
                    duration_hours=float(act.get("duration_hours", 2.5)),
                    tags=act.get("tags", ["Curated"]),
                    is_hidden_gem=bool(act.get("is_hidden_gem", False)),
                    is_verified=is_v,
                    verification_source=act.get("verification_source", "database_verified" if is_v else "ai_suggestion")
                ))

            total_act_cost += day_act_cost
            is_last_day = (idx == len(raw_days))
            nightly_stay = 0.0 if is_last_day else daily_rate_stay
            day_budget = day_act_cost + daily_food + daily_transport + nightly_stay

            processed_days.append(DayPlan(
                day_number=idx,
                theme=d_data.get("theme", f"Exploration in {req.destination}"),
                date_label=f"Day {idx}",
                day_budget_inr=day_budget,
                transit_tips=d_data.get("transit_tips", "Start early to enjoy unhurried sightseeing."),
                activities=day_act_items
            ))

        # Rebalance overall budget breakdown mathematically
        nights_count = max(0, req.duration_days - 1)
        rooms_needed = max(1, (req.adults_count + max(0, req.children_count - 1) + 1) // 2)
        total_stay = round(nights_count * daily_rate_stay * (1.0 if rooms_needed == 1 else rooms_needed * 0.85))
        total_food = round(daily_food * req.duration_days)
        total_trans = round(daily_transport * req.duration_days)

        subtotal = total_stay + total_food + total_trans + round(total_act_cost)
        contingency = round(subtotal * 0.10)
        total_estimated = subtotal + contingency
        variance = total_estimated - req.budget_inr
        per_person_est = round(total_estimated / max(1, req.traveller_count), 2)

        budget_breakdown = BudgetBreakdown(
            budget_scope=req.budget_scope or "group_total",
            currency=req.currency or "INR",
            accommodation_inr=float(total_stay),
            food_inr=float(total_food),
            local_transport_inr=float(total_trans),
            activities_and_entries_inr=float(round(total_act_cost)),
            contingency_buffer_inr=float(contingency),
            intercity_travel_inr=0.0,
            intercity_included=False,
            total_estimated_inr=float(total_estimated),
            target_budget_inr=float(req.budget_inr),
            variance_inr=float(variance),
            per_person_estimated_inr=float(per_person_est),
            status="under_budget" if variance <= 0 else "on_track" if variance <= req.budget_inr * 0.15 else "exceeds_budget"
        )

        # Extract authentic grounded metadata
        grounded_meta = get_grounded_metadata(dest_doc, req.destination, daily_rate_stay)

        # Enhance and validate food trails (enforcing realistic pricing, vivid descriptions, authentic spots)
        validated_food = enhance_or_generate_food_trails(
            dest_doc=dest_doc,
            destination_name=req.destination,
            raw_trails=data.get("food_trails")
        )
        final_food_trails = [FoodSuggestion(**f) for f in validated_food]

        # Merge stays
        final_stays = [StaySuggestion(**s) for s in data.get("stays", [])] if data.get("stays") else [
            StaySuggestion(**s) for s in grounded_meta["stays"]
        ]

        # Merge hidden gems
        final_hidden_gems = data.get("hidden_gems") or grounded_meta["hidden_gems"]

        # Merge practical tips
        final_tips = data.get("practical_tips") or grounded_meta["practical_tips"]

        resolved_name = dest_doc.get("name", req.destination) if dest_doc else req.destination
        resolved_slug = dest_doc.get("slug", req.destination.lower().replace(" ", "-")) if dest_doc else req.destination.lower().replace(" ", "-")

        return ItineraryResponse(
            id=f"itin-gemini-{uuid.uuid4().hex[:8]}",
            title=data.get("title", f"{req.duration_days}-Day Journey in {resolved_name}"),
            destination=resolved_name,
            destination_slug=resolved_slug,
            trip_summary=data.get("trip_summary", f"Personalized {req.duration_days}-day travel itinerary for {req.traveller_count} traveler(s) in {resolved_name} grounded in verified database attractions."),
            duration_days=req.duration_days,
            traveller_count=req.traveller_count,
            adults_count=req.adults_count,
            children_count=req.children_count,
            infants_count=req.infants_count,
            traveller_type=req.traveller_type,
            travel_style=req.travel_style,
            interests=req.interests,
            budget=budget_breakdown,
            budget_scope=req.budget_scope or "group_total",
            days=processed_days,
            stays=final_stays,
            food_trails=final_food_trails,
            hidden_gems=final_hidden_gems,
            route_stops=[RouteStop(**r) for r in data.get("route_stops", [])] if data.get("route_stops") else [RouteStop(**r) for r in grounded_meta["route_stops"]],
            practical_tips=final_tips,
            is_demo=False,
            destination_grounded=bool(dest_doc is not None),
            verified_attractions_count=verified_count,
            created_at=datetime.utcnow().isoformat(),
            generation_source="gemini"
        )

    def _build_fallback_itinerary(self, req: TripPlanRequest, dest_doc: Optional[Dict[str, Any]] = None) -> ItineraryResponse:
        """
        Creates a high-quality verified fallback itinerary grounded dynamically
        in the destination's MongoDB document. Ensures 100% adherence to saved
        Must-Visit Attractions, ticket pricing, and regional heritage.
        """
        days_count = max(1, req.duration_days)
        adults = max(0, req.adults_count)
        children = max(0, req.children_count)
        infants = max(0, req.infants_count)
        travellers = max(1, req.traveller_count)
        target_budget = req.budget_inr

        daily_rate_stay = 1200.0 if req.travel_style == "budget" else 4500.0 if req.travel_style == "premium" else 2500.0
        per_pax_food = 400.0 if req.travel_style == "budget" else 1400.0 if req.travel_style == "premium" else 800.0
        base_transport = 500.0 if req.travel_style == "budget" else 2200.0 if req.travel_style == "premium" else 1000.0

        resolved_name = dest_doc.get("name", req.destination) if dest_doc else req.destination
        resolved_slug = dest_doc.get("slug", req.destination.lower().replace(" ", "-")) if dest_doc else req.destination.lower().replace(" ", "-")

        # Grounded day plan synthesis using MongoDB document
        day_plans_data, total_act, total_food, total_trans, total_stay = generate_grounded_fallback_days(
            dest_doc=dest_doc,
            destination_name=resolved_name,
            days_count=days_count,
            adults=adults,
            children=children,
            infants=infants,
            travel_style=req.travel_style,
            daily_rate_stay=daily_rate_stay,
            base_food_rate=per_pax_food,
            base_transport_rate=base_transport
        )

        subtotal = total_stay + total_food + total_trans + total_act
        contingency = round(subtotal * 0.10)
        total_estimated = subtotal + contingency
        variance = total_estimated - target_budget
        per_person_est = round(total_estimated / travellers, 2)

        days = [DayPlan(**d) for d in day_plans_data]
        meta = get_grounded_metadata(dest_doc, resolved_name, daily_rate_stay)

        verified_count = sum(1 for d in day_plans_data for a in d.get("activities", []) if a.get("is_verified"))

        return ItineraryResponse(
            id=f"itin-grounded-{uuid.uuid4().hex[:8]}",
            title=f"{days_count}-Day Curated Journey in {resolved_name}",
            destination=resolved_name,
            destination_slug=resolved_slug,
            trip_summary=f"Curated {days_count}-day travel plan for {travellers} traveler(s) in {resolved_name} grounded in verified database attractions with an INR {target_budget:,.0f} budget.",
            duration_days=days_count,
            traveller_count=travellers,
            adults_count=adults,
            children_count=children,
            infants_count=infants,
            traveller_type=req.traveller_type,
            travel_style=req.travel_style,
            interests=req.interests,
            budget=BudgetBreakdown(
                budget_scope=req.budget_scope or "group_total",
                currency=req.currency or "INR",
                accommodation_inr=float(total_stay),
                food_inr=float(total_food),
                local_transport_inr=float(total_trans),
                activities_and_entries_inr=float(total_act),
                contingency_buffer_inr=float(contingency),
                intercity_travel_inr=0.0,
                intercity_included=False,
                total_estimated_inr=float(total_estimated),
                target_budget_inr=float(target_budget),
                variance_inr=float(variance),
                per_person_estimated_inr=float(per_person_est),
                status="under_budget" if variance <= 0 else "on_track" if variance <= target_budget * 0.15 else "exceeds_budget"
            ),
            budget_scope=req.budget_scope or "group_total",
            days=days,
            stays=[StaySuggestion(**s) for s in meta.get("stays", [])],
            food_trails=[FoodSuggestion(**f) for f in meta.get("food_trails", [])],
            hidden_gems=meta.get("hidden_gems", []),
            route_stops=[RouteStop(**r) for r in meta.get("route_stops", [])],
            practical_tips=meta.get("practical_tips", []),
            is_demo=False if self.api_key and self.api_key.strip() else True,
            destination_grounded=bool(dest_doc is not None),
            verified_attractions_count=verified_count,
            created_at=datetime.utcnow().isoformat(),
            generation_source="grounded_rule_engine"
        )

ai_itinerary_service = GeminiItineraryService()
