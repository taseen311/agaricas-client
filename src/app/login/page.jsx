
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
    Droplets,
    SprayCan,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const roleRoutes = {
    customer: "/dashboard/customer",
    manager: "/dashboard/manager",
    catering_manager: "/dashboard/manager",
    admin: "/dashboard/admin",
};

function getRoleRedirect(role) {
    return roleRoutes[role] || "/";
}

// Small Agaricas mushroom brand mark
function MushroomMark() {
    return (
        <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
        >
            <path
                d="M7 19C8 9 13 5 20 5C27 5 32 9 33 19C33 22 28 23 20 23C12 23 7 22 7 19Z"
                fill="#DF513E"
                stroke="#B73D30"
                strokeWidth="1.5"
            />
            <ellipse cx="14" cy="14" rx="2.2" ry="1.7" fill="#FFF2D9" />
            <ellipse cx="22" cy="10" rx="2.5" ry="1.8" fill="#FFF2D9" />
            <ellipse cx="28" cy="16" rx="2" ry="1.5" fill="#FFF2D9" />
            <path
                d="M16 22C16 26 13 30 14 33C15 36 25 36 26 33C27 30 24 26 24 22"
                fill="#F0DFBE"
                stroke="#BDA987"
                strokeWidth="1.5"
            />
            <circle cx="17" cy="27" r="1" fill="#292820" />
            <circle cx="23" cy="27" r="1" fill="#292820" />
            <path
                d="M18 30Q20 32 22 30"
                stroke="#292820"
                strokeWidth="1.2"
                strokeLinecap="round"
            />
        </svg>
    );
}

// Main mushroom illustration
function Mushroom({ happy = false, className = "" }) {
    return (
        <svg
            viewBox="0 0 340 330"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            <ellipse cx="170" cy="299" rx="105" ry="16" fill="#443B2C" opacity=".12" />

            <path
                d="M137 165 C139 207 112 248 119 279 C124 302 216 302 221 279 C228 248 201 207 203 165 Z"
                fill="#F0DFBE"
                stroke="#BDA987"
                strokeWidth="3"
            />

            <path
                d="M147 197 C151 229 133 262 142 283"
                stroke="#D3B995"
                strokeWidth="4"
                strokeLinecap="round"
                opacity=".6"
            />

            <path
                d="M192 202 C187 235 207 260 196 284"
                stroke="#D3B995"
                strokeWidth="4"
                strokeLinecap="round"
                opacity=".6"
            />

            <path
                d="M39 160 C44 85 96 35 169 31 C242 35 296 85 301 160 C302 178 269 188 170 188 C71 188 38 178 39 160Z"
                fill="#DF513E"
                stroke="#B73D30"
                strokeWidth="4"
            />

            <path
                d="M74 113 C91 78 122 59 154 55"
                stroke="#F68C70"
                strokeWidth="10"
                strokeLinecap="round"
                opacity=".7"
            />

            <ellipse cx="108" cy="111" rx="16" ry="12" fill="#FFF2D9" />
            <ellipse cx="183" cy="79" rx="19" ry="14" fill="#FFF2D9" />
            <ellipse cx="245" cy="119" rx="15" ry="11" fill="#FFF2D9" />
            <ellipse cx="167" cy="144" rx="12" ry="8" fill="#FFF2D9" />
            <ellipse cx="65" cy="151" rx="8" ry="6" fill="#FFF2D9" />

            <path
                d="M41 160 C91 177 249 177 299 160"
                stroke="#A9362B"
                strokeWidth="5"
            />

            <ellipse cx="151" cy="208" rx="5" ry="7" fill="#292820" />
            <ellipse cx="190" cy="208" rx="5" ry="7" fill="#292820" />

            <motion.path
                d={happy ? "M155 222 Q170 244 186 222" : "M157 233 Q170 220 183 233"}
                stroke="#292820"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={false}
                animate={{
                    d: happy
                        ? "M155 222 Q170 244 186 222"
                        : "M157 233 Q170 220 183 233",
                }}
                transition={{ duration: 0.4 }}
            />

            <motion.g
                initial={false}
                animate={{ opacity: happy ? 1 : 0.5 }}
                transition={{ duration: 0.4 }}
            >
                <ellipse cx="133" cy="223" rx="10" ry="5" fill="#EFA18A" />
                <ellipse cx="207" cy="223" rx="10" ry="5" fill="#EFA18A" />
            </motion.g>

            {!happy && (
                <path
                    d="M213 207 Q221 219 213 227 Q205 219 213 207Z"
                    fill="#73B9D4"
                />
            )}

            {happy && (
                <>
                    <path d="M28 75 Q20 89 28 94 Q36 89 28 75Z" fill="#73B9D4" />
                    <path d="M314 93 Q306 107 314 112 Q322 107 314 93Z" fill="#73B9D4" />
                </>
            )}
        </svg>
    );
}

// Original Agaricas spray bottle
function SprayBottle({ isSpraying }) {
    return (
        <motion.div
            animate={
                isSpraying
                    ? { rotate: [-12, -17, -12], x: [0, -4, 0] }
                    : { rotate: -12, x: 0 }
            }
            transition={
                isSpraying
                    ? { duration: 0.35, repeat: 2 }
                    : { duration: 0.3 }
            }
            className="relative h-24 w-12 rounded-xl border-2 border-[#9eaa92] bg-gradient-to-r from-[#d7dfc8] to-[#f4f1df] shadow-lg"
        >
            <motion.div
                animate={isSpraying ? { y: [0, 2, 0] } : { y: 0 }}
                transition={{ duration: 0.25, repeat: isSpraying ? 2 : 0 }}
                className="absolute -top-3 left-3 h-4 w-6 rounded-t-md bg-[#87977a]"
            />

            <motion.div
                animate={isSpraying ? { y: [0, 4, 0] } : { y: 0 }}
                transition={{ duration: 0.25, repeat: isSpraying ? 2 : 0 }}
                className="absolute -left-2 top-4 h-4 w-5 origin-right rounded-l-md bg-[#87977a]"
            />

            <div className="absolute inset-x-1 top-9 rounded-md bg-[#df513e] py-2 text-center text-[7px] font-black text-white">
                AGARICAS
            </div>

            <div className="absolute bottom-2 left-0 right-0 text-center text-[8px] font-bold text-[#66725d]">
                WATER
            </div>

            <div className="absolute -left-4 top-1 h-2 w-5 rounded-l-full bg-[#87977a]" />
        </motion.div>
    );
}

function GoogleIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
        </svg>
    );
}

function LoginExperience() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const requestedNext = searchParams.get("next");
    const next =
        requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
            ? requestedNext
            : "/";

    const initialMode =
        searchParams.get("mode") === "signup" ? "signup" : "signin";

    const [hasSprayed, setHasSprayed] = useState(false);
    const [isSpraying, setIsSpraying] = useState(false);
    const [mode, setMode] = useState(initialMode);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const updateField = (field, value) => {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setError("");
    };

    const startSpraying = () => {
        if (isSpraying || hasSprayed) return;
        setIsSpraying(true);
    };

    const finishSpraying = () => {
        setIsSpraying(false);
        setHasSprayed(true);
    };

    // Email login and signup with role-based redirect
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
                    authError.message ||
                    "Something went wrong. Please try again."
                );
                return;
            }

            const { data: sessionData, error: sessionError } =
                await authClient.getSession();

            if (sessionError || !sessionData?.user) {
                setError(
                    "Login successful, but session could not be loaded. Please try again."
                );
                return;
            }

            const destination =
                next !== "/"
                    ? next
                    : getRoleRedirect(sessionData.user.role);

            router.replace(destination);
            router.refresh();
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    // Google OAuth redirects through the callback page
    async function handleGoogleSignIn() {
        setError("");
        setSubmitting(true);

        try {
            const callbackURL =
                next !== "/"
                    ? `/auth/callback?next=${encodeURIComponent(next)}`
                    : "/auth/callback";

            const { error: authError } =
                await authClient.signIn.social({
                    provider: "google",
                    callbackURL,
                });

            if (authError) {
                setError(authError.message || "Google sign-in failed.");
                setSubmitting(false);
            }
        } catch {
            setError("Google sign-in failed. Please try again.");
            setSubmitting(false);
        }
    }

    const inputStyles =
        "w-full bg-transparent text-sm outline-none placeholder:text-[#a9a497]";

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#fbf8f1] px-5 pb-12 pt-28 text-[#292820] sm:px-8 sm:pt-32">
            <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#f4dfc4]/40 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#e7e9d8]/60 blur-3xl" />

            <div className="relative z-10 mx-auto w-full max-w-6xl">
                <Link
                    href="/"
                    className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#817e73] transition hover:text-[#df513e]"
                >
                    <ArrowLeft size={16} />
                    Back to home
                </Link>

                <div className="grid min-h-[680px] items-center gap-4 lg:grid-cols-2">
                    {/* Mushroom side */}
                    <section className="relative flex min-h-[580px] flex-col items-center justify-center px-2 py-8 text-center">
                        <div className="relative z-10">
                            <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.35em] text-[#df513e]">
                                <MushroomMark />
                                AGARICAS CLOUD KITCHEN
                            </p>

                            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                                A little care
                                <br />
                                <span className="text-[#df513e]">
                                    makes things grow.
                                </span>
                            </h1>

                            <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#817e73]">
                                Before you enter, lets give our little
                                mushroom some water.
                            </p>

                            <div className="relative mx-auto mt-5 flex min-h-[300px] max-w-[470px] items-center justify-center">
                                <motion.div
                                    animate={
                                        isSpraying
                                            ? {
                                                rotate: [0, -3, 3, -2, 0],
                                                scale: [1, 1.04, 1],
                                            }
                                            : { y: [0, -8, 0] }
                                    }
                                    transition={
                                        isSpraying
                                            ? { duration: 0.8 }
                                            : {
                                                duration: 3,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }
                                    }
                                    className="relative z-10"
                                >
                                    <Mushroom
                                        happy={hasSprayed}
                                        className="w-60 sm:w-72"
                                    />
                                </motion.div>

                                <div className="absolute bottom-8 right-0 z-20 sm:right-2">
                                    <SprayBottle isSpraying={isSpraying} />
                                </div>

                                {isSpraying && (
                                    <div
                                        onAnimationEnd={finishSpraying}
                                        className="spray-mist pointer-events-none absolute left-[12%] top-[27%] z-30 h-28 w-64"
                                    />
                                )}

                                {isSpraying && (
                                    <div className="pointer-events-none absolute left-[20%] top-[32%] z-30">
                                        {Array.from({ length: 10 }).map((_, index) => (
                                            <motion.span
                                                key={index}
                                                initial={{
                                                    opacity: 0,
                                                    x: 35,
                                                    y: (index - 4) * 7,
                                                }}
                                                animate={{
                                                    opacity: [0, 1, 0],
                                                    x: -35 - (index % 4) * 12,
                                                    y: (index - 4) * 12,
                                                }}
                                                transition={{
                                                    duration: 0.8,
                                                    delay: index * 0.06,
                                                    repeat: 1,
                                                }}
                                                className="absolute h-2 w-2 rounded-full bg-sky-400"
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                            <motion.p
                                key={hasSprayed ? "happy" : isSpraying ? "spraying" : "sad"}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-1 text-sm font-semibold text-[#817e73]"
                            >
                                {hasSprayed
                                    ? "Our little mushroom is happy now!"
                                    : isSpraying
                                        ? "A little water goes a long way..."
                                        : "Ready to help it grow?"}
                            </motion.p>

                            {!hasSprayed && (
                                <motion.button
                                    type="button"
                                    onClick={startSpraying}
                                    disabled={isSpraying}
                                    whileHover={!isSpraying ? { y: -3 } : {}}
                                    whileTap={{ scale: 0.96 }}
                                    className="group mt-5 inline-flex items-center gap-3 rounded-full bg-[#df513e] px-8 py-4 font-bold text-white shadow-xl shadow-[#df513e]/20 transition hover:bg-[#c94332] disabled:cursor-wait disabled:opacity-70"
                                >
                                    <Droplets
                                        size={19}
                                        className="transition group-hover:scale-125"
                                    />
                                    {isSpraying
                                        ? "Spraying..."
                                        : "Spray the mushroom to grow"}
                                </motion.button>
                            )}

                            {hasSprayed && (
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="mt-5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#7f8e70]"
                                >
                                    <MushroomMark />
                                    A fresh experience awaits
                                </motion.p>
                            )}
                        </div>
                    </section>

                    {/* Form side */}
                    <section className="relative flex min-h-[580px] items-center justify-center px-2 py-8 sm:px-6">
                        {hasSprayed && (
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    scale: 0.78,
                                    filter: "blur(10px)",
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    filter: "blur(0px)",
                                }}
                                transition={{
                                    duration: 0.85,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className="w-full max-w-md"
                            >
                                <div className="mb-7 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-[#df513e]">
                                        <MushroomMark />
                                        AGARICAS
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setHasSprayed(false);
                                            setError("");
                                        }}
                                        className="text-xs font-semibold text-[#817e73] transition hover:text-[#df513e]"
                                    >
                                        <SprayCan size={15} className="mr-1 inline" />
                                        Again
                                    </button>
                                </div>

                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                                    {mode === "signin"
                                        ? "WELCOME BACK"
                                        : "JOIN OUR COMMUNITY"}
                                </p>

                                <h2 className="mt-3 text-3xl font-black leading-tight">
                                    {mode === "signin"
                                        ? "Sign in to your account."
                                        : "Create your account."}
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-[#817e73]">
                                    {mode === "signin"
                                        ? "Manage your bookings and pick up where you left off."
                                        : "Save your event details and book catering in minutes."}
                                </p>

                                <div className="mt-6 flex rounded-full border border-[#eee7dc] bg-[#f6f3eb] p-1">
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
                                            <label className="text-sm font-bold">
                                                Password
                                            </label>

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
                                            switchMode(
                                                mode === "signin" ? "signup" : "signin"
                                            )
                                        }
                                        className="font-bold text-[#df513e] hover:underline"
                                    >
                                        {mode === "signin" ? "Create one" : "Sign in"}
                                    </button>
                                </p>
                            </motion.div>
                        )}
                    </section>
                </div>
            </div>

            <style jsx>{`
                .spray-mist {
                    background:
                        radial-gradient(
                            circle at 30% 50%,
                            rgba(255, 255, 255, 0.9),
                            transparent 35%
                        ),
                        radial-gradient(
                            circle at 65% 40%,
                            rgba(139, 202, 225, 0.65),
                            transparent 45%
                        );
                    filter: blur(5px);
                    animation: sprayMist 1.15s ease-out forwards;
                }

                @keyframes sprayMist {
                    0% {
                        opacity: 0;
                        transform: translate(15%, 10%) scale(0.25);
                    }

                    35% {
                        opacity: 1;
                    }

                    100% {
                        opacity: 0;
                        transform: translate(-50%, -15%) scale(1.8);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .spray-mist {
                        animation-duration: 0.2s;
                    }
                }
            `}</style>
        </main>
    );
}

export default function LoginPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#fbf8f1] text-sm text-[#817e73]">
                    Loading...
                </div>
            }
        >
            <LoginExperience />
        </Suspense>
    );
}

