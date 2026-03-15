import { getDb } from "../db/mongoclient";

export async function saveReview(data: {
  name: string;
  message: string;
  rating: number;
}) {
  const db = await getDb();
  const result = await db.collection("reviews").insertOne({
    ...data,
    createdAt: new Date(),
  });
  return result.insertedId;
}

export async function getAllReviews() {
  const db = await getDb();
  return db.collection("reviews").find().sort({ createdAt: -1 }).toArray();
}
