import Link from "next/link";
import {
    ArrowUpRight,
    Award,
    ChefHat,
    Clock3,
    HeartHandshake,
    ShieldCheck,
} from "lucide-react";
import MushroomIcon from "@/components/mushroom-icon";

export const metadata = {
    title: "About Us",
    description:
        "Learn about Agaricas Cloud Kitchen, our mission, catering standards, and transparent pay-after-service experience.",
};

const values = [
    {
        icon: ChefHat,
        title: "Curated Culinary Craft",
        description:
            "Every package is designed by experienced chefs with balanced starters, mains, desserts, and beverages.",
    },
    {
        icon: ShieldCheck,
        title: "Transparent Fixed Pricing",
        description:
            "Clear per-person pricing with automated totals calculated securely on the server—no hidden surprises.",
    },
    {
        icon: Clock3,
        title: "Pay After Completion",
        description:
            "Reserve your date with peace of mind. Full online payment via SSLCOMMERZ opens only after your event is delivered.",
    },
    {
        icon: HeartHandshake,
        title: "Dedicated Event Tracking",
        description:
            "Track every stage live from pending request to confirmed, preparation, in progress, and completed.",
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-[#fbf8f1] text-[#292820]">
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#292820] px-5 pb-20 pt-36 text-white md:px-12">
                <div className="absolute -right-20 -top-24 h-96 w-96 rounded-full bg-[#df513e]/20 blur-3xl" />
                <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#eecb70]/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#eecb70]">
                        About Agaricas
                    </p>
                    <h1 className="mt-4 max-w-3xl text-4xl font-black leading-[1.1] sm:text-6xl">
                        Thoughtful catering for every table & celebration.
                    </h1>
                    <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                        Agaricas Cloud Kitchen brings together curated event
                        menus, verified catering managers, real-time booking
                        workflows, and secure online payments in one seamless
                        platform.
                    </p>
                </div>
            </section>

            {/* Mission & Story */}
            <section className="mx-auto max-w-7xl px-5 py-16 md:px-12 md:py-24">
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                            Our Mission
                        </p>
                        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                            Making event catering effortless, honest, and memorable.
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-[#817e73] sm:text-base">
                            Organizing food for weddings, corporate summits,
                            birthdays, and family gatherings shouldn&apos;t mean
                            endless phone calls and unclear quotes. We built
                            Agaricas so customers can browse real menus, pick a
                            transparent fixed-price package, request a date, and
                            follow preparation step by step.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href="/packages"
                                className="inline-flex items-center gap-2 rounded-full bg-[#df513e] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#df513e]/20 transition hover:-translate-y-0.5 hover:bg-[#c64030]"
                            >
                                Explore Packages
                                <ArrowUpRight size={17} />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full border border-[#eee7dc] bg-white px-7 py-3.5 text-sm font-bold text-[#292820] transition hover:border-[#df513e] hover:text-[#df513e]"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        {[
                            { icon: MushroomIcon, label: "Service Model", value: "Pay After Delivery" },
                            { icon: Award, label: "Quality Focus", value: "Fresh & Hygienic" },
                            { icon: ShieldCheck, label: "Payments", value: "SSLCOMMERZ Verified" },
                            { icon: ChefHat, label: "AI Support", value: "Gemini Catering Guide" },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    className="rounded-[1.5rem] border border-[#eee7dc] bg-white p-6 shadow-sm"
                                >
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#486b50]/10 text-[#486b50]">
                                        <Icon size={22} />
                                    </div>
                                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#817e73]">
                                        {item.label}
                                    </p>
                                    <p className="mt-2 text-lg font-black text-[#292820]">
                                        {item.value}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="mx-auto max-w-7xl px-5 pb-20 md:px-12">
                <div className="mb-10 max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                        Why Choose Us
                    </p>
                    <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                        Built for customers, managers & administrators.
                    </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {values.map((item) => {
                        const Icon = item.icon;
                        return (
                            <article
                                key={item.title}
                                className="rounded-[1.5rem] border border-[#eee7dc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#df513e]/10 text-[#df513e]">
                                    <Icon size={24} />
                                </div>
                                <h3 className="mt-5 text-lg font-black">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-[#817e73]">
                                    {item.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </section>
        </main>
    );
}
