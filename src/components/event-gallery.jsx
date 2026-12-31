
"use client";

import { motion } from "motion/react";
import Link from "next/link";

const galleryItems = [
    {
        id: "beautifully-set-tables",
        title: "Beautifully Set Tables",
        category: "EVENT EXPERIENCE",
        image:
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=90",
        className: "md:col-span-2 md:row-span-2",
    },
    {
        id: "a-feast-to-remember",
        title: "A Feast to Remember",
        category: "FOOD PRESENTATION",
        image:
            "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=90",
        className: "",
    },
    {
        id: "fresh-from-the-kitchen",
        title: "Fresh from the Kitchen",
        category: "OUR KITCHEN",
        image:
            "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=90",
        className: "",
    },
    {
        id: "made-for-every-gathering",
        title: "Made for Every Gathering",
        category: "CATERING MOMENTS",
        image:
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=90",
        className: "",
    },
    {
        id: "the-art-of-good-food",
        title: "The Art of Good Food",
        category: "FOOD & DETAILS",
        image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=90",
        className: "",
    },
];

export default function EventGallery() {
    return (
        <section
            id="gallery"
            className="relative overflow-hidden bg-[#f5f0e7] px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
        >
            <div className="mx-auto max-w-[1400px]">
                <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
                    <div>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#d85b45]" />
                            <span className="text-xs font-bold tracking-[0.25em] text-[#b47750]">
                                A FEAST FOR THE EYES
                            </span>
                        </div>

                        <h2 className="text-5xl font-black tracking-tight text-[#302c27] sm:text-6xl lg:text-7xl">
                            Moments
                            <br />
                            <span className="font-serif font-normal italic text-[#d85b45]">
                                worth sharing.
                            </span>
                        </h2>
                    </div>

                    <div className="max-w-sm">
                        <p className="text-sm leading-7 text-[#81796d] sm:text-base">
                            From beautifully arranged tables to delicious food and
                            unforgettable gatherings, explore the world of Agaricas.
                        </p>

                        <Link
                            href="#contact"
                            className="mt-5 inline-flex items-center gap-3 text-xs font-bold tracking-[0.15em] text-[#d85b45] transition-all duration-300 hover:gap-5"
                        >
                            PLAN YOUR EVENT
                            <span className="text-lg">↗</span>
                        </Link>
                    </div>
                </div>

                <div className="grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[250px] md:grid-cols-3 lg:auto-rows-[280px] lg:gap-5">
                    {galleryItems.map((item, index) => (
                        <motion.article
                            key={item.id}
                            initial={{ opacity: 0, y: 45 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.12,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`group relative min-h-[230px] overflow-hidden rounded-[22px] bg-[#ded4c5] ${item.className}`}
                        >
                            <Link
                                href={`/gallery/${item.id}`}
                                aria-label={`View ${item.title}`}
                                className="block h-full w-full"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    draggable="false"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 transition-transform duration-500 group-hover:translate-y-0 sm:p-7">
                                    <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-white/70">
                                        {item.category}
                                    </p>

                                    <div className="flex items-end justify-between gap-3">
                                        <h3 className="max-w-[300px] text-xl font-bold leading-tight text-white sm:text-2xl">
                                            {item.title}
                                        </h3>

                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 text-xl text-white opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
                                            ↗
                                        </span>
                                    </div>
                                </div>

                                <div className="pointer-events-none absolute inset-3 rounded-[16px] border border-white/0 transition-all duration-500 group-hover:inset-5 group-hover:border-white/40" />
                            </Link>
                        </motion.article>
                    ))}
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-[#ded5c8] pt-6">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#a99b87]">
                        GOOD FOOD, BEAUTIFUL MOMENTS
                    </p>

                    <span className="text-xs font-semibold text-[#486b50]">
                        MADE WITH CARE
                    </span>
                </div>
            </div>
        </section>
    );
}
