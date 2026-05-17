# AI Side Hustle Starter Map - Complete Next.js Project

## Project Structure

```
ai-side-hustle-starter-map/
├── app/
│   ├── layout.tsx           # Root layout with fonts and metadata
│   ├── page.tsx            # Sales page
│   ├── globals.css         # Global styles
│   ├── api/
│   │   ├── products/route.ts       # GET all products
│   │   ├── checkout/route.ts      # POST create checkout
│   │   ├── webhook/stripe/route.ts # POST stripe webhook
│   │   ├── download/[token]/route.ts # GET download PDF
│   │   ├── purchase/verify/route.ts  # POST verify purchase
│   │   └── admin/stats/route.ts      # GET admin stats
│   ├── purchase/
│   │   └── success/page.tsx    # Purchase success page
│   ├── admin/
│   │   ├── page.tsx            # Admin dashboard
│   │   └── login/page.tsx       # Admin login
│   └── download/[token]/page.tsx # Download page
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── SocialProof.tsx
│   ├── WhatsInside.tsx
│   ├── WhoFor.tsx
│   ├── Benefits.tsx
│   ├── Testimonials.tsx
│   ├── Pricing.tsx
│   ├── FAQ.tsx
│   ├── FinalCTA.tsx
│   ├── Footer.tsx
│   └── PricingCard.tsx
├── lib/
│   ├── prisma.ts           # Prisma client
│   ├── stripe.ts           # Stripe config
│   └── email.ts            # Email notifications
├── prisma/
│   └── schema.prisma       # Database schema
├── public/
│   └── products/
│       └── AI-Side-Hustle-Starter-Map.pdf
├── scripts/
│   └── seed.ts             # Seed script
├── .env.example           # Environment template
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Setup Instructions

1. Extract the ZIP file
2. Run `npm install`
3. Set up environment variables (copy .env.example to .env)
4. Run `npx prisma db push` to create database
5. Run `npm run db:seed` to seed products
6. Run `npm run dev` to start development server

## Environment Variables

```env
# Database (Supabase PostgreSQL)
DATABASE_URL="postgresql://..."

# Stripe
STRIPE_PUBLISHABLE_KEY="pk_..."
STRIPE_SECRET_KEY="sk_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Admin
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="secure-password"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
```

## Features

- 3-tier pricing (Starter $37, Professional $67, Agency $147)
- Stripe payment integration
- Automated PDF delivery
- Admin dashboard with sales tracking
- Email notifications on purchase

## Notes

- The deploy tool does not support full Next.js with API routes
- For production, deploy to Vercel or use the static version
- Static version available at the deployed URL
- Full Node.js version included in ZIP for manual deployment