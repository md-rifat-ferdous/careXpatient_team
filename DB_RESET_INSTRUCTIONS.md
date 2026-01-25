# 🔧 Database Migration Fix

The issue: Drizzle is trying to drop `serviceId` because the database state doesn't match our schema definition.

## ✅ Solution: Fresh Database

### Step 1: Drop and Recreate Database

```bash
# From MySQL console or tools like DBeaver/MySQL Workbench:
DROP DATABASE carexpatient;
CREATE DATABASE carexpatient;
```

Or via command line:
```bash
mysql -u root -p -e "DROP DATABASE carexpatient; CREATE DATABASE carexpatient;"
```

### Step 2: Now run the schema push

```bash
npm run db:push
```

This time it should create all tables fresh with the correct schema, including:
- ✅ `labServices` table
- ✅ `labTests` with `serviceId`, `reportUrl`, `remarks`
- ✅ All other tables

### Step 3: Seed the database

```bash
npm run db:seed
```

This will populate test data including the 5 lab services.

### Step 4: Start development

```bash
npm run dev
```

---

## ⚠️ Important Notes

- This will **DELETE ALL DATA** in your database
- Only do this for local development (not production!)
- You can always re-run the seed to get fresh test data
- The test credentials will work after seeding:
  - Lab: `lab@carex.com` / `123456`
  - Patient: `patient@carex.com` / `123456`

---

## Why This Happened

The project was originally using Prisma ORM, then switched to Drizzle. The database still had Prisma's structure, which didn't match Drizzle's expectations. A fresh start ensures everything is in sync.

