This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Email configuration

Password reset and email verification use the same provider selection in `lib/mail.ts`:

Use Node.js 20 or newer, as required by Nodemailer.

| Environment | Provider | Required variables |
| --- | --- | --- |
| `NODE_ENV=development` (`npm run dev`) | Resend | `RESEND_API_KEY`, `BASE_URL` |
| Any other `NODE_ENV` (`npm run build` / `npm start` use production) | Gmail SMTP | `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `BASE_URL` |

Next.js sets `NODE_ENV` automatically. Do not set a custom value or override it in `.env`.
Use `.env.example` as a reference and add the email settings to your existing `.env` without replacing the other application settings.

For Gmail SMTP:

1. Enable 2-Step Verification on the sending Google account.
2. Create an [App Password](https://myaccount.google.com/apppasswords).
3. Set `GMAIL_USER` to that Gmail address and `GMAIL_APP_PASSWORD` to the App Password, not the main Google account password.
4. Set `BASE_URL` to the public HTTPS URL of the application in production. The default hosting URL, such as `https://your-project.vercel.app`, works.
5. Configure these variables in the hosting provider and redeploy. To try production locally, run `npm run build` followed by `npm start`.

Gmail sends as the configured `GMAIL_USER`. Both providers return `{ data, error }` so the existing forms can report sending failures. Missing Gmail settings cause a sending error; there is no automatic fallback to Resend outside development.

Keep the credentials on the server: do not prefix them with `NEXT_PUBLIC_` or commit real `.env` files.
The Nodemailer override keeps the older Auth.js optional peer dependencies on the same current Nodemailer release used by the application.

Gmail has sending limits and may block connections it considers suspicious; see the [Nodemailer Gmail guide](https://nodemailer.com/guides/using-gmail) before relying on it for public account recovery.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
