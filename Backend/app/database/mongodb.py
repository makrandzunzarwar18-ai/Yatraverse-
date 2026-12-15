import logging
from typing import Optional
from app.core.config import settings
from app.database.seed_data import DESTINATIONS_SEED, EXPERIENCES_SEED

logger = logging.getLogger("yatraverse.db")

class MongoDBManager:
    def __init__(self):
        self.client = None
        self.db = None
        self.is_connected = False

    async def connect(self):
        try:
            from motor.motor_asyncio import AsyncIOMotorClient
            self.client = AsyncIOMotorClient(settings.MONGODB_URI, serverSelectionTimeoutMS=5000)
            # Ping database
            await self.client.admin.command('ping')
            self.db = self.client[settings.MONGODB_DB_NAME]
            self.is_connected = True
            logger.info(f"Connected to MongoDB at {settings.MONGODB_URI}")

            # Ensure collections, indices, and baseline benchmark seed
            await self.ensure_indices_and_seed()
        except Exception as e:
            self.is_connected = False
            logger.warning(f"MongoDB connection skipped or unavailable: {e}. Running in memory-safe mode.")

    async def ensure_indices_and_seed(self):
        if not self.is_connected or self.db is None:
            return

        try:
            # 1. Configure collection indices
            await self.db["destinations"].create_index("slug", unique=True)
            await self.db["destinations"].create_index("region")
            await self.db["destinations"].create_index("is_hidden_gem")

            await self.db["experiences"].create_index("slug", unique=True)
            await self.db["experiences"].create_index("category")

            await self.db["itineraries"].create_index("id", unique=True)
            await self.db["itineraries"].create_index("created_at")

            await self.db["businesses"].create_index("id", unique=True)
            await self.db["businesses"].create_index("created_at")

            await self.db["users"].create_index("email", unique=True)
            await self.db["users"].create_index("id", unique=True)

            # 2. Check and seed destinations if empty
            dest_count = await self.db["destinations"].count_documents({})
            if dest_count < len(DESTINATIONS_SEED):
                logger.info(f"Populating benchmark destinations in MongoDB ({dest_count}/{len(DESTINATIONS_SEED)} present)...")
                for d in DESTINATIONS_SEED:
                    doc = dict(d)
                    await self.db["destinations"].replace_one({"slug": doc["slug"]}, doc, upsert=True)
                logger.info("Benchmark destinations populated successfully.")

            # 3. Check and seed experiences if empty
            exp_count = await self.db["experiences"].count_documents({})
            if exp_count < len(EXPERIENCES_SEED):
                logger.info(f"Populating benchmark experiences in MongoDB ({exp_count}/{len(EXPERIENCES_SEED)} present)...")
                for e in EXPERIENCES_SEED:
                    doc = dict(e)
                    await self.db["experiences"].replace_one({"slug": doc["slug"]}, doc, upsert=True)
                logger.info("Benchmark experiences populated successfully.")

        except Exception as err:
            logger.warning(f"Notice: Indexing or auto-seeding encountered notice: {err}")

    async def disconnect(self):
        if self.client:
            self.client.close()
            self.is_connected = False
            logger.info("MongoDB client disconnected.")

db_manager = MongoDBManager()
