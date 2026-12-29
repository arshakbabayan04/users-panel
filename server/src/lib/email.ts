import {Resend} from "resend"

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendVerificationEmail = async (
  email: string,
  verificationUrl: string
) => {
  const { data, error } = await resend.emails.send({
    from: "Task 5 <onboarding@resend.dev>",
    to: email,
    subject: "Verify your email",
    html: `
      <h2>Email verification</h2>
      <p>Thanks for registering!</p>
      <p>Click the link below to verify your email:</p>
      <a href="${verificationUrl}">Verify Email</a>
      <p>This link expires in 24 hours.</p>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};