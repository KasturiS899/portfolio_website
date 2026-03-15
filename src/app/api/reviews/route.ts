import { getAllReviews, saveReview } from "@/src/lib/services/reviewService";
import { createErrorResponse, createSuccessResponse } from "@/src/lib/utils/apiHelpers";


export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, message, rating } = body;

    if (!name || !message || typeof rating !== "number") {
      return createErrorResponse("Name, message, and rating are required", 400);
    }

    const id = await saveReview({ name, message, rating });

    return createSuccessResponse({ id });
  } catch (error) {
    console.error("Review POST Error:", error);
    return createErrorResponse("Failed to submit review");
  }
}

export async function GET() {
  try {
    const reviews = await getAllReviews();
    return createSuccessResponse(reviews);
  } catch (error) {
    console.error("Review GET Error:", error);
    return createErrorResponse("Failed to fetch reviews");
  }
}
