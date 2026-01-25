# Quick Start Guide - Prescription System

## For Doctors

### Viewing Patient Records

1. **Go to Patient Records**
   - Navigate to Doctor Dashboard → Patient Records

2. **Search for Patient**
   - Use the search bar to find patient by name or email
   - Results show patient demographics (age, gender, blood group)
   - "Total Records" shows appointment count

3. **Two Action Buttons per Patient**

   **📁 View Records Button (Blue)**
   - Opens modal showing patient's medical history
   - Two tabs available:
     - **Consultations**: Shows past appointments with prescriptions
     - **Lab Tests**: Shows lab test results and status
   - Each consultation shows:
     - Doctor name and date
     - Original symptoms
     - Prescribed medicines (if any)
     - Special instructions

   **📝 New Prescription Button (Green)**
   - Opens prescription writing interface
   - Pre-filled with latest appointment context
   - Steps:
     1. Add medicines by clicking "+ Add Medicine"
     2. For each medicine, enter:
        - **Medicine Name** (e.g., "Paracetamol")
        - **Dosage** (e.g., "500mg")
        - **Frequency** (select from dropdown: Once daily, Twice daily, etc.)
        - **Duration** (e.g., "7 days")
     3. Add optional instructions (e.g., "Take with food")
     4. Click "Create Prescription"

### Requirements for Creating Prescriptions
- Appointment must be COMPLETED status
- Only write prescriptions for your own appointments
- Cannot create duplicate prescriptions for same appointment
- At least one medicine required

---

## For Patients

### Viewing Your Prescriptions

1. **Go to Prescriptions Section**
   - Patient Dashboard → Prescriptions
   - Shows all prescriptions from your doctors

2. **Prescription Information**
   - Doctor name with verification badge
   - Date of prescription
   - Status: Active or Archived
   - "View Details" button for full information

3. **Prescription Details**
   - Symptoms from the consultation
   - All prescribed medicines with:
     - Medicine name
     - Dosage amount
     - Frequency (how often to take)
     - Duration (how long to take for)
   - Special instructions from doctor

---

### Viewing Medical History

1. **Go to Reports & History**
   - Patient Dashboard → Reports & History
   - Three tabs available:
     - **All**: Shows both lab tests and consultations
     - **Lab Tests**: Only lab test results
     - **Consultations**: Only consultation records with prescriptions

2. **Consultations Tab**
   - Shows completed appointments with doctors
   - For each consultation:
     - Doctor name and appointment date/time
     - Original symptoms you reported
     - **Prescription Section** (if issued):
       - All medicines prescribed
       - Full prescription details
       - Doctor's special instructions

3. **Lab Tests Tab**
   - Shows test status with progress bar
   - Download report when available
   - Cancel pending tests if needed

---

## Data Locations

### Prescriptions Appear In:
1. **Patient Prescriptions Page** (`/patient/prescriptions`)
   - Main prescription archive
   - Search by doctor name or medicine
   - Full details with all medications

2. **Patient Reports Page** (`/patient/reports`)
   - Under "Consultations" tab
   - Shows as part of appointment record
   - Same prescription data linked to consultation

---

## Example Prescription

```
Doctor: Dr. Ahmed Hassan
Date: 15 Nov 2023
Status: Active ✓

Symptoms: Persistent Cough and Fever

PRESCRIPTION:
1. Amoxicillin
   - Dosage: 500mg
   - Frequency: Thrice daily
   - Duration: 10 days

2. Dextromethorphan
   - Dosage: 10mg
   - Frequency: Twice daily
   - Duration: 5 days

Special Instructions:
- Take with food
- Avoid dairy products
- Drink plenty of water
- Complete the full course even if symptoms improve
```

---

## Important Notes

1. **Prescription Linking**
   - Each prescription is linked to a specific appointment
   - Only one prescription per appointment
   - Prescription data syncs across both display locations

2. **Medicines Information**
   - All medicine details stored securely in database
   - Frequency options standardized (Once daily, Twice daily, etc.)
   - Duration flexible (days, weeks, etc.)

3. **Data Security**
   - Doctors can only prescribe for their own appointments
   - Patients can only see their own prescriptions
   - All data encrypted in database

4. **Status Tracking**
   - Prescriptions show as "Active" or "Archived"
   - Doctor verification status displayed
   - Appointment status required (COMPLETED)

---

## Troubleshooting

### "Can't Create Prescription"
- ✓ Is the appointment status "COMPLETED"?
- ✓ Did you select the right patient?
- ✓ Does a prescription already exist for this appointment?

### "No Medicines Show Up"
- ✓ Refresh the page
- ✓ Check if prescription was successfully created
- ✓ Verify you're viewing the correct patient

### "Can't See Doctor's Prescription"
- ✓ Wait a moment and refresh (API sync)
- ✓ Check both "Prescriptions" AND "Reports" sections
- ✓ Verify appointment status is "COMPLETED"

---

## Features Overview

| Feature | Doctor | Patient |
|---------|--------|---------|
| View patient records | ✓ | - |
| View patient medical history | ✓ | - |
| View consultations | ✓ | ✓ |
| View lab tests | ✓ | ✓ |
| Write prescriptions | ✓ | - |
| View prescriptions | ✓ | ✓ |
| Search prescriptions | ✓ | ✓ |
| View medicine details | ✓ | ✓ |
| Add special instructions | ✓ | ✓ (view) |
