
"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import {
    ArrowLeft,
    ArrowUpRight,
    Users,
    CalendarDays,
    CheckCircle2,
    Sparkles,
    Minus,
    Plus,
    Utensils,
} from "lucide-react";

import { fetchPackage, toPackageDetail } from "@/lib/api";

export default function PackageDetailsPage() {
    // useParams() must sit under a Suspense boundary for prerendering
    return (
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-[#fbf8f1] px-5">
                    <div className="text-center">
                        <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-[#eee7dc] border-t-[#df513e]" />
                        <p className="text-sm font-semibold text-[#817e73]">
                            Loading package...
                        </p>
                    </div>
                </main>
            }
        >
            <PackageDetails />
        </Suspense>
    );
}

function PackageDetails() {
    const params = useParams();

    const [selectedPackage, setSelectedPackage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [guests, setGuests] = useState(100);

    // Adjust the guest count once the package range is known.
    // Render-phase adjustment instead of an effect (react-hooks rule).
    const [clampedFor, setClampedFor] = useState(null);
    if (selectedPackage && selectedPackage !== clampedFor) {
        setClampedFor(selectedPackage);
        setGuests(
            Math.min(
                selectedPackage.maxGuests,
                Math.max(selectedPackage.minGuests, guests)
            )
        );
    }

    useEffect(() => {
        const controller = new AbortController();

        async function loadPackage() {
            try {
                setLoading(true);
                setError("");

                const data = await fetchPackage(params.id, controller.signal);

                if (!controller.signal.aborted) {
                    setSelectedPackage(toPackageDetail(data));
                }
            } catch (err) {
                if (err.name === "AbortError") return;

                if (!controller.signal.aborted) {
                    setError(err.message || "Failed to load package");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadPackage();

        return () => controller.abort();
    }, [params.id]);

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#fbf8f1] px-5">
                <div className="text-center">
                    <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-[#eee7dc] border-t-[#df513e]" />
                    <p className="text-sm font-semibold text-[#817e73]">
                        Loading package...
                    </p>
                </div>
            </main>
        );
    }

    if (!selectedPackage) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#fbf8f1] px-5">
                <div className="text-center">
                    <h1 className="text-4xl font-black">
                        Package not found
                    </h1>
                    <p className="mt-3 text-[#817e73]">
                        {error || "This package may no longer be available."}
                    </p>
                    <Link
                        href="/packages"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#df513e] px-6 py-3 font-bold text-white"
                    >
                        <ArrowLeft size={17} />
                        Back to packages
                    </Link>
                </div>
            </main>
        );
    }

    const totalPrice = selectedPackage.price * guests;

    return (
        <main className="min-h-screen bg-[#fbf8f1] pb-20 pt-32 text-[#292820]">
            <div className="mx-auto max-w-7xl px-5 md:px-12">

                <Link
                    href="/packages"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#817e73] transition-colors hover:text-[#df513e]"
                >
                    <ArrowLeft size={17} />
                    Back to all packages
                </Link>

                <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">

                    {/* Package Information */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="relative h-[320px] overflow-hidden rounded-[2rem] sm:h-[480px]">
                                <Image
                                    src={selectedPackage.image}
                                    alt={selectedPackage.name}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    className="object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                                {selectedPackage.tag && (
                                    <span className="absolute bottom-7 left-7 rounded-full bg-white/90 px-5 py-2.5 text-xs font-bold text-[#292820] backdrop-blur">
                                        {selectedPackage.tag}
                                    </span>
                                )}
                            </div>

                            <div className="mt-9">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="rounded-full bg-[#486b50]/10 px-4 py-2 text-xs font-bold text-[#486b50]">
                                        {selectedPackage.category}
                                    </span>

                                    <span className="flex items-center gap-2 text-sm text-[#817e73]">
                                        <Users size={16} />
                                        {selectedPackage.minGuests}–
                                        {selectedPackage.maxGuests} guests
                                    </span>
                                </div>

                                <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
                                    {selectedPackage.name}
                                </h1>

                                <p className="mt-6 max-w-2xl text-base leading-8 text-[#817e73]">
                                    {selectedPackage.description}
                                </p>
                            </div>
                        </motion.div>

                        {/* Features */}
                        {selectedPackage.features.length > 0 && (
                            <div className="mt-12 rounded-[2rem] border border-[#eee7dc] bg-white p-7 sm:p-9">
                            <div className="mb-7 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eecb70]/20 text-[#a17a29]">
                                    <Sparkles size={20} />
                                </div>

                                <div>
                                    <h2 className="text-xl font-black">
                                        What&apos;s included
                                    </h2>
                                    <p className="mt-1 text-sm text-[#817e73]">
                                        A delicious experience for your event.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {selectedPackage.features.map((feature) => (
                                    <div
                                        key={feature}
                                        className="flex items-center gap-3 text-sm text-[#625f55]"
                                    >
                                        <CheckCircle2
                                            size={18}
                                            className="shrink-0 text-[#486b50]"
                                        />
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </div>
                        )}

                        {/* Package Menu */}
                        {selectedPackage.menu.length > 0 && (
                        <div className="mt-8 rounded-[2rem] border border-[#eee7dc] bg-white p-7 sm:p-9">
                            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#df513e]/10 text-[#df513e]">
                                        <Utensils size={21} />
                                    </div>

                                    <div>
                                        <h2 className="text-2xl font-black">
                                            Menu Included
                                        </h2>
                                        <p className="mt-1 text-sm text-[#817e73]">
                                            Explore the dishes in this package.
                                        </p>
                                    </div>
                                </div>

                                <span className="rounded-full bg-[#486b50]/10 px-4 py-2 text-xs font-bold text-[#486b50]">
                                    Curated Menu
                                </span>
                            </div>

                            <div className="space-y-7">
                                {selectedPackage.menu.map((section) => (
                                    <div key={section.category}>
                                        <div className="mb-4 flex items-center gap-3">
                                            <span className="h-1.5 w-6 rounded-full bg-[#df513e]" />
                                            <h3 className="text-base font-black">
                                                {section.category}
                                            </h3>
                                        </div>

                                        <div className="grid gap-3 sm:grid-cols-2">
                                            {section.items.map(([name, description]) => (
                                                <div
                                                    key={name}
                                                    className="rounded-2xl bg-[#fbf8f1] p-4 transition-colors hover:bg-[#f4efe5]"
                                                >
                                                    <div className="flex items-start gap-3">
                                                        <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#486b50]">
                                                            <CheckCircle2 size={15} />
                                                        </span>

                                                        <div>
                                                            <h4 className="text-sm font-bold">
                                                                {name}
                                                            </h4>

                                                            {description && (
                                                                <p className="mt-1 text-xs leading-5 text-[#817e73]">
                                                                    {description}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 rounded-2xl border border-dashed border-[#e5d8c5] p-4">
                                <p className="text-xs leading-6 text-[#817e73]">
                                    Menu items are illustrative sample selections.
                                    Final dishes and customizations will be confirmed
                                    during booking.
                                </p>
                            </div>
                        </div>
                        )}
                    </div>

                    {/* Booking Calculator */}
                    <motion.aside
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="h-fit rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-xl shadow-[#292820]/5 sm:p-9 lg:sticky lg:top-32"
                    >
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                            PACKAGE ESTIMATE
                        </p>

                        <h2 className="mt-3 text-2xl font-black">
                            Plan your event
                        </h2>

                        <div className="mt-8 rounded-2xl bg-[#fbf8f1] p-5">
                            <p className="text-sm text-[#817e73]">
                                Price per person
                            </p>

                            <p className="mt-1 text-3xl font-black text-[#df513e]">
                                ৳{selectedPackage.price.toLocaleString("en-BD")}
                            </p>
                        </div>

                        <div className="mt-8">
                            <div className="mb-4 flex items-center justify-between">
                                <label className="text-sm font-bold">
                                    Number of guests
                                </label>

                                <span className="text-xs text-[#817e73]">
                                    {selectedPackage.minGuests}–
                                    {selectedPackage.maxGuests} allowed
                                </span>
                            </div>

                            <div className="flex items-center justify-between rounded-2xl border border-[#eee7dc] p-3">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setGuests((current) =>
                                            Math.max(
                                                selectedPackage.minGuests,
                                                current - 5
                                            )
                                        )
                                    }
                                    disabled={guests <= selectedPackage.minGuests}
                                    aria-label="Decrease guest count"
                                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f4efe5] transition-colors hover:bg-[#eee7dc] disabled:opacity-40"
                                >
                                    <Minus size={18} />
                                </button>

                                <span className="text-2xl font-black tabular-nums">
                                    {guests}
                                </span>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setGuests((current) =>
                                            Math.min(
                                                selectedPackage.maxGuests,
                                                current + 5
                                            )
                                        )
                                    }
                                    disabled={guests >= selectedPackage.maxGuests}
                                    aria-label="Increase guest count"
                                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f4efe5] transition-colors hover:bg-[#eee7dc] disabled:opacity-40"
                                >
                                    <Plus size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="mt-8 border-t border-dashed border-[#ddd5c8] pt-7">
                            <div className="flex items-center justify-between text-sm text-[#817e73]">
                                <span>
                                    ৳{selectedPackage.price.toLocaleString("en-BD")} × {guests} guests
                                </span>
                                <span>
                                    ৳{totalPrice.toLocaleString("en-BD")}
                                </span>
                            </div>

                            <div className="mt-5 flex items-end justify-between gap-3">
                                <span className="text-sm font-bold">
                                    Estimated total
                                </span>

                                <span className="text-3xl font-black text-[#df513e]">
                                    ৳{totalPrice.toLocaleString("en-BD")}
                                </span>
                            </div>
                        </div>

                        <Link
                            href={`/booking?package=${selectedPackage.id}&guests=${guests}`}
                            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#df513e] px-6 py-4 font-bold text-white shadow-lg shadow-[#df513e]/20 transition-all hover:-translate-y-1 hover:bg-[#c94332]"
                        >
                            Book This Package
                            <ArrowUpRight size={19} />
                        </Link>

                        <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-[#817e73]">
                            <CalendarDays size={15} />
                            Final booking confirmation is subject to availability.
                        </p>
                    </motion.aside>
                </div>
            </div>
        </main>
    );
}

