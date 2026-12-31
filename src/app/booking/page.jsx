
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { motion } from "motion/react";
import {
    ArrowLeft,
    ArrowUpRight,
    CalendarDays,
    MapPin,
    Users,
    Phone,
    Mail,
    User,
    ClipboardCheck,
} from "lucide-react";
import MushroomIcon from "@/components/mushroom-icon";

import { createBooking, fetchPackage, toPackageDetail } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

function BookingForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const packageId = searchParams.get("package") || "";
    const initialGuests = Number(searchParams.get("guests")) || 100;

    const { data: auth, isPending: authPending } = authClient.useSession();

    const [selectedPackage, setSelectedPackage] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function loadPackage() {
            try {
                const data = await fetchPackage(packageId, controller.signal);

                if (!controller.signal.aborted) {
                    setSelectedPackage(toPackageDetail(data));
                }
            } catch (err) {
                if (err.name !== "AbortError" && !controller.signal.aborted) {
                    setFailed(true);
                }
            }
        }

        if (packageId) {
            loadPackage();
        }

        return () => controller.abort();
    }, [packageId]);

    const loading =
        authPending ||
        (Boolean(packageId) && !selectedPackage && !failed);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        eventDate: "",
        location: "",
        specialRequirements: "",
    });

    const [guests, setGuests] = useState(initialGuests);
    const [minDate, setMinDate] = useState("");

    useEffect(() => {
        setMinDate(new Date().toISOString().split("T")[0]);
    }, []);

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

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [bookingRef, setBookingRef] = useState("");

    const totalPrice = selectedPackage
        ? selectedPackage.price * guests
        : 0;

    const updateField = (field, value) => {
        setFormData((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const loginUrl = `/booking?package=${encodeURIComponent(packageId)}&guests=${guests}`;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedPackage || submitting) return;

        setSubmitError("");
        setSubmitting(true);

        try {
            const booking = await createBooking({
                ...formData,
                packageId: selectedPackage.id,
                guests,
            });

            setBookingRef(String(booking._id).slice(-8).toUpperCase());
            setSubmitted(true);
        } catch (err) {
            if (err.status === 401) {
                router.push(`/login?next=${encodeURIComponent(loginUrl)}`);
                return;
            }

            setSubmitError(
                err.message || "Failed to submit booking. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-5 text-center">
                <div>
                    <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-[#eee7dc] border-t-[#df513e]" />
                    <p className="text-sm font-semibold text-[#817e73]">
                        Loading booking details...
                    </p>
                </div>
            </div>
        );
    }

    if (!selectedPackage) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-5 text-center">
                <div>
                    <h1 className="text-3xl font-black">
                        No package selected
                    </h1>
                    <p className="mt-3 text-sm text-[#817e73]">
                        {failed
                            ? "We couldn't load this package. Please try again later."
                            : "Please select a package before booking."}
                    </p>
                    <Link
                        href="/packages"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#df513e] px-6 py-3 font-bold text-white"
                    >
                        <ArrowLeft size={17} />
                        Explore packages
                    </Link>
                </div>
            </div>
        );
    }

    if (submitted) {
        return (
            <div className="flex min-h-[75vh] items-center justify-center px-5 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-lg rounded-[2rem] border border-[#eee7dc] bg-white p-9 text-center shadow-xl"
                >
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#486b50]/10">
                        <ClipboardCheck size={38} className="text-[#486b50]" />
                    </div>

                    <h1 className="mt-7 text-3xl font-black">
                        Request submitted!
                    </h1>

                    <p className="mt-4 leading-7 text-[#817e73]">
                        Your booking request has been sent to our catering
                        team. We&apos;ll review the details and get back to
                        you shortly.
                    </p>

                    {bookingRef && (
                        <p className="mt-4 rounded-xl bg-[#fbf8f1] p-4 text-sm text-[#817e73]">
                            Reference:{" "}
                            <span className="font-bold text-[#292820]">
                                #{bookingRef}
                            </span>
                        </p>
                    )}

                    <Link
                        href="/packages"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#df513e] px-7 py-4 font-bold text-white"
                    >
                        Back to packages
                    </Link>
                </motion.div>
            </div>
        );
    }

    if (!auth) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center px-5 text-center">
                <div>
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#df513e]/10">
                        <User size={30} className="text-[#df513e]" />
                    </div>

                    <h1 className="text-3xl font-black">
                        Sign in to book
                    </h1>

                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#817e73]">
                        Please sign in or create a free account so we know
                        who to send the booking confirmation to.
                    </p>

                    <Link
                        href={`/login?next=${encodeURIComponent(loginUrl)}`}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#df513e] px-7 py-3.5 font-bold text-white shadow-lg shadow-[#df513e]/20 transition-all hover:-translate-y-1 hover:bg-[#c94332]"
                    >
                        Sign in to continue
                        <ArrowUpRight size={17} />
                    </Link>

                    <p className="mt-4 text-xs text-[#817e73]">
                        Your package selection will be waiting for you.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-12">
            <Link
                href={`/packages/${selectedPackage.id}`}
                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#817e73] hover:text-[#df513e]"
            >
                <ArrowLeft size={17} />
                Back to package
            </Link>

            <div className="mb-12">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                    LET&apos;S MAKE IT SPECIAL
                </p>

                <h1 className="mt-3 text-4xl font-black md:text-6xl">
                    Book your event.
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#817e73]">
                    Tell us a little about your event. Our team will review
                    your request and get back to you.
                </p>
            </div>

            <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">

                {/* Booking Form */}
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-[#eee7dc] bg-white p-6 shadow-sm sm:p-9"
                >
                    <div className="mb-8">
                        <h2 className="text-2xl font-black">
                            Your information
                        </h2>
                        <p className="mt-2 text-sm text-[#817e73]">
                            Please provide accurate contact details.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-bold">
                                Full name
                            </label>
                            <div className="flex items-center gap-3 rounded-xl border border-[#eee7dc] px-4">
                                <User size={17} className="text-[#817e73]" />
                                <input
                                    required
                                    value={formData.name}
                                    onChange={(e) => updateField("name", e.target.value)}
                                    placeholder="Your full name"
                                    className="w-full py-4 text-sm outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold">
                                Email address
                            </label>
                            <div className="flex items-center gap-3 rounded-xl border border-[#eee7dc] px-4">
                                <Mail size={17} className="text-[#817e73]" />
                                <input
                                    required
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => updateField("email", e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full py-4 text-sm outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold">
                                Phone number
                            </label>
                            <div className="flex items-center gap-3 rounded-xl border border-[#eee7dc] px-4">
                                <Phone size={17} className="text-[#817e73]" />
                                <input
                                    required
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => updateField("phone", e.target.value)}
                                    placeholder="01XXXXXXXXX"
                                    className="w-full py-4 text-sm outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold">
                                Event date
                            </label>
                            <div className="flex items-center gap-3 rounded-xl border border-[#eee7dc] px-4">
                                <CalendarDays size={17} className="text-[#817e73]" />
                                <input
                                    required
                                    type="date"
                                    min={minDate || undefined}
                                    value={formData.eventDate}
                                    onChange={(e) => updateField("eventDate", e.target.value)}
                                    className="w-full py-4 text-sm outline-none"
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-bold">
                                Event location
                            </label>
                            <div className="flex items-center gap-3 rounded-xl border border-[#eee7dc] px-4">
                                <MapPin size={17} className="text-[#817e73]" />
                                <input
                                    required
                                    value={formData.location}
                                    onChange={(e) => updateField("location", e.target.value)}
                                    placeholder="Enter event venue and address"
                                    className="w-full py-4 text-sm outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-8">
                        <label className="mb-2 block text-sm font-bold">
                            Special requirements
                            <span className="ml-2 font-normal text-[#817e73]">
                                (Optional)
                            </span>
                        </label>

                        <textarea
                            rows={5}
                            value={formData.specialRequirements}
                            onChange={(e) => updateField("specialRequirements", e.target.value)}
                            placeholder="Tell us about food preferences, dietary requirements, decoration or anything else..."
                            className="w-full resize-y rounded-xl border border-[#eee7dc] px-4 py-4 text-sm outline-none transition-colors focus:border-[#df513e]"
                        />
                    </div>

                    {submitError && (
                        <div
                            role="alert"
                            className="mt-6 rounded-xl border border-[#df513e]/20 bg-[#df513e]/5 px-4 py-3 text-sm font-semibold text-[#c94332]"
                        >
                            {submitError}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                        className="mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-[#df513e] px-6 py-4 font-bold text-white shadow-lg shadow-[#df513e]/20 transition-all hover:-translate-y-1 hover:bg-[#c94332] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                    >
                        {submitting ? "Sending request..." : "Submit booking request"}
                        <ArrowLeft className="rotate-180" size={18} />
                    </button>

                    <p className="mt-4 text-center text-xs leading-6 text-[#817e73]">
                        No payment is required at this stage. Your request
                        will need manager confirmation.
                    </p>
                </motion.form>

                {/* Booking Summary */}
                <aside className="h-fit rounded-[2rem] border border-[#eee7dc] bg-white p-6 shadow-sm lg:sticky lg:top-32">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                        YOUR SELECTION
                    </p>

                    <div className="relative mt-6 h-48 overflow-hidden rounded-2xl">
                        <Image
                            src={selectedPackage.image}
                            alt={selectedPackage.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 380px"
                            className="object-cover"
                        />
                    </div>

                    <h2 className="mt-5 text-2xl font-black">
                        {selectedPackage.name}
                    </h2>

                    <p className="mt-2 text-sm text-[#817e73]">
                        ৳{selectedPackage.price.toLocaleString("en-BD")} per person
                    </p>

                    <div className="mt-7 border-t border-[#eee7dc] pt-6">
                        <label className="mb-3 block text-sm font-bold">
                            Guest count
                        </label>

                        <div className="flex items-center justify-between rounded-xl border border-[#eee7dc] p-3">
                            <button
                                type="button"
                                disabled={guests <= selectedPackage.minGuests}
                                onClick={() => setGuests((value) =>
                                    Math.max(selectedPackage.minGuests, value - 5)
                                )}
                                className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f4efe5] disabled:opacity-40"
                            >
                                −
                            </button>

                            <span className="text-xl font-black">
                                {guests}
                            </span>

                            <button
                                type="button"
                                disabled={guests >= selectedPackage.maxGuests}
                                onClick={() => setGuests((value) =>
                                    Math.min(selectedPackage.maxGuests, value + 5)
                                )}
                                className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f4efe5] disabled:opacity-40"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <div className="mt-7 rounded-2xl bg-[#fbf8f1] p-5">
                        <div className="flex items-center justify-between text-sm text-[#817e73]">
                            <span>Estimated total</span>
                            <Users size={17} />
                        </div>

                        <p className="mt-2 text-3xl font-black text-[#df513e]">
                            ৳{totalPrice.toLocaleString("en-BD")}
                        </p>

                        <p className="mt-2 text-xs text-[#817e73]">
                            {guests} guests × ৳{selectedPackage.price.toLocaleString("en-BD")}
                        </p>
                    </div>

                    <div className="mt-6 flex items-start gap-3 text-xs leading-6 text-[#817e73]">
                        <MushroomIcon size={18} className="mt-0.5" />
                        Final pricing and availability will be confirmed by our team.
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default function BookingPage() {
    return (
        <main className="min-h-screen bg-[#fbf8f1] pt-32 text-[#292820]">
            <Suspense
                fallback={
                    <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#817e73]">
                        Loading booking details...
                    </div>
                }
            >
                <BookingForm />
            </Suspense>
        </main>
    );
}
