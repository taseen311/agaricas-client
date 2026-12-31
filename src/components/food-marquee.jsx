
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import MushroomIcon from "./mushroom-icon";

const dishes = [
    {
        id: "chicken-biryani",
        name: "Chicken Biryani",
        category: "RICE & BIRYANI",
        price: 220,
        image:
            "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=700&q=85",
        imageAlt: "A serving of aromatic biryani",
    },
    {
        id: "fresh-food-platter",
        name: "Fresh Food Platter",
        category: "FRESH & LIGHT",
        price: 350,
        image:
            "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85",
        imageAlt: "A colourful platter of freshly prepared food",
    },
    {
        id: "grilled-chicken",
        name: "Grilled Chicken",
        category: "CHEF'S SPECIAL",
        price: 280,
        image:
            "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Grilled chicken served with fresh sides",
    },
    {
        id: "garden-salad",
        name: "Garden Salad",
        category: "FRESH & LIGHT",
        price: 180,
        image:
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Fresh garden salad with colourful vegetables",
    },
    {
        id: "pasta-special",
        name: "Creamy Pasta",
        category: "PASTA & MORE",
        price: 250,
        image:
            "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Creamy pasta served with fresh herbs",
    },
];

export default function FoodMarquee() {
    const repeatedDishes = [...dishes, ...dishes];

    return (
        <section
            id="single-dishes"
            className="overflow-hidden bg-[#292820] py-16 sm:py-20"
        >
            {/* Heading */}
            <div className="mx-auto mb-10 flex max-w-7xl flex-col justify-between gap-5 px-5 sm:px-8 md:flex-row md:items-end lg:px-12">
                <div>
                    <span className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold tracking-[3px] text-[#eecb70]">
                        <MushroomIcon size={18} dancing />
                        A LITTLE TASTE OF AGARICAS
                    </span>

                    <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Your favourites,
                        <span className="font-serif font-medium italic text-[#eecb70]">
                            {" "}one plate at a time.
                        </span>
                    </h2>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
                        Craving something delicious? Explore individual dishes and order
                        exactly what you love.
                    </p>
                </div>

                <Link
                    href="/packages"
                    className="group inline-flex w-fit items-center gap-2 text-sm font-bold text-white/75 transition-colors hover:text-[#eecb70]"
                >
                    Explore all packages
                    <ArrowUpRight
                        size={18}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                </Link>
            </div>

            {/* Moving dish cards */}
            <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#292820] to-transparent sm:w-24" />

                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#292820] to-transparent sm:w-24" />

                <motion.div
                    className="flex w-max gap-5"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        duration: 42,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    {repeatedDishes.map((dish, index) => (
                        <article
                            key={`${dish.id}-${index}`}
                            className="group w-[270px] shrink-0 overflow-hidden rounded-[22px] border border-white/10 bg-[#37362e] sm:w-[310px]"
                        >
                            <Link
                                href={`/dishes/${dish.id}`}
                                aria-label={`View details for ${dish.name}`}
                                className="block"
                            >
                                <div className="relative h-[195px] overflow-hidden">
                                    <img
                                        src={dish.image}
                                        alt={dish.imageAlt}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-2 text-[9px] font-extrabold tracking-[1.5px] text-secondary">
                                        {dish.category}
                                    </span>
                                </div>

                                <div className="p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-extrabold text-white transition-colors group-hover:text-[#eecb70]">
                                                {dish.name}
                                            </h3>

                                            <p className="mt-2 text-xs text-white/45">
                                                Freshly prepared with care
                                            </p>
                                        </div>

                                        <span className="shrink-0 text-lg font-black text-[#eecb70]">
                                            ৳{dish.price}
                                        </span>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                                        <span className="text-xs font-bold text-white/60">
                                            View dish details
                                        </span>

                                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#eecb70] group-hover:text-[#292820]">
                                            <ShoppingBag size={16} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </article>
                    ))}
                </motion.div>
            </div>

            {/* Bottom moving text */}
            <div className="mt-12 overflow-hidden border-t border-white/10 pt-7">
                <motion.div
                    className="flex w-max items-center gap-8 whitespace-nowrap"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        duration: 45,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    {[0, 1].map((copy) => (
                        <div key={copy} className="flex items-center gap-8">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div key={index} className="flex items-center gap-8">
                                    <span className="text-xs font-extrabold tracking-[4px] text-white/60 sm:text-sm">
                                        MADE FRESH
                                    </span>
                                    <MushroomIcon size={20} dancing />
                                    <span className="text-xs font-extrabold tracking-[4px] text-white/60 sm:text-sm">
                                        MADE TO SHARE
                                    </span>
                                    <span className="h-2 w-2 rounded-full bg-primary" />
                                </div>
                            ))}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

