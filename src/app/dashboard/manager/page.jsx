
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    LayoutDashboard,
    CalendarDays,
    Clock3,
    CheckCircle2,
    Search,
    RefreshCw,
    MapPin,
    Users,
    Package,
    AlertCircle,
    ArrowRight,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_BASE =
    process.env.NEXT_PUBLIC_API_URL || "https://agaricas-server.vercel.app";

// Only these status transitions are allowed
const statusTransitions = {
    pending: ["confirmed", "rejected"],
    confirmed: ["preparing"],
    preparing: ["in_progress"],
    in_progress: ["completed"],
    completed: [],
    rejected: [],
};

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
        return date;
    }

    return parsedDate.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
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

// Get JWT token and fetch bookings
async function requestBookings() {
    const tokenResult = await authClient.token();
    const token = tokenResult?.data?.token;

    if (!token) {
        throw new Error("Please sign in to access the dashboard.");
    }

    const response = await fetch(`${API_BASE}/api/bookings`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
    });

    const payload = await response.json();

    if (!response.ok) {
        throw new Error(
            payload.message || "Failed to load bookings."
        );
    }

    return Array.isArray(payload.data) ? payload.data : [];
}

// Update booking status through backend
async function requestStatusUpdate(bookingId, status) {
    const tokenResult = await authClient.token();
    const token = tokenResult?.data?.token;

    if (!token) {
        throw new Error("Please sign in to update booking status.");
    }

    const response = await fetch(
        `${API_BASE}/api/bookings/${bookingId}/status`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ status }),
        }
    );

    const payload = await response.json();

    if (!response.ok) {
        throw new Error(
            payload.message || "Failed to update booking status."
        );
    }

    return payload.data;
}

export default function ManagerDashboard() {
    const router = useRouter();
    const { data: auth, isPending: authPending } = authClient.useSession();
    const user = auth?.user;

    const [bookings, setBookings] = useState([]);
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [updatingBookingId, setUpdatingBookingId] = useState(null);

    useEffect(() => {
        if (authPending) return;
        if (!user) {
            router.replace("/login?next=/dashboard/manager");
            return;
        }
        if (!["admin", "manager", "catering_manager"].includes(user.role)) {
            router.replace("/unauthorized");
        }
    }, [authPending, user, router]);

    // Refresh bookings manually
    const fetchBookings = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const bookingList = await requestBookings();

            setBookings(bookingList);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }, []);

    // Load bookings when dashboard opens
    useEffect(() => {
        if (
            authPending ||
            !user ||
            !["admin", "manager", "catering_manager"].includes(user.role)
        ) {
            return;
        }
        let isMounted = true;

        const loadBookings = async () => {
            try {
                const bookingList = await requestBookings();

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

    // Change booking status
    const handleStatusUpdate = async (bookingId, nextStatus) => {
        const confirmed = window.confirm(
            `Are you sure you want to change this booking status to "${formatStatus(nextStatus)}"?`
        );

        if (!confirmed) return;

        try {
            setUpdatingBookingId(bookingId);
            setActionError("");

            const updatedBooking = await requestStatusUpdate(
                bookingId,
                nextStatus
            );

            setBookings((previousBookings) =>
                previousBookings.map((booking) =>
                    booking._id === bookingId
                        ? {
                            ...booking,
                            ...(updatedBooking || {}),
                            status: nextStatus,
                        }
                        : booking
                )
            );
        } catch (err) {
            setActionError(
                err.message || "Could not update booking status."
            );
        } finally {
            setUpdatingBookingId(null);
        }
    };

    // Calculate dashboard statistics
    const stats = useMemo(() => {
        return {
            total: bookings.length,
            pending: bookings.filter(
                (booking) => booking.status === "pending"
            ).length,
            confirmed: bookings.filter(
                (booking) => booking.status === "confirmed"
            ).length,
            completed: bookings.filter(
                (booking) => booking.status === "completed"
            ).length,
        };
    }, [bookings]);

    // Search and filter bookings
    const filteredBookings = useMemo(() => {
        return bookings.filter((booking) => {
            const searchText = search.toLowerCase();

            const matchesSearch = [
                booking.name,
                booking.email,
                booking.packageName,
                booking.location,
                booking.phone,
            ].some((value) =>
                String(value || "").toLowerCase().includes(searchText)
            );

            const matchesStatus =
                activeFilter === "all" ||
                booking.status === activeFilter;

            return matchesSearch && matchesStatus;
        });
    }, [bookings, search, activeFilter]);

    // Dashboard statistic cards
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
            title: "Confirmed",
            value: stats.confirmed,
            icon: CheckCircle2,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Completed",
            value: stats.completed,
            icon: LayoutDashboard,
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
                            Manager Dashboard
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Manage customer bookings and track catering orders.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/dashboard/manager/payments"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                        >
                            Payments &amp; Revenue
                            <ArrowRight size={16} />
                        </Link>

                        <button
                            onClick={fetchBookings}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <RefreshCw
                                size={17}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh Bookings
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

                {/* Booking Management */}
                <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                    <div className="border-b border-gray-100 p-5 sm:p-6">
                        <div className="mb-5">
                            <h2 className="text-xl font-bold">
                                All Bookings
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                View and monitor all customer booking requests.
                            </p>
                        </div>

                        {/* Search */}
                        <div className="relative mb-5">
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
                                placeholder="Search by customer, email, package..."
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white"
                            />
                        </div>

                        {/* Status Filters */}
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

                    {/* Booking List */}
                    <div className="p-5 sm:p-6">

                        {actionError && (
                            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                                <p>{actionError}</p>
                            </div>
                        )}

                        {error && (
                            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                <AlertCircle size={19} className="mt-0.5 shrink-0" />

                                <div>
                                    <p className="font-semibold">
                                        Could not load bookings
                                    </p>

                                    <p className="mt-1">{error}</p>
                                </div>
                            </div>
                        )}

                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />

                                <p className="mt-4 text-sm text-gray-500">
                                    Loading bookings...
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
                                    No bookings match your current search or filter.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredBookings.map((booking) => {
                                    const nextStatuses =
                                        statusTransitions[booking.status] || [];

                                    return (
                                        <article
                                            key={booking._id}
                                            className="rounded-xl border border-gray-100 p-4 transition hover:border-orange-200 sm:p-5"
                                        >
                                            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">

                                                {/* Customer and Package */}
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center gap-3">
                                                        <h3 className="text-lg font-bold">
                                                            {booking.name || "Customer"}
                                                        </h3>

                                                        <span
                                                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(booking.status)}`}
                                                        >
                                                            {formatStatus(booking.status)}
                                                        </span>
                                                    </div>

                                                    <p className="mt-1 break-all text-sm text-gray-500">
                                                        {booking.email || booking.userEmail || "No email available"}
                                                    </p>

                                                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Package
                                                                size={17}
                                                                className="shrink-0 text-orange-500"
                                                            />

                                                            <span>
                                                                {booking.packageName || booking.packageSlug || "Package"}
                                                            </span>
                                                        </div>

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
                                                    </div>

                                                    {booking.specialRequirements && (
                                                        <p className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                                                            <span className="font-semibold">
                                                                Special requirements:{" "}
                                                            </span>

                                                            {booking.specialRequirements}
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Booking Price and Actions */}
                                                <div className="shrink-0 border-t border-gray-100 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                                                    <p className="text-xs text-gray-500">
                                                        Estimated Total
                                                    </p>

                                                    <p className="mt-1 text-2xl font-bold text-orange-600">
                                                        {formatPrice(booking.estimatedTotal)}
                                                    </p>

                                                    <p className="mt-2 text-xs text-gray-400">
                                                        Booking ID: {booking._id}
                                                    </p>

                                                    {/* Status Actions */}
                                                    {nextStatuses.length > 0 && (
                                                        <div className="mt-5 space-y-2">
                                                            <p className="text-xs font-semibold text-gray-500">
                                                                Update Booking
                                                            </p>

                                                            <div className="flex flex-wrap gap-2">
                                                                {nextStatuses.map((nextStatus) => {
                                                                    const isReject =
                                                                        nextStatus === "rejected";

                                                                    const isUpdating =
                                                                        updatingBookingId === booking._id;

                                                                    return (
                                                                        <button
                                                                            key={nextStatus}
                                                                            onClick={() =>
                                                                                handleStatusUpdate(
                                                                                    booking._id,
                                                                                    nextStatus
                                                                                )
                                                                            }
                                                                            disabled={
                                                                                updatingBookingId !== null
                                                                            }
                                                                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold capitalize transition disabled:cursor-not-allowed disabled:opacity-50 ${isReject
                                                                                ? "bg-red-50 text-red-600 hover:bg-red-100"
                                                                                : "bg-orange-600 text-white hover:bg-orange-700"
                                                                                }`}
                                                                        >
                                                                            {isUpdating ? (
                                                                                <RefreshCw
                                                                                    size={13}
                                                                                    className="animate-spin"
                                                                                />
                                                                            ) : (
                                                                                <ArrowRight size={13} />
                                                                            )}

                                                                            {isUpdating
                                                                                ? "Updating..."
                                                                                : formatStatus(nextStatus)}
                                                                        </button>
                                                                    );
                                                                })}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {nextStatuses.length === 0 && (
                                                        <p className="mt-5 text-xs text-gray-400">
                                                            No further status actions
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

