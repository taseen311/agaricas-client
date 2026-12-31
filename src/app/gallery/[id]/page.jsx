import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle2,
    MapPin,
    Palette,
    Users,
} from "lucide-react";
import MushroomIcon from "@/components/mushroom-icon";
import { GALLERY_DETAILS, getGalleryById } from "@/lib/editorial-data";

export function generateStaticParams() {
    return GALLERY_DETAILS.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const item = getGalleryById(id);
    if (!item) return { title: "Gallery Moment Not Found" };
    return {
        title: item.title,
        description: item.description,
    };
}

export default async function GalleryDetailsPage({ params }) {
    const { id } = await params;
    const item = getGalleryById(id);

    if (!item) notFound();

    const moreMoments = GALLERY_DETAILS.filter((g) => g.id !== item.id);

    return (
        <main className="min-h-screen bg-[#f5f0e7] pb-20 pt-32 text-[#292820]">
            <div className="mx-auto max-w-7xl px-5 md:px-12">
                <Link
                    href="/#gallery"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#81796d] transition hover:text-[#df513e]"
                >
                    <ArrowLeft size={16} />
                    Back to Gallery
                </Link>

                {/* Showcase */}
                <div className="relative h-[360px] overflow-hidden rounded-[2rem] bg-[#292820] shadow-xl sm:h-[520px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-12">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-md">
                            <MushroomIcon size={15} />
                            {item.category}
                        </span>
                        <h1 className="mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                            {item.title}
                        </h1>
                    </div>
                </div>

                {/* Details grid */}
                <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                    <section className="rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-sm sm:p-10">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                            Behind The Moment
                        </p>
                        <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                            Thoughtful details that set the mood
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-[#625f55] sm:text-base">
                            {item.description}
                        </p>

                        <ul className="mt-8 space-y-3">
                            {item.highlights.map((highlight) => (
                                <li
                                    key={highlight}
                                    className="flex items-start gap-3 rounded-2xl bg-[#fbf8f1] p-4 text-sm font-medium text-[#292820]"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="mt-0.5 shrink-0 text-[#486b50]"
                                    />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <aside className="rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-sm sm:p-9">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#486b50]">
                            Event Snapshot
                        </p>

                        <div className="mt-6 space-y-4">
                            <div className="flex items-start gap-3 rounded-2xl bg-[#fbf8f1] p-4">
                                <MapPin size={19} className="mt-0.5 shrink-0 text-[#df513e]" />
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#817e73]">
                                        Setting
                                    </p>
                                    <p className="mt-1 text-sm font-bold">{item.location}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-2xl bg-[#fbf8f1] p-4">
                                <Users size={19} className="mt-0.5 shrink-0 text-[#df513e]" />
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#817e73]">
                                        Guest Scale
                                    </p>
                                    <p className="mt-1 text-sm font-bold">{item.guestScale}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-2xl bg-[#fbf8f1] p-4">
                                <Palette size={19} className="mt-0.5 shrink-0 text-[#df513e]" />
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#817e73]">
                                        Aesthetic
                                    </p>
                                    <p className="mt-1 text-sm font-bold">{item.style}</p>
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/packages"
                            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#df513e] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#df513e]/20 transition hover:-translate-y-0.5 hover:bg-[#c64030]"
                        >
                            Plan a Similar Event
                            <ArrowUpRight size={17} />
                        </Link>
                    </aside>
                </div>

                {/* More gallery moments */}
                <section className="mt-16">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#df513e]">
                        More Highlights
                    </p>
                    <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                        Explore other gallery moments
                    </h2>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {moreMoments.map((moment) => (
                            <Link
                                key={moment.id}
                                href={`/gallery/${moment.id}`}
                                className="group relative h-60 overflow-hidden rounded-[1.5rem] bg-[#292820]"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={moment.image}
                                    alt={moment.title}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                                    <p className="text-[10px] font-bold tracking-[2px] text-[#eecb70]">
                                        {moment.category}
                                    </p>
                                    <h3 className="mt-1 text-base font-bold leading-snug">
                                        {moment.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
