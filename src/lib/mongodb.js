import "server-only";

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;

if (!uri) {
    throw new Error("MONGODB_URI is missing from environment variables");
}

if (!dbName) {
    throw new Error("DB_NAME is missing from environment variables");
}

// Reuse MongoDB client during Next.js development
const globalForMongo = globalThis;

export const client =
    globalForMongo.mongoClient || new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
    globalForMongo.mongoClient = client;
}

// Select the Agaricas database
export const db = client.db(dbName);