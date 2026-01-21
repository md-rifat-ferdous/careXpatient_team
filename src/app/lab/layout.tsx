import DashboardLayout from "@/components/shared/DashboardLayout";

export default function LabLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardLayout title="Lab Portal">
            {children}
        </DashboardLayout>
    );
}
