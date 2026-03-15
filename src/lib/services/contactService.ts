import { getDb } from "../db/mongoclient";

export async function saveContact(data: {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  const db = await getDb();

  const result = await db.collection("contact").insertOne({
    first_name: data.first_name,
    last_name: data.last_name,
    email: data.email,
    phone: data.phone,
    subject: data.subject,
    message: data.message,
    createdAt: new Date(),
  });

  return result.insertedId;
}