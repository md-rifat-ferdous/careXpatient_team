import DashboardLayout from "@/components/shared/DashboardLayout";

export default function PatientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardLayout title="Patient Portal">
            {children}
        </DashboardLayout>
    );
}
