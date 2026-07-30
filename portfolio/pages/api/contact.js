import { validateContactForm } from "@/lib/validation";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const { name, email, message } = req.body ?? {};
    const validation = validateContactForm({ name, email, message });

    if (!validation.isValid) {
      return res.status(400).json({
        error: "Validation failed.",
        errors: validation.errors,
      });
    }

    // Stub: integrate with email service (Resend, SendGrid, etc.)
    console.log("[contact] New message:", validation.values);

    return res.status(200).json({
      message: "Thanks for reaching out! I'll get back to you soon.",
    });
  } catch (error) {
    console.error("[contact] Error:", error);
    return res.status(500).json({
      error: "Unable to send message. Please try again later.",
    });
  }
}
