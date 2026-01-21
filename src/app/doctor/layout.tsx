import DashboardLayout from "@/components/shared/DashboardLayout";

export default function DoctorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardLayout title="Doctor Portal">
            {children}
        </DashboardLayout>
    );
}
