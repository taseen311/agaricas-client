"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import TransactionsPanel from "@/components/transactions-panel";

export default function AdminTransactionsPage() {
    const router = useRouter();
    const { data: auth, isPending } = authClient.useSession();
    const user = auth?.user;

    useEffect(() => {
        if (isPending) return;
        if (!user) {
            router.replace("/login?next=/dashboard/admin/transactions");
            return;
        }
        if (user.role !== "admin") {
            router.replace("/unauthorized");
        }
    }, [isPending, user, router]);

    if (isPending || !user || user.role !== "admin") {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
            </main>
        );
    }

    return (
        <TransactionsPanel
            endpoint="/api/payments"
            title="Manage Transactions"
            subtitle="Monitor all platform payment records, statuses, and total revenue."
            backHref="/dashboard/admin"
            backLabel="Back to Admin Dashboard"
        />
    );
}
