
"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import MushroomIcon from "./mushroom-icon";

const heroImage =
    "https://images.pexels.com/photos/28736727/pexels-photo-28736727.jpeg?auto=compress&cs=tinysrgb&w=2000";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#fbf8f1]"
        >
            {/* Background Image */}
            <motion.div
                className="absolute inset-0 -z-20"
                initial={{ scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                <div
                    className="h-full w-full bg-cover bg-center"
                    style={{
                        backgroundImage: `url("${heroImage}")`,
                    }}
                />
            </motion.div>

            {/* Light overlays */}
            <div className="absolute inset-0 -z-10 bg-[#fbf8f1]/30" />

            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#fbf8f1]/95 via-[#fbf8f1]/80 to-[#fbf8f1]/15" />

            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#fbf8f1]/35 via-transparent to-[#fbf8f1]/15" />

            {/* Content */}
            <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:px-12">
                <div className="max-w-3xl">

                    {/* Eyebrow */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#eee7dc] bg-white/80 px-5 py-3 backdrop-blur-md"
                    >
                        <MushroomIcon size={18} />

                        <span className="text-xs font-bold uppercase tracking-[2px] text-secondary">
                            A fresh take on catering
                        </span>
                    </motion.div>

                    {/* Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-[clamp(3.5rem,8vw,7.5rem)] font-black leading-[0.92] tracking-[-0.075em] text-[#292820]"
                    >
                        Good food.
                        <br />

                        <span className="text-primary">
                            Great
                        </span>
                        <br />

                        <span className="font-serif font-medium italic tracking-[-0.06em]">
                            gatherings.
                        </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="mt-8 max-w-xl text-base leading-8 text-[#625f55] sm:text-lg"
                    >
                        From intimate celebrations to unforgettable events,
                        we bring people together with thoughtfully crafted
                        food and effortless catering experiences.
                    </motion.p>

                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                        className="mt-10 flex flex-wrap items-center gap-4"
                    >
                        <a
                            href="#packages"
                            className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark"
                        >
                            Explore our menu

                            <ArrowUpRight
                                size={19}
                                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </a>

                        <a
                            href="#story"
                            className="group inline-flex items-center gap-2 rounded-full border border-[#486b50]/20 bg-white/90 px-7 py-4 text-sm font-bold text-secondary shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#eecb70]"
                        >
                            Discover our story

                            <ArrowDown
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-y-1"
                            />
                        </a>
                    </motion.div>

                    {/* Bottom caption */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="mt-20 flex items-center gap-3 border-t border-[#292820]/15 pt-5"
                    >
                        <div className="h-px w-12 bg-secondary/50" />

                        <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#625f55]">
                            Made to bring people together
                        </span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

