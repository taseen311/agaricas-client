"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import TransactionsPanel from "@/components/transactions-panel";

export default function CustomerPaymentsPage() {
    const router = useRouter();
    const { data: auth, isPending } = authClient.useSession();
    const user = auth?.user;

    useEffect(() => {
        if (isPending) return;
        if (!user) {
            router.replace("/login?next=/dashboard/customer/payments");
        }
    }, [isPending, user, router]);

    if (isPending || !user) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
            </main>
        );
    }

    return (
        <TransactionsPanel
            endpoint="/api/payments/my"
            title="Payment History"
            subtitle="Review all your completed, pending, and failed booking payments."
            backHref="/dashboard/customer"
            backLabel="Back to My Dashboard"
            isCustomer
        />
    );
}
