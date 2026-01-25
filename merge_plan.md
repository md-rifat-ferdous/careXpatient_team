# Merge Plan for CareXPatient Editions

## Overview
We have two editions of the CareXPatient application:
1. **Edition 1**: `e:/Ish's Addition/CareXPatient` (current working directory)
   - Uses Prisma schema
   - Basic lab test booking without service catalog

2. **Edition 2**: `E:\careXpatient\app`
   - Uses Drizzle ORM with migration files
   - Advanced lab services with catalog (labServices table)
   - Additional scripts and debugging tools

## Proposed Merge Strategy

### Database Schema Changes
**File to modify**: `src/db/schema.ts`
- Add the `labServices` table from Edition 2
- Add `serviceId` field to `labTests` table
- Update relations to include lab services
- Add `reportUrl` and `remarks` fields to `labTests` (from Edition 2)

### Package.json Updates
**File to modify**: `package.json`
- Add Drizzle scripts: `"db:generate": "drizzle-kit generate"`, `"db:push": "drizzle-kit push"`
- Add Drizzle config file

### API Routes Updates
**Files to modify**:
- `src/app/api/lab/tests/route.ts` - Update to use service catalog
- `src/app/api/lab/tests/create/route.ts` - Update for service-based booking
- Add `src/app/api/lab-tests/` routes from Edition 2 if needed

### Database Configuration
**Files to modify**:
- Replace `prisma/` with `drizzle/` migration system
- Update `src/db/index.ts` to use Drizzle config
- Update seed script to include lab services

### Additional Features from Edition 2
- Add `scripts/` directory with debugging tools
- Add `src/types/` directory if needed
- Update lab booking flow to use service catalog

## Files That Will Be Created/Modified

1. **src/db/schema.ts** - Add labServices table and update labTests
2. **package.json** - Add Drizzle scripts
3. **drizzle.config.ts** - New Drizzle configuration
4. **src/db/seed.ts** - Update to seed lab services
5. **src/app/api/lab/tests/create/route.ts** - Update for service catalog
6. **src/app/lab/new-test/page.tsx** - Update UI for service selection

## Migration Steps
1. Backup current database
2. Update schema with new tables
3. Run Drizzle migrations
4. Update API routes
5. Test lab booking functionality
6. Update frontend components

Would you like me to proceed with this merge plan? Any specific preferences or changes you'd like to make?
