
"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Users } from "lucide-react";

const packages = [
    {
        id: 1,
        category: "MOST POPULAR",
        name: "The Signature Feast",
        description:
            "A thoughtfully curated spread for celebrations filled with great food and good company.",
        price: "৳850",
        guests: "20–50 guests",
        image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "A beautifully arranged feast with fresh dishes",
    },
    {
        id: 2,
        category: "INTIMATE GATHERINGS",
        name: "The Garden Table",
        description:
            "Fresh flavours, colourful dishes and a relaxed dining experience for special moments.",
        price: "৳650",
        guests: "10–30 guests",
        image:
            "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "Freshly prepared food served for a gathering",
    },
    {
        id: 3,
        category: "GRAND CELEBRATIONS",
        name: "The Grand Celebration",
        description:
            "An abundant catering experience designed to make your bigger occasions memorable.",
        price: "৳1,200",
        guests: "50–150 guests",
        image:
            "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "Elegant catering buffet arranged for an event",
    },
];

export default function FeaturedPackages() {
    return (
        <section
            id="packages"
            className="bg-[#fbf8f1] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ amount: 0.3 }}
                    transition={{ duration: 0.7 }}
                    className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
                >
                    <div>
                        <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[3px] text-secondary">
                            GOOD FOOD, BEAUTIFUL MOMENTS
                        </span>

                        <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-[-2px] text-[#292820] sm:text-5xl lg:text-6xl">
                            Made for moments
                            <br />
                            <span className="font-serif font-medium italic text-primary">
                                worth celebrating.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-[#817e73]">
                        From intimate gatherings to grand celebrations, discover a
                        catering experience made around your occasion.
                    </p>
                </motion.div>

                {/* Package Cards */}
                <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {packages.map((item, index) => (
                        <motion.article
                            key={item.id}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ amount: 0.15 }}
                            transition={{ duration: 0.65, delay: index * 0.12 }}
                            className="group overflow-hidden rounded-[24px] border border-[#eee7dc] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#292820]/10"
                        >
                            {/* Image */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.imageAlt}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-[10px] font-extrabold tracking-[1.5px] text-secondary shadow-sm backdrop-blur">
                                    {item.category}
                                </span>
                            </div>

                            {/* Content */}
                            <div className="p-6 sm:p-7">
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <h3 className="text-2xl font-extrabold tracking-tight text-[#292820]">
                                        {item.name}
                                    </h3>

                                    <ArrowUpRight
                                        size={21}
                                        className="shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </div>

                                <p className="min-h-[72px] text-sm leading-6 text-[#817e73]">
                                    {item.description}
                                </p>

                                <div className="my-6 h-px bg-[#eee7dc]" />

                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <span className="text-xs text-[#817e73]">
                                            Starting from
                                        </span>

                                        <p className="mt-1 text-2xl font-black text-primary">
                                            {item.price}
                                            <span className="ml-1 text-xs font-medium text-[#817e73]">
                                                / person
                                            </span>
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 text-xs font-semibold text-[#625f55]">
                                        <Users size={16} className="text-secondary" />
                                        {item.guests}
                                    </div>
                                </div>

                                <a
                                    href="#contact"
                                    className="mt-7 flex w-full items-center justify-center gap-2 rounded-full border border-[#486b50]/20 bg-[#f8f7f0] px-5 py-3.5 text-sm font-bold text-secondary transition-all duration-300 hover:border-secondary hover:bg-secondary hover:text-white"
                                >
                                    Explore Package
                                    <ArrowUpRight size={17} />
                                </a>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{}}
                    transition={{ duration: 0.6 }}
                    className="mt-12 text-center"
                >
                    <a
                        href="/packages"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark"
                    >
                        View All Packages
                        <ArrowUpRight size={18} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
