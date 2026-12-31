import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    Flame,
    Utensils,
} from "lucide-react";
import MushroomIcon from "@/components/mushroom-icon";
import { DISH_DETAILS, getDishById } from "@/lib/editorial-data";

export function generateStaticParams() {
    return DISH_DETAILS.map((dish) => ({ id: dish.id }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const dish = getDishById(id);
    if (!dish) return { title: "Dish Not Found" };
    return {
        title: dish.name,
        description: dish.tagline,
    };
}

export default async function DishDetailsPage({ params }) {
    const { id } = await params;
    const dish = getDishById(id);

    if (!dish) notFound();

    const otherDishes = DISH_DETAILS.filter((item) => item.id !== dish.id);

    return (
        <main className="min-h-screen bg-[#fbf8f1] pb-20 pt-32 text-[#292820]">
            <div className="mx-auto max-w-7xl px-5 md:px-12">
                <Link
                    href="/#single-dishes"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#817e73] transition hover:text-[#df513e]"
                >
                    <ArrowLeft size={16} />
                    Back to favourites
                </Link>

                {/* Hero split */}
                <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                    <div className="relative h-[340px] overflow-hidden rounded-[2rem] bg-[#292820] shadow-xl sm:h-[480px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={dish.image}
                            alt={dish.imageAlt}
                            className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <span className="absolute left-6 top-6 rounded-full bg-white/95 px-4 py-2 text-[10px] font-extrabold tracking-[2px] text-[#486b50]">
                            {dish.category}
                        </span>
                    </div>

                    <div className="rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-sm sm:p-9">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#eecb70]/25 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[2px] text-[#8a651b]">
                            <MushroomIcon size={16} />
                            Chef&apos;s Signature Plate
                        </div>

                        <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                            {dish.name}
                        </h1>

                        <p className="mt-4 text-sm leading-7 text-[#817e73]">
                            {dish.tagline}
                        </p>

                        <div className="mt-6 flex items-baseline gap-2 border-y border-[#eee7dc] py-5">
                            <span className="text-4xl font-black text-[#df513e]">
                                ৳{dish.price}
                            </span>
                            <span className="text-sm text-[#817e73]">
                                / single serving
                            </span>
                        </div>

                        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl bg-[#fbf8f1] p-4">
                                <Clock3 size={18} className="text-[#df513e]" />
                                <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#817e73]">
                                    Prep Time
                                </p>
                                <p className="mt-1 text-sm font-bold">{dish.prepTime}</p>
                            </div>
                            <div className="rounded-2xl bg-[#fbf8f1] p-4">
                                <Flame size={18} className="text-[#df513e]" />
                                <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#817e73]">
                                    Profile
                                </p>
                                <p className="mt-1 text-sm font-bold">{dish.spiceLevel}</p>
                            </div>
                            <div className="rounded-2xl bg-[#fbf8f1] p-4">
                                <Utensils size={18} className="text-[#df513e]" />
                                <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#817e73]">
                                    Portion
                                </p>
                                <p className="mt-1 text-xs font-bold leading-5">{dish.serving}</p>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2">
                            {dish.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-full bg-[#486b50]/10 px-3.5 py-1.5 text-xs font-bold text-[#486b50]"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <Link
                            href="/packages"
                            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#df513e] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#df513e]/20 transition hover:-translate-y-0.5 hover:bg-[#c64030]"
                        >
                            Explore Catering Packages
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>

                {/* Story & ingredients */}
                <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                    <section className="rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-sm sm:p-9">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                            From Our Kitchen
                        </p>
                        <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                            The craft behind every bite
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-[#625f55] sm:text-base">
                            {dish.story}
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-3">
                            {dish.highlights.map((item) => (
                                <div
                                    key={item.label}
                                    className="rounded-2xl bg-[#fbf8f1] p-4"
                                >
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#817e73]">
                                        {item.label}
                                    </p>
                                    <p className="mt-2 text-sm font-bold leading-6 text-[#292820]">
                                        {item.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-sm sm:p-9">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#486b50]">
                            Key Ingredients
                        </p>
                        <h2 className="mt-3 text-2xl font-black">
                            Fresh &amp; thoughtfully sourced
                        </h2>
                        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {dish.ingredients.map((ingredient) => (
                                <li
                                    key={ingredient}
                                    className="flex items-center gap-2.5 rounded-xl bg-[#fbf8f1] px-4 py-3 text-sm font-medium text-[#292820]"
                                >
                                    <CheckCircle2
                                        size={16}
                                        className="shrink-0 text-[#486b50]"
                                    />
                                    {ingredient}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                {/* Other dishes */}
                <section className="mt-16">
                    <div className="mb-8 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                                Keep Exploring
                            </p>
                            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                                More kitchen favourites
                            </h2>
                        </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {otherDishes.map((item) => (
                            <Link
                                key={item.id}
                                href={`/dishes/${item.id}`}
                                className="group overflow-hidden rounded-[1.5rem] border border-[#eee7dc] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative h-44 overflow-hidden">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={item.image}
                                        alt={item.imageAlt}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                                <div className="p-5">
                                    <p className="text-[10px] font-bold tracking-[2px] text-[#486b50]">
                                        {item.category}
                                    </p>
                                    <div className="mt-2 flex items-center justify-between gap-2">
                                        <h3 className="font-black text-[#292820] group-hover:text-[#df513e]">
                                            {item.name}
                                        </h3>
                                        <span className="font-bold text-[#df513e]">
                                            ৳{item.price}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
