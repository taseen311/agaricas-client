
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
    Search,
    SlidersHorizontal,
    ArrowUpRight,
    Users,
    PackageOpen,
} from "lucide-react";
import MushroomIcon from "@/components/mushroom-icon";

import { fetchPackages, toPackageCard } from "@/lib/api";

const categories = [
    "All",
    "Wedding",
    "Corporate",
    "Family",
    "Birthday",
    "Party",
];

export default function PackagesPage() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sort, setSort] = useState("featured");
    const [page, setPage] = useState(1);

    const [packages, setPackages] = useState([]);
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalPackages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);

    const hasFilters = Boolean(
        search.trim() || category !== "All" || minPrice !== "" || maxPrice !== "" || sort !== "featured"
    );

    useEffect(() => {
        const controller = new AbortController();

        async function loadPackages() {
            try {
                setLoading(true);
                setError("");

                const result = await fetchPackages(
                    { search, category, minPrice, maxPrice, sort, page, limit: 6 },
                    controller.signal
                );

                setPackages(result.packages.map(toPackageCard));
                if (result.pagination) {
                    setPagination(result.pagination);
                }
            } catch (err) {
                if (err.name === "AbortError") return;

                setError(err.message || "Failed to load packages");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        // Debounce typing in the search/price inputs; category, sort and page load instantly
        const timer = setTimeout(loadPackages, search || minPrice || maxPrice ? 300 : 0);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [search, category, minPrice, maxPrice, sort, page, attempt]);

    const clearFilters = () => {
        setSearch("");
        setCategory("All");
        setMinPrice("");
        setMaxPrice("");
        setSort("featured");
        setPage(1);
    };

    return (
        <main className="min-h-screen bg-[#fbf8f1] text-[#292820]">

            {/* Hero */}
            <section className="relative overflow-hidden bg-[#292820] px-5 pb-24 pt-36 text-white md:px-12">
                <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#df513e]/20 blur-3xl" />
                <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#eecb70]/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#eecb70]"
                    >
                        GOOD FOOD, BEAUTIFUL MOMENTS
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="max-w-3xl text-5xl font-black leading-[1.08] md:text-7xl"
                    >
                        Find the perfect
                        <span className="block font-serif italic font-normal text-[#eecb70]">
                            catering package.
                        </span>
                    </motion.h1>

                    <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 md:text-base">
                        From intimate family gatherings to grand celebrations,
                        discover food experiences made for your special moments.
                    </p>

                    <div className="mt-10 flex items-center gap-3 text-sm text-white/60">
                        <MushroomIcon size={18} />
                        Explore our catering collections
                    </div>
                </div>
            </section>

            {/* Package Collection */}
            <section className="mx-auto max-w-7xl px-5 py-16 md:px-12">

                {/* Section Heading & Search */}
                <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                            OUR COLLECTION
                        </p>

                        <h2 className="text-3xl font-black md:text-4xl">
                            Explore packages
                        </h2>

                        <p className="mt-2 text-sm text-[#817e73]">
                            Find something delicious for every occasion.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="flex items-center gap-2 rounded-full border border-[#eee7dc] bg-white px-4 py-3">
                            <Search size={17} className="text-[#817e73]" />

                            <input
                                type="search"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setPage(1);
                                }}
                                placeholder="Search packages..."
                                aria-label="Search packages"
                                className="w-full bg-transparent text-sm outline-none sm:w-48"
                            />
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-[#eee7dc] bg-white px-4 py-3">
                            <input
                                type="number"
                                min="0"
                                value={minPrice}
                                onChange={(e) => {
                                    setMinPrice(e.target.value);
                                    setPage(1);
                                }}
                                placeholder="Min ৳"
                                aria-label="Minimum price"
                                className="w-20 bg-transparent text-sm outline-none"
                            />
                            <span className="text-[#c5beb2]">–</span>
                            <input
                                type="number"
                                min="0"
                                value={maxPrice}
                                onChange={(e) => {
                                    setMaxPrice(e.target.value);
                                    setPage(1);
                                }}
                                placeholder="Max ৳"
                                aria-label="Maximum price"
                                className="w-20 bg-transparent text-sm outline-none"
                            />
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-[#eee7dc] bg-white px-4 py-3">
                            <SlidersHorizontal size={16} className="text-[#817e73]" />

                            <select
                                value={sort}
                                onChange={(e) => {
                                    setSort(e.target.value);
                                    setPage(1);
                                }}
                                aria-label="Sort packages"
                                className="bg-transparent text-sm outline-none"
                            >
                                <option value="featured">Featured</option>
                                <option value="low">Price: Low to High</option>
                                <option value="high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Category Filters */}
                <div className="mb-10 flex flex-wrap gap-2">
                    {categories.map((item) => (
                        <button
                            key={item}
                            onClick={() => {
                                setCategory(item);
                                setPage(1);
                            }}
                            aria-pressed={category === item}
                            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${category === item
                                    ? "bg-[#df513e] text-white shadow-lg shadow-[#df513e]/20"
                                    : "border border-[#eee7dc] bg-white text-[#817e73] hover:border-[#df513e] hover:text-[#df513e]"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Results Count */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-[#817e73]">
                        {loading ? (
                            "Loading packages..."
                        ) : (
                            <>
                                Showing{" "}
                                <span className="font-bold text-[#292820]">
                                    {packages.length}
                                </span>{" "}
                                of{" "}
                                <span className="font-bold text-[#292820]">
                                    {pagination.totalPackages ?? packages.length}
                                </span>{" "}
                                packages
                            </>
                        )}
                    </p>

                    {hasFilters && (
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="text-xs font-bold text-[#df513e] transition hover:underline"
                        >
                            Clear filters
                        </button>
                    )}
                </div>

                {/* Package Cards */}
                {loading ? (
                    <div
                        className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
                        aria-hidden="true"
                    >
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-[1.7rem] border border-[#eee7dc] bg-white animate-pulse"
                            >
                                <div className="h-64 bg-[#eee7dc]" />
                                <div className="space-y-3 p-6">
                                    <div className="h-6 w-2/3 rounded bg-[#eee7dc]" />
                                    <div className="h-4 rounded bg-[#f4efe5]" />
                                    <div className="h-4 w-5/6 rounded bg-[#f4efe5]" />
                                    <div className="mt-5 h-10 rounded-full bg-[#f4efe5]" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="rounded-3xl border border-dashed border-[#d9d0c2] py-24 text-center">
                        <PackageOpen
                            className="mx-auto mb-4 text-[#817e73]"
                            size={35}
                        />

                        <h3 className="text-xl font-bold">
                            Couldn&apos;t load packages
                        </h3>

                        <p className="mt-2 text-sm text-[#817e73]">{error}</p>

                        <button
                            onClick={() => setAttempt((value) => value + 1)}
                            className="mt-5 rounded-full bg-[#df513e] px-6 py-3 text-sm font-bold text-white"
                        >
                            Try again
                        </button>
                    </div>
                ) : packages.length > 0 ? (
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {packages.map((item, index) => (
                            <motion.article
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    delay: index * 0.07,
                                    duration: 0.5,
                                }}
                                className="group overflow-hidden rounded-[1.7rem] border border-[#eee7dc] bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#292820]/10"
                            >
                                {/* Image */}
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                                    {item.tag && (
                                        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#292820] backdrop-blur">
                                            {item.tag}
                                        </span>
                                    )}

                                    <span className="absolute bottom-5 left-5 rounded-full bg-[#486b50] px-4 py-2 text-xs font-semibold text-white">
                                        {item.category}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="text-xl font-black">
                                            {item.name}
                                        </h3>

                                        <p className="shrink-0 text-right">
                                            <span className="block text-xs text-[#817e73]">
                                                Starting from
                                            </span>

                                            <span className="text-xl font-black text-[#df513e]">
                                                ৳{item.price}
                                            </span>

                                            <span className="text-xs text-[#817e73]">
                                                {" "}/ person
                                            </span>
                                        </p>
                                    </div>

                                    <p className="mt-3 min-h-12 text-sm leading-6 text-[#817e73]">
                                        {item.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-[#eee7dc] pt-5">
                                        <span className="flex items-center gap-2 text-xs font-medium text-[#817e73]">
                                            <Users size={15} />
                                            {item.guests}
                                        </span>

                                        <Link
                                            href={`/packages/${item.id}`}
                                            className="flex items-center gap-2 rounded-full bg-[#292820] px-5 py-3 text-xs font-bold text-white transition-all hover:bg-[#df513e]"
                                        >
                                            Explore
                                            <ArrowUpRight size={15} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-dashed border-[#d9d0c2] py-24 text-center">
                        <PackageOpen
                            className="mx-auto mb-4 text-[#817e73]"
                            size={35}
                        />

                        <h3 className="text-xl font-bold">
                            No packages found
                        </h3>

                        <p className="mt-2 text-sm text-[#817e73]">
                            Try another search or category.
                        </p>

                        <button
                            onClick={clearFilters}
                            className="mt-5 rounded-full bg-[#df513e] px-6 py-3 text-sm font-bold text-white"
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                {/* Pagination */}
                {!loading && !error && pagination.totalPages > 1 && (
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                        <button
                            type="button"
                            disabled={!pagination.hasPreviousPage}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            className="rounded-full border border-[#eee7dc] bg-white px-5 py-2.5 text-sm font-semibold text-[#292820] transition hover:border-[#df513e] hover:text-[#df513e] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        {Array.from({ length: pagination.totalPages }).map((_, idx) => {
                            const pageNum = idx + 1;
                            return (
                                <button
                                    key={pageNum}
                                    type="button"
                                    onClick={() => setPage(pageNum)}
                                    className={`h-10 w-10 rounded-full text-sm font-bold transition ${pageNum === pagination.currentPage
                                        ? "bg-[#df513e] text-white shadow-md shadow-[#df513e]/20"
                                        : "border border-[#eee7dc] bg-white text-[#817e73] hover:border-[#df513e] hover:text-[#df513e]"
                                        }`}
                                >
                                    {pageNum}
                                </button>
                            );
                        })}

                        <button
                            type="button"
                            disabled={!pagination.hasNextPage}
                            onClick={() =>
                                setPage((p) =>
                                    Math.min(pagination.totalPages, p + 1)
                                )
                            }
                            className="rounded-full border border-[#eee7dc] bg-white px-5 py-2.5 text-sm font-semibold text-[#292820] transition hover:border-[#df513e] hover:text-[#df513e] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}
