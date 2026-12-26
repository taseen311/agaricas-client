"use client"
const highlights = [
    {
        value: "2024",
        label: "WHERE IT BEGAN",
        title: "A dream became Agaricas.",
        description:
            "Our journey started with a passion for food and meaningful experiences.",
        style: "highlight-featured",
    },
    {
        value: "Your event",
        label: "MADE PERSONAL",
        title: "Food around your occasion.",
        description:
            "Catering experiences shaped around your gathering and preferences.",
        style: "",
    },
    {
        value: "Food with purpose",
        label: "BEYOND THE TABLE",
        title: "A little good goes further.",
        description:
            "We believe suitable leftover food can make a difference in someone's day.",
        style: "",
    },
    {
        value: "Young talent",
        label: "GROWING TOGETHER",
        title: "Creating room to grow.",
        description:
            "We believe in giving young students opportunities to learn and work.",
        style: "",
    },
];

export default function AnimatedStatistics() {
    return (
        <section className="relative overflow-hidden bg-[#302c27] px-5 py-24 text-white sm:px-8 lg:px-12">
            <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#d85b45]/15 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#486b50]/20 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-[1400px]">
                <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#e8a18d]" />
                            <span className="text-xs font-bold tracking-[0.25em] text-[#e8a18d]">
                                THE AGARICAS DIFFERENCE
                            </span>
                        </div>

                        <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            More than food.
                            <br />
                            <span className="text-[#e8a18d]">Its what we stand for.</span>
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-white/60 sm:text-base">
                        Every gathering brings people together. We want to make those
                        moments meaningful, one experience at a time.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2 xl:grid-cols-4">
                    {highlights.map((item, index) => (
                        <article
                            key={item.label}
                            className={`highlight-card group relative min-h-[290px] overflow-hidden bg-[#39342e] p-7 sm:p-8 ${item.style}`}
                            style={{ animationDelay: `${index * 140}ms` }}
                        >
                            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-150" />

                            <p className="relative text-[10px] font-bold tracking-[0.22em] text-[#e8a18d]">
                                {item.label}
                            </p>

                            <div className="relative mt-12">
                                <p className="highlight-value text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                                    {item.value}
                                </p>

                                <h3 className="mt-4 text-lg font-bold text-white">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-white/55">
                                    {item.description}
                                </p>
                            </div>

                            <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#d85b45] transition-all duration-700 group-hover:w-full" />
                        </article>
                    ))}
                </div>

                <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
                    <p className="text-xs tracking-wide text-white/45">
                        GOOD FOOD. GOOD PEOPLE. MEANINGFUL MOMENTS.
                    </p>
                    <p className="text-xs font-semibold tracking-widest text-[#e8a18d]">
                        THIS IS AGARICAS
                    </p>
                </div>
            </div>

            <style jsx global>{`
        .highlight-card {
          animation: highlight-rise 800ms both;
        }

        .highlight-value {
          transition:
            color 350ms ease,
            transform 500ms ease;
        }

        .highlight-card:hover .highlight-value {
          color: #e8a18d;
          transform: translateY(-4px);
        }

        @keyframes highlight-rise {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .highlight-card {
            animation: none;
          }
        }
      `}</style>
        </section>
    );
}
