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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
## File Map

```
C:\Users\User\OneDrive\Documents\HEALTHVISION\
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Root layout: fonts, Header, Footer, metadata
│   │   ├── globals.css                 # Base styles, CSS variables
│   │   ├── page.tsx                    # Home /
│   │   ├── modules/page.tsx            # /modules
│   │   ├── automation/page.tsx         # /automation
│   │   ├── security/page.tsx           # /security
│   │   └── contact/page.tsx            # /contact
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              # Logo, nav, Login button, mobile menu
│   │   │   └── Footer.tsx              # Links, contact, copyright
│   │   ├── ui/
│   │   │   ├── Button.tsx              # primary / secondary / ghost variants
│   │   │   ├── Badge.tsx               # Pilot-ready / Coming next / Roadmap
│   │   │   └── SectionHeader.tsx       # Reusable section heading + subtext
│   │   ├── home/
│   │   │   ├── Hero.tsx                # Headline, CTAs, MockDashboard
│   │   │   ├── MockDashboard.tsx       # Coded SaaS UI visual (no real data)
│   │   │   ├── ProblemSection.tsx      # "Buried in manual reports" section
│   │   │   ├── PlatformOverview.tsx    # "One portal, six modules" section
│   │   │   ├── AutomationPreview.tsx   # Abbreviated workflow teaser
│   │   │   ├── PilotCTA.tsx            # 30-day Revenue Cycle pilot offer
│   │   │   └── TrustSection.tsx        # Security/trust statement
│   │   ├── modules/
│   │   │   └── ModuleCard.tsx          # Reusable module card (name, tracks, buyer, status, CTA)
│   │   ├── automation/
│   │   │   ├── WorkflowSteps.tsx       # 6-step numbered workflow
│   │   │   └── ConnectionPaths.tsx     # Supported data connection types
│   │   ├── security/
│   │   │   └── SecurityFeature.tsx     # Icon + title + description row
│   │   └── contact/
│   │       └── DemoForm.tsx            # Full demo request form
│   └── lib/
│       ├── constants.ts                # Brand strings, contact info
│       └── modules-data.ts             # Module definitions (name, tracks, buyer, status)
├── public/
│   ├── logo.png                        # Copied from Downloads/image (7).png
│   └── banner.png                      # Copied from Downloads/image (6).png
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---
## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
