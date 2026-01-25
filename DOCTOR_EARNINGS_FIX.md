# Doctor Earnings Issue - Root Cause & Fix

## Problem Identified ✅

The doctor earnings section shows **zero amount** because all transactions have `netPayout = 0`.

### Root Cause

When a doctor registers through `/api/auth/register`, their consultation fees are set to **0**:

```typescript
// OLD CODE - PROBLEMATIC
consultationFee: 0,  // ❌ Default fee is ZERO
```

When appointments are booked, the transaction calculation is:
```
netPayout = fee - (15% commission) - (2.5% gateway fee)
         = 0 - 0 - 0 = 0  // ❌ Always zero!
```

Even if the transaction is marked as `PAID`, the `netPayout` is 0, so earnings show as 0.

---

## Solution Applied ✅

### 1. Fixed New Doctor Registration
**File**: [src/app/api/auth/register/route.ts](src/app/api/auth/register/route.ts#L54-L61)

Updated to use default fees:
```typescript
// NEW CODE - FIXED
consultationFee: 500,  // ✅ Default 500 BDT
videoFee: 750,         // ✅ Default 750 BDT
```

**Impact**: New doctors registering now have proper fees.

### 2. Improved Earnings Calculation
**File**: [src/app/api/doctor/stats/route.ts](src/app/api/doctor/stats/route.ts#L25-L42)

Enhanced today's earnings calculation to:
- Fetch ALL PAID transactions (not just today's via date range)
- Filter for today's transactions in JavaScript (handles timezone properly)
- This is more reliable than database date comparison

### 3. Created Admin Fix Endpoint
**File**: [src/app/api/admin/fix-fees/route.ts](src/app/api/admin/fix-fees/route.ts)

POST endpoint that:
- Updates all doctor profiles with `consultationFee = 0` to `consultationFee = 500`
- Sets all `videoFee = 750`
- Admin-only access

---

## How to Fix Existing Doctor Profiles

### Option A: Use the Admin Endpoint (Easiest)

1. Login as admin
2. Make a POST request to `/api/admin/fix-fees`

```bash
curl -X POST http://localhost:3000/api/admin/fix-fees
```

Or use Postman to POST to the endpoint (you must be logged in as admin).

### Option B: Manual Database Update

Run this SQL command directly on your MySQL database:

```sql
UPDATE doctor_profile 
SET consultationFee = 500, videoFee = 750 
WHERE consultationFee = 0;
```

### Option C: Individual Doctor Update

Each doctor can edit their own fees in their profile settings (if you have a profile edit page):
- Update consultation fee to desired amount (e.g., 500-1500 BDT)
- Update video consultation fee (e.g., 750-2000 BDT)

---

## Verification Checklist

After applying the fix:

1. ✅ Check a doctor's profile has non-zero `consultationFee`
2. ✅ Make a test appointment (with proper fee)
3. ✅ Complete a payment transaction
4. ✅ Verify transaction has non-zero `netPayout`
5. ✅ Refresh doctor dashboard
6. ✅ Earnings should show: `netPayout = fee - 15% - 2.5%`

### Example Calculation:

**If consultation fee = 500 BDT:**
- Platform commission (15%) = 75 BDT
- Gateway fee (2.5%) = 12.5 BDT
- **Net payout = 500 - 75 - 12.5 = 412.5 BDT** ✅

---

## Files Modified

| File | Change | Purpose |
|------|--------|---------|
| [src/app/api/auth/register/route.ts](src/app/api/auth/register/route.ts#L54-L61) | Set default fees (500/750) | New doctors have proper fees |
| [src/app/api/doctor/stats/route.ts](src/app/api/doctor/stats/route.ts#L25-L42) | Improved earnings calculation | More reliable date filtering |
| [src/app/api/admin/fix-fees/route.ts](src/app/api/admin/fix-fees/route.ts) | NEW endpoint | Admin can fix existing doctors |

---

## Testing the Fix

After fixing doctor fees, earnings should work like this:

1. **New Transaction**: Patient books appointment
   - ✅ Consultation fee = 500 (or doctor's set amount)
   - ✅ netPayout calculated = 500 - 75 - 12.5 = 412.5

2. **Payment Complete**: Gateway callback received
   - ✅ Transaction status → PAID
   - ✅ Doctor's pendingBalance += 412.5
   - ✅ Doctor's totalEarnings += 412.5

3. **Dashboard Refresh**: Doctor views dashboard
   - ✅ Today's Earnings: Shows all PAID transactions from today
   - ✅ Pending Balance: Shows current pending amount
   - ✅ Total Earnings: Shows cumulative earnings

---

## Common Issues & Solutions

### Issue: Still showing zero earnings after fix

**Possible causes:**
1. Doctor fees are still 0 in database
   - **Fix**: Run the admin endpoint or manual SQL update

2. Transactions have status != "PAID"
   - **Fix**: Check payment callback is working properly
   - View transaction status in database

3. Transactions have netPayout = 0 (old transactions)
   - **Fix**: Re-create test transaction with new fees
   - Old transactions won't recalculate automatically

### Issue: Only some doctors showing earnings

**Possible cause**: Only some doctors had their fees updated
- **Fix**: Run admin fix endpoint to update ALL doctors with 0 fees

### Issue: Earnings appear but don't update in real-time

**Expected behavior**: Dashboard updates every 30 seconds (hardcoded in frontend)
- To update manually, click the refresh button on doctor dashboard
- Or wait 30 seconds for auto-refresh

---

## Prevention for Future

Going forward:
- ✅ New doctors register with default fees (500/750)
- ✅ Doctors can update fees in profile settings
- ✅ Earnings calculation uses only PAID transactions
- ✅ Date filtering is timezone-aware

No more zero earnings! 🎉
