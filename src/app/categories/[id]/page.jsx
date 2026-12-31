import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import MushroomIcon from "@/components/mushroom-icon";
import { CATEGORY_DETAILS, getCategoryById } from "@/lib/editorial-data";

export function generateStaticParams() {
    return CATEGORY_DETAILS.map((category) => ({ id: category.id }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const category = getCategoryById(id);
    if (!category) return { title: "Category Not Found" };
    return {
        title: `${category.name} Catering`,
        description: category.subtitle,
    };
}

export default async function CategoryDetailsPage({ params }) {
    const { id } = await params;
    const category = getCategoryById(id);

    if (!category) notFound();

    const otherCategories = CATEGORY_DETAILS.filter(
        (item) => item.id !== category.id
    );

    return (
        <main className="min-h-screen bg-[#fbf8f1] pb-20 text-[#292820]">
            {/* Hero banner */}
            <section className="relative flex min-h-[420px] items-end overflow-hidden bg-[#292820] px-5 pb-16 pt-36 text-white md:px-12">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={category.heroImage}
                    alt={category.name}
                    className="absolute inset-0 h-full w-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292820] via-[#292820]/55 to-black/30" />

                <div className="relative mx-auto w-full max-w-7xl">
                    <Link
                        href="/"
                        className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/75 transition hover:text-[#eecb70]"
                    >
                        <ArrowLeft size={15} />
                        Back to Home
                    </Link>

                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-xs font-bold">
                            {category.number}
                        </span>
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#eecb70]">
                            <MushroomIcon size={16} />
                            Agaricas Food World
                        </span>
                    </div>

                    <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
                        {category.name}
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                        {category.subtitle}
                    </p>
                </div>
            </section>

            {/* Content */}
            <div className="mx-auto max-w-7xl px-5 pt-16 md:px-12">
                <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                            Signature Selection
                        </p>
                        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                            Crafted to bring guests back for seconds
                        </h2>
                        <p className="mt-5 text-sm leading-8 text-[#625f55] sm:text-base">
                            {category.intro}
                        </p>

                        <div className="mt-10 grid gap-4 sm:grid-cols-2">
                            {category.signatureItems.map((item) => (
                                <article
                                    key={item.name}
                                    className="rounded-[1.5rem] border border-[#eee7dc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#486b50]/10 text-[#486b50]">
                                        <CheckCircle2 size={18} />
                                    </div>
                                    <h3 className="text-lg font-black text-[#292820]">
                                        {item.name}
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-[#817e73]">
                                        {item.note}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>

                    <aside className="space-y-6">
                        <div className="rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-sm sm:p-8">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#486b50]">
                                Ideal Events
                            </p>
                            <h3 className="mt-2 text-xl font-black">
                                Perfect occasions for {category.name}
                            </h3>
                            <ul className="mt-5 space-y-3">
                                {category.eventMatches.map((event) => (
                                    <li
                                        key={event}
                                        className="flex items-center gap-3 rounded-xl bg-[#fbf8f1] px-4 py-3 text-sm font-semibold text-[#292820]"
                                    >
                                        <span className="h-2 w-2 rounded-full bg-[#df513e]" />
                                        {event}
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/packages"
                                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#df513e] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#df513e]/20 transition hover:-translate-y-0.5 hover:bg-[#c64030]"
                            >
                                Browse Catering Packages
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>

                        <div className="rounded-[2rem] bg-[#292820] p-7 text-white sm:p-8">
                            <Quote size={26} className="text-[#eecb70]" />
                            <p className="mt-4 font-serif text-lg italic leading-8 text-white/90">
                                &ldquo;{category.quote}&rdquo;
                            </p>
                            <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#eecb70]">
                                Agaricas Culinary Team
                            </p>
                        </div>
                    </aside>
                </div>

                {/* Other categories */}
                <section className="mt-20">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                        Explore More
                    </p>
                    <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                        Other food worlds
                    </h2>

                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        {otherCategories.map((item) => (
                            <Link
                                key={item.id}
                                href={`/categories/${item.id}`}
                                className="group relative h-60 overflow-hidden rounded-[1.75rem] bg-[#292820]"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={item.heroImage}
                                    alt={item.name}
                                    className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-6">
                                    <span className="text-[10px] font-bold tracking-[2px] text-[#eecb70]">
                                        {item.number}
                                    </span>
                                    <div className="mt-1 flex items-center justify-between gap-2">
                                        <h3 className="text-xl font-black text-white">
                                            {item.name}
                                        </h3>
                                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#292820] transition group-hover:rotate-45 group-hover:bg-[#eecb70]">
                                            <ArrowUpRight size={17} />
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
