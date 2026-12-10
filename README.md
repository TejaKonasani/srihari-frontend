# Srihari Homeopathy Frontend

A premium, calm, mobile-first digital healthcare presence for Srihari Homeopathy — an individual homeopathy practitioner in Hyderabad. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design** — Optimized for all devices: mobile, tablet, laptop, and TV (4K)
- **Public Pages** — Home, About Doctor, Services, How It Works, Health Articles, FAQs, Contact, Policies
- **Authentication** — Login, Register, Email Verification, Password Reset
- **Patient Portal** — Dashboard, Appointment Booking Wizard, Video Consultation, Prescriptions, Medicine Requests, Payments
- **Design System** — Custom teal/sage/ivory color palette, Manrope/Inter typography, WCAG AA compliant

## Device Breakpoints

| Device | Breakpoint | Range |
|--------|-----------|-------|
| Mobile | `sm` | 320px – 767px |
| Tablet | `md` | 768px – 1023px |
| Laptop | `lg` | 1024px – 2559px |
| TV/4K | `2xl` | 2560px+ |

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4
- **UI Components:** Radix UI, custom components
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod
- **Data Fetching:** TanStack Query

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

Create a `.env.local` file with the following:

```
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

See `.env.example` for the full list.

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── page.tsx      # Home page
│   ├── about/        # About Doctor
│   ├── services/     # Services
│   ├── how-it-works/ # How It Works
│   ├── articles/     # Health Articles
│   ├── faqs/         # FAQs
│   ├── contact/      # Contact
│   ├── book/         # Booking Wizard
│   ├── login/        # Login
│   ├── register/     # Register
│   └── dashboard/    # Patient Dashboard
├── components/
│   ├── layout/       # Header, Footer
│   └── ui/           # Reusable UI components
└── lib/              # Utilities and helpers
```

## Design System

### Colors
- Primary (Teal): `#174C47`
- Dark Text: `#193633`
- Sage: `#DDEBE5`
- Ivory: `#F7FAF8`
- Accent: `#B8D7C7`
- Muted: `#5B716D`

### Typography
- Headings: Manrope
- Body: Inter

### Components
Cards (16px radius), Buttons (44px min touch target), Status Pills, FAQ Accordion, Service Cards

## Development Notes

- This is a DEMO implementation with placeholder data
- Production release requires verified doctor identity, licensing, and privacy approvals
- Payment integration uses Razorpay sandbox mode
- Video consultations use Jitsi Meet (demo mode)

## License

Proprietary — Srihari Homeopathy
