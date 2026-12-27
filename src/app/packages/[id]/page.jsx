
"use client";

import { useState } from "react";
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

const packages = [
    {
        id: "wedding-feast",
        name: "Wedding Feast",
        category: "Wedding",
        price: 850,
        minGuests: 100,
        maxGuests: 500,
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1400&q=90",
        description:
            "An elegant dining experience designed to make your wedding celebration unforgettable. Enjoy a carefully curated menu, beautiful presentation and delicious food prepared for your special day.",
        tag: "Popular Choice",
        features: [
            "Premium wedding menu",
            "Professional catering team",
            "Beautiful food presentation",
            "Freshly prepared dishes",
            "Customizable menu options",
        ],
        menu: [
            {
                category: "Welcome Drinks",
                items: [
                    ["Borhani", "Traditional spiced yogurt drink"],
                    ["Fresh Lemonade", "Refreshing lemon drink"],
                ],
            },
            {
                category: "Main Course",
                items: [
                    ["Chicken Roast", "Classic Bengali-style chicken roast"],
                    ["Mutton Rezala", "Rich and aromatic mutton curry"],
                    ["Kacchi Biryani", "Traditional fragrant biryani"],
                    ["Plain Polao", "Flavorful aromatic rice"],
                ],
            },
            {
                category: "Sides & Salad",
                items: [
                    ["Fresh Garden Salad", "Seasonal fresh vegetables"],
                    ["Jali Kebab", "Crispy spiced kebab"],
                    ["Mixed Vegetable", "Seasonal vegetable preparation"],
                ],
            },
            {
                category: "Desserts",
                items: [
                    ["Jorda", "Traditional sweet yellow rice"],
                    ["Firni", "Creamy rice pudding"],
                    ["Soft Drinks", "Assorted soft drinks"],
                ],
            },
        ],
    },
    {
        id: "corporate-lunch",
        name: "Corporate Lunch",
        category: "Corporate",
        price: 550,
        minGuests: 30,
        maxGuests: 200,
        image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1400&q=90",
        description:
            "Make your corporate meetings and business gatherings more enjoyable with professionally organized catering and delicious meals.",
        tag: "Business Choice",
        features: [
            "Professional lunch menu",
            "Organized food service",
            "Freshly prepared meals",
            "Flexible menu options",
            "Suitable for office events",
        ],
        menu: [
            {
                category: "Welcome Drinks",
                items: [
                    ["Fresh Lemonade", "Chilled refreshing lemon drink"],
                    ["Mineral Water", "Bottled drinking water"],
                ],
            },
            {
                category: "Main Course",
                items: [
                    ["Chicken Biryani", "Aromatic rice with chicken"],
                    ["Chicken Curry", "Traditional chicken preparation"],
                    ["Vegetable Fried Rice", "Rice tossed with fresh vegetables"],
                ],
            },
            {
                category: "Sides",
                items: [
                    ["Fresh Salad", "Seasonal vegetable salad"],
                    ["Chicken Fry", "Crispy fried chicken"],
                ],
            },
            {
                category: "Desserts",
                items: [
                    ["Firni", "Traditional creamy dessert"],
                    ["Soft Drinks", "Assorted soft drinks"],
                ],
            },
        ],
    },
    {
        id: "family-celebration",
        name: "Family Celebration",
        category: "Family",
        price: 650,
        minGuests: 20,
        maxGuests: 100,
        image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=1400&q=90",
        description:
            "Bring everyone together with a delicious spread made for family gatherings, reunions and memorable moments.",
        tag: "Family Favorite",
        features: [
            "Family-friendly menu",
            "Delicious traditional dishes",
            "Fresh ingredients",
            "Flexible food selection",
            "Friendly catering service",
        ],
        menu: [
            {
                category: "Welcome Drinks",
                items: [
                    ["Borhani", "Traditional yogurt-based drink"],
                    ["Fresh Juice", "Seasonal fruit juice"],
                ],
            },
            {
                category: "Main Course",
                items: [
                    ["Chicken Roast", "Bengali-style roasted chicken"],
                    ["Beef Bhuna", "Slow-cooked spicy beef"],
                    ["Morog Polao", "Fragrant rice with chicken"],
                ],
            },
            {
                category: "Sides",
                items: [
                    ["Vegetable Curry", "Fresh seasonal vegetables"],
                    ["Fresh Salad", "Crisp garden salad"],
                    ["Chicken Kebab", "Grilled spiced chicken"],
                ],
            },
            {
                category: "Desserts",
                items: [
                    ["Jorda", "Traditional sweet rice"],
                    ["Firni", "Creamy rice pudding"],
                ],
            },
        ],
    },
    {
        id: "birthday-special",
        name: "Birthday Special",
        category: "Birthday",
        price: 450,
        minGuests: 15,
        maxGuests: 80,
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1400&q=90",
        description:
            "Celebrate birthdays with delightful food, joyful moments and a menu that brings everyone together.",
        tag: "Festive Choice",
        features: [
            "Birthday party menu",
            "Delicious party dishes",
            "Fresh food preparation",
            "Flexible menu selection",
            "Suitable for all ages",
        ],
        menu: [
            {
                category: "Snacks",
                items: [
                    ["Chicken Nuggets", "Crispy bite-sized chicken"],
                    ["French Fries", "Golden crispy potato fries"],
                    ["Mini Sandwich", "Freshly prepared party sandwiches"],
                ],
            },
            {
                category: "Main Course",
                items: [
                    ["Chicken Fried Rice", "Rice tossed with chicken and vegetables"],
                    ["Chicken Fry", "Crispy fried chicken"],
                    ["Pasta", "Creamy party-style pasta"],
                ],
            },
            {
                category: "Desserts",
                items: [
                    ["Birthday Cake", "Celebration cake"],
                    ["Chocolate Brownie", "Rich chocolate dessert"],
                ],
            },
            {
                category: "Drinks",
                items: [
                    ["Soft Drinks", "Assorted chilled drinks"],
                    ["Mineral Water", "Bottled drinking water"],
                ],
            },
        ],
    },
    {
        id: "premium-buffet",
        name: "Premium Buffet",
        category: "Wedding",
        price: 1100,
        minGuests: 100,
        maxGuests: 400,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1400&q=90",
        description:
            "Experience premium buffet catering with an impressive selection of dishes, elegant presentation and exceptional food quality.",
        tag: "Premium",
        features: [
            "Premium buffet selection",
            "Elegant food presentation",
            "Multiple menu options",
            "Professional service team",
            "Freshly prepared dishes",
        ],
        menu: [
            {
                category: "Welcome Drinks",
                items: [
                    ["Borhani", "Special traditional yogurt drink"],
                    ["Fresh Fruit Juice", "Seasonal fruit refreshments"],
                ],
            },
            {
                category: "Main Course",
                items: [
                    ["Kacchi Biryani", "Premium traditional biryani"],
                    ["Mutton Rezala", "Rich slow-cooked mutton curry"],
                    ["Chicken Roast", "Specially marinated roast chicken"],
                    ["Beef Bhuna", "Traditional spicy beef preparation"],
                    ["Morog Polao", "Fragrant chicken rice"],
                ],
            },
            {
                category: "Sides & Starters",
                items: [
                    ["Grilled Chicken", "Herb-marinated grilled chicken"],
                    ["Jali Kebab", "Traditional crispy kebab"],
                    ["Fresh Salad", "Premium garden salad"],
                    ["Mixed Vegetables", "Seasonal vegetable selection"],
                ],
            },
            {
                category: "Desserts",
                items: [
                    ["Jorda", "Traditional sweet rice"],
                    ["Firni", "Creamy rice pudding"],
                    ["Rasmalai", "Soft milk-based dessert"],
                    ["Soft Drinks", "Assorted beverages"],
                ],
            },
        ],
    },
    {
        id: "party-platter",
        name: "Party Platter",
        category: "Party",
        price: 400,
        minGuests: 10,
        maxGuests: 60,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1400&q=90",
        description:
            "A delightful food experience for casual parties, small celebrations and friendly get-togethers.",
        tag: "Budget Friendly",
        features: [
            "Party-friendly food selection",
            "Freshly prepared dishes",
            "Flexible menu choices",
            "Perfect for small gatherings",
            "Convenient catering service",
        ],
        menu: [
            {
                category: "Starters",
                items: [
                    ["Chicken Nuggets", "Crispy chicken bites"],
                    ["French Fries", "Golden potato fries"],
                    ["Chicken Wings", "Spicy chicken wings"],
                ],
            },
            {
                category: "Main Course",
                items: [
                    ["Chicken Fried Rice", "Flavorful chicken fried rice"],
                    ["Chicken Pasta", "Creamy pasta with chicken"],
                    ["Mini Burger", "Freshly prepared mini burgers"],
                ],
            },
            {
                category: "Desserts",
                items: [
                    ["Brownie", "Chocolate brownie bites"],
                    ["Mini Pastry", "Assorted mini pastries"],
                ],
            },
            {
                category: "Drinks",
                items: [
                    ["Soft Drinks", "Assorted chilled beverages"],
                    ["Mineral Water", "Bottled drinking water"],
                ],
            },
        ],
    },
];

export default function PackageDetailsPage() {
    const params = useParams();

    const selectedPackage = packages.find(
        (item) => item.id === params.id
    );

    const [guests, setGuests] = useState(() =>
        selectedPackage
            ? Math.min(
                selectedPackage.maxGuests,
                Math.max(selectedPackage.minGuests, 100)
            )
            : 10
    );

    if (!selectedPackage) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#fbf8f1] px-5">
                <div className="text-center">
                    <h1 className="text-4xl font-black">
                        Package not found
                    </h1>
                    <p className="mt-3 text-[#817e73]">
                        This package may no longer be available.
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

                                <span className="absolute bottom-7 left-7 rounded-full bg-white/90 px-5 py-2.5 text-xs font-bold text-[#292820] backdrop-blur">
                                    {selectedPackage.tag}
                                </span>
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

                        {/* Package Menu */}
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
                                                            <p className="mt-1 text-xs leading-5 text-[#817e73]">
                                                                {description}
                                                            </p>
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

