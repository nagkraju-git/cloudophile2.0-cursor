# cloudophile2.0-g8

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_PiK6dmNeLAPXAv3NxQo50HV2ElAY)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Contact email (Resend)

The Contact form posts to `/api/contact` on the server. It never exposes `RESEND_API_KEY` to the browser.

### 1. Local setup

```bash
cp .env.example .env.local
```

Set:

- `RESEND_API_KEY` from [resend.com/api-keys](https://resend.com/api-keys) (must start with `re_`)
- `CONTACT_EMAIL_TO` — your inbox
- `CONTACT_EMAIL_FROM` — `Cloudophile <onboarding@resend.dev>` until a domain is verified

`CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` are accepted as aliases.

### 2. Vercel

1. Project → **Settings** → **Environment Variables**
2. Add the three keys above for **Development**, **Preview**, and **Production**
3. **Redeploy** Production (env changes are not picked up by an already-running deployment)
4. Confirm the function logs: Deployments → latest → `/api/contact`

### 3. Domain verification (production From address)

In Resend → **Domains**, add `cloudophile.com` and publish the DNS records Resend shows (SPF, DKIM, and optionally MX/DMARC). After the domain is `Verified`, set:

```bash
CONTACT_EMAIL_FROM=Cloudophile <contact@cloudophile.com>
```

Until then, `onboarding@resend.dev` can only deliver to the email address on the Resend account. If `CONTACT_EMAIL_TO` is a different address, Resend will reject the send.

### 4. Troubleshooting checklist

- [ ] Variables are **not** named `NEXT_PUBLIC_RESEND_API_KEY`
- [ ] Production deployment was created **after** the variables were saved
- [ ] API key is a sending key (`re_…`), not revoked
- [ ] With the test sender, `CONTACT_EMAIL_TO` matches the Resend account email
- [ ] Custom From uses a **verified** domain
- [ ] Vercel logs show `Resend send failed` with the provider message if delivery still fails
- [ ] Form success copy is “Message sent successfully! I’ll get back to you soon.”

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.
