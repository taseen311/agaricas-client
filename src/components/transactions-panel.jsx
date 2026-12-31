"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    AlertCircle,
    ArrowLeft,
    CheckCircle2,
    Clock3,
    CreditCard,
    Eye,
    Receipt,
    RefreshCw,
    Search,
    X,
    XCircle,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_BASE =
    process.env.NEXT_PUBLIC_API_URL || "https://agaricas-server.vercel.app";

const STATUS_FILTERS = ["all", "success", "pending", "failed", "cancelled"];

function formatCurrency(amount, currency = "BDT") {
    const formatted = Number(amount || 0).toLocaleString("en-BD", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });
    return currency === "BDT" ? `৳${formatted}` : `${currency} ${formatted}`;
}

function formatDateTime(value) {
    if (!value) return "—";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return "—";
    return parsed.toLocaleString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function getStatusBadge(status = "") {
    const map = {
        success: {
            label: "Paid",
            className: "bg-green-100 text-green-700",
            icon: CheckCircle2,
        },
        pending: {
            label: "Pending",
            className: "bg-amber-100 text-amber-700",
            icon: Clock3,
        },
        failed: {
            label: "Failed",
            className: "bg-red-100 text-red-700",
            icon: XCircle,
        },
        cancelled: {
            label: "Cancelled",
            className: "bg-gray-100 text-gray-600",
            icon: XCircle,
        },
    };
    return (
        map[status] || {
            label: status || "Unknown",
            className: "bg-gray-100 text-gray-600",
            icon: Receipt,
        }
    );
}

async function fetchTransactions(endpoint) {
    const tokenResult = await authClient.token();
    const token = tokenResult?.data?.token;

    if (!token) {
        throw new Error("Please sign in to view transactions.");
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok || !payload?.success) {
        throw new Error(
            payload?.message || "Failed to load transactions."
        );
    }

    return Array.isArray(payload.data) ? payload.data : [];
}

export default function TransactionsPanel({
    endpoint = "/api/payments",
    title = "Transactions",
    subtitle = "Monitor payment records, transaction statuses, and revenue.",
    backHref = "/dashboard/admin",
    backLabel = "Back to Dashboard",
    isCustomer = false,
}) {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedTx, setSelectedTx] = useState(null);

    const loadTransactions = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const list = await fetchTransactions(endpoint);
            setTransactions(list);
        } catch (err) {
            setError(err.message || "Could not load transactions.");
        } finally {
            setLoading(false);
        }
    }, [endpoint]);

    useEffect(() => {
        let active = true;

        async function init() {
            try {
                setLoading(true);
                setError("");
                const list = await fetchTransactions(endpoint);
                if (active) setTransactions(list);
            } catch (err) {
                if (active) {
                    setError(err.message || "Could not load transactions.");
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        init();
        return () => {
            active = false;
        };
    }, [endpoint]);

    const stats = useMemo(() => {
        const successful = transactions.filter((tx) => tx.status === "success");
        const pending = transactions.filter((tx) => tx.status === "pending");
        const failed = transactions.filter((tx) =>
            ["failed", "cancelled"].includes(tx.status)
        );

        const totalRevenue = successful.reduce(
            (sum, tx) => sum + Number(tx.amount || 0),
            0
        );
        const pendingAmount = pending.reduce(
            (sum, tx) => sum + Number(tx.amount || 0),
            0
        );

        return {
            totalCount: transactions.length,
            totalRevenue,
            successCount: successful.length,
            pendingCount: pending.length,
            pendingAmount,
            failedCount: failed.length,
        };
    }, [transactions]);

    const filteredTransactions = useMemo(() => {
        const q = search.trim().toLowerCase();

        return transactions.filter((tx) => {
            const matchesStatus =
                statusFilter === "all" || tx.status === statusFilter;

            const matchesQuery =
                !q ||
                [
                    tx.tranId,
                    tx.bookingId,
                    tx.userEmail,
                    tx.paymentMethod,
                    tx.bankTransactionId,
                    tx.cardType,
                ].some((field) =>
                    String(field || "").toLowerCase().includes(q)
                );

            return matchesStatus && matchesQuery;
        });
    }, [transactions, search, statusFilter]);

    const statCards = [
        {
            label: isCustomer ? "Total Paid" : "Total Revenue Received",
            value: formatCurrency(stats.totalRevenue),
            sub: `${stats.successCount} successful`,
            icon: CheckCircle2,
            color: "bg-green-100 text-green-700",
        },
        {
            label: "Pending Amount",
            value: formatCurrency(stats.pendingAmount),
            sub: `${stats.pendingCount} pending`,
            icon: Clock3,
            color: "bg-amber-100 text-amber-700",
        },
        {
            label: "Failed / Cancelled",
            value: stats.failedCount,
            sub: "Unsuccessful attempts",
            icon: XCircle,
            color: "bg-red-100 text-red-700",
        },
        {
            label: "Total Transactions",
            value: stats.totalCount,
            sub: "All payment records",
            icon: Receipt,
            color: "bg-orange-100 text-orange-600",
        },
    ];

    return (
        <main className="min-h-screen bg-[#faf9f6] px-4 pb-12 pt-28 text-gray-800 sm:px-6 sm:pt-32 lg:px-10">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <Link
                            href={backHref}
                            className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:text-orange-700"
                        >
                            <ArrowLeft size={16} />
                            {backLabel}
                        </Link>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            {title}
                        </h1>
                        <p className="mt-2 text-sm text-gray-500">
                            {subtitle}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={loadTransactions}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:opacity-60"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Summary cards */}
                <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.label}
                                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            {card.label}
                                        </p>
                                        <p className="mt-2 text-2xl font-bold">
                                            {loading ? "—" : card.value}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-400">
                                            {card.sub}
                                        </p>
                                    </div>
                                    <div className={`rounded-xl p-3 ${card.color}`}>
                                        <Icon size={22} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* Table card */}
                <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 p-5 sm:p-6">
                        <div className="relative mb-4">
                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={
                                    isCustomer
                                        ? "Search by transaction ID, booking ID, method..."
                                        : "Search by transaction ID, customer email, booking ID..."
                                }
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white"
                            />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {STATUS_FILTERS.map((status) => (
                                <button
                                    key={status}
                                    type="button"
                                    onClick={() => setStatusFilter(status)}
                                    className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${statusFilter === status
                                        ? "bg-orange-600 text-white"
                                        : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                                        }`}
                                >
                                    {status === "success" ? "Paid" : status}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-5 sm:p-6">
                        {error && (
                            <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                                <div>
                                    <p className="font-semibold">
                                        Unable to load transactions
                                    </p>
                                    <p className="mt-1">{error}</p>
                                </div>
                            </div>
                        )}

                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
                                <p className="mt-4 text-sm text-gray-500">
                                    Loading transactions...
                                </p>
                            </div>
                        ) : error ? (
                            <div className="py-8 text-center">
                                <button
                                    type="button"
                                    onClick={loadTransactions}
                                    className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : filteredTransactions.length === 0 ? (
                            <div className="py-16 text-center">
                                <CreditCard
                                    size={42}
                                    className="mx-auto text-gray-300"
                                />
                                <h2 className="mt-4 font-semibold text-gray-700">
                                    No transactions found
                                </h2>
                                <p className="mt-2 text-sm text-gray-500">
                                    {transactions.length === 0
                                        ? "Payment records will appear here once a booking payment is initiated."
                                        : "No transactions match your current search or filter."}
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* Desktop table */}
                                <div className="hidden overflow-x-auto md:block">
                                    <table className="w-full min-w-[780px] text-left">
                                        <thead>
                                            <tr className="border-b border-gray-100 text-xs uppercase tracking-wide text-gray-400">
                                                <th className="px-4 py-3 font-semibold">
                                                    Transaction ID
                                                </th>
                                                {!isCustomer && (
                                                    <th className="px-4 py-3 font-semibold">
                                                        Customer
                                                    </th>
                                                )}
                                                <th className="px-4 py-3 font-semibold">
                                                    Amount
                                                </th>
                                                <th className="px-4 py-3 font-semibold">
                                                    Method
                                                </th>
                                                <th className="px-4 py-3 font-semibold">
                                                    Status
                                                </th>
                                                <th className="px-4 py-3 font-semibold">
                                                    Date
                                                </th>
                                                <th className="px-4 py-3 text-right font-semibold">
                                                    Details
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredTransactions.map((tx) => {
                                                const badge = getStatusBadge(tx.status);
                                                const BadgeIcon = badge.icon;
                                                return (
                                                    <tr
                                                        key={tx._id || tx.tranId}
                                                        className="border-b border-gray-50 last:border-0 hover:bg-orange-50/30"
                                                    >
                                                        <td className="px-4 py-4 font-mono text-xs font-semibold text-gray-800">
                                                            {tx.tranId}
                                                        </td>
                                                        {!isCustomer && (
                                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                                {tx.userEmail || "—"}
                                                            </td>
                                                        )}
                                                        <td className="px-4 py-4 text-sm font-bold text-gray-900">
                                                            {formatCurrency(
                                                                tx.amount,
                                                                tx.currency
                                                            )}
                                                        </td>
                                                        <td className="px-4 py-4 text-sm text-gray-600">
                                                            {tx.cardType || tx.paymentMethod || "SSLCOMMERZ"}
                                                        </td>
                                                        <td className="px-4 py-4">
                                                            <span
                                                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${badge.className}`}
                                                            >
                                                                <BadgeIcon size={13} />
                                                                {badge.label}
                                                            </span>
                                                        </td>
                                                        <td className="px-4 py-4 text-xs text-gray-500">
                                                            {formatDateTime(tx.createdAt)}
                                                        </td>
                                                        <td className="px-4 py-4 text-right">
                                                            <button
                                                                type="button"
                                                                onClick={() => setSelectedTx(tx)}
                                                                className="inline-flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-orange-100 hover:text-orange-700"
                                                            >
                                                                <Eye size={14} />
                                                                View
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Mobile cards */}
                                <div className="space-y-4 md:hidden">
                                    {filteredTransactions.map((tx) => {
                                        const badge = getStatusBadge(tx.status);
                                        const BadgeIcon = badge.icon;
                                        return (
                                            <article
                                                key={tx._id || tx.tranId}
                                                className="rounded-xl border border-gray-100 p-4"
                                            >
                                                <div className="flex items-start justify-between gap-2">
                                                    <p className="break-all font-mono text-xs font-bold text-gray-800">
                                                        {tx.tranId}
                                                    </p>
                                                    <span
                                                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${badge.className}`}
                                                    >
                                                        <BadgeIcon size={12} />
                                                        {badge.label}
                                                    </span>
                                                </div>

                                                {!isCustomer && (
                                                    <p className="mt-2 break-all text-xs text-gray-500">
                                                        {tx.userEmail || "—"}
                                                    </p>
                                                )}

                                                <div className="mt-3 flex items-center justify-between">
                                                    <p className="text-lg font-bold text-orange-600">
                                                        {formatCurrency(
                                                            tx.amount,
                                                            tx.currency
                                                        )}
                                                    </p>
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedTx(tx)}
                                                        className="inline-flex items-center gap-1 rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700"
                                                    >
                                                        <Eye size={13} />
                                                        Details
                                                    </button>
                                                </div>

                                                <p className="mt-2 text-xs text-gray-400">
                                                    {formatDateTime(tx.createdAt)}
                                                </p>
                                            </article>
                                        );
                                    })}
                                </div>
                            </>
                        )}

                        {!loading && !error && filteredTransactions.length > 0 && (
                            <p className="mt-6 text-center text-xs text-gray-400">
                                Showing {filteredTransactions.length} of{" "}
                                {transactions.length} transactions
                            </p>
                        )}
                    </div>
                </section>
            </div>

            {/* Transaction Details Modal */}
            {selectedTx && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedTx(null)}
                >
                    <div
                        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                                    Transaction Details
                                </p>
                                <h2 className="mt-1 break-all font-mono text-sm font-bold text-gray-900">
                                    {selectedTx.tranId}
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedTx(null)}
                                aria-label="Close modal"
                                className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <dl className="mt-5 space-y-3 text-sm">
                            {[
                                ["Amount", formatCurrency(selectedTx.amount, selectedTx.currency)],
                                ["Status", getStatusBadge(selectedTx.status).label],
                                ["Booking ID", selectedTx.bookingId || "—"],
                                ["Customer Email", selectedTx.userEmail || "—"],
                                ["Payment Method", selectedTx.cardType || selectedTx.paymentMethod || "SSLCOMMERZ"],
                                ["Bank Transaction ID", selectedTx.bankTransactionId || "—"],
                                ["Validation ID", selectedTx.validationId || "—"],
                                ["Initiated At", formatDateTime(selectedTx.createdAt)],
                                ["Validated At", formatDateTime(selectedTx.validatedAt)],
                            ].map(([label, value]) => (
                                <div
                                    key={label}
                                    className="flex items-start justify-between gap-4 border-b border-gray-50 pb-2 last:border-0"
                                >
                                    <dt className="text-gray-500">{label}</dt>
                                    <dd className="break-all text-right font-semibold text-gray-800">
                                        {value}
                                    </dd>
                                </div>
                            ))}

                            {selectedTx.failureReason && (
                                <div className="rounded-xl bg-red-50 p-3 text-xs text-red-700">
                                    <span className="font-bold">Failure Reason: </span>
                                    {selectedTx.failureReason}
                                </div>
                            )}
                        </dl>

                        <button
                            type="button"
                            onClick={() => setSelectedTx(null)}
                            className="mt-6 w-full rounded-xl bg-orange-600 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}
