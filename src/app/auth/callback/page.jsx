
"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { authClient } from "@/lib/auth-client";

const roleRoutes = {
    customer: "/dashboard/customer",
    catering_manager: "/dashboard/manager",
    admin: "/",
};

function getSafeNext(value) {
    if (value?.startsWith("/") && !value.startsWith("//")) {
        return value;
    }

    return null;
}

function CallbackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const requestedNext = searchParams.get("next");
    const { data: session, isPending } = authClient.useSession();

    useEffect(() => {
        if (isPending) return;

        if (!session?.user) {
            router.replace("/login");
            return;
        }

        const safeNext = getSafeNext(requestedNext);
        const destination =
            safeNext || roleRoutes[session.user.role] || "/";

        router.replace(destination);
        router.refresh();
    }, [isPending, session, requestedNext, router]);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#fbf8f1] px-5">
            <div className="text-center">
                <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#eee7dc] border-t-[#df513e]" />

                <h1 className="text-xl font-black text-[#292820]">
                    Almost there!
                </h1>

                <p className="mt-2 text-sm text-[#817e73]">
                    Preparing your Agaricas experience...
                </p>
            </div>
        </main>
    );
}

export default function AuthCallbackPage() {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-[#fbf8f1] text-sm text-[#817e73]">
                    Loading...
                </main>
            }
        >
            <CallbackContent />
        </Suspense>
    );
}
