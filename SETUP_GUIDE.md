# CareXPatient - Setup & Run Guide

## 📋 Overview

This is the **merged edition** of CareXPatient with enhanced lab services features. The project includes:
- Patient portal for appointments and lab tests
- Doctor portal for managing consultations
- Lab portal with service catalog management
- Advanced lab services with pricing and duration tracking

---

## 🚀 Quick Start

### 1. **Prerequisites**

Make sure you have installed:
- **Node.js 18+** ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **MySQL/MariaDB** running locally on port 3306

### 2. **Database Setup**

Create a MySQL database:

```bash
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE carexpatient;
EXIT;
```

### 3. **Environment Variables**

Create or update `.env` in the project root:

```env
# Database Connection
DATABASE_URL=mysql://root:password@localhost:3306/carexpatient

# NextAuth Configuration
NEXTAUTH_SECRET=your-secret-key-here-min-32-characters
NEXTAUTH_URL=http://localhost:3000

# Payment Gateway (SSLCommerz)
SSLCOMMERZ_STORE_ID=your-store-id
SSLCOMMERZ_STORE_PASSWORD=your-store-password

# Agora Video Call
AGORA_APP_ID=your-agora-app-id
```

> 💡 **Tip**: Copy `.env.example` to `.env` and fill in the values

### 4. **Install Dependencies**

```bash
npm install
```

### 5. **Run Database Migrations & Seed**

```bash
# Create/migrate database schema
npm run db:push

# Seed with test data
npm run db:seed
```

### 6. **Start Development Server**

```bash
npm run dev
```

The app will be available at: **http://localhost:3000**

---

## 🔑 Test Credentials

After running the seed script, use these credentials to log in:

### Admin
- **Email**: `admin@carex.com`
- **Password**: `123456`

### Doctors
- **Email**: `doctor@carex.com` / `malik@carex.com` / `farhana@carex.com`
- **Password**: `123456`

### Lab
- **Email**: `lab@carex.com`
- **Password**: `123456`

### Patients
- **Email**: `patient@carex.com` / `karim@carex.com` / `begum@carex.com`
- **Password**: `123456`

---

## 📁 Project Structure

```
CareXPatient-Merged/
├── src/
│   ├── app/              # Next.js pages and API routes
│   │   ├── admin/        # Admin dashboard
│   │   ├── doctor/       # Doctor portal
│   │   ├── lab/          # Lab portal
│   │   ├── patient/      # Patient portal
│   │   └── api/          # API endpoints
│   ├── components/       # React components
│   ├── db/              # Database setup & schema
│   │   ├── schema.ts    # Drizzle ORM schema
│   │   └── seed.ts      # Database seed script
│   └── lib/             # Utility functions
├── prisma/              # Prisma configuration
├── public/              # Static files
└── package.json         # Dependencies
```

---

## 🛠️ Available Commands

```bash
# Development
npm run dev           # Start dev server on port 3000

# Database
npm run db:push       # Apply schema changes to database
npm run db:seed       # Seed database with test data
npm run db:migrate    # Run migrations
npm run db:generate   # Generate Drizzle types

# Linting & Code Quality
npm run lint          # Run ESLint

# Build
npm run build         # Build for production
npm start             # Start production server
```

---

## 🗄️ Database Schema (Key Tables)

### Users & Profiles
- `user` - Base user table (NextAuth compatible)
- `patient_profile` - Patient-specific data
- `doctor_profile` - Doctor information & earnings
- `lab_profile` - Lab information & earnings

### Bookings & Transactions
- `appointment` - Doctor appointments
- `lab_test` - Lab test bookings
- `transaction` - Financial records (15% platform commission, 2.5% gateway fee)
- `prescription` - Doctor prescriptions

### Lab Services (NEW)
- `lab_service` - Service catalog with pricing and duration
- `lab_test` updated with `serviceId` and `reportUrl`

---

## 💳 Financial Model

All transactions follow this formula:

```
Platform Commission = Total Amount × 15%
Gateway Fee = Total Amount × 2.5%
Net Payout = Total Amount - Commission - Fee

Example:
- Patient pays: ৳1000
- Platform gets: ৳150 (15%)
- Gateway fee: ৳25 (2.5%)
- Provider receives: ৳825
```

---

## 🔐 Authentication & Authorization

The app uses **NextAuth.js** with role-based access:

- **PATIENT** - Can book appointments and lab tests
- **DOCTOR** - Can manage appointments and prescriptions
- **LAB** - Can manage lab services and test results
- **ADMIN** - Full platform access

Middleware automatically protects routes based on role.

---

## 📚 API Endpoints

### Lab Services
```
GET    /api/lab/services               # List all services
POST   /api/lab/services               # Create service (Lab only)
PUT    /api/lab/services/[serviceId]   # Update service
DELETE /api/lab/services/[serviceId]   # Delete service
```

### Lab Tests
```
GET    /api/lab/tests                  # Get tests
POST   /api/lab/book                   # Book tests
```

### Appointments
```
GET    /api/appointments               # List appointments
POST   /api/appointments/book          # Book appointment
```

---

## 🐛 Troubleshooting

### "DATABASE_URL not found"
- Ensure `.env` file exists with `DATABASE_URL`
- Check MySQL is running on port 3306

### "NextAuth session is null"
- Clear browser cookies
- Ensure `NEXTAUTH_SECRET` is set (min 32 characters)
- Check `NEXTAUTH_URL=http://localhost:3000`

### Database connection refused
```bash
# Check MySQL status (Windows)
mysql -u root -p -h localhost

# If not running, start MySQL service
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001  # Use different port
```

---

## 📖 Key Features Added

✅ **Lab Services Catalog**
- Create and manage services with pricing
- Track service duration
- Filter active/inactive services

✅ **Enhanced Lab Tests**
- Link tests to services
- Add report URLs
- Store remarks and notes
- Track test status (PENDING → IN_PROGRESS → COMPLETED)

✅ **Improved Booking Flow**
- Service-based test selection
- Automatic pricing from service catalog
- Better patient experience

---

## 🎯 Next Steps

1. **Customize Services** - Log in as Lab and add your services via API
2. **Set Pricing** - Configure test prices and durations
3. **Configure Payment** - Set up SSLCommerz credentials for payments
4. **Invite Users** - Register doctors, patients, and lab staff
5. **Monitor Transactions** - View financial data in Admin dashboard

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review [project documentation](./README.md)
3. Check database logs: `SELECT * FROM user;`

---

## 📝 Notes

- All passwords in seed are `123456` (change in production!)
- Test data includes 3 doctors, 1 lab, 3 patients
- Lab services include: Blood Test, X-Ray, MRI, Thyroid, Liver Function
- Platform runs on Drizzle ORM with MySQL

---

**Happy coding! 🎉**
