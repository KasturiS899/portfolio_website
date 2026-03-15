import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB;
console.log("ENV DEBUG:", process.env.MONGODB_URI, process.env.MONGODB_DB);
if (!uri) {
  debugger
  throw new Error("Please define MONGODB_URI in .env.local");
}

if (!dbName) {
  debugger
  throw new Error("Please define MONGODB_DB in .env.local");
}

console.log("Mongo URI and DB:", uri, dbName); // temporarily log for debugging
const options = {};

declare global {
  // Prevent multiple connections in development
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const clientPromise: Promise<MongoClient> =
  global._mongoClientPromise ??
  (global._mongoClientPromise = new MongoClient(uri, options).connect());

export async function getDb() {
  const client = await clientPromise;
  return client.db(dbName);
}