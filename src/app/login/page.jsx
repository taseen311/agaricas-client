
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
    ArrowLeft,
    ArrowUpRight,
    Lock,
    Mail,
    User,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

function GoogleIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]">
            <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
                fill="#FBBC05"
                d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
            />
            <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
        </svg>
    );
}

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const next = searchParams.get("next") || "/";

    const [mode, setMode] = useState("signin");
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const updateField = (field, value) => {
        setForm((current) => ({ ...current, [field]: value }));
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setError("");
    };

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSubmitting(true);

        try {
            const { error: authError } =
                mode === "signin"
                    ? await authClient.signIn.email({
                        email: form.email,
                        password: form.password,
                        rememberMe: true,
                    })
                    : await authClient.signUp.email({
                        name: form.name,
                        email: form.email,
                        password: form.password,
                    });

            if (authError) {
                setError(
                    authError.message || "Something went wrong. Please try again."
                );
                return;
            }

            router.push(next);
            router.refresh();
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    async function handleGoogleSignIn() {
        setError("");
        setSubmitting(true);

        const { error: authError } = await authClient.signIn.social({
            provider: "google",
            callbackURL: next,
        });

        if (authError) {
            setError(authError.message || "Google sign-in failed.");
            setSubmitting(false);
        }
        // On success the browser is redirected to Google, then back to `next`.
    }

    const inputStyles =
        "w-full bg-transparent text-sm outline-none placeholder:text-[#a9a497]";

    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-xl shadow-[#292820]/5 sm:p-9"
        >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                {mode === "signin" ? "WELCOME BACK" : "JOIN US"}
            </p>

            <h1 className="mt-3 text-3xl font-black leading-tight">
                {mode === "signin"
                    ? "Sign in to your account."
                    : "Create your account."}
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#817e73]">
                {mode === "signin"
                    ? "Manage your bookings and pick up where you left off."
                    : "Save your event details and book catering in minutes."}
            </p>

            {/* Mode toggle */}
            <div className="mt-6 flex rounded-full border border-[#eee7dc] bg-[#fbf8f1] p-1">
                <button
                    type="button"
                    onClick={() => switchMode("signin")}
                    aria-pressed={mode === "signin"}
                    className={`flex-1 rounded-full py-2.5 text-sm font-bold transition-all ${mode === "signin"
                        ? "bg-[#292820] text-white shadow"
                        : "text-[#817e73] hover:text-[#292820]"
                        }`}
                >
                    Sign in
                </button>

                <button
                    type="button"
                    onClick={() => switchMode("signup")}
                    aria-pressed={mode === "signup"}
                    className={`flex-1 rounded-full py-2.5 text-sm font-bold transition-all ${mode === "signup"
                        ? "bg-[#292820] text-white shadow"
                        : "text-[#817e73] hover:text-[#292820]"
                        }`}
                >
                    Create account
                </button>
            </div>

            {error && (
                <div
                    role="alert"
                    className="mt-5 rounded-xl border border-[#df513e]/20 bg-[#df513e]/5 px-4 py-3 text-sm font-semibold text-[#c94332]"
                >
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {mode === "signup" && (
                    <div>
                        <label className="mb-2 block text-sm font-bold">
                            Full name
                        </label>
                        <div className="flex items-center gap-3 rounded-xl border border-[#eee7dc] px-4 transition-colors focus-within:border-[#df513e]">
                            <User size={17} className="shrink-0 text-[#817e73]" />
                            <input
                                required
                                value={form.name}
                                onChange={(event) =>
                                    updateField("name", event.target.value)
                                }
                                placeholder="Your full name"
                                autoComplete="name"
                                className={inputStyles}
                            />
                        </div>
                    </div>
                )}

                <div>
                    <label className="mb-2 block text-sm font-bold">
                        Email address
                    </label>
                    <div className="flex items-center gap-3 rounded-xl border border-[#eee7dc] px-4 transition-colors focus-within:border-[#df513e]">
                        <Mail size={17} className="shrink-0 text-[#817e73]" />
                        <input
                            required
                            type="email"
                            value={form.email}
                            onChange={(event) =>
                                updateField("email", event.target.value)
                            }
                            placeholder="you@example.com"
                            autoComplete="email"
                            className={inputStyles}
                        />
                    </div>
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label className="text-sm font-bold">Password</label>

                        {mode === "signup" && (
                            <span className="text-xs text-[#817e73]">
                                Min. 8 characters
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-3 rounded-xl border border-[#eee7dc] px-4 transition-colors focus-within:border-[#df513e]">
                        <Lock size={17} className="shrink-0 text-[#817e73]" />
                        <input
                            required
                            type="password"
                            minLength={8}
                            value={form.password}
                            onChange={(event) =>
                                updateField("password", event.target.value)
                            }
                            placeholder="••••••••"
                            autoComplete={
                                mode === "signin"
                                    ? "current-password"
                                    : "new-password"
                            }
                            className={inputStyles}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#df513e] px-6 py-4 font-bold text-white shadow-lg shadow-[#df513e]/20 transition-all hover:-translate-y-1 hover:bg-[#c94332] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                    {submitting
                        ? "Please wait..."
                        : mode === "signin"
                            ? "Sign in"
                            : "Create account"}
                    <ArrowUpRight size={18} />
                </button>
            </form>

            <div className="my-6 flex items-center gap-4">
                <span className="h-px flex-1 bg-[#eee7dc]" />
                <span className="text-xs font-bold tracking-widest text-[#817e73]">
                    OR
                </span>
                <span className="h-px flex-1 bg-[#eee7dc]" />
            </div>

            <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={submitting}
                className="flex w-full items-center justify-center gap-3 rounded-full border border-[#eee7dc] bg-white px-6 py-4 text-sm font-bold text-[#292820] transition-all hover:border-[#df513e] hover:text-[#df513e] disabled:cursor-not-allowed disabled:opacity-60"
            >
                <GoogleIcon />
                Continue with Google
            </button>

            <p className="mt-6 text-center text-sm text-[#817e73]">
                {mode === "signin"
                    ? "Don't have an account? "
                    : "Already have an account? "}
                <button
                    type="button"
                    onClick={() =>
                        switchMode(mode === "signin" ? "signup" : "signin")
                    }
                    className="font-bold text-[#df513e] hover:underline"
                >
                    {mode === "signin" ? "Create one" : "Sign in"}
                </button>
            </p>

            <Link
                href="/"
                className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-[#817e73] transition-colors hover:text-[#df513e]"
            >
                <ArrowLeft size={14} />
                Back to home
            </Link>
        </motion.div>
    );
}

export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#fbf8f1] px-5 pb-16 pt-32 text-[#292820]">
            <div className="w-full max-w-md">
                <Suspense
                    fallback={
                        <div className="flex min-h-[40vh] items-center justify-center text-sm text-[#817e73]">
                            Loading...
                        </div>
                    }
                >
                    <LoginForm />
                </Suspense>
            </div>
        </main>
    );
}
