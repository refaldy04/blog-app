import { Resend } from "resend";

type EmailMessage = {
  to: string;
  subject: string;
  html: string;
};

export const sendEmail = async ({ to, subject, html }: EmailMessage) => {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    return await resend.emails.send({
      from: "Web App Blog <noreply@notify.refaldy.web.id>",
      to: [to],
      subject,
      html,
    });
  } catch (error) {
    return {
      data: null,
      error:
        error instanceof Error ? error : new Error("Failed to send email."),
    };
  }
};
