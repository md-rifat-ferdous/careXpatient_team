# CareXPatient AI Agent Instructions

## Project Overview

**CareXPatient** is a healthcare platform connecting patients, doctors, and lab technicians. Core architecture:
- **Role-based access**: PATIENT, DOCTOR, LAB, ADMIN (enforced via NextAuth + middleware)
- **Three portals**: Patient (consultations/payments), Doctor (appointments/prescriptions), Lab (test management)
- **Database**: MySQL with Prisma ORM + MariaDB adapter
- **Payment**: SSLCommerz integration for consultations/lab tests
- **Real-time video**: Agora.io RTC SDK

---

## Architecture & Data Flow

### Key Components

**Roles & Models** ([prisma/schema.prisma](prisma/schema.prisma#L14-L50)):
- `User` (base model) → role determines profile access (PatientProfile, DoctorProfile, LabProfile)
- `Appointment` → links patient+doctor, triggers Payment + Transaction
- `LabTest` → links patient+lab, generates Payment
- `Transaction` → financial tracking (amount, platformCommission 15%, gatewayFee 2.5%, netPayout)
- `Prescription` → doctor→patient (tied to Appointment)

**Financial Model** ([src/lib/financials/payout-engine.ts](src/lib/financials/payout-engine.ts#L1-L30)):
- Flow: Patient pays → platformCommission (15%) + gatewayFee (2.5%) split → netPayout to provider's pendingBalance
- Batch payout processor moves pendingBalance → totalEarnings + creates Withdrawal transactions
- Providers tracked via `DoctorProfile.payoutMethod` (BKASH/NAGAD/BANK)

**User Flows**:
1. **Appointment**: Patient books (creates Appointment + Transaction PENDING) → initiates payment via SSLCommerz → callback updates Transaction status
2. **Lab Test**: Patient orders (creates LabTest + Payment) → test completed → report uploaded to `reportUrl`
3. **Authentication**: CredentialsProvider checks email/phone + role + bcrypt password ([src/lib/auth.ts](src/lib/auth.ts#L27-L65))

---

## Critical Patterns & Conventions

### Authentication & Authorization

**Session handling** ([src/lib/auth.ts](src/lib/auth.ts)):
- `session.user` includes `id` and `role` (PATIENT/DOCTOR/LAB/ADMIN)
- Client-side: use `useSession()` (e.g., [src/app/patient/profile/page.tsx](src/app/patient/profile/page.tsx#L3-L6))
- Server-side (API routes): `getServerSession(authOptions)` + role check (e.g., [src/app/api/appointments/book/route.ts](src/app/api/appointments/book/route.ts#L7-L9))

**Route protection** ([src/middleware.ts](src/middleware.ts)):
- Middleware redirects to `/auth/login` if role mismatch (e.g., non-PATIENT accessing `/patient/*`)
- Protected paths: `/patient/`, `/doctor/`, `/lab/`, `/admin/`

### API Route Patterns

All API routes follow this pattern:
1. **Auth check**: `const session = await getServerSession(authOptions); if (!session || session.user.role !== "ROLE") return 401`
2. **Prisma transaction**: wrap multi-step operations in `prisma.$transaction()` for atomicity
3. **Financial calculations**: apply platform commission (15%) + gateway fee (2.5%)
4. **Response format**: `{ error, status }` for errors; success object on 200

Example ([src/app/api/appointments/book/route.ts](src/app/api/appointments/book/route.ts#L1-L30)):
```typescript
// 1. Auth + validate request
// 2. Calculate: platformCommission = fee * 0.15, gatewayFee = fee * 0.025, netPayout = fee - commission - fee
// 3. Transaction: create Appointment + Transaction record in one tx
// 4. Return appointment + transaction ID
```

### Database Conventions

- **String enums**: `UserRole`, `AppointmentStatus`, `PaymentStatus` → stored as strings in DB
- **JSON as string**: specialties, testTypes, medications stored as JSON-stringified text (no JSON type support)
- **Relations**: use field `references: [userId]` for profile relations to User (not id)
- **Soft deletes**: use Cascade for user-related records (no is_deleted flag)

### Component & Layout Structure

**Role-based layouts** ([src/app/patient/layout.tsx](src/app/patient/layout.tsx), [src/app/doctor/layout.tsx](src/app/doctor/layout.tsx)):
- Each portal (patient/doctor/lab) has DashboardLayout wrapper with DashboardSidebar + DashboardHeader
- Shared UI from [src/components/ui/](src/components/ui/) (shadcn/ui Radix components)

**Form patterns** ([src/components/forms/CashLogForm.tsx](src/components/forms/CashLogForm.tsx)):
- Use react-hook-form + Zod validation
- Integrate with shadcn/ui Form wrapper

---

## Project-Specific Workflows

### Local Development

**Setup**:
```bash
npm install
npx prisma db push  # Create/migrate schema
npx prisma db seed  # Run seed.ts (imports seed data)
npm run dev         # Next.js dev server on localhost:3000
```

**ESLint**:
```bash
npm run lint        # Run ESLint (config: eslint.config.mjs)
```

### Key Environment Variables

Required in `.env`:
- `DATABASE_URL`: MySQL connection (format: `mysql://user:pass@host/db`)
- `NEXTAUTH_SECRET`: NextAuth session encryption key
- `NEXTAUTH_URL`: Base URL (http://localhost:3000 for dev)
- `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASSWORD`: Payment gateway credentials
- `AGORA_APP_ID`: Agora video call SDK credentials

### Database Access

- **Prisma Client singleton** ([src/lib/prisma.ts](src/lib/prisma.ts)): uses MariaDB adapter for pooling
- **Seed** ([prisma/seed.ts](prisma/seed.ts)): initializes test data (patients, doctors, labs)

---

## When Adding Features

### New API Endpoint
1. Create `src/app/api/[feature]/[action]/route.ts`
2. Add auth check + role validation
3. Use `prisma.$transaction()` if modifying multiple records
4. Apply financial logic (commission/fee) if payment-related
5. Return proper HTTP status codes

### New Role-Based Page
1. Create in `src/app/[role]/[feature]/page.tsx`
2. Middleware automatically protects if follows naming convention
3. Use `useSession()` to access `session.user.role` for client UI logic
4. Wrap with role-specific layout (e.g., DashboardLayout)

### New Database Model
1. Add to [prisma/schema.prisma](prisma/schema.prisma)
2. Include created/updated timestamps + IDs with @default(cuid())
3. Use Cascade for foreign key deletes
4. Run `npx prisma db push` to migrate
5. Update [prisma/seed.ts](prisma/seed.ts) if test data needed

### Payment-Related Changes
- Remember: **15% platform commission + 2.5% gateway fee** applied to all transactions
- Net payout = amount - platformCommission - gatewayFee
- Doctor/Lab profiles track `pendingBalance` (awaiting payout) and `totalEarnings` (cumulative)
- Use batch payout engine ([payout-engine.ts](src/lib/financials/payout-engine.ts)) to settle payouts

---

## Tech Stack Reference

- **Next.js 16.1.3** with TypeScript strict mode
- **Tailwind CSS v4** + PostCSS
- **Prisma 7.2.0** (MySQL + MariaDB adapter)
- **NextAuth.js 4.24.13** (Credentials + JWT)
- **Radix UI** + shadcn/ui for accessible components
- **React 19** + React Hook Form for forms
- **Agora RTC SDK** for video consultations
- **SSLCommerz** for payment processing (bKash/Nagad/Card)

---

## Debugging Tips

- **Auth issues**: Check `middleware.ts` role matchers + `authOptions` callbacks ([src/lib/auth.ts](src/lib/auth.ts#L73-L80))
- **Payment fails**: Verify SSLCommerz sandbox credentials in `.env`
- **Database errors**: Ensure MySQL connection URL is correct; check Prisma logs with `DEBUG=*`
- **Session null on client**: Verify AuthProvider wraps children in `src/app/layout.tsx`
