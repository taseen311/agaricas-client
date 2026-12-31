
"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    UserRound,
    ChefHat,
    CalendarDays,
    Search,
    RefreshCw,
    ShieldCheck,
    Shield,
    ArrowUpRight,
    AlertCircle,
    CheckCircle2,
    Clock3,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const API_BASE =
    process.env.NEXT_PUBLIC_API_URL || "https://agaricas-server.vercel.app";

const roleOptions = [
    "all",
    "customer",
    "catering_manager",
    "admin",
];

const imageLoader = ({ src }) => src;

function formatRole(role = "") {
    return role.replaceAll("_", " ");
}

function formatDate(date) {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function getRoleStyle(role) {
    const styles = {
        admin: "bg-purple-100 text-purple-700",
        catering_manager: "bg-blue-100 text-blue-700",
        customer: "bg-orange-100 text-orange-700",
    };

    return styles[role] || "bg-gray-100 text-gray-600";
}

// Get authentication token
async function getAuthToken() {
    const result = await authClient.token();
    const token = result?.data?.token;

    if (!token) {
        throw new Error(
            "Please sign in to access the Admin Dashboard."
        );
    }

    return token;
}

// Fetch API data
async function apiRequest(endpoint, token, options = {}) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers: {
            Authorization: `Bearer ${token}`,
            ...(options.body
                ? { "Content-Type": "application/json" }
                : {}),
            ...options.headers,
        },
        cache: "no-store",
    });

    const payload = await response.json();

    if (!response.ok) {
        throw new Error(
            payload.message || "Something went wrong."
        );
    }

    return payload;
}

// Change user role
async function updateUserRole(userId, role, token) {
    return apiRequest(
        `/api/users/${encodeURIComponent(userId)}/role`,
        token,
        {
            method: "PATCH",
            body: JSON.stringify({ role }),
        }
    );
}

export default function AdminDashboard() {
    const router = useRouter();
    const { data: auth, isPending } = authClient.useSession();

    const user = auth?.user;

    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);

    const [totalUsers, setTotalUsers] = useState(0);
    const [totalCustomers, setTotalCustomers] = useState(0);
    const [totalManagers, setTotalManagers] = useState(0);

    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [updatingUserId, setUpdatingUserId] = useState(null);

    // Protect the Admin Dashboard from other roles
    useEffect(() => {
        if (isPending) return;

        if (!user) {
            router.replace("/login");
            return;
        }

        if (user.role !== "admin") {
            const destinations = {
                customer: "/dashboard/customer",
                catering_manager: "/dashboard/manager",
            };

            router.replace(destinations[user.role] || "/");
        }
    }, [isPending, user, router]);

    // Load users and booking overview
    const fetchDashboardData = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const token = await getAuthToken();

            const [
                usersResponse,
                customersResponse,
                managersResponse,
                bookingsResponse,
            ] = await Promise.all([
                apiRequest("/api/users?limit=100", token),
                apiRequest("/api/users?role=customer&limit=1", token),
                apiRequest(
                    "/api/users?role=catering_manager&limit=1",
                    token
                ),
                apiRequest("/api/bookings", token),
            ]);

            setUsers(usersResponse.data || []);

            setTotalUsers(
                usersResponse.pagination?.totalUsers || 0
            );

            setTotalCustomers(
                customersResponse.pagination?.totalUsers || 0
            );

            setTotalManagers(
                managersResponse.pagination?.totalUsers || 0
            );

            setBookings(bookingsResponse.data || []);
        } catch (err) {
            setError(
                err.message || "Failed to load Admin Dashboard."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    // Load dashboard after authentication is confirmed
    useEffect(() => {
        if (isPending || user?.role !== "admin") return;

        let cancelled = false;

        async function loadDashboard() {
            if (cancelled) return;
            await fetchDashboardData();
        }

        loadDashboard();

        return () => {
            cancelled = true;
        };
    }, [isPending, user?.role, fetchDashboardData]);

    // Approve or change a user's role
    const handleRoleUpdate = async (selectedUser, nextRole) => {
        const action =
            nextRole === "catering_manager"
                ? "approve this user as a Catering Manager"
                : "change this user's role to Customer";

        const confirmed = window.confirm(
            `Are you sure you want to ${action}?`
        );

        if (!confirmed) return;

        try {
            setUpdatingUserId(selectedUser.id);
            setActionError("");

            const token = await getAuthToken();

            await updateUserRole(
                selectedUser.id,
                nextRole,
                token
            );

            setUsers((previousUsers) =>
                previousUsers.map((item) =>
                    item.id === selectedUser.id
                        ? { ...item, role: nextRole }
                        : item
                )
            );

            // Update the total role counts
            setTotalCustomers((previous) =>
                nextRole === "customer"
                    ? previous + 1
                    : previous - 1
            );

            setTotalManagers((previous) =>
                nextRole === "catering_manager"
                    ? previous + 1
                    : previous - 1
            );
        } catch (err) {
            setActionError(
                err.message || "Could not update user role."
            );
        } finally {
            setUpdatingUserId(null);
        }
    };

    // Search and filter users
    const filteredUsers = useMemo(() => {
        const searchText = search.trim().toLowerCase();

        return users.filter((item) => {
            const matchesSearch = [
                item.name,
                item.email,
            ].some((value) =>
                String(value || "")
                    .toLowerCase()
                    .includes(searchText)
            );

            const matchesRole =
                activeFilter === "all" ||
                item.role === activeFilter;

            return matchesSearch && matchesRole;
        });
    }, [users, search, activeFilter]);

    // Dashboard statistics
    const stats = [
        {
            title: "Total Users",
            value: totalUsers,
            icon: Users,
            color: "bg-orange-100 text-orange-600",
        },
        {
            title: "Customers",
            value: totalCustomers,
            icon: UserRound,
            color: "bg-amber-100 text-amber-600",
        },
        {
            title: "Catering Managers",
            value: totalManagers,
            icon: ChefHat,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Recent Bookings",
            value: bookings.length,
            icon: CalendarDays,
            color: "bg-green-100 text-green-600",
        },
    ];

    if (isPending || (user && user.role !== "admin")) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />

                    <p className="mt-4 text-sm text-gray-500">
                        Checking dashboard access...
                    </p>
                </div>
            </main>
        );
    }

    if (!user) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
                <p className="text-sm text-gray-500">
                    Redirecting to sign in...
                </p>
            </main>
        );
    }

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

                        <div className="flex flex-wrap items-center gap-3">
                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Admin Dashboard
                            </h1>

                            <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold capitalize text-purple-700">
                                <ShieldCheck
                                    size={13}
                                    className="mr-1 inline"
                                />
                                Administrator
                            </span>
                        </div>

                        <p className="mt-2 text-sm text-gray-500">
                            Manage users, approve catering managers and monitor platform activity.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/dashboard/admin/transactions"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                        >
                            Transactions
                            <ArrowUpRight size={16} />
                        </Link>

                        <button
                            type="button"
                            onClick={fetchDashboardData}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <RefreshCw
                                size={17}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh Dashboard
                        </button>
                    </div>
                </div>

                {/* Statistics */}
                <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((card) => {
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
                                            {loading
                                                ? "—"
                                                : card.value.toLocaleString("en-BD")}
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

                {/* User Management */}
                <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                    {/* Section Header */}
                    <div className="border-b border-gray-100 p-5 sm:p-6">
                        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-xl font-bold">
                                    User Management
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    View users and manage Catering Manager approvals.
                                </p>
                            </div>

                            <span className="w-fit rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700">
                                {totalUsers} registered users
                            </span>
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
                                placeholder="Search by name or email..."
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white"
                            />
                        </div>

                        {/* Role Filters */}
                        <div className="flex flex-wrap gap-2">
                            {roleOptions.map((role) => (
                                <button
                                    type="button"
                                    key={role}
                                    onClick={() => setActiveFilter(role)}
                                    className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${activeFilter === role
                                        ? "bg-orange-600 text-white"
                                        : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                                        }`}
                                >
                                    {formatRole(role)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* User List */}
                    <div className="p-5 sm:p-6">

                        {actionError && (
                            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                <AlertCircle
                                    size={19}
                                    className="mt-0.5 shrink-0"
                                />
                                <p>{actionError}</p>
                            </div>
                        )}

                        {error && (
                            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                <AlertCircle
                                    size={19}
                                    className="mt-0.5 shrink-0"
                                />
                                <div>
                                    <p className="font-semibold">
                                        Could not load Admin Dashboard
                                    </p>
                                    <p className="mt-1">{error}</p>
                                </div>
                            </div>
                        )}

                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />

                                <p className="mt-4 text-sm text-gray-500">
                                    Loading dashboard data...
                                </p>
                            </div>
                        ) : error ? (
                            <div className="py-8 text-center">
                                <button
                                    type="button"
                                    onClick={fetchDashboardData}
                                    className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : filteredUsers.length === 0 ? (
                            <div className="py-16 text-center">
                                <Users
                                    size={42}
                                    className="mx-auto text-gray-300"
                                />

                                <h3 className="mt-4 font-semibold text-gray-700">
                                    No users found
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    No users match your current search or filter.
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* Desktop Table */}
                                <div className="hidden overflow-x-auto md:block">
                                    <table className="w-full min-w-[700px] text-left">
                                        <thead>
                                            <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-400">
                                                <th className="px-4 py-4 font-semibold">
                                                    User
                                                </th>
                                                <th className="px-4 py-4 font-semibold">
                                                    Role
                                                </th>
                                                <th className="px-4 py-4 font-semibold">
                                                    Joined
                                                </th>
                                                <th className="px-4 py-4 font-semibold">
                                                    Email Status
                                                </th>
                                                <th className="px-4 py-4 text-right font-semibold">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {filteredUsers.map((item) => {
                                                const isUpdating =
                                                    updatingUserId === item.id;

                                                return (
                                                    <tr
                                                        key={item.id}
                                                        className="border-b border-gray-50 last:border-0 hover:bg-orange-50/30"
                                                    >
                                                        <td className="px-4 py-4">
                                                            <div className="flex items-center gap-3">
                                                                {item.image ? (
                                                                    <Image
                                                                        loader={imageLoader}
                                                                        src={item.image}
                                                                        alt={item.name || "User profile"}
                                                                        width={40}
                                                                        height={40}
                                                                        unoptimized
                                                                        className="h-10 w-10 rounded-full object-cover"
                                                                    />
                                                                ) : (
                                                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">
                                                                        {(item.name || item.email || "U")
                                                                            .charAt(0)
                                                                            .toUpperCase()}
                                                                    </div>
                                                                )}

                                                                <div className="min-w-0">
                                                                    <p className="max-w-[190px] truncate text-sm font-semibold text-gray-800">
                                                                        {item.name || "Unnamed User"}
                                                                    </p>
                                                                    <p className="max-w-[190px] truncate text-xs text-gray-500">
                                                                        {item.email}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td className="px-4 py-4">
                                                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getRoleStyle(item.role)}`}>
                                                                {formatRole(item.role)}
                                                            </span>
                                                        </td>

                                                        <td className="px-4 py-4 text-sm text-gray-500">
                                                            {formatDate(item.createdAt)}
                                                        </td>

                                                        <td className="px-4 py-4">
                                                            {item.emailVerified ? (
                                                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600">
                                                                    <CheckCircle2 size={14} />
                                                                    Verified
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                                                                    <Clock3 size={14} />
                                                                    Unverified
                                                                </span>
                                                            )}
                                                        </td>

                                                        <td className="px-4 py-4 text-right">
                                                            {item.role === "customer" && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleRoleUpdate(item, "catering_manager")
                                                                    }
                                                                    disabled={updatingUserId !== null}
                                                                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
                                                                >
                                                                    {isUpdating ? (
                                                                        <RefreshCw size={13} className="animate-spin" />
                                                                    ) : (
                                                                        <ShieldCheck size={14} />
                                                                    )}
                                                                    Approve Manager
                                                                </button>
                                                            )}

                                                            {item.role === "catering_manager" && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleRoleUpdate(item, "customer")
                                                                    }
                                                                    disabled={updatingUserId !== null}
                                                                    className="inline-flex items-center gap-1.5 rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700 transition hover:bg-orange-100 disabled:opacity-50"
                                                                >
                                                                    {isUpdating ? (
                                                                        <RefreshCw size={13} className="animate-spin" />
                                                                    ) : (
                                                                        <UserRound size={14} />
                                                                    )}
                                                                    Make Customer
                                                                </button>
                                                            )}

                                                            {item.role === "admin" && (
                                                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600">
                                                                    <Shield size={14} />
                                                                    Protected
                                                                </span>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Mobile User Cards */}
                                <div className="space-y-4 md:hidden">
                                    {filteredUsers.map((item) => {
                                        const isUpdating =
                                            updatingUserId === item.id;

                                        return (
                                            <article
                                                key={item.id}
                                                className="rounded-xl border border-gray-100 p-4"
                                            >
                                                <div className="flex items-start gap-3">
                                                    {item.image ? (
                                                        <Image
                                                            loader={imageLoader}
                                                            src={item.image}
                                                            alt={item.name || "User profile"}
                                                            width={44}
                                                            height={44}
                                                            unoptimized
                                                            className="h-11 w-11 shrink-0 rounded-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-600">
                                                            {(item.name || item.email || "U")
                                                                .charAt(0)
                                                                .toUpperCase()}
                                                        </div>
                                                    )}

                                                    <div className="min-w-0 flex-1">
                                                        <h3 className="break-words text-sm font-bold">
                                                            {item.name || "Unnamed User"}
                                                        </h3>

                                                        <p className="mt-1 break-all text-xs text-gray-500">
                                                            {item.email}
                                                        </p>

                                                        <div className="mt-2 flex flex-wrap items-center gap-2">
                                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getRoleStyle(item.role)}`}>
                                                                {formatRole(item.role)}
                                                            </span>

                                                            <span className="text-xs text-gray-400">
                                                                Joined {formatDate(item.createdAt)}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3">
                                                    <span className={`text-xs font-semibold ${item.emailVerified ? "text-green-600" : "text-amber-600"}`}>
                                                        {item.emailVerified
                                                            ? "Email verified"
                                                            : "Email unverified"}
                                                    </span>

                                                    {item.role === "customer" && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleRoleUpdate(item, "catering_manager")
                                                            }
                                                            disabled={updatingUserId !== null}
                                                            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50"
                                                        >
                                                            {isUpdating ? (
                                                                <RefreshCw size={13} className="animate-spin" />
                                                            ) : (
                                                                <ShieldCheck size={14} />
                                                            )}
                                                            Approve Manager
                                                        </button>
                                                    )}

                                                    {item.role === "catering_manager" && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleRoleUpdate(item, "customer")
                                                            }
                                                            disabled={updatingUserId !== null}
                                                            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700 hover:bg-orange-100 disabled:opacity-50"
                                                        >
                                                            {isUpdating ? (
                                                                <RefreshCw size={13} className="animate-spin" />
                                                            ) : (
                                                                <UserRound size={14} />
                                                            )}
                                                            Make Customer
                                                        </button>
                                                    )}

                                                    {item.role === "admin" && (
                                                        <span className="text-xs font-semibold text-purple-600">
                                                            Protected Admin
                                                        </span>
                                                    )}
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            </>
                        )}

                        {!loading && !error && filteredUsers.length > 0 && (
                            <p className="mt-6 text-center text-xs text-gray-400">
                                Showing {filteredUsers.length} of {users.length} loaded users
                            </p>
                        )}
                    </div>
                </section>

                {/* Quick Links */}
                <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Link
                        href="/packages"
                        className="group flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-orange-200 hover:shadow-md"
                    >
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                                <LayoutDashboard size={22} />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                    Package Management
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    View available catering packages
                                </p>
                            </div>
                        </div>

                        <ArrowUpRight
                            size={20}
                            className="text-gray-400 transition group-hover:text-orange-600"
                        />
                    </Link>

                    <Link
                        href="/dashboard/manager"
                        className="group flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-orange-200 hover:shadow-md"
                    >
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                                <CalendarDays size={22} />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                    Booking Management
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Open booking management
                                </p>
                            </div>
                        </div>

                        <ArrowUpRight
                            size={20}
                            className="text-gray-400 transition group-hover:text-orange-600"
                        />
                    </Link>
                </section>

            </div>
        </main>
    );
}

