"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import TransactionsPanel from "@/components/transactions-panel";

export default function ManagerPaymentsPage() {
    const router = useRouter();
    const { data: auth, isPending } = authClient.useSession();
    const user = auth?.user;

    useEffect(() => {
        if (isPending) return;
        if (!user) {
            router.replace("/login?next=/dashboard/manager/payments");
            return;
        }
        if (!["admin", "manager", "catering_manager"].includes(user.role)) {
            router.replace("/unauthorized");
        }
    }, [isPending, user, router]);

    if (
        isPending ||
        !user ||
        !["admin", "manager", "catering_manager"].includes(user.role)
    ) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
            </main>
        );
    }

    return (
        <TransactionsPanel
            endpoint="/api/payments"
            title="Payment & Revenue Overview"
            subtitle="Track received revenue, pending payments, and SSLCOMMERZ transaction details."
            backHref="/dashboard/manager"
            backLabel="Back to Manager Dashboard"
        />
    );
}
