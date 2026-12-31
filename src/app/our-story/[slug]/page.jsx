import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3, Quote } from "lucide-react";
import MushroomIcon from "@/components/mushroom-icon";
import { STORY_DETAILS, getStoryBySlug } from "@/lib/editorial-data";

export function generateStaticParams() {
    return STORY_DETAILS.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const story = getStoryBySlug(slug);
    if (!story) return { title: "Story Not Found" };
    return {
        title: story.title,
        description: story.subtitle,
    };
}

export default async function StoryDetailsPage({ params }) {
    const { slug } = await params;
    const story = getStoryBySlug(slug);

    if (!story) notFound();

    const currentIndex = STORY_DETAILS.findIndex((item) => item.slug === slug);
    const prevStory =
        STORY_DETAILS[
            (currentIndex - 1 + STORY_DETAILS.length) % STORY_DETAILS.length
        ];
    const nextStory = STORY_DETAILS[(currentIndex + 1) % STORY_DETAILS.length];

    return (
        <main className="min-h-screen bg-[#fbf8f1] pb-20 pt-32 text-[#292820]">
            <article className="mx-auto max-w-5xl px-5 md:px-10">
                <Link
                    href="/#story"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#817e73] transition hover:text-[#df513e]"
                >
                    <ArrowLeft size={16} />
                    Back to Our Story
                </Link>

                {/* Header */}
                <div className="mb-10">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#df513e]/10 px-4 py-1.5 text-[#df513e]">
                            <MushroomIcon size={15} />
                            {story.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#817e73]">
                            <Clock3 size={14} />
                            {story.readTime}
                        </span>
                        <span className="text-[#486b50]">{story.year}</span>
                    </div>

                    <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">
                        {story.title}
                    </h1>
                    <p className="mt-5 max-w-3xl text-base leading-8 text-[#817e73] sm:text-lg">
                        {story.subtitle}
                    </p>
                </div>

                {/* Feature image(s) */}
                {story.secondaryImage ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="h-[300px] overflow-hidden rounded-[2rem] shadow-lg sm:h-[420px]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={story.image}
                                alt={story.title}
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="h-[300px] overflow-hidden rounded-[2rem] shadow-lg sm:h-[420px]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={story.secondaryImage}
                                alt="Kitchen team in action"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                ) : (
                    <div className="h-[320px] overflow-hidden rounded-[2rem] shadow-xl sm:h-[480px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={story.image}
                            alt={story.title}
                            className="h-full w-full object-cover"
                        />
                    </div>
                )}

                {/* Highlights strip */}
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                    {story.highlights.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-[1.5rem] border border-[#eee7dc] bg-white p-6 text-center shadow-sm"
                        >
                            <p className="text-3xl font-black text-[#df513e]">
                                {item.value}
                            </p>
                            <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-[#817e73]">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Editorial body */}
                <div className="mt-12 rounded-[2rem] border border-[#eee7dc] bg-white p-7 shadow-sm sm:p-12">
                    <p className="font-serif text-xl italic leading-9 text-[#292820] sm:text-2xl">
                        {story.lead}
                    </p>

                    <div className="mt-8 space-y-6 text-sm leading-8 text-[#625f55] sm:text-base">
                        {story.paragraphs.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>

                    <blockquote className="mt-10 rounded-[1.5rem] bg-[#292820] p-7 text-white sm:p-9">
                        <Quote size={26} className="text-[#eecb70]" />
                        <p className="mt-4 font-serif text-lg italic leading-8 sm:text-xl">
                            &ldquo;{story.quote}&rdquo;
                        </p>
                        <footer className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#eecb70]">
                            — Agaricas Cloud Kitchen
                        </footer>
                    </blockquote>
                </div>

                {/* Prev / Next story */}
                <div className="mt-12 grid gap-4 sm:grid-cols-2">
                    <Link
                        href={`/our-story/${prevStory.slug}`}
                        className="group rounded-[1.5rem] border border-[#eee7dc] bg-white p-6 shadow-sm transition hover:border-[#df513e]"
                    >
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#817e73]">
                            <ArrowLeft size={14} />
                            Previous Story
                        </p>
                        <p className="mt-2 text-lg font-black text-[#292820] group-hover:text-[#df513e]">
                            {prevStory.title}
                        </p>
                    </Link>

                    <Link
                        href={`/our-story/${nextStory.slug}`}
                        className="group rounded-[1.5rem] border border-[#eee7dc] bg-white p-6 text-right shadow-sm transition hover:border-[#df513e]"
                    >
                        <p className="flex items-center justify-end gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#817e73]">
                            Next Story
                            <ArrowRight size={14} />
                        </p>
                        <p className="mt-2 text-lg font-black text-[#292820] group-hover:text-[#df513e]">
                            {nextStory.title}
                        </p>
                    </Link>
                </div>
            </article>
        </main>
    );
}
