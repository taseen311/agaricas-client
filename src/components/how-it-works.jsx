
"use client";

import { motion } from "motion/react";
import {
    Search,
    ClipboardList,
    ChefHat,
    PartyPopper,
    ArrowUpRight,
} from "lucide-react";
import MushroomIcon from "./mushroom-icon";

const steps = [
    {
        number: "01",
        title: "Explore the Menu",
        description:
            "Discover our curated catering packages and find the perfect menu for your occasion.",
        icon: Search,
        label: "FIND YOUR FAVOURITE",
    },
    {
        number: "02",
        title: "Plan Your Event",
        description:
            "Share your event date, venue, guest count and special requirements with us.",
        icon: ClipboardList,
        label: "MAKE IT YOURS",
    },
    {
        number: "03",
        title: "We Prepare",
        description:
            "Our catering team reviews your request and prepares everything for your special day.",
        icon: ChefHat,
        label: "LET US HANDLE IT",
    },
    {
        number: "04",
        title: "Enjoy the Moment",
        description:
            "Celebrate with your guests, enjoy the food and share your experience with us.",
        icon: PartyPopper,
        label: "MAKE MEMORIES",
    },
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="relative isolate overflow-hidden bg-[#f5f0e6] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
            {/* Decorative background graphics */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-16 -z-10 h-80 w-80 rounded-full border border-[#df513e]/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            >
                <div className="absolute left-10 top-10 h-5 w-5 rounded-full bg-[#eecb70]/70" />
            </motion.div>

            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-72 w-72 rounded-full bg-[#486b50]/5 blur-2xl"
                animate={{ scale: [1, 1.15, 1], x: [0, 15, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="mx-auto max-w-7xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#486b50]/15 bg-white/70 px-5 py-2.5 text-[10px] font-extrabold tracking-[2.5px] text-secondary">
                        <MushroomIcon size={16} />
                        SIMPLE FROM START TO FINISH
                    </span>

                    <h2 className="text-4xl font-black leading-[1.12] tracking-[-2px] text-[#292820] sm:text-5xl lg:text-6xl">
                        Your event,
                        <span className="font-serif font-medium italic text-primary">
                            {" "}beautifully
                        </span>
                        <br />
                        taken care of.
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#817e73] sm:text-base">
                        Planning a memorable gathering shouldnt feel complicated.
                        Four simple steps bring your catering experience together.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="relative">
                    {/* Animated connecting line */}
                    <div className="absolute left-[12.5%] right-[12.5%] top-[43px] hidden h-[2px] bg-[#ded5c5] lg:block">
                        <motion.div
                            className="h-full origin-left bg-primary"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ amount: 0.5 }}
                            transition={{ duration: 1.8, ease: "easeInOut" }}
                        />
                    </div>

                    <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <motion.article
                                    key={step.number}
                                    initial={{ opacity: 0, y: 45 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ amount: 0.2 }}
                                    transition={{
                                        duration: 0.7,
                                        delay: index * 0.16,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="group relative flex flex-col items-center text-center"
                                >
                                    {/* Icon circle */}
                                    <motion.div
                                        whileHover={{ y: -7, scale: 1.06 }}
                                        transition={{ type: "spring", stiffness: 260, damping: 18 }}
                                        className="relative z-10 mb-8 flex h-[86px] w-[86px] items-center justify-center rounded-full border-[7px] border-[#f5f0e6] bg-secondary text-white shadow-[0_8px_30px_rgba(72,107,80,0.16)] transition-colors duration-300 group-hover:bg-primary"
                                    >
                                        <Icon size={29} strokeWidth={1.7} />

                                        <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#f5f0e6] bg-[#eecb70] text-[10px] font-black text-[#292820]">
                                            {step.number}
                                        </span>
                                    </motion.div>

                                    {/* Card */}
                                    <div className="w-full rounded-[24px] border border-[#e9e0d2] bg-white/75 px-6 py-8 shadow-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-white group-hover:shadow-xl group-hover:shadow-[#292820]/5">
                                        <span className="text-[9px] font-extrabold tracking-[2px] text-primary">
                                            {step.label}
                                        </span>

                                        <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#292820]">
                                            {step.title}
                                        </h3>

                                        <p className="mt-4 text-sm leading-7 text-[#817e73]">
                                            {step.description}
                                        </p>

                                        <div className="mt-7 flex items-center justify-center gap-2 text-xs font-bold text-secondary transition-colors group-hover:text-primary">
                                            STEP {step.number}
                                            <ArrowUpRight size={15} />
                                        </div>
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{}}
                    transition={{ duration: 0.7 }}
                    className="mt-16 flex flex-col items-center justify-center gap-4 rounded-[24px] border border-[#486b50]/10 bg-white/65 px-6 py-7 text-center sm:flex-row sm:text-left"
                >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eecb70]/30 text-primary">
                        <MushroomIcon size={24} />
                    </div>

                    <div>
                        <h3 className="font-extrabold text-[#292820]">
                            Your celebration deserves something special.
                        </h3>
                        <p className="mt-1 text-sm text-[#817e73]">
                            Lets make your next gathering one to remember.
                        </p>
                    </div>

                    <a
                        href="#packages"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-primary-dark"
                    >
                        Find Your Package
                        <ArrowUpRight size={17} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
