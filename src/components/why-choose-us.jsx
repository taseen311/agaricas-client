
"use client";

import { motion } from "motion/react";
import {
    ChefHat,
    HeartHandshake,
    Leaf,
    Clock3,
    ArrowUpRight,
} from "lucide-react";

const benefits = [
    {
        number: "01",
        icon: ChefHat,
        title: "Thoughtfully Crafted Food",
        description:
            "Every menu is thoughtfully prepared with delicious flavours, quality ingredients and attention to detail.",
    },
    {
        number: "02",
        icon: HeartHandshake,
        title: "Made Around Your Occasion",
        description:
            "From family celebrations to corporate events, we shape each catering experience around your needs.",
    },
    {
        number: "03",
        icon: Leaf,
        title: "Freshness You Can Taste",
        description:
            "We believe great food starts with carefully selected ingredients and a commitment to freshness.",
    },
    {
        number: "04",
        icon: Clock3,
        title: "A Smoother Experience",
        description:
            "Plan your event, explore packages and manage your catering request through one convenient platform.",
    },
];

export default function WhyChooseUs() {
    return (
        <section
            id="story"
            className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="mb-5 inline-block text-xs font-bold uppercase tracking-[3px] text-secondary">
                            THE AGARICAS EXPERIENCE
                        </span>

                        <h2 className="max-w-xl text-4xl font-black leading-[1.12] tracking-[-2px] text-[#292820] sm:text-5xl lg:text-6xl">
                            More than food,
                            <br />
                            <span className="font-serif font-medium italic text-primary">
                                its how we bring
                            </span>
                            <br />
                            people together.
                        </h2>

                        <p className="mt-7 max-w-lg text-base leading-8 text-[#817e73]">
                            We believe every gathering deserves good food and thoughtful
                            care. Agaricas makes catering simpler, more personal and
                            memorable — so you can spend less time planning and more time
                            enjoying the moment.
                        </p>

                        <a
                            href="#how-it-works"
                            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-secondary px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#38563f]"
                        >
                            Discover how it works
                            <ArrowUpRight
                                size={18}
                                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </a>
                    </motion.div>

                    {/* Right Benefits */}
                    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <motion.article
                                    key={benefit.number}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ amount: 0.2 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.1,
                                    }}
                                    className="group border-t border-[#eee7dc] pt-6"
                                >
                                    <div className="mb-6 flex items-center justify-between">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f8f5ed] text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-white">
                                            <Icon size={25} strokeWidth={1.7} />
                                        </div>

                                        <span className="text-xs font-bold tracking-[2px] text-[#b5ad9e]">
                                            {benefit.number}
                                        </span>
                                    </div>

                                    <h3 className="mb-3 text-xl font-extrabold tracking-tight text-[#292820]">
                                        {benefit.title}
                                    </h3>

                                    <p className="text-sm leading-7 text-[#817e73]">
                                        {benefit.description}
                                    </p>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
