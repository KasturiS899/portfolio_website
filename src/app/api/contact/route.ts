import { saveContact } from "@/src/lib/services/contactService";
import { sendContactEmail } from "@/src/lib/services/emailService";
import {
  createErrorResponse,
  createSuccessResponse,
} from "@/src/lib/utils/apiHelpers";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { first_name, last_name, email, phone, subject, message } = body;

    if (!first_name || !last_name || !email || !phone) {
      return createErrorResponse("All fields are required", 400);
    }

    const id = await saveContact({
      first_name,
      last_name,
      email,
      phone,
      subject,
      message,
    });

    //send email
    await sendContactEmail({
      first_name,
      last_name,
      email,
      phone,
      subject,
      message,
    });

    return createSuccessResponse({
      message: "Contact saved successfully",
      id,
    });
  } catch (error) {
    console.error("Contact API Error FULL:", error);

    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      { status: 500 },
    );
  }
}
