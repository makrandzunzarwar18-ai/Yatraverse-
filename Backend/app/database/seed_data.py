"""
Benchmark destination and experience seed datasets for Yatraverse.
Synchronized with frontend discovery catalog and design specifications.
"""

DESTINATIONS_SEED = [
    {
        "id": "dest-1",
        "slug": "goa",
        "name": "Goa & Konkan Coast",
        "state": "Goa",
        "region": "West",
        "tagline": "Sunlit shores, Portuguese heritage, and secret coastal coves",
        "description": "Beyond crowded commercial strips, Goa offers tranquil backwaters in Aldona, historic Latin quarters in Fontainhas, vibrant spice plantations, and golden sunset cliffs in South Goa.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCo5Kpjufvbq2C7IProUadp8X_fAQyBq3T-C7O41wY3BYr7AFg-O0luB9ouVyTyFlnRyA9JhlJ4mDrN7x8BeTpXsS6ej_E-oE_zexqwaRKrE3s4qqzCZA3OeZ2Vh7YDTbdj4mTuxfl94YbZEuQfahcYe60HvNFqPP9L416bb5FgVI9ld0Xxfp1D307h06NCPF7tS3CvDsJKD5vUyVGJJlmfQ1-7fsv0p-FAgjJW90rHLhBfJ3g0_W0Q-g",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCo5Kpjufvbq2C7IProUadp8X_fAQyBq3T-C7O41wY3BYr7AFg-O0luB9ouVyTyFlnRyA9JhlJ4mDrN7x8BeTpXsS6ej_E-oE_zexqwaRKrE3s4qqzCZA3OeZ2Vh7YDTbdj4mTuxfl94YbZEuQfahcYe60HvNFqPP9L416bb5FgVI9ld0Xxfp1D307h06NCPF7tS3CvDsJKD5vUyVGJJlmfQ1-7fsv0p-FAgjJW90rHLhBfJ3g0_W0Q-g",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBwUUg1vXeRkToUzZwuOccOWYbIif89YojEVo0KE7DOxRpF-rDIC-BodD4NyWLddoWU3OrA5A9tC40bwvMa-3qhT7CVz4vkd0dxyVLu-QEAhEpcAyxKypiIwV3b4EZIpUChlZ6fL7gw3mLavlpJIygRmJg7UMKzNgZq8Ty1WsOc47iQifBm8HKXrwP93GdoBADXxNostswRbkv9z3PvyT0w0JDIe0JJfd8Ga77AtGRULmX3r1glFHVHyg"
        ],
        "starting_budget_inr": 12500.0,
        "recommended_duration_days": 5,
        "best_season": "October to March",
        "categories": ["Beaches & Coastal", "Local Food & Eats", "Heritage & Forts", "Nightlife & Cafes"],
        "is_hidden_gem": False,
        "rating": 4.8,
        "reviews_count": 2420,
        "highlights": ["Fontainhas Latin Quarter walk", "Cola Beach hidden lagoon", "Chapora River kayaking", "Ancestral spice farm thali"],
        "must_visit_attractions": [
            {"name": "Cabo de Rama Fort & Cliff", "description": "Centuries-old cliff fortress overlooking the pristine Arabian sea.", "entry_fee_inr": 50.0, "recommended_time": "Evening (Sunset)"},
            {"name": "Fontainhas Heritage Quarter", "description": "Vibrant Portuguese pastel architecture and historic bakeries.", "entry_fee_inr": 0.0, "recommended_time": "Morning"},
            {"name": "Divar Island Backwaters", "description": "Scenic ferry crossing to slow-paced Goan villages.", "entry_fee_inr": 20.0, "recommended_time": "Afternoon"}
        ],
        "local_food_highlights": ["Goan Fish Curry Thali", "Bebinca cake", "Poi bread with Choriz", "Sol Kadi"],
        "hidden_spots": ["Butterfly Beach boat access", "Savoi spice plantation stream", "Galgibaga turtle sanctuary"],
        "local_culture_note": "Respect peaceful siesta hours between 1:30 PM and 4 PM in traditional residential villages.",
        "verified_guides_count": 38
    },
    {
        "id": "dest-2",
        "slug": "ladakh",
        "name": "Ladakh & Pangong Tso",
        "state": "Ladakh",
        "region": "North",
        "tagline": "High altitude alpine bliss, stark valleys, and sacred gompas",
        "description": "Towering mountain passes, crystalline turquoise high-altitude lakes, and centuries-old Buddhist monasteries perched on rugged Himalayan ridges.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCxjWdTfgETd1t7FWbg9UlR-mkSsRk8ynr23bLJqGsdEdmAfFSqsf0VNtnulz5jkwf7ZooC1ffUanwcUhNzxS5wncgWb2n19GrUqmoGJXHfsJWKH86W1AHSU_jDnpZGNSU7_DiWSpO0cmMP_Y9XRqZF7KVC0xNlZPNmRymP0i1YBjy0awl62vsDWw_qlnJ3I5ptCQ5zx1bvkX8t3NowpUp8fTd_I8b_WbEuKNlKjNJXgcjj04B1pjmCaw",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCxjWdTfgETd1t7FWbg9UlR-mkSsRk8ynr23bLJqGsdEdmAfFSqsf0VNtnulz5jkwf7ZooC1ffUanwcUhNzxS5wncgWb2n19GrUqmoGJXHfsJWKH86W1AHSU_jDnpZGNSU7_DiWSpO0cmMP_Y9XRqZF7KVC0xNlZPNmRymP0i1YBjy0awl62vsDWw_qlnJ3I5ptCQ5zx1bvkX8t3NowpUp8fTd_I8b_WbEuKNlKjNJXgcjj04B1pjmCaw"
        ],
        "starting_budget_inr": 28000.0,
        "recommended_duration_days": 7,
        "best_season": "May to September",
        "categories": ["Nature & Scenic", "Adventure & Treks", "Photography", "Spiritual & Wellness"],
        "is_hidden_gem": False,
        "rating": 4.9,
        "reviews_count": 1890,
        "highlights": ["Pangong Tso sunrise reflection", "Thiksey Monastery morning chanting", "Nubra Valley sand dunes", "Khardung La pass crossing"],
        "must_visit_attractions": [
            {"name": "Pangong Tso Lake", "description": "Endorheic salt lake changing hues from deep turquoise to azure.", "entry_fee_inr": 400.0, "recommended_time": "Early Morning"},
            {"name": "Diskit Monastery & Maitreya Buddha", "description": "Oldest and largest Buddhist monastery in Nubra valley.", "entry_fee_inr": 50.0, "recommended_time": "Morning"},
            {"name": "Hemis National Park", "description": "Rugged sanctuary world-famous for snow leopards.", "entry_fee_inr": 200.0, "recommended_time": "All Day"}
        ],
        "local_food_highlights": ["Thukpa noodles", "Tigmo steamed bread", "Butter tea (Gur Gur)", "Yak cheese momos"],
        "hidden_spots": ["Turtuk Balti village near border", "Uleytokpo orchard homestays", "Yarab Tso hidden sacred lake"],
        "local_culture_note": "Strict 48-hour acclimatization in Leh is medically necessary before ascending higher passes.",
        "verified_guides_count": 45
    },
    {
        "id": "dest-3",
        "slug": "munnar",
        "name": "Munnar & Western Ghats",
        "state": "Kerala",
        "region": "South",
        "tagline": "Emerald tea valleys, mist-laden peaks, and spice-scented forests",
        "description": "Rolling velvet green hills, aromatic cardamom estates, cool mountain air, and serene waterfalls nestled in the lush Western Ghats of God’s Own Country.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCpXM6_aYOoK8ymvksBPpIt2Kt8wnZkMsgR88Yf1j0i39ZfidF4qM3ZG-VqvSynaA3cFRa8XDL7Cwz17lp1MSmXotNwZL3dTdWfe9U42cKcXMzR6xfud75ONmnke55EVUhQ77xbb3cF92UsbrjICCmuJtO45N1PdQliaRLO08lTMklxdC0qvMd90PZ8o0oedLxlILQRWGEuPMcEB1ULMrmIlGRA8G5kZHNqRwssWkcdFae_elpXuYmNKg",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCpXM6_aYOoK8ymvksBPpIt2Kt8wnZkMsgR88Yf1j0i39ZfidF4qM3ZG-VqvSynaA3cFRa8XDL7Cwz17lp1MSmXotNwZL3dTdWfe9U42cKcXMzR6xfud75ONmnke55EVUhQ77xbb3cF92UsbrjICCmuJtO45N1PdQliaRLO08lTMklxdC0qvMd90PZ8o0oedLxlILQRWGEuPMcEB1ULMrmIlGRA8G5kZHNqRwssWkcdFae_elpXuYmNKg"
        ],
        "starting_budget_inr": 14200.0,
        "recommended_duration_days": 5,
        "best_season": "September to March",
        "categories": ["Nature & Scenic", "Eco-Tourism", "Local Food & Eats", "Spiritual & Wellness"],
        "is_hidden_gem": False,
        "rating": 4.8,
        "reviews_count": 3120,
        "highlights": ["Kolukkumalai highest tea estate jeep trek", "Eravikulam Nilgiri Tahr spotting", "Cardamom plantation walk", "Mattupetty lake boat safari"],
        "must_visit_attractions": [
            {"name": "Kolukkumalai Tea Estate", "description": "Highest organic tea estate in the world with jaw-dropping sunrise clouds.", "entry_fee_inr": 250.0, "recommended_time": "Sunrise"},
            {"name": "Eravikulam National Park", "description": "Sanctuary of endangered Nilgiri Tahr mountain goats.", "entry_fee_inr": 200.0, "recommended_time": "Morning"},
            {"name": "Top Station Viewpoint", "description": "Historic ropeway terminal with panoramic vistas of Tamil Nadu plains.", "entry_fee_inr": 50.0, "recommended_time": "Afternoon"}
        ],
        "local_food_highlights": ["Appam with vegetable stew", "Kerala banana leaf Sadya", "Fresh cardamon tea", "Puttu with Kadala curry"],
        "hidden_spots": ["Kanthalloor winter fruit orchards", "Anakulam wild elephant gathering river", "Chinnar scrub sanctuary"],
        "local_culture_note": "Support women-led tea picker cooperatives when shopping for single-estate teas.",
        "verified_guides_count": 29
    },
    {
        "id": "dest-4",
        "slug": "varanasi",
        "name": "Varanasi",
        "state": "Uttar Pradesh",
        "region": "North",
        "tagline": "Ancient living city of sacred ghats, evening aarti, and spiritual lore",
        "description": "One of the world’s oldest continuously inhabited cities, Varanasi captivates with morning boat rituals along the Ganges, evocative evening Ganga Aarti, and narrow stone alleys filled with classical music and silk craftsmanship.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCDEbJtj80E_aKGXzyYgZJRuHp2Ovr2M6h31E850RqzQgcAk5QmrYgWWGsfWwIiVLoXWP8auVC5k8MIDzUhoi6jj8m7M1M55_3IUbpVrxfetFs9AInJLkzqJLalMLc5S3woc8UBQlHgUOG531x4CvZGjoIvZfKyxQFukKjOh1rXMgRGAaK6ACRhR1UcsxsZ2KsdDi3iJo79bUbmmnw5bfqwjyCItgzD12vbjgFo3GsVd-q3aJIYUs6OBQ",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCDEbJtj80E_aKGXzyYgZJRuHp2Ovr2M6h31E850RqzQgcAk5QmrYgWWGsfWwIiVLoXWP8auVC5k8MIDzUhoi6jj8m7M1M55_3IUbpVrxfetFs9AInJLkzqJLalMLc5S3woc8UBQlHgUOG531x4CvZGjoIvZfKyxQFukKjOh1rXMgRGAaK6ACRhR1UcsxsZ2KsdDi3iJo79bUbmmnw5bfqwjyCItgzD12vbjgFo3GsVd-q3aJIYUs6OBQ"
        ],
        "starting_budget_inr": 8500.0,
        "recommended_duration_days": 3,
        "best_season": "October to March",
        "categories": ["Culture & Heritage", "Spiritual & Wellness", "Local Food & Eats", "Photography"],
        "is_hidden_gem": False,
        "rating": 4.7,
        "reviews_count": 4210,
        "highlights": ["Sunrise rowboat ride along 84 ghats", "Grand evening Dashashwamedh Aarti", "Sarnath deer park where Buddha first preached", "Heritage handloom silk weaver trails"],
        "must_visit_attractions": [
            {"name": "Dashashwamedh Ghat", "description": "Epic ceremonial aarti with brass oil lamps, conch horns, and riverside steps.", "entry_fee_inr": 0.0, "recommended_time": "Evening (6:30 PM)"},
            {"name": "Assi Ghat", "description": "Vibrant cultural ghat with sunrise Subah-e-Banaras music and yoga.", "entry_fee_inr": 0.0, "recommended_time": "Dawn (5:30 AM)"},
            {"name": "Sarnath Archaeological Complex", "description": "Ancient Ashokan pillar and Dhamek Stupa sanctuary.", "entry_fee_inr": 25.0, "recommended_time": "Afternoon"}
        ],
        "local_food_highlights": ["Kachori Sabzi & Jalebi", "Banarasi Paan", "Malaiyo saffron milk foam", "Tamatar Chaat"],
        "hidden_spots": ["Lolark Kund subterranean stepwell", "Kabir Chaura classical music heritage courtyard", "Ramanagar fort museum across the pontoon"],
        "local_culture_note": "Photography is strictly prohibited at Manikarnika and Harishchandra cremation ghats out of respect for grieving families.",
        "verified_guides_count": 52
    },
    {
        "id": "dest-5",
        "slug": "meghalaya",
        "name": "Meghalaya & Dawki",
        "state": "Meghalaya",
        "region": "North-East",
        "tagline": "Abode of clouds, living root bridges, and crystalline river canyons",
        "description": "Immerse yourself in lush rain-swept rainforests, bio-engineered living root bridges nurtured by Khasi indigenous tribes, deep limestone caves, and the glass-clear waters of the Umngot river.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuBwUUg1vXeRkToUzZwuOccOWYbIif89YojEVo0KE7DOxRpF-rDIC-BodD4NyWLddoWU3OrA5A9tC40bwvMa-3qhT7CVz4vkd0dxyVLu-QEAhEpcAyxKypiIwV3b4EZIpUChlZ6fL7gw3mLavlpJIygRmJg7UMKzNgZq8Ty1WsOc47iQifBm8HKXrwP93GdoBADXxNostswRbkv9z3PvyT0w0JDIe0JJfd8Ga77AtGRULmX3r1glFHVHyg",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBwUUg1vXeRkToUzZwuOccOWYbIif89YojEVo0KE7DOxRpF-rDIC-BodD4NyWLddoWU3OrA5A9tC40bwvMa-3qhT7CVz4vkd0dxyVLu-QEAhEpcAyxKypiIwV3b4EZIpUChlZ6fL7gw3mLavlpJIygRmJg7UMKzNgZq8Ty1WsOc47iQifBm8HKXrwP93GdoBADXxNostswRbkv9z3PvyT0w0JDIe0JJfd8Ga77AtGRULmX3r1glFHVHyg"
        ],
        "starting_budget_inr": 18200.0,
        "recommended_duration_days": 6,
        "best_season": "October to April",
        "categories": ["Nature & Scenic", "Adventure & Treks", "Eco-Tourism", "Hidden Gems"],
        "is_hidden_gem": False,
        "rating": 4.9,
        "reviews_count": 1470,
        "highlights": ["Nongriat double-decker root bridge trek", "Transparent boat ride on Dawki Umngot river", "Wei Sawdong 3-tier waterfall", "Mawlynnong cleanest village in Asia"],
        "must_visit_attractions": [
            {"name": "Double Decker Living Root Bridge", "description": "Ancient bio-engineering wonder woven across generations from ficus elastica roots.", "entry_fee_inr": 50.0, "recommended_time": "Full Day Trek"},
            {"name": "Umngot River Dawki", "description": "Glass-clear water where wooden boats appear to float in mid-air.", "entry_fee_inr": 800.0, "recommended_time": "Morning"},
            {"name": "Nohkalikai Falls", "description": "India’s tallest plunge waterfall cascading 1,115 feet into a turquoise pool.", "entry_fee_inr": 20.0, "recommended_time": "Afternoon"}
        ],
        "local_food_highlights": ["Jadoh red rice with herbs", "Dohneiiong pork with black sesame", "Tungrymbai fermented beans", "Wild Meghalaya honey"],
        "hidden_spots": ["Krang Shuri crystal blue waterfall", "Mawsawa bamboo trail", "Laitlum Canyons amphitheater mist"],
        "local_culture_note": "Khasi society is matrilineal; children take their mother’s surname, and daughters inherit ancestral homes.",
        "verified_guides_count": 24
    },
    {
        "id": "dest-6",
        "slug": "ziro-valley",
        "name": "Ziro Valley",
        "state": "Arunachal Pradesh",
        "region": "North-East",
        "tagline": "UNESCO tentative haven of organic rice paddies and whispering pines",
        "description": "Cradled in the Eastern Himalayas, Ziro Valley is the serene home of the gentle Apatani people. Celebrated for zero-waste sustainable agriculture, centuries of oral folk tradition, and misty pine groves away from urban clamour.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuCDwl32ZabczcuWKj6459I5CtSR1PDi2AyCa0XtB2WVdFarPILtoYL94NcfiGOW2ke61qBRggzFlrJMAIgdXwtMX2MOrqjjrlQJw9-etlAy6d7ktEcmlnF2DiwxS5mrNBoNa6E7ca_hlA35xklPmxVx6PNehh4m_4Moq7IPcsuqKruig8lv20r-CR6WOJtDNZ_h0LVF9SGlPiFT-D4zEmeoR12Dn7REEpH1TMSW3opr7WEC6v8p4JUA_Q",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCDwl32ZabczcuWKj6459I5CtSR1PDi2AyCa0XtB2WVdFarPILtoYL94NcfiGOW2ke61qBRggzFlrJMAIgdXwtMX2MOrqjjrlQJw9-etlAy6d7ktEcmlnF2DiwxS5mrNBoNa6E7ca_hlA35xklPmxVx6PNehh4m_4Moq7IPcsuqKruig8lv20r-CR6WOJtDNZ_h0LVF9SGlPiFT-D4zEmeoR12Dn7REEpH1TMSW3opr7WEC6v8p4JUA_Q"
        ],
        "starting_budget_inr": 22000.0,
        "recommended_duration_days": 5,
        "best_season": "March to October (Ziro Music Fest in Sept)",
        "categories": ["Hidden Gems", "Nature & Scenic", "Eco-Tourism", "Culture & Heritage"],
        "is_hidden_gem": True,
        "rating": 4.9,
        "reviews_count": 830,
        "highlights": ["Apatani tribal bamboo homestays", "Talle Valley Wildlife Sanctuary cloud forest", "Fish-cum-paddy organic field cycling", "Traditional bamboo craft workshops"],
        "must_visit_attractions": [
            {"name": "Talle Valley Wildlife Sanctuary", "description": "Subtropical rainforest sanctuary home to endangered clouded leopards.", "entry_fee_inr": 100.0, "recommended_time": "Morning Trek"},
            {"name": "Hong Village", "description": "Largest Apatani village with heritage bamboo stilt homes and totem poles.", "entry_fee_inr": 0.0, "recommended_time": "Afternoon"},
            {"name": "Kardo Shiva Lingam", "description": "Naturally formed 25-foot stone monolith discovered in deep jungle.", "entry_fee_inr": 0.0, "recommended_time": "Morning"}
        ],
        "local_food_highlights": ["Pike Pila bamboo shoot pickle", "Lukter roasted beef/chicken with chili", "Apong millet wine", "Smoked pork in bamboo hollow"],
        "hidden_spots": ["Midey blue pine groves", "Pange river camp", "Dilopolyang scenic plateau"],
        "local_culture_note": "An Inner Line Permit (ILP) is legally required for Indian citizens and PAP for foreigners visiting Arunachal Pradesh.",
        "verified_guides_count": 16
    },
    {
        "id": "dest-7",
        "slug": "chopta",
        "name": "Chopta Meadows & Tungnath",
        "state": "Uttarakhand",
        "region": "North",
        "tagline": "The Mini Switzerland of India and world’s highest Shiva shrine",
        "description": "Enchanting alpine bugyals (meadows) covered with spring rhododendrons and winter snowfields. Chopta serves as the base for the sacred Tungnath temple and the breathtaking Chandrashila peak summit.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuA01bdb0oALEWdJT-meFqpriIEReuYxvI81v50jp0__OYivz5mdrimvurYS4WpPCgFQySNa5V_zlDPnmvtMLI_5QKvWZXIxy-Fcwf7F07MzjrriZ8NaMkuQ2s7cJIKL91iYol4_lhCIg0aE956DtlKDHpU86liBALV4ZgRuHXAtObCOhhFnGwA5puYenHp4qoXn1OFWiD6FtO1fxMm9zKjl01scSmWcgjyOemCan7QuIsSTMYAPDwcVaA",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA01bdb0oALEWdJT-meFqpriIEReuYxvI81v50jp0__OYivz5mdrimvurYS4WpPCgFQySNa5V_zlDPnmvtMLI_5QKvWZXIxy-Fcwf7F07MzjrriZ8NaMkuQ2s7cJIKL91iYol4_lhCIg0aE956DtlKDHpU86liBALV4ZgRuHXAtObCOhhFnGwA5puYenHp4qoXn1OFWiD6FtO1fxMm9zKjl01scSmWcgjyOemCan7QuIsSTMYAPDwcVaA"
        ],
        "starting_budget_inr": 11500.0,
        "recommended_duration_days": 4,
        "best_season": "April to June & September to November",
        "categories": ["Hidden Gems", "Adventure & Treks", "Nature & Scenic", "Spiritual & Wellness"],
        "is_hidden_gem": True,
        "rating": 4.8,
        "reviews_count": 1120,
        "highlights": ["Tungnath temple 12,000 ft ascent", "Chandrashila 360-degree Himalayan view", "Deoria Tal crystal lake reflection", "Kedarnath sanctuary birdwatching"],
        "must_visit_attractions": [
            {"name": "Tungnath Temple", "description": "Highest of the Panch Kedar shrines, standing gracefully at 12,073 ft.", "entry_fee_inr": 0.0, "recommended_time": "Morning"},
            {"name": "Chandrashila Summit", "description": "Peak summit offering panoramic views of Nanda Devi, Trishul, and Chaukhamba peaks.", "entry_fee_inr": 0.0, "recommended_time": "Sunrise"},
            {"name": "Deoria Tal", "description": "High altitude lake reflecting the Chaukhamba mountain massif in calm waters.", "entry_fee_inr": 150.0, "recommended_time": "Afternoon"}
        ],
        "local_food_highlights": ["Garhwali Kafuli spinach stew", "Chainsoo roasted black gram lentils", "Mandua (Ragi) rotis with fresh ghee", "Buransh rhododendron juice"],
        "hidden_spots": ["Rohini Bugyal quiet meadow camp", "Bisurital alpine tarn", "Ukhimath Omkareshwar winter seat"],
        "local_culture_note": "Chopta is an eco-sensitive zone without grid electricity; eco-camps run on solar energy.",
        "verified_guides_count": 22
    },
    {
        "id": "dest-8",
        "slug": "majuli",
        "name": "Majuli River Island",
        "state": "Assam",
        "region": "East",
        "tagline": "World’s largest inhabited river island and epicentre of Satra arts",
        "description": "Drifting serenely on the mighty Brahmaputra river, Majuli is the spiritual capital of Assamese Neo-Vaishnavite culture. Experience classical mask-making monasteries, Mishing tribal stilt villages, and peaceful wetland bird sanctuaries.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDtbkj_MD50i9CGiNhzo7ZWmjTzDpFvWHxpJobIQdD0bQN5OXnAY6pbQk8QgXIc_rLnp-Zr2ZobAR6KsjlDtUl2fEAbmA8aKxOycEDwe2kN1D949VwtyVebhihEkw0AzlMgUaZcVzYoBZLm0EIEITwSOJKgONIae3qApjMvFb9mQv1RyhkPQG1calZqnzy09ZSNGvWlYdAjpjE3MdF_BlVubZaoEvvEO_Ltk5AyzcBfqKo5TSFBVohAzQ",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDtbkj_MD50i9CGiNhzo7ZWmjTzDpFvWHxpJobIQdD0bQN5OXnAY6pbQk8QgXIc_rLnp-Zr2ZobAR6KsjlDtUl2fEAbmA8aKxOycEDwe2kN1D949VwtyVebhihEkw0AzlMgUaZcVzYoBZLm0EIEITwSOJKgONIae3qApjMvFb9mQv1RyhkPQG1calZqnzy09ZSNGvWlYdAjpjE3MdF_BlVubZaoEvvEO_Ltk5AyzcBfqKo5TSFBVohAzQ"
        ],
        "starting_budget_inr": 13800.0,
        "recommended_duration_days": 4,
        "best_season": "October to March",
        "categories": ["Hidden Gems", "Culture & Heritage", "Eco-Tourism", "Local Crafts"],
        "is_hidden_gem": True,
        "rating": 4.8,
        "reviews_count": 670,
        "highlights": ["Samaguri Satra bamboo mask-making workshop", "Kamalabari Satra Ankiya Nat performances", "Mishing tribal bamboo craft & rice beer", "Sunset wooden ferry on Brahmaputra"],
        "must_visit_attractions": [
            {"name": "Samaguri Satra", "description": "Heritage monastery preserving 500-year-old traditional bamboo mask craft.", "entry_fee_inr": 50.0, "recommended_time": "Morning"},
            {"name": "Kamalabari Satra", "description": "Monastic center famous for classical Sattriya dance and devotional hymns.", "entry_fee_inr": 0.0, "recommended_time": "Afternoon"},
            {"name": "Dakhinpat Satra", "description": "Centuries-old monastery with ornate gateway architecture and ancient scriptures.", "entry_fee_inr": 0.0, "recommended_time": "Morning"}
        ],
        "local_food_highlights": ["Mishing Thali with pork in bamboo", "Masor Tenga sour fish curry", "Pitha rice cakes", "Apit rice beer in bamboo tumbler"],
        "hidden_spots": ["Salmora pottery village making pots without wheels", "Beralimora wetland migratory pelicans", "Dakhinpat sandbars"],
        "local_culture_note": "Island access is via public roll-on roll-off ferries from Nimati Ghat, Jorhat.",
        "verified_guides_count": 14
    },
    {
        "id": "dest-9",
        "slug": "gandikota",
        "name": "Gandikota Gorge & Fort",
        "state": "Andhra Pradesh",
        "region": "South",
        "tagline": "The Grand Canyon of India with 13th-century stone fortress ruins",
        "description": "Carved over millennia by the Pennar river slicing through the Erramala hills, Gandikota boasts massive red granite gorge cliffs topped by an imposing medieval fortress.",
        "hero_image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDg3m-BS1BRV9KhfzO54jD549xLhU-Sy_ujEWhe9cSdKJHGxz7b-HRlMSSQrTVpIrAqJ-s_NO4E-fRGH_UMyuTah6CwJSh2ewaBQ-vRCBUzqC_mW6IbbCqBfHTMcXqHDyRlPvKVdgv7Q34dd5fp9mnrJXYnlA8JUYYEI_sZOzrU4Kw-yhMAvDtmS4wbphBw_TvNZJxIYdHtmXYZRfRPzcrpOpcKCmDlWytojpQYKOn6OW6AQI21zjVMZA",
        "gallery_images": [
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDg3m-BS1BRV9KhfzO54jD549xLhU-Sy_ujEWhe9cSdKJHGxz7b-HRlMSSQrTVpIrAqJ-s_NO4E-fRGH_UMyuTah6CwJSh2ewaBQ-vRCBUzqC_mW6IbbCqBfHTMcXqHDyRlPvKVdgv7Q34dd5fp9mnrJXYnlA8JUYYEI_sZOzrU4Kw-yhMAvDtmS4wbphBw_TvNZJxIYdHtmXYZRfRPzcrpOpcKCmDlWytojpQYKOn6OW6AQI21zjVMZA"
        ],
        "starting_budget_inr": 7200.0,
        "recommended_duration_days": 2,
        "best_season": "September to February",
        "categories": ["Hidden Gems", "Heritage & Forts", "Adventure & Treks", "Photography"],
        "is_hidden_gem": True,
        "rating": 4.7,
        "reviews_count": 940,
        "highlights": ["Sunset cliff view of Pennar river canyon", "Gandikota fort ramparts & granary explore", "Madhavaraya temple intricate carved pillars", "Belum caves underground subterranean stalactites"],
        "must_visit_attractions": [
            {"name": "Pennar River Gorge Viewpoint", "description": "Dramatic 300-foot sheer granite canyon drop with river curve.", "entry_fee_inr": 0.0, "recommended_time": "Sunset"},
            {"name": "Madhavaraya & Raghunatha Swamy Temples", "description": "Ancient Vijayanagara era stone temples with monumental gopurams.", "entry_fee_inr": 0.0, "recommended_time": "Morning"},
            {"name": "Belum Caves (nearby)", "description": "Second largest natural cave system in Indian subcontinent with black limestone passages.", "entry_fee_inr": 65.0, "recommended_time": "Afternoon"}
        ],
        "local_food_highlights": ["Rayalaseema Ragi Mudda with spicy Natu Kodi chicken curry", "Gongura pachadi with steaming rice", "Mirchi Bajji street snack"],
        "hidden_spots": ["Mylavaram reservoir boat dock", "Owk reservoir waterfall stream", "Fort secret subterranean jail"],
        "local_culture_note": "Cliff edge walks require sensible footwear as granite boulders can be slippery at dusk.",
        "verified_guides_count": 11
    }
]

EXPERIENCES_SEED = [
    {
        "id": "exp-1",
        "slug": "molela-terracotta-craft",
        "title": "Molela Terracotta Workshop with Master Potter",
        "location": "Molela Village, Rajsamand",
        "state": "Rajasthan",
        "category": "Local Crafts",
        "short_description": "Shape sacred clay murals on traditional wooden wheels with GI-certified master potter Kalyan Singhji.",
        "full_description": "Journey to the ancient terracotta hub of Molela on the banks of river Banas. Spend half a day under the guidance of Master Craftsman Kalyan Singhji learning the ritual techniques of shaping unbaked hollow terracotta plaques depicting regional deities and folk folklore.",
        "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuBKWt7LJkhDlR5RZlL3pxy74JGCLmx-j6SC8bB3O3PxVa_J0bRN66_CfvB8nw-HlH3MJ8Tb_tbtHXmwHAMjiz8zWcfiI0bgwqV0GGpe0iu0KVcMCjWBPVI6mW3SsbcobJgljSrZrwGMD2cwNnq4Ev1igGn1ZZrrIQcZPhuOTyRADJXX3LB6aClNWJyuFmwa_Jvhm99wzTHP57mKk385JwegP9bJhMF7R85J-Z72gKmrgaUDHcOQ8VBEqg",
        "duration_hours": 4.0,
        "indicative_cost_inr": 1200.0,
        "host_name": "Kalyan Singhji",
        "host_badge": "GI Certified Master Artisan",
        "highlights": ["Clay preparation with local Banas river clay", "Hands-on molding of traditional motif plaque", "Courtyard chai and folklore storytelling with artisan family"],
        "what_is_included": ["All clay and shaping tools", "Take-home mini baked terracotta tile", "Organic village herbal tea & snacks"],
        "practical_notes": "Wear comfortable casual clothes that can get dusty with clay. Aprons provided."
    },
    {
        "id": "exp-2",
        "slug": "nongriat-root-bridge-trek",
        "title": "Nongriat Living Root Bridge Rainforest Expedition",
        "location": "Cherrapunji & Nongriat",
        "state": "Meghalaya",
        "category": "Adventure",
        "short_description": "Hike 3,500 stone steps through cloud forests guided by indigenous Khasi naturalist elders.",
        "full_description": "An unforgettable deep-valley trek traversing ancient Khasi village pathways, suspension iron-cable bridges over roaring mountain torrents, and the world-renowned Umshiang Double Decker Living Root Bridge, bio-engineered from living ficus elastica trees.",
        "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuBwUUg1vXeRkToUzZwuOccOWYbIif89YojEVo0KE7DOxRpF-rDIC-BodD4NyWLddoWU3OrA5A9tC40bwvMa-3qhT7CVz4vkd0dxyVLu-QEAhEpcAyxKypiIwV3b4EZIpUChlZ6fL7gw3mLavlpJIygRmJg7UMKzNgZq8Ty1WsOc47iQifBm8HKXrwP93GdoBADXxNostswRbkv9z3PvyT0w0JDIe0JJfd8Ga77AtGRULmX3r1glFHVHyg",
        "duration_hours": 7.0,
        "indicative_cost_inr": 1800.0,
        "host_name": "Babu Richard Lyngdoh",
        "host_badge": "Certified Indigenous Khasi Guide",
        "highlights": ["Double Decker Root Bridge crossing", "Swim in natural turquoise Rainbow Falls plunge pool", "Traditional home-cooked organic bamboo rice lunch"],
        "what_is_included": ["Licensed village guide support", "Bamboo walking staff", "Traditional Khasi lunch in village"],
        "practical_notes": "Requires moderate physical fitness for ascending 3,500 stone stairs. Carry quick-dry rainwear and hydration."
    },
    {
        "id": "exp-3",
        "slug": "varanasi-subah-e-banaras-boat",
        "title": "Varanasi Dawn Rowing & Vedic Aarti Ritual",
        "location": "Assi Ghat to Manikarnika Ghat",
        "state": "Uttar Pradesh",
        "category": "Culture & Heritage",
        "short_description": "Witness ancient riverside spirituality at dawn aboard a wooden rowboat with local heritage scholar.",
        "full_description": "Before sunrise, glide silently across the tranquil holy Ganges as classical shehnai and Vedic chants greet the rising sun. Learn the symbolic architecture of 84 stone ghats and witness devotional morning oil-lamp offerings.",
        "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuCDEbJtj80E_aKGXzyYgZJRuHp2Ovr2M6h31E850RqzQgcAk5QmrYgWWGsfWwIiVLoXWP8auVC5k8MIDzUhoi6jj8m7M1M55_3IUbpVrxfetFs9AInJLkzqJLalMLc5S3woc8UBQlHgUOG531x4CvZGjoIvZfKyxQFukKjOh1rXMgRGAaK6ACRhR1UcsxsZ2KsdDi3iJo79bUbmmnw5bfqwjyCItgzD12vbjgFo3GsVd-q3aJIYUs6OBQ",
        "duration_hours": 3.0,
        "indicative_cost_inr": 950.0,
        "host_name": "Pandit Rameshwar Tiwari",
        "host_badge": "Heritage Boatmen Guild",
        "highlights": ["Golden hour lighting on riverside palaces", "Assi Ghat Subah-e-Banaras live morning ragas", "Authentic Banarasi morning kachori jalebi breakfast stop"],
        "what_is_included": ["Private wooden rowboat ride", "Floating marigold diya offering", "Heritage morning breakfast"],
        "practical_notes": "Departure is strictly at 5:15 AM from Assi Ghat steps to catch optimal dawn light."
    },
    {
        "id": "exp-4",
        "slug": "majuli-mask-making-satra",
        "title": "500-Year-Old Bamboo Mask Making at Samaguri Satra",
        "location": "Majuli River Island",
        "state": "Assam",
        "category": "Local Crafts",
        "short_description": "Learn ancient bamboo and clay theater mask craftsmanship from Vaishnavite monk artisans.",
        "full_description": "Immerse yourself inside Samaguri Satra monastery where Vaishnavite monks continue the 16th-century living tradition of Mukha (mask) sculpting used in religious Ankiya Bhaona theater plays.",
        "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuDtbkj_MD50i9CGiNhzo7ZWmjTzDpFvWHxpJobIQdD0bQN5OXnAY6pbQk8QgXIc_rLnp-Zr2ZobAR6KsjlDtUl2fEAbmA8aKxOycEDwe2kN1D949VwtyVebhihEkw0AzlMgUaZcVzYoBZLm0EIEITwSOJKgONIae3qApjMvFb9mQv1RyhkPQG1calZqnzy09ZSNGvWlYdAjpjE3MdF_BlVubZaoEvvEO_Ltk5AyzcBfqKo5TSFBVohAzQ",
        "duration_hours": 3.0,
        "indicative_cost_inr": 800.0,
        "host_name": "Pradip Goswami",
        "host_badge": "Sangeet Natak Akademi Awardee Clan",
        "highlights": ["Bamboo splitting and structural weaving demo", "Organic clay and cow-dung paper layering technique", "Story behind mythical character masks of Ramayana"],
        "what_is_included": ["Monastery entrance & master interaction", "Miniature painted bamboo mask souvenir", "Assam black tea with pitha rice sweets"],
        "practical_notes": "Remove shoes upon entering monastery courtyard halls."
    }
]

