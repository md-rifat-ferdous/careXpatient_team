---
description: how to run the careXpatient application locally
---

To run the application on your local machine, follow these steps:

### 1. Prerequisites
Ensure you have **MySQL** or **MariaDB** running on your system.
Verify your `.env` file has the correct `DATABASE_URL`. It should look like this:
`DATABASE_URL="mysql://root:@127.0.0.1:3306/carexpatient"`

### 2. Install Dependencies
Run this in your terminal to ensure all Drizzle and UI dependencies are present:
```powershell
npm install
```

### 3. Setup Database (Drizzle)
Since we have migrated to Drizzle, use the custom migration runner to sync the schema and the seed script to populate data:

// turbo
```powershell
npx tsx src/db/migrate.ts
```

// turbo
```powershell
npx tsx src/db/seed.ts
```

### 4. Start Development Server
// turbo
```powershell
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### 5. Login Credentials
Use these verified accounts to explore the dashboards:
- **Admin**: `admin@carex.com` / `123456`
- **Doctor**: `doctor@carex.com` / `123456`
- **Lab**: `lab@carex.com` / `123456`
- **Patient**: `patient@carex.com` / `123456`
