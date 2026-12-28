
"use client";

import { motion } from "motion/react";

const mushrooms = [
    { x: "5%", y: "12%", size: 42, delay: 0, duration: 7 },
    { x: "14%", y: "42%", size: 30, delay: 1, duration: 9 },
    { x: "23%", y: "78%", size: 48, delay: 2, duration: 8 },
    { x: "32%", y: "20%", size: 34, delay: 0.5, duration: 10 },
    { x: "42%", y: "58%", size: 44, delay: 1.5, duration: 7 },
    { x: "51%", y: "10%", size: 28, delay: 2.5, duration: 9 },
    { x: "61%", y: "82%", size: 40, delay: 1, duration: 8 },
    { x: "70%", y: "35%", size: 35, delay: 0.5, duration: 10 },
    { x: "80%", y: "68%", size: 46, delay: 2, duration: 7 },
    { x: "91%", y: "15%", size: 32, delay: 1.5, duration: 9 },
    { x: "97%", y: "52%", size: 42, delay: 0, duration: 8 },
    { x: "8%", y: "88%", size: 34, delay: 2, duration: 10 },
    { x: "28%", y: "50%", size: 27, delay: 1, duration: 7 },
    { x: "48%", y: "90%", size: 36, delay: 0.5, duration: 9 },
    { x: "74%", y: "8%", size: 29, delay: 2.5, duration: 8 },
    { x: "88%", y: "90%", size: 38, delay: 1.5, duration: 10 },
    { x: "17%", y: "5%", size: 25, delay: 1, duration: 8 },
    { x: "56%", y: "40%", size: 31, delay: 2, duration: 9 },
    { x: "36%", y: "92%", size: 28, delay: 0.5, duration: 7 },
    { x: "95%", y: "78%", size: 33, delay: 1.5, duration: 10 },
];

const colors = ["#DF513E", "#D9B58A", "#EECB70", "#A9C49C"];

function Mushroom({ color }) {
    return (
        <svg viewBox="0 0 48 52" fill="none" className="h-full w-full">
            <path
                d="M5 22C5 10 13 4 24 4C35 4 43 10 43 22C43 26 5 26 5 22Z"
                fill={color}
            />
            <path
                d="M17 24C17 31 13 38 13 43C13 47 35 47 35 43C35 38 31 31 31 24"
                fill="#FFF5E8"
            />
            <path
                d="M5 22C5 10 13 4 24 4C35 4 43 10 43 22C43 26 5 26 5 22Z"
                stroke="#486B50"
                strokeWidth="1.8"
            />
            <path
                d="M17 24C17 31 13 38 13 43C13 47 35 47 35 43C35 38 31 31 31 24"
                stroke="#486B50"
                strokeWidth="1.8"
            />
            <circle cx="17" cy="14" r="2" fill="#FFF5E8" />
            <circle cx="29" cy="11" r="2.2" fill="#FFF5E8" />
            <circle cx="35" cy="19" r="1.5" fill="#FFF5E8" />
        </svg>
    );
}

export default function GlobalMushroomBackground() {
    return (
        <div
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            aria-hidden="true"
        >
            {mushrooms.map((mushroom, index) => (
                <motion.div
                    key={index}
                    className="absolute"
                    style={{
                        left: mushroom.x,
                        top: mushroom.y,
                        width: mushroom.size,
                        height: mushroom.size,
                        opacity: 0.28,
                    }}
                    animate={{
                        y: [0, -12, 4, -7, 0],
                        rotate: [0, 8, -6, 4, 0],
                    }}
                    transition={{
                        duration: mushroom.duration,
                        delay: mushroom.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Mushroom color={colors[index % colors.length]} />
                </motion.div>
            ))}
        </div>
    );
}

