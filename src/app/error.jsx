"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";

export default function GlobalError({ error, reset }) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#fbf8f1] px-5 pt-28 pb-20 text-[#292820]">
            <div className="mx-auto max-w-xl rounded-[2rem] border border-[#eee7dc] bg-white p-10 text-center shadow-sm sm:p-14">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#df513e]/10 text-[#df513e]">
                    <AlertTriangle size={32} />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-[#df513e]">
                    Something went wrong
                </p>

                <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                    Unexpected error
                </h1>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#817e73]">
                    {error?.message ||
                        "We ran into an unexpected problem while loading this page. Please try again."}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => reset?.()}
                        className="inline-flex items-center gap-2 rounded-full bg-[#df513e] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#df513e]/20 transition hover:-translate-y-0.5 hover:bg-[#c64030]"
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>

                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full border border-[#eee7dc] bg-[#fbf8f1] px-7 py-3.5 text-sm font-bold text-[#292820] transition hover:border-[#df513e] hover:text-[#df513e]"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>
                </div>
            </div>
        </main>
    );
}
