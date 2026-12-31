
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    CalendarDays,
    Clock3,
    CheckCircle2,
    XCircle,
    Search,
    RefreshCw,
    MapPin,
    Users,
    Package,
    AlertCircle,
    CreditCard,
    ClipboardList,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_BASE =
    process.env.NEXT_PUBLIC_API_URL || "https://agaricas-server.vercel.app";

const statusOptions = [
    "all",
    "pending",
    "confirmed",
    "preparing",
    "in_progress",
    "completed",
    "rejected",
    "cancelled",
];

function formatStatus(status = "") {
    return status.replaceAll("_", " ");
}

function formatDate(date) {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Invalid date";
    }

    return parsedDate.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatPrice(price) {
    return `৳${Number(price || 0).toLocaleString("en-BD")}`;
}

function getStatusStyle(status) {
    const styles = {
        pending: "bg-amber-100 text-amber-700",
        confirmed: "bg-blue-100 text-blue-700",
        preparing: "bg-purple-100 text-purple-700",
        in_progress: "bg-indigo-100 text-indigo-700",
        completed: "bg-green-100 text-green-700",
        rejected: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
}

function getStatusIcon(status) {
    if (status === "completed") return CheckCircle2;
    if (status === "rejected") return XCircle;
    if (status === "pending") return Clock3;

    return ClipboardList;
}

// Get Better Auth JWT
async function getAuthToken() {
    const tokenResult = await authClient.token();
    const token = tokenResult?.data?.token;

    if (tokenResult?.error || !token) {
        throw new Error("Please sign in to continue.");
    }

    return token;
}

// Fetch customer's bookings
async function requestMyBookings() {
    const token = await getAuthToken();

    const response = await fetch(`${API_BASE}/api/bookings/my`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
    });

    const payload = await response.json();

    if (!response.ok) {
        throw new Error(
            payload.message || "Failed to load your bookings."
        );
    }

    return Array.isArray(payload.data) ? payload.data : [];
}

export default function CustomerDashboard() {
    const router = useRouter();
    const { data: auth, isPending: authPending } = authClient.useSession();
    const user = auth?.user;

    const [bookings, setBookings] = useState([]);
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Payment & cancel states
    const [paymentLoadingId, setPaymentLoadingId] = useState("");
    const [paymentError, setPaymentError] = useState("");
    const [cancellingId, setCancellingId] = useState("");

    useEffect(() => {
        if (authPending) return;
        if (!user) {
            router.replace("/login?next=/dashboard/customer");
        }
    }, [authPending, user, router]);

    // Refresh bookings
    const fetchBookings = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const bookingList = await requestMyBookings();

            setBookings(bookingList);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial load
    useEffect(() => {
        if (authPending || !user) return;
        let isMounted = true;

        const loadBookings = async () => {
            try {
                const bookingList = await requestMyBookings();

                if (isMounted) {
                    setBookings(bookingList);
                    setError("");
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message || "Something went wrong.");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadBookings();

        return () => {
            isMounted = false;
        };
    }, [authPending, user]);

    // Cancel a pending booking
    const handleCancelBooking = async (bookingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this pending booking request?"
        );
        if (!confirmed) return;

        try {
            setCancellingId(bookingId);
            setPaymentError("");
            const token = await getAuthToken();

            const response = await fetch(
                `${API_BASE}/api/bookings/${bookingId}/cancel`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const payload = await response.json();

            if (!response.ok || !payload.success) {
                throw new Error(
                    payload.message || "Could not cancel booking."
                );
            }

            setBookings((prev) =>
                prev.map((booking) =>
                    booking._id === bookingId
                        ? { ...booking, status: "cancelled" }
                        : booking
                )
            );
        } catch (err) {
            setPaymentError(err.message || "Failed to cancel booking.");
        } finally {
            setCancellingId("");
        }
    };

    // Initiate SSLCOMMERZ payment
    const handlePayment = async (bookingId) => {
        try {
            setPaymentLoadingId(bookingId);
            setPaymentError("");

            const token = await getAuthToken();

            const response = await fetch(
                `${API_BASE}/api/payments/initiate/${bookingId}`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const payload = await response.json();

            if (!response.ok || !payload.success) {
                throw new Error(
                    payload.message || "Unable to initiate payment."
                );
            }

            const paymentUrl = payload.data?.paymentUrl;

            if (!paymentUrl) {
                throw new Error("Payment gateway URL was not received.");
            }

            // Redirect customer to SSLCOMMERZ
            window.location.assign(paymentUrl);
        } catch (err) {
            setPaymentError(
                err.message || "Something went wrong while starting payment."
            );
            setPaymentLoadingId("");
        }
    };

    // Booking statistics
    const stats = useMemo(() => ({
        total: bookings.length,
        pending: bookings.filter(
            (booking) => booking.status === "pending"
        ).length,
        active: bookings.filter(
            (booking) =>
                ["confirmed", "preparing", "in_progress"].includes(
                    booking.status
                )
        ).length,
        completed: bookings.filter(
            (booking) => booking.status === "completed"
        ).length,
    }), [bookings]);

    // Search and filter
    const filteredBookings = useMemo(() => {
        return bookings.filter((booking) => {
            const searchText = search.toLowerCase();

            const matchesSearch = [
                booking.packageName,
                booking.packageSlug,
                booking.location,
                booking.status,
            ].some((value) =>
                String(value || "").toLowerCase().includes(searchText)
            );

            const matchesStatus =
                activeFilter === "all" ||
                booking.status === activeFilter;

            return matchesSearch && matchesStatus;
        });
    }, [bookings, search, activeFilter]);

    const statCards = [
        {
            title: "Total Bookings",
            value: stats.total,
            icon: CalendarDays,
            color: "bg-orange-100 text-orange-600",
        },
        {
            title: "Pending",
            value: stats.pending,
            icon: Clock3,
            color: "bg-amber-100 text-amber-600",
        },
        {
            title: "Active",
            value: stats.active,
            icon: ClipboardList,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Completed",
            value: stats.completed,
            icon: CheckCircle2,
            color: "bg-green-100 text-green-600",
        },
    ];

    return (
        <main className="min-h-screen bg-[#faf9f6] px-4 pt-28 pb-8 text-gray-800 sm:px-6 sm:pt-32 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href="/"
                            className="mb-3 inline-block text-sm font-medium text-orange-600 hover:text-orange-700"
                        >
                            ← Back to Home
                        </Link>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            My Dashboard
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Track your catering bookings and event updates.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/dashboard/customer/payments"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                        >
                            <CreditCard size={16} />
                            Payment History
                        </Link>

                        <Link
                            href="/packages"
                            className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
                        >
                            Explore Packages
                        </Link>

                        <button
                            onClick={fetchBookings}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold transition hover:bg-gray-50 disabled:opacity-60"
                        >
                            <RefreshCw
                                size={17}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>
                    </div>
                </div>

                {/* Statistics */}
                <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            {card.title}
                                        </p>

                                        <h2 className="mt-2 text-3xl font-bold">
                                            {card.value}
                                        </h2>
                                    </div>

                                    <div className={`rounded-xl p-3 ${card.color}`}>
                                        <Icon size={23} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* Bookings */}
                <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 p-5 sm:p-6">
                        <h2 className="text-xl font-bold">
                            My Bookings
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            View your booking details and current status.
                        </p>

                        {/* Search */}
                        <div className="relative mb-5 mt-5">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Search by package, location or status..."
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex flex-wrap gap-2">
                            {statusOptions.map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setActiveFilter(status)}
                                    className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${activeFilter === status
                                            ? "bg-orange-600 text-white"
                                            : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                                        }`}
                                >
                                    {formatStatus(status)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-5 sm:p-6">

                        {/* Payment Error */}
                        {paymentError && (
                            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                <AlertCircle
                                    size={19}
                                    className="mt-0.5 shrink-0"
                                />

                                <div>
                                    <p className="font-semibold">
                                        Payment could not be started
                                    </p>
                                    <p className="mt-1">{paymentError}</p>
                                </div>
                            </div>
                        )}

                        {/* Booking Error */}
                        {error && (
                            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                <AlertCircle
                                    size={19}
                                    className="mt-0.5 shrink-0"
                                />

                                <div>
                                    <p className="font-semibold">
                                        Could not load your bookings
                                    </p>
                                    <p className="mt-1">{error}</p>
                                </div>
                            </div>
                        )}

                        {/* Loading */}
                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />

                                <p className="mt-4 text-sm text-gray-500">
                                    Loading your bookings...
                                </p>
                            </div>
                        ) : error ? (
                            <div className="py-8 text-center">
                                <button
                                    onClick={fetchBookings}
                                    className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : filteredBookings.length === 0 ? (
                            <div className="py-16 text-center">
                                <CalendarDays
                                    size={42}
                                    className="mx-auto text-gray-300"
                                />

                                <h3 className="mt-4 font-semibold text-gray-700">
                                    No bookings found
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    {bookings.length === 0
                                        ? "You haven't made any bookings yet."
                                        : "No bookings match your current search or filter."}
                                </p>

                                {bookings.length === 0 && (
                                    <Link
                                        href="/packages"
                                        className="mt-5 inline-flex rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
                                    >
                                        Browse Packages
                                    </Link>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredBookings.map((booking) => {
                                    const StatusIcon = getStatusIcon(
                                        booking.status
                                    );

                                    const isPaymentLoading =
                                        paymentLoadingId === booking._id;

                                    return (
                                        <article
                                            key={booking._id}
                                            className="rounded-xl border border-gray-100 p-4 transition hover:border-orange-200 sm:p-5"
                                        >
                                            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">

                                                {/* Booking Information */}
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-3">
                                                        <h3 className="text-lg font-bold">
                                                            {booking.packageName || "Catering Package"}
                                                        </h3>

                                                        <span
                                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(booking.status)}`}
                                                        >
                                                            <StatusIcon size={14} />
                                                            {formatStatus(booking.status)}
                                                        </span>
                                                    </div>

                                                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <CalendarDays
                                                                size={17}
                                                                className="shrink-0 text-orange-500"
                                                            />
                                                            <span>
                                                                {formatDate(booking.eventDate)}
                                                            </span>
                                                        </div>

                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Users
                                                                size={17}
                                                                className="shrink-0 text-orange-500"
                                                            />
                                                            <span>
                                                                {booking.guests || 0} Guests
                                                            </span>
                                                        </div>

                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <MapPin
                                                                size={17}
                                                                className="shrink-0 text-orange-500"
                                                            />
                                                            <span className="break-words">
                                                                {booking.location || "Location not provided"}
                                                            </span>
                                                        </div>

                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Package
                                                                size={17}
                                                                className="shrink-0 text-orange-500"
                                                            />
                                                            <span>
                                                                {formatPrice(booking.pricePerPerson)} per person
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {booking.specialRequirements && (
                                                        <p className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                                                            <span className="font-semibold">
                                                                Special requirements:{" "}
                                                            </span>
                                                            {booking.specialRequirements}
                                                        </p>
                                                    )}

                                                    <p className="mt-4 text-xs text-gray-400">
                                                        Booking ID: {booking._id}
                                                    </p>
                                                </div>

                                                {/* Price and Payment */}
                                                <div className="shrink-0 border-t border-gray-100 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                                                    <p className="text-xs text-gray-500">
                                                        Estimated Total
                                                    </p>

                                                    <p className="mt-1 text-2xl font-bold text-orange-600">
                                                        {formatPrice(booking.estimatedTotal)}
                                                    </p>

                                                    <p className="mt-2 text-xs capitalize text-gray-500">
                                                        Payment: {booking.paymentStatus || "unpaid"}
                                                    </p>

                                                    {/* Pay Now */}
                                                    {booking.status === "completed" &&
                                                        booking.paymentStatus !== "paid" && (
                                                            <div className="mt-4">
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handlePayment(booking._id)
                                                                    }
                                                                    disabled={Boolean(paymentLoadingId)}
                                                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                                                                >
                                                                    {isPaymentLoading ? (
                                                                        <>
                                                                            <RefreshCw
                                                                                size={15}
                                                                                className="animate-spin"
                                                                            />
                                                                            Redirecting...
                                                                        </>
                                                                    ) : (
                                                                        <>
                                                                            <CreditCard size={15} />
                                                                            Pay Now
                                                                        </>
                                                                    )}
                                                                </button>
                                                            </div>
                                                        )}

                                                    {/* Payment Complete */}
                                                    {booking.status === "completed" &&
                                                        booking.paymentStatus === "paid" && (
                                                            <p className="mt-4 text-sm font-semibold text-green-600">
                                                                <CheckCircle2
                                                                    size={16}
                                                                    className="mr-1 inline"
                                                                />
                                                                Payment completed
                                                            </p>
                                                        )}

                                                    {booking.status === "pending" && (
                                                        <div className="mt-4">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleCancelBooking(booking._id)
                                                                }
                                                                disabled={Boolean(cancellingId)}
                                                                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                                                            >
                                                                <XCircle size={14} />
                                                                {cancellingId === booking._id
                                                                    ? "Cancelling..."
                                                                    : "Cancel Request"}
                                                            </button>
                                                        </div>
                                                    )}

                                                    {booking.status !== "completed" &&
                                                        booking.status !== "rejected" &&
                                                        booking.status !== "cancelled" && (
                                                            <p className="mt-4 max-w-48 text-xs leading-5 text-gray-400">
                                                                Your booking is being processed. Updates will appear here.
                                                            </p>
                                                        )}

                                                    {booking.status === "cancelled" && (
                                                        <p className="mt-4 max-w-48 text-xs leading-5 text-gray-500">
                                                            You cancelled this booking request.
                                                        </p>
                                                    )}

                                                    {booking.status === "rejected" && (
                                                        <p className="mt-4 max-w-48 text-xs leading-5 text-red-500">
                                                            This booking request was rejected.
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        )}

                        {!loading && !error && filteredBookings.length > 0 && (
                            <p className="mt-6 text-center text-xs text-gray-400">
                                Showing {filteredBookings.length} of {bookings.length} bookings
                            </p>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}

