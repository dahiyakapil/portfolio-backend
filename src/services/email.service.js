import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail({ name, email, message }) {
  return resend.emails.send({
    from: "Portfolio Contact <onboarding@resend.dev>",
    to: [process.env.CONTACT_RECEIVER_EMAIL],
    reply_to: email,
    subject: `New Portfolio Message — ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6">
        <h2>New Portfolio Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <hr />
        <p>${message.replace(/\n/g, "<br/>")}</p>
      </div>
    `,
  });
}
