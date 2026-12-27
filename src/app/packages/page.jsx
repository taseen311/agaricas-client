
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
    Search,
    SlidersHorizontal,
    ArrowUpRight,
    Users,
    Sparkles,
    PackageOpen,
} from "lucide-react";

const packages = [
    {
        id: "wedding-feast",
        name: "Wedding Feast",
        category: "Wedding",
        price: 850,
        guests: "100–500 guests",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000&q=85",
        description: "An elegant dining experience for your special day.",
        tag: "Popular",
    },
    {
        id: "corporate-lunch",
        name: "Corporate Lunch",
        category: "Corporate",
        price: 550,
        guests: "30–200 guests",
        image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1000&q=85",
        description: "Professional catering for meetings and office events.",
        tag: "Business Choice",
    },
    {
        id: "family-celebration",
        name: "Family Celebration",
        category: "Family",
        price: 650,
        guests: "20–100 guests",
        image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=1000&q=85",
        description: "Delicious food for memorable family gatherings.",
        tag: "Family Favorite",
    },
    {
        id: "birthday-special",
        name: "Birthday Special",
        category: "Birthday",
        price: 450,
        guests: "15–80 guests",
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1000&q=85",
        description: "Make every birthday celebration extra special.",
        tag: "Festive",
    },
    {
        id: "premium-buffet",
        name: "Premium Buffet",
        category: "Wedding",
        price: 1100,
        guests: "100–400 guests",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=85",
        description: "A premium buffet experience with delightful dishes.",
        tag: "Premium",
    },
    {
        id: "party-platter",
        name: "Party Platter",
        category: "Party",
        price: 400,
        guests: "10–60 guests",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=85",
        description: "A delightful selection for casual parties and get-togethers.",
        tag: "Budget Friendly",
    },
];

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
    const [sort, setSort] = useState("featured");

    const filteredPackages = useMemo(() => {
        const result = packages.filter((item) => {
            const matchesSearch =
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.description.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || item.category === category;

            return matchesSearch && matchesCategory;
        });

        if (sort === "low") {
            result.sort((a, b) => a.price - b.price);
        }

        if (sort === "high") {
            result.sort((a, b) => b.price - a.price);
        }

        return result;
    }, [search, category, sort]);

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
                        <Sparkles size={17} className="text-[#eecb70]" />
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
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search packages..."
                                aria-label="Search packages"
                                className="w-full bg-transparent text-sm outline-none sm:w-48"
                            />
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-[#eee7dc] bg-white px-4 py-3">
                            <SlidersHorizontal size={16} className="text-[#817e73]" />

                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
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
                            onClick={() => setCategory(item)}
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
                <div className="mb-6 flex items-center justify-between">
                    <p className="text-sm text-[#817e73]">
                        Showing{" "}
                        <span className="font-bold text-[#292820]">
                            {filteredPackages.length}
                        </span>{" "}
                        packages
                    </p>
                </div>

                {/* Package Cards */}
                {filteredPackages.length > 0 ? (
                    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredPackages.map((item, index) => (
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

                                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#292820] backdrop-blur">
                                        {item.tag}
                                    </span>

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
                            onClick={() => {
                                setSearch("");
                                setCategory("All");
                                setSort("featured");
                            }}
                            className="mt-5 rounded-full bg-[#df513e] px-6 py-3 text-sm font-bold text-white"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}
