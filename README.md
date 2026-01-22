# careXpatient

**careXpatient** is a premium, high-performance healthcare platform designed for modern medical ecosystems. It provides a unified interface for patients, doctors, and lab technicians to manage consultations, reports, and medical records seamlessly.

## 🌟 Core Modules

### 1. Patient Portal
- **Doctor Discovery**: Interactive search with real-time availability.
- **Family Management**: Manage healthcare for multiple family members under one account.
- **Payment Integration**: Secure checkout supporting bKash, Nagad, and Cards.
- **Report Archive**: Longitudinal history of all laboratory and clinical interactions.

### 2. Doctor Portal
- **Appointment Management**: Tabbed view of upcoming and past consultations.
- **Dynamic Slots**: Granular control over working hours.
- **Patient Records**: Instant access to patient history during consultations.
- **Revenue Dashboard**: Financial tracking for specialized practitioners.

### 3. Lab Portal
- **Test Management**: Status-driven processing queue.
- **Inventory System**: Low stock alerts for critical reagents.
- **Home Collection**: Logistics tracker for doorstep sample collection.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Database**: MySQL/PostgreSQL
- **Auth**: [NextAuth.js](https://next-auth.js.org/)
- **Video**: [Agora.io RTC](https://www.agora.io/)

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd careXpatient
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file with the following variables:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `AGORA_APP_ID`

4. **Seed the database**:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

5. **Run Development Server**:
   ```bash
   npm run dev
   ```

---
*Developed for excellence in healthcare.*
