import nodemailer from "nodemailer";
import { Resend } from "resend";

type EmailMessage = {
  to: string;
  subject: string;
  html: string;
};

export const sendEmail = async ({ to, subject, html }: EmailMessage) => {
  try {
    if (process.env.NODE_ENV === "development") {
      const resend = new Resend(process.env.RESEND_API_KEY);

      return await resend.emails.send({
        from: "Acme <onboarding@resend.dev>",
        to: [to],
        subject,
        html,
      });
    }

    const user = process.env.GMAIL_USER?.trim();
    const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");

    if (!user || !pass) {
      throw new Error("GMAIL_USER and GMAIL_APP_PASSWORD must be configured.");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    const result = await transporter.sendMail({
      from: { name: "Blog App", address: user },
      to,
      subject,
      html,
    });

    if (result.accepted.length === 0) {
      throw new Error("Gmail did not accept the email recipient.");
    }

    return { data: { id: result.messageId }, error: null };
  } catch (error) {
    return {
      data: null,
      error:
        error instanceof Error ? error : new Error("Failed to send email."),
    };
  }
};
