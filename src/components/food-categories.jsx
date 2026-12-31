
"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Leaf } from "lucide-react";
import MushroomIcon from "./mushroom-icon";

const categories = [
    {
        id: "rice",
        number: "01",
        name: "Rice & Biryani",
        description: "Aromatic rice dishes made for every occasion.",
        image:
            "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=1000&q=85",
        className: "md:col-span-2 md:row-span-2",
        direction: "left",
    },
    {
        id: "grill",
        number: "02",
        name: "Grill & BBQ",
        description: "Smoky flavours, freshly grilled.",
        image:
            "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85",
        className: "",
        direction: "right",
    },
    {
        id: "salad",
        number: "03",
        name: "Fresh & Healthy",
        description: "Fresh ingredients, vibrant plates.",
        image:
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85",
        className: "",
        direction: "bottom",
    },
    {
        id: "dessert",
        number: "04",
        name: "Desserts",
        description: "A sweet ending to every gathering.",
        image:
            "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85",
        className: "md:col-span-2",
        direction: "right",
    },
];

const directions = {
    left: { x: -120, y: 0, rotate: -5 },
    right: { x: 120, y: 0, rotate: 5 },
    bottom: { x: 0, y: 100, rotate: 3 },
};

const visible = {
    x: 0,
    y: 0,
    rotate: 0,
    opacity: 1,
    scale: 1,
};

export default function FoodCategories() {
    return (
        <section className="relative overflow-hidden bg-[#fbf8f1] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
            {/* Animated decorative circles */}
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 top-24 h-64 w-64 rounded-full border border-[#486b50]/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            />

            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 bottom-20 h-40 w-40 rounded-full bg-[#eecb70]/10 blur-3xl"
                animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative z-10 mx-auto max-w-7xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 45 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ amount: 0.3 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
                >
                    <div>
                        <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold tracking-[3px] text-secondary">
                            <Leaf size={14} />
                            SOMETHING FOR EVERY CRAVING
                        </span>

                        <h2 className="max-w-2xl text-4xl font-black leading-[1.08] tracking-tight text-[#292820] sm:text-5xl lg:text-6xl">
                            Explore our
                            <span className="font-serif font-medium italic text-primary">
                                {" "}food world.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-lg text-sm leading-7 text-[#817e73]">
                            From comforting classics to fresh favourites, discover
                            something delicious for every kind of gathering.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 text-sm font-semibold text-secondary">
                        <MushroomIcon size={20} />
                        Made with love, served with joy.
                    </div>
                </motion.div>

                {/* Three-direction animated cards */}
                <div className="grid auto-rows-[245px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[260px] md:grid-cols-4">
                    {categories.map((category, index) => (
                        <motion.a
                            key={category.id}
                            href={`/categories/${category.id}`}
                            initial={{
                                ...directions[category.direction],
                                opacity: 0,
                                scale: 0.92,
                            }}
                            whileInView={visible}
                            viewport={{ amount: 0.18 }}
                            transition={{
                                duration: 1,
                                delay: index * 0.16,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            whileHover={{ y: -7 }}
                            className={`group relative isolate overflow-hidden rounded-[24px] bg-[#292820] ${category.className}`}
                        >
                            <motion.img
                                src={category.image}
                                alt={category.name}
                                loading="lazy"
                                initial={{ scale: 1.2 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ amount: 0.18 }}
                                transition={{
                                    duration: 1.4,
                                    delay: index * 0.16,
                                    ease: "easeOut",
                                }}
                                whileHover={{ scale: 1.1 }}
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/5 transition-opacity duration-500 group-hover:from-black/90" />

                            <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-xs font-bold text-white backdrop-blur-md">
                                {category.number}
                            </span>

                            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                                <div className="mb-3 flex items-center gap-2 text-[9px] font-bold tracking-[2px] text-[#eecb70]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#eecb70]" />
                                    AGARICAS SELECTION
                                </div>

                                <div className="flex items-end justify-between gap-3">
                                    <div>
                                        <h3 className="text-2xl font-black text-white sm:text-3xl">
                                            {category.name}
                                        </h3>

                                        <p className="mt-2 max-w-xs text-xs leading-6 text-white/70">
                                            {category.description}
                                        </p>
                                    </div>

                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#292820] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#eecb70]">
                                        <ArrowUpRight size={20} />
                                    </span>
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>

                {/* Bottom note */}
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="mt-9 flex flex-col justify-between gap-3 border-t border-[#292820]/10 pt-6 sm:flex-row sm:items-center"
                >
                    <p className="text-xs text-[#817e73]">
                        A little something for every taste and every table.
                    </p>

                    <a
                        href="#packages"
                        className="group inline-flex items-center gap-2 text-xs font-bold text-primary"
                    >
                        Discover our packages
                        <ArrowUpRight
                            size={15}
                            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

