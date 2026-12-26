
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const stories = [
    {
        category: "OUR BEGINNING",
        title: "A Kitchen Built on Passion",
        image:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=90",
        slug: "agaricas-birth",
    },
    {
        category: "OUR JOURNEY",
        title: "A Journey of Growth",
        image:
            "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=90",
        slug: "our-journey",
    },
    {
        category: "SOCIAL IMPACT",
        title: "Food for Humanity",
        image:
            "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=90",
        slug: "food-for-humanity",
    },
    {
        category: "YOUTH EMPOWERMENT",
        title: "Creating Opportunities for Young People",
        image:
            "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=90",
        secondaryImage:
            "https://images.unsplash.com/photo-1771574207826-02f0d845e3a7?auto=format&fit=crop&fm=jpg&q=85&w=1600",
        slug: "young-students",
    },
];

const MARQUEE_DURATION = 32;

function StoryCard({ story }) {
    return (
        <div className="story-marquee-card">
            <Link
                href={`/our-story/${story.slug}`}
                className="story-cover group relative block h-full overflow-hidden rounded-[24px] bg-[#e9dfd1]"
                aria-label={`Read ${story.title}`}
            >
                {story.secondaryImage ? (
                    <div className="story-photo-collage absolute inset-0">
                        <img
                            src={story.image}
                            alt="Young people working together"
                            loading="lazy"
                            className="story-photo-base"
                        />
                        <img
                            src={story.secondaryImage}
                            alt="Restaurant staff preparing food in a professional kitchen"
                            loading="lazy"
                            className="story-photo-overlay"
                        />
                        <div className="story-photo-divider" />
                    </div>
                ) : (
                    <img
                        src={story.image}
                        alt={story.title}
                        loading="lazy"
                        draggable="false"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/15" />

                <div className="absolute left-5 top-5">
                    <span className="rounded-full border border-white/40 bg-black/20 px-3 py-2 text-[10px] font-bold tracking-[0.15em] text-white backdrop-blur-md">
                        {story.category}
                    </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                    <h3 className="max-w-[320px] text-2xl font-black leading-tight text-white sm:text-3xl">
                        {story.title}
                    </h3>

                    <div className="mt-5 flex items-center justify-between border-t border-white/30 pt-4">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-white">
                            EXPLORE STORY
                        </span>

                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-xl text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#302c27]">
                            ↗
                        </span>
                    </div>
                </div>
            </Link>
        </div>
    );
}

export default function OurStory() {
    const viewportRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const viewport = viewportRef.current;
        const track = trackRef.current;

        if (!viewport || !track) return;

        let animationFrame;

        const updateCardDepth = () => {
            const viewportRect = viewport.getBoundingClientRect();
            const centerX = viewportRect.left + viewportRect.width / 2;
            const maxDistance = viewportRect.width * 0.65;

            const cards = track.querySelectorAll(".story-marquee-card");

            cards.forEach((card) => {
                const rect = card.getBoundingClientRect();
                const cardCenter = rect.left + rect.width / 2;
                const distance = Math.abs(centerX - cardCenter);

                const progress = Math.min(distance / maxDistance, 1);
                const eased =
                    1 - progress * progress * (3 - 2 * progress);

                const scale = 0.82 + eased * 0.22;
                const translateY = 18 * (1 - eased);
                const opacity = 0.42 + eased * 0.58;
                const blur = (1 - eased) * 0.7;

                card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
                card.style.opacity = opacity;
                card.style.filter = `blur(${blur}px)`;
                card.style.zIndex = String(Math.round(eased * 10));
            });

            animationFrame = requestAnimationFrame(updateCardDepth);
        };

        animationFrame = requestAnimationFrame(updateCardDepth);

        return () => cancelAnimationFrame(animationFrame);
    }, []);

    return (
        <section
            id="story"
            className="relative overflow-hidden bg-[#fbf8f1] py-24 sm:py-28"
            style={{ "--marquee-duration": `${MARQUEE_DURATION}s` }}
        >
            <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#f1dfc7]/40 blur-[110px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#dce8d9]/50 blur-[110px]" />

            <div className="relative z-10 mx-auto mb-12 max-w-[1400px] px-5 text-center sm:mb-16 sm:px-8">
                <div className="mb-5 flex items-center justify-center gap-3">
                    <span className="h-px w-10 bg-[#d85b45]" />
                    <span className="text-xs font-bold tracking-[0.25em] text-[#b47750]">
                        BEHIND THE BRAND
                    </span>
                    <span className="h-px w-10 bg-[#d85b45]" />
                </div>

                <h2 className="text-5xl font-black tracking-tight text-[#302c27] sm:text-6xl lg:text-7xl">
                    Our <span className="text-[#d85b45]">Story.</span>
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#81796d] sm:text-base">
                    Discover the moments, people and purpose behind Agaricas.
                    Every story is a part of who we are.
                </p>
            </div>

            <div
                ref={viewportRef}
                className="story-marquee-viewport relative z-10 w-full overflow-hidden py-14"
            >
                <div className="story-edge story-edge-left" />
                <div className="story-edge story-edge-right" />

                <div ref={trackRef} className="story-marquee-track">
                    {stories.map((story) => (
                        <StoryCard key={`first-${story.slug}`} story={story} />
                    ))}

                    {stories.map((story) => (
                        <StoryCard key={`second-${story.slug}`} story={story} />
                    ))}
                </div>
            </div>

            <div className="relative z-10 mt-5 text-center">
                <p className="text-[10px] font-bold tracking-[0.25em] text-[#a99b87]">
                    STORIES THAT MAKE US WHO WE ARE
                </p>
            </div>

            <style jsx global>{`
        .story-marquee-viewport {
          perspective: 1200px;
        }

        .story-marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          gap: 26px;
          padding: 0 26px;
          animation: story-marquee var(--marquee-duration) linear infinite;
          will-change: transform;
        }

        .story-marquee-card {
          position: relative;
          width: clamp(280px, 29vw, 390px);
          height: 430px;
          flex: 0 0 auto;
          transform-origin: center center;
          will-change: transform, opacity, filter;
        }

        .story-cover {
          display: block;
          width: 100%;
          height: 100%;
          box-shadow: 0 25px 55px rgba(48, 38, 26, 0.16);
        }

        .story-photo-collage {
          overflow: hidden;
          background: #d9c9b5;
        }

        .story-photo-base,
        .story-photo-overlay {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 800ms ease;
        }

        .story-photo-base {
          object-position: center;
          clip-path: polygon(0 0, 100% 100%, 0 100%);
        }

        .story-photo-overlay {
          object-position: center;
          clip-path: polygon(0 0, 100% 0, 100% 100%);
        }

        .story-cover:hover .story-photo-base,
        .story-cover:hover .story-photo-overlay {
          transform: scale(1.06);
        }

        .story-photo-divider {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            transparent 49.7%,
            rgba(255, 255, 255, 0.95) 50%,
            transparent 50.5%
          );
          pointer-events: none;
        }

        .story-edge {
          position: absolute;
          z-index: 20;
          top: 0;
          bottom: 0;
          width: 9%;
          pointer-events: none;
        }

        .story-edge-left {
          left: 0;
          background: linear-gradient(
            to right,
            #fbf8f1,
            rgba(251, 248, 241, 0)
          );
        }

        .story-edge-right {
          right: 0;
          background: linear-gradient(
            to left,
            #fbf8f1,
            rgba(251, 248, 241, 0)
          );
        }

        @keyframes story-marquee {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (max-width: 767px) {
          .story-marquee-track {
            gap: 18px;
            padding: 0 18px;
          }

          .story-marquee-card {
            width: 78vw;
            height: 370px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .story-marquee-track {
            animation-duration: 90s;
          }
        }
      `}</style>
        </section>
    );
}



