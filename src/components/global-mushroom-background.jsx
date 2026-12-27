
"use client";

import { motion } from "motion/react";

const mushrooms = [
    { x: "3%", y: "12%", size: 19, delay: 0, duration: 5 },
    { x: "11%", y: "38%", size: 14, delay: 1.2, duration: 6 },
    { x: "19%", y: "75%", size: 23, delay: 0.5, duration: 5.5 },
    { x: "27%", y: "18%", size: 16, delay: 2, duration: 6.5 },
    { x: "35%", y: "55%", size: 21, delay: 0.8, duration: 5 },
    { x: "43%", y: "88%", size: 14, delay: 1.5, duration: 6 },
    { x: "51%", y: "25%", size: 18, delay: 0.3, duration: 5.5 },
    { x: "59%", y: "67%", size: 22, delay: 2.3, duration: 6.5 },
    { x: "67%", y: "10%", size: 15, delay: 1, duration: 5 },
    { x: "75%", y: "43%", size: 20, delay: 0.6, duration: 6 },
    { x: "83%", y: "82%", size: 17, delay: 1.8, duration: 5.5 },
    { x: "92%", y: "22%", size: 23, delay: 0.2, duration: 6.5 },

    { x: "6%", y: "90%", size: 16, delay: 2.5, duration: 5 },
    { x: "15%", y: "58%", size: 20, delay: 0.9, duration: 6 },
    { x: "24%", y: "5%", size: 13, delay: 1.7, duration: 5.5 },
    { x: "32%", y: "82%", size: 18, delay: 0.4, duration: 6.5 },
    { x: "40%", y: "30%", size: 15, delay: 2.1, duration: 5 },
    { x: "48%", y: "62%", size: 22, delay: 1.1, duration: 6 },
    { x: "56%", y: "5%", size: 14, delay: 0.7, duration: 5.5 },
    { x: "64%", y: "91%", size: 19, delay: 2.4, duration: 6.5 },
    { x: "72%", y: "29%", size: 16, delay: 1.4, duration: 5 },
    { x: "80%", y: "64%", size: 21, delay: 0.1, duration: 6 },
    { x: "88%", y: "48%", size: 14, delay: 1.9, duration: 5.5 },
    { x: "97%", y: "90%", size: 18, delay: 0.5, duration: 6.5 },

    { x: "9%", y: "5%", size: 12, delay: 1.6, duration: 5 },
    { x: "29%", y: "43%", size: 14, delay: 0.7, duration: 6 },
    { x: "46%", y: "12%", size: 17, delay: 2.2, duration: 5.5 },
    { x: "70%", y: "75%", size: 13, delay: 1.3, duration: 6.5 },
    { x: "86%", y: "8%", size: 18, delay: 0.4, duration: 5 },
    { x: "95%", y: "58%", size: 13, delay: 2, duration: 6 },
];

const colors = [
    "#DF513E",
    "#D9B58A",
    "#EECB70",
    "#A9C49C",
];

function Mushroom({ item, index }) {
    return (
        <motion.div
            className="absolute"
            style={{
                left: item.x,
                top: item.y,
                width: item.size,
                height: item.size * 1.2,
                opacity: 0.22,
            }}
            animate={{
                y: [0, -9, 2, -6, 0],
                x: [0, 3, -3, 2, 0],
                rotate: [0, 7, -6, 4, 0],
            }}
            transition={{
                duration: item.duration,
                delay: item.delay,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        >
            <svg
                viewBox="0 0 48 58"
                fill="none"
                className="h-full w-full"
            >
                {/* Mushroom Stem */}
                <path
                    d="M18 30C18 36 14 43 13 49C12 54 36 54 35 49C34 43 30 36 30 30Z"
                    fill="#FFF5E8"
                    stroke="#486B50"
                    strokeWidth="1.5"
                />

                {/* Mushroom Cap */}
                <path
                    d="M4 27C4 13 13 5 24 5C35 5 44 13 44 27C44 34 4 34 4 27Z"
                    fill={colors[index % colors.length]}
                    stroke="#486B50"
                    strokeWidth="1.5"
                />

                {/* Spots */}
                <circle cx="15" cy="18" r="3" fill="#FFF5E8" />
                <circle cx="30" cy="13" r="2.5" fill="#FFF5E8" />
                <circle cx="36" cy="25" r="2" fill="#FFF5E8" />

                {/* Stem Details */}
                <path
                    d="M20 37V46M27 37L29 46"
                    stroke="#D9B58A"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
            </svg>
        </motion.div>
    );
}

export default function GlobalMushroomBackground() {
    return (
        <div
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            aria-hidden="true"
        >
            {mushrooms.map((item, index) => (
                <Mushroom
                    key={index}
                    item={item}
                    index={index}
                />
            ))}
        </div>
    );
}
