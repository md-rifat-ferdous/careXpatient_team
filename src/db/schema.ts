import {
    mysqlTable,
    varchar,
    text,
    timestamp,
    mysqlEnum,
    double,
    boolean,
    int,
    datetime,
    uniqueIndex,
} from "drizzle-orm/mysql-core";
import { sql, relations } from "drizzle-orm";

// Enums (mapped from Prisma)
export const userRoleValues = ["ADMIN", "DOCTOR", "PATIENT", "LAB"] as const;
export const userRoleEnum = mysqlEnum("role", userRoleValues);

export const genderValues = ["MALE", "FEMALE", "OTHER"] as const;
export const genderEnum = mysqlEnum("gender", genderValues);

export const appointmentStatusValues = ["PENDING", "ACCEPTED", "REJECTED", "CONFIRMED", "COMPLETED", "CANCELLED"] as const;
export const appointmentStatusEnum = mysqlEnum("status", appointmentStatusValues);

export const appointmentTypeValues = ["IN_PERSON", "VIDEO"] as const;
export const appointmentTypeEnum = mysqlEnum("appointmentType", appointmentTypeValues);

export const transactionStatusValues = ["PENDING", "SUCCESS", "FAILED", "REFUNDED", "PAID"] as const;
export const transactionStatusEnum = mysqlEnum("status", transactionStatusValues);

export const paymentMethodValues = ["ONLINE", "CASH"] as const;
export const paymentMethodEnum = mysqlEnum("paymentMethod", paymentMethodValues);
export const paymentStatusEnum = mysqlEnum("status", ["PENDING", "SUCCESS", "FAILED"]);

// Users table (NextAuth compatible)
export const users = mysqlTable("user", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    name: varchar("name", { length: 255 }),
    email: varchar("email", { length: 255 }).unique(),
    emailVerified: timestamp("emailVerified", { mode: "date", fsp: 3 }),
    image: varchar("image", { length: 255 }),
    password: varchar("password", { length: 255 }),
    role: userRoleEnum.default("PATIENT").notNull(),
    phone: varchar("phone", { length: 255 }).unique(),
    createdAt: timestamp("createdAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`),
    updatedAt: timestamp("updatedAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`).onUpdateNow(),
});

// NextAuth: Accounts
export const accounts = mysqlTable("account", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    userId: varchar("userId", { length: 255 }).notNull(),
    type: varchar("type", { length: 255 }).notNull(),
    provider: varchar("provider", { length: 255 }).notNull(),
    providerAccountId: varchar("providerAccountId", { length: 255 }).notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: int("expires_at"),
    token_type: varchar("token_type", { length: 255 }),
    scope: varchar("scope", { length: 255 }),
    id_token: text("id_token"),
    session_state: varchar("session_state", { length: 255 }),
}, (table) => ({
    providerUnique: uniqueIndex("provider_unique").on(table.provider, table.providerAccountId),
}));

// NextAuth: Sessions
export const sessions = mysqlTable("session", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    sessionToken: varchar("sessionToken", { length: 255 }).unique().notNull(),
    userId: varchar("userId", { length: 255 }).notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
});

// Patient Profiles
export const patientProfiles = mysqlTable("patient_profile", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    userId: varchar("userId", { length: 255 }).unique().notNull(),
    gender: genderEnum,
    dateOfBirth: timestamp("dateOfBirth", { mode: "date" }),
    age: int("age"),
    bloodGroup: varchar("bloodGroup", { length: 255 }),
    address: text("address"),
});

// Doctor Profiles
export const doctorProfiles = mysqlTable("doctor_profile", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    userId: varchar("userId", { length: 255 }).unique().notNull(),
    specialties: text("specialties"), // Store as JSON string
    qualifications: text("qualifications"),
    consultationFee: double("consultationFee").default(0).notNull(),
    videoFee: double("videoFee"),
    hospital: varchar("hospital", { length: 255 }),
    location: varchar("location", { length: 255 }),
    bio: text("bio"),
    isVerified: boolean("isVerified").default(false).notNull(),
    pendingBalance: double("pendingBalance").default(0).notNull(),
    totalEarnings: double("totalEarnings").default(0).notNull(),
});

// Lab Profiles
export const labProfiles = mysqlTable("lab_profile", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    userId: varchar("userId", { length: 255 }).unique().notNull(),
    labName: varchar("labName", { length: 255 }).notNull(),
    location: varchar("location", { length: 255 }),
    testTypes: text("testTypes"), // Store as JSON string
    isVerified: boolean("isVerified").default(false).notNull(),
    pendingBalance: double("pendingBalance").default(0).notNull(),
    totalEarnings: double("totalEarnings").default(0).notNull(),
});

// Appointments
export const appointments = mysqlTable("appointment", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    patientId: varchar("patientId", { length: 255 }).notNull(),
    doctorId: varchar("doctorId", { length: 255 }).notNull(),
    appointmentDate: timestamp("appointmentDate", { mode: "date" }).notNull(),
    appointmentType: appointmentTypeEnum.notNull(),
    symptoms: text("symptoms"),
    reason: text("reason"), // Rejection or cancellation reason
    status: appointmentStatusEnum.default("PENDING").notNull(),
    createdAt: timestamp("createdAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`),
    updatedAt: timestamp("updatedAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`).onUpdateNow(),
});

// Transactions
export const transactions = mysqlTable("transaction", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    type: varchar("type", { length: 255 }).notNull(),
    bookingId: varchar("bookingId", { length: 255 }).unique(),
    patientId: varchar("patientId", { length: 255 }).notNull(),
    providerId: varchar("providerId", { length: 255 }),
    amount: double("amount").notNull(),
    platformCommission: double("platformCommission").notNull(),
    gatewayFee: double("gatewayFee").notNull(),
    netPayout: double("netPayout").notNull(),
    status: transactionStatusEnum.default("PENDING").notNull(),
    paymentMethod: paymentMethodEnum.default("ONLINE").notNull(),
    transactionId: varchar("transactionId", { length: 255 }), // SSLCommerz val_id
    createdAt: timestamp("createdAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`),
});

// Lab Services
export const labServices = mysqlTable("lab_service", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    labId: varchar("labId", { length: 255 }).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    price: double("price").notNull(),
    testDuration: int("testDuration"), // in minutes
    isActive: boolean("isActive").default(true).notNull(),
    createdAt: timestamp("createdAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`),
    updatedAt: timestamp("updatedAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`).onUpdateNow(),
});

// Lab Tests
export const labTests = mysqlTable("lab_test", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    patientId: varchar("patientId", { length: 255 }).notNull(),
    labId: varchar("labId", { length: 255 }).notNull(),
    serviceId: varchar("serviceId", { length: 255 }),
    testName: varchar("testName", { length: 255 }).notNull(),
    testDate: datetime("testDate", { mode: "date" }).notNull(),
    status: varchar("status", { length: 255 }).default("PENDING").notNull(),
    result: text("result"),
    reportUrl: varchar("reportUrl", { length: 500 }),
    remarks: text("remarks"),
    price: double("price").notNull(),
    createdAt: timestamp("createdAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`),
    updatedAt: timestamp("updatedAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`).onUpdateNow(),
});

// Prescriptions
export const prescriptions = mysqlTable("prescription", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    appointmentId: varchar("appointmentId", { length: 255 }).unique().notNull(),
    patientId: varchar("patientId", { length: 255 }).notNull(),
    doctorId: varchar("doctorId", { length: 255 }).notNull(),
    medicines: text("medicines").notNull(),
    instructions: text("instructions"),
    createdAt: timestamp("createdAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`),
});

// Notifications
export const notifications = mysqlTable("notification", {
    id: varchar("id", { length: 255 }).primaryKey().notNull(),
    userId: varchar("userId", { length: 255 }).notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    message: text("message").notNull(),
    type: varchar("type", { length: 255 }).notNull(),
    isRead: boolean("isRead").default(false).notNull(),
    createdAt: timestamp("createdAt", { mode: "date", fsp: 3 }).default(sql`CURRENT_TIMESTAMP(3)`),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
    patientProfile: one(patientProfiles, { fields: [users.id], references: [patientProfiles.userId] }),
    doctorProfile: one(doctorProfiles, { fields: [users.id], references: [doctorProfiles.userId] }),
    labProfile: one(labProfiles, { fields: [users.id], references: [labProfiles.userId] }),
    appointmentsAsPatient: many(appointments, { relationName: "PatientAppointments" }),
    appointmentsAsDoctor: many(appointments, { relationName: "DoctorAppointments" }),
    transactionsAsPatient: many(transactions, { relationName: "PatientTransactions" }),
    transactionsAsProvider: many(transactions, { relationName: "ProviderTransactions" }),
}));

export const patientProfilesRelations = relations(patientProfiles, ({ one }) => ({
    user: one(users, { fields: [patientProfiles.userId], references: [users.id] }),
}));

export const doctorProfilesRelations = relations(doctorProfiles, ({ one }) => ({
    user: one(users, { fields: [doctorProfiles.userId], references: [users.id] }),
}));

export const labProfilesRelations = relations(labProfiles, ({ one, many }) => ({
    user: one(users, { fields: [labProfiles.userId], references: [users.id] }),
    services: many(labServices),
}));

export const appointmentsRelations = relations(appointments, ({ one }) => ({
    patient: one(users, { fields: [appointments.patientId], references: [users.id], relationName: "PatientAppointments" }),
    doctor: one(users, { fields: [appointments.doctorId], references: [users.id], relationName: "DoctorAppointments" }),
    transaction: one(transactions, { fields: [appointments.id], references: [transactions.bookingId] }),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
    patient: one(users, { fields: [transactions.patientId], references: [users.id], relationName: "PatientTransactions" }),
    provider: one(users, { fields: [transactions.providerId], references: [users.id], relationName: "ProviderTransactions" }),
    appointment: one(appointments, { fields: [transactions.bookingId], references: [appointments.id] }),
}));

export const labServicesRelations = relations(labServices, ({ one, many }) => ({
    lab: one(labProfiles, { fields: [labServices.labId], references: [labProfiles.id] }),
    labTests: many(labTests),
}));

export const labTestsRelations = relations(labTests, ({ one }) => ({
    patient: one(users, { fields: [labTests.patientId], references: [users.id] }),
    lab: one(users, { fields: [labTests.labId], references: [users.id] }),
    service: one(labServices, { fields: [labTests.serviceId], references: [labServices.id] }),
}));
