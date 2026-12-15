"""
Standalone database seeding utility for Yatraverse.
Run directly with: python seed_database.py
"""

import asyncio
import logging
from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings
from app.database.seed_data import DESTINATIONS_SEED, EXPERIENCES_SEED

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger("yatraverse.seed")

async def seed_database():
    logger.info(f"Connecting to MongoDB at {settings.MONGODB_URI} (db: {settings.MONGODB_DB_NAME})...")
    client = AsyncIOMotorClient(settings.MONGODB_URI, serverSelectionTimeoutMS=3000)
    db = client[settings.MONGODB_DB_NAME]

    # 1. Ensure collection indices
    logger.info("Configuring database indices...")
    await db["destinations"].create_index("slug", unique=True)
    await db["destinations"].create_index("region")
    await db["destinations"].create_index("is_hidden_gem")

    await db["experiences"].create_index("slug", unique=True)
    await db["experiences"].create_index("category")

    await db["itineraries"].create_index("id", unique=True)
    await db["itineraries"].create_index("created_at")

    await db["businesses"].create_index("id", unique=True)
    await db["businesses"].create_index("created_at")

    # 2. Seed Destinations
    logger.info(f"Seeding {len(DESTINATIONS_SEED)} benchmark destinations...")
    for d in DESTINATIONS_SEED:
        doc = dict(d)
        await db["destinations"].replace_one({"slug": doc["slug"]}, doc, upsert=True)

    dest_count = await db["destinations"].count_documents({})
    logger.info(f"Destinations seeded successfully. Total in collection: {dest_count}")

    # 3. Seed Experiences
    logger.info(f"Seeding {len(EXPERIENCES_SEED)} benchmark experiences...")
    for e in EXPERIENCES_SEED:
        doc = dict(e)
        await db["experiences"].replace_one({"slug": doc["slug"]}, doc, upsert=True)

    exp_count = await db["experiences"].count_documents({})
    logger.info(f"Experiences seeded successfully. Total in collection: {exp_count}")

    client.close()
    logger.info("Database seeding complete!")

if __name__ == "__main__":
    asyncio.run(seed_database())

