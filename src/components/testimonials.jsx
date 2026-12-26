
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const testimonialData = {
    Wedding: [
        {
            event: "Wedding Celebration",
            quote:
                "A beautiful food experience can make a special occasion even more memorable. This is where great catering begins.",
            name: "Customer Feedback",
            role: "Wedding Event",
            initials: "WF",
            color: "#d85b45",
            image:
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=85",
        },
        {
            event: "Wedding Reception",
            quote:
                "Every detail matters when celebrating love. Delicious food and beautiful presentation make the day unforgettable.",
            name: "Customer Feedback",
            role: "Wedding Reception",
            initials: "WR",
            color: "#b47750",
            image:
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=85",
        },
        {
            event: "Wedding Party",
            quote:
                "From the first bite to the last, a wonderful dining experience makes every celebration feel extra special.",
            name: "Customer Feedback",
            role: "Wedding Party",
            initials: "WP",
            color: "#486b50",
            image:
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=85",
        },
    ],

    Family: [
        {
            event: "Family Gathering",
            quote:
                "Good food brings everyone together. Every gathering deserves thoughtful preparation and a memorable experience.",
            name: "Customer Feedback",
            role: "Family Event",
            initials: "FG",
            color: "#486b50",
            image:
                "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=85",
        },
        {
            event: "Birthday Celebration",
            quote:
                "A lovely celebration becomes even better when everyone can enjoy delicious food and spend time together.",
            name: "Customer Feedback",
            role: "Birthday Party",
            initials: "BC",
            color: "#d85b45",
            image:
                "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=85",
        },
        {
            event: "Family Dinner",
            quote:
                "Great food, warm moments and happy faces. That is what makes a family gathering truly memorable.",
            name: "Customer Feedback",
            role: "Family Dinner",
            initials: "FD",
            color: "#b47750",
            image:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=85",
        },
    ],

    Corporate: [
        {
            event: "Corporate Event",
            quote:
                "A well-planned catering experience makes hosting easier and gives guests more time to enjoy the occasion.",
            name: "Customer Feedback",
            role: "Corporate Event",
            initials: "CE",
            color: "#b47750",
            image:
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=85",
        },
        {
            event: "Business Conference",
            quote:
                "Professional presentation and thoughtful food arrangements help create a welcoming atmosphere for every guest.",
            name: "Customer Feedback",
            role: "Business Conference",
            initials: "BC",
            color: "#486b50",
            image:
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=85",
        },
        {
            event: "Office Gathering",
            quote:
                "Bringing a team together over good food is always a great idea. A smooth catering experience makes it even better.",
            name: "Customer Feedback",
            role: "Office Event",
            initials: "OG",
            color: "#d85b45",
            image:
                "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=85",
        },
    ],
};

const categories = Object.keys(testimonialData);

function ReviewCard({ item, active = false, position = "" }) {
    return (
        <motion.div
            className={`review-floating-card ${active ? "review-active" : ""
                } ${position}`}
            whileHover={
                active
                    ? {
                        rotateX: -3,
                        rotateY: 3,
                        y: -8,
                        scale: 1.015,
                    }
                    : {
                        y: -8,
                        rotateZ: position === "review-left" ? -2 : 2,
                    }
            }
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
            style={{ transformStyle: "preserve-3d" }}
        >
            <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#e9dfd1] px-3 py-2 text-[9px] font-bold tracking-[0.18em] text-[#a47759]">
                    {item.event.toUpperCase()}
                </span>

                <span className="text-4xl font-serif leading-none text-[#d85b45]">
                    “
                </span>
            </div>

            <p
                className={`mt-8 font-serif leading-relaxed text-[#302c27] ${active ? "text-2xl sm:text-3xl" : "text-lg"
                    }`}
            >
                {item.quote}
            </p>

            <div className="mt-9 flex items-center gap-3 border-t border-[#eee7dc] pt-5">
                {/* Reviewer Profile Photo */}
                <img
                    src={item.image}
                    alt="Reviewer profile"
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-full border-2 border-[#f0e5d8] object-cover shadow-sm"
                />

                <div className="min-w-0">
                    <p className="text-sm font-bold text-[#302c27]">
                        {item.name}
                    </p>
                    <p className="mt-1 text-xs text-[#968b7d]">
                        {item.role}
                    </p>
                </div>

                {active && (
                    <div className="ml-auto text-right">
                        <p className="text-lg tracking-widest text-[#d5a34e]">
                            ★★★★★
                        </p>
                    </div>
                )}
            </div>
        </motion.div>
    );
}

export default function Testimonials() {
    const [activeCategory, setActiveCategory] = useState("Wedding");
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = testimonialData[activeCategory];

    const active = testimonials[activeIndex];

    const previous =
        testimonials[
        (activeIndex - 1 + testimonials.length) % testimonials.length
        ];

    const next =
        testimonials[(activeIndex + 1) % testimonials.length];

    const changeCategory = (category) => {
        setActiveCategory(category);
        setActiveIndex(0);
    };

    const changeReview = (direction) => {
        setActiveIndex(
            (current) =>
                (current + direction + testimonials.length) % testimonials.length
        );
    };

    return (
        <section
            id="testimonials"
            className="relative isolate overflow-hidden bg-[#fbf8f1] px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#f1dfc7]/50 blur-[110px]" />

            <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#dce8d9]/50 blur-[110px]" />

            <div className="relative z-10 mx-auto max-w-[1400px]">
                {/* Heading */}
                <div className="mb-16 text-center">
                    <div className="mb-5 flex items-center justify-center gap-3">
                        <span className="h-px w-10 bg-[#d85b45]" />

                        <span className="text-xs font-bold tracking-[0.25em] text-[#b47750]">
                            WORDS THAT MATTER
                        </span>

                        <span className="h-px w-10 bg-[#d85b45]" />
                    </div>

                    <h2 className="text-5xl font-black tracking-tight text-[#302c27] sm:text-6xl lg:text-7xl">
                        Happy Moments,
                        <br />

                        <span className="font-serif font-normal italic text-[#d85b45]">
                            Happy People.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#81796d] sm:text-base">
                        Every gathering has a story. Explore the experiences that make
                        catering more meaningful.
                    </p>
                </div>

                {/* Review Carousel */}
                <div className="relative mx-auto flex min-h-[490px] max-w-[1050px] items-center justify-center">
                    {/* Orbit circles */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                            duration: 55,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="review-orbit review-orbit-one"
                    />

                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{
                            duration: 75,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="review-orbit review-orbit-two"
                    />

                    {/* Floating decorations */}
                    <motion.div
                        animate={{ y: [0, -14, 0], x: [0, 5, 0] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute left-[12%] top-[12%] h-4 w-4 rounded-full bg-[#d85b45]/30 blur-[1px]"
                    />

                    <motion.div
                        animate={{ y: [0, 12, 0], x: [0, -5, 0] }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute bottom-[12%] right-[12%] h-6 w-6 rounded-full bg-[#b47750]/30 blur-[1px]"
                    />

                    {/* Previous card */}
                    <div className="review-side-card review-side-left">
                        <ReviewCard item={previous} position="review-left" />
                    </div>

                    {/* Next card */}
                    <div className="review-side-card review-side-right">
                        <ReviewCard item={next} position="review-right" />
                    </div>

                    {/* Active card */}
                    <div className="relative z-20 w-full max-w-[620px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`${activeCategory}-${activeIndex}`}
                                initial={{
                                    opacity: 0,
                                    y: 35,
                                    rotateX: 8,
                                    scale: 0.94,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    rotateX: 0,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    y: -25,
                                    rotateX: -6,
                                    scale: 0.96,
                                }}
                                transition={{
                                    duration: 0.55,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                            >
                                <ReviewCard item={active} active />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Category Switcher */}
                <div className="relative z-30 mt-10 flex flex-col items-center gap-7">
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((category) => {
                            const isActive = activeCategory === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => changeCategory(category)}
                                    aria-pressed={isActive}
                                    className={`group flex items-center gap-3 rounded-full border px-5 py-3 transition-all duration-300 ${isActive
                                            ? "border-[#d85b45] bg-[#d85b45] text-white shadow-lg shadow-[#d85b45]/15"
                                            : "border-[#e8dfd2] bg-white/70 text-[#665d51] hover:border-[#d85b45]"
                                        }`}
                                >
                                    <span
                                        className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold ${isActive
                                                ? "bg-white/20 text-white"
                                                : "bg-[#f1e9de] text-[#8c7159]"
                                            }`}
                                    >
                                        {category === "Wedding"
                                            ? "W"
                                            : category === "Family"
                                                ? "F"
                                                : "C"}
                                    </span>

                                    <span className="text-xs font-bold">{category}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Review Navigation */}
                    <div className="flex items-center gap-6">
                        <button
                            type="button"
                            onClick={() => changeReview(-1)}
                            aria-label="Previous review"
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e8dfd2] bg-white text-lg text-[#665d51] transition-all duration-300 hover:-translate-x-1 hover:border-[#d85b45] hover:text-[#d85b45]"
                        >
                            ←
                        </button>

                        <div className="flex items-center gap-2">
                            {testimonials.map((item, index) => (
                                <button
                                    key={item.event}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    aria-label={`Select ${item.event} review`}
                                    className={`h-2 rounded-full transition-all duration-300 ${activeIndex === index
                                            ? "w-7 bg-[#d85b45]"
                                            : "w-2 bg-[#d8c8b4] hover:bg-[#b47750]"
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => changeReview(1)}
                            aria-label="Next review"
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e8dfd2] bg-white text-lg text-[#665d51] transition-all duration-300 hover:translate-x-1 hover:border-[#d85b45] hover:text-[#d85b45]"
                        >
                            →
                        </button>
                    </div>

                    <p className="text-center text-[9px] font-bold tracking-[0.2em] text-[#a99b87]">
                        SAMPLE CONTENT — REPLACE WITH VERIFIED CUSTOMER REVIEWS
                    </p>
                </div>
            </div>

            {/* Carousel Styles */}
            <style jsx global>{`
        .review-floating-card {
          width: 100%;
          min-height: 300px;
          border: 1px solid rgba(232, 223, 210, 0.9);
          border-radius: 26px;
          background: rgba(255, 255, 255, 0.94);
          padding: 30px;
          box-shadow: 0 30px 80px rgba(58, 43, 28, 0.1);
          transform-style: preserve-3d;
          backdrop-filter: blur(16px);
        }

        .review-active {
          min-height: 340px;
          padding: 34px;
          box-shadow: 0 35px 90px rgba(58, 43, 28, 0.14);
          animation: review-float 6s ease-in-out infinite;
        }

        @keyframes review-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .review-side-card {
          position: absolute;
          z-index: 5;
          width: 330px;
          opacity: 0.55;
          filter: blur(1px);
          pointer-events: none;
        }

        .review-side-left {
          left: 0;
          transform: translateX(-15%) rotate(-7deg) scale(0.83);
        }

        .review-side-right {
          right: 0;
          transform: translateX(15%) rotate(7deg) scale(0.83);
        }

        .review-side-card .review-floating-card {
          min-height: 270px;
          padding: 24px;
        }

        .review-orbit {
          position: absolute;
          width: 440px;
          height: 440px;
          border: 1px solid rgba(216, 91, 69, 0.1);
          border-radius: 50%;
          pointer-events: none;
        }

        .review-orbit-two {
          width: 540px;
          height: 540px;
          border-color: rgba(72, 107, 80, 0.08);
        }

        @media (max-width: 767px) {
          .review-side-card {
            display: none;
          }

          .review-active {
            min-height: 330px;
            padding: 25px;
          }

          .review-orbit {
            width: 310px;
            height: 310px;
          }

          .review-orbit-two {
            width: 370px;
            height: 370px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .review-active {
            animation: none !important;
          }
        }
      `}</style>
        </section>
    );
}





