const recipient = "vatanwaikar@gmail.com";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "Send the form as JSON." }, { status: 415 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The submitted form was not valid JSON." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "The submitted form is invalid." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (
    !name ||
    name.length > 120 ||
    !email ||
    email.length > 254 ||
    !emailPattern.test(email) ||
    !message ||
    message.length > 5000
  ) {
    return Response.json(
      { error: "Enter a name, valid email address, and message (up to 5,000 characters)." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json(
      { error: "Email delivery is unavailable right now. Please use the direct email link." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        subject: "New portfolio contact message",
        reply_to: email,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error(`Resend rejected the contact message with status ${response.status}.`);
      return Response.json(
        { error: "Email delivery failed. Please try again or email directly." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Could not reach the email delivery service:", error);
    return Response.json(
      { error: "Email delivery is temporarily unavailable. Please try again or email directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
