import DashboardShell from "@/components/dashboard/dashboardshell";
import {
    UserProvider,
    User,
} from "@/components/dashboard/user-context";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user: User = {
      avatar : null,
        id: "user-001",
        email: "student@mizan.dz",

        // Simulate a new/incomplete account
        fullName: "بلبشير شمس الدين",
        birthDate: null,
        wilaya: null,
        baladia: null,
        specialty: null,
        studentType: null,

        profileCompleted: false,
    };

    return (
        <UserProvider initialUser={user}>
            <DashboardShell>
                {children}
            </DashboardShell>
        </UserProvider>
    );
}