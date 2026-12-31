"use client";

import { motion } from "motion/react";

export default function MushroomIcon({
    size = 16,
    dancing = false,
    className = "",
}) {
    const svg = (
        <svg
            width={size}
            height={size}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`shrink-0 ${className}`}
        >
            <path
                d="M7 19C8 9 13 5 20 5C27 5 32 9 33 19C33 22 28 23 20 23C12 23 7 22 7 19Z"
                fill="#DF513E"
                stroke="#B73D30"
                strokeWidth="1.8"
            />
            <ellipse cx="14" cy="14" rx="2.4" ry="1.8" fill="#FFF2D9" />
            <ellipse cx="22" cy="10" rx="2.6" ry="1.9" fill="#FFF2D9" />
            <ellipse cx="28" cy="16" rx="2" ry="1.5" fill="#FFF2D9" />
            <path
                d="M15.5 22C15.5 26 13 30 14 33.5C15 36.5 25 36.5 26 33.5C27 30 24.5 26 24.5 22"
                fill="#F0DFBE"
                stroke="#BDA987"
                strokeWidth="1.8"
            />
            <circle cx="17.2" cy="27.5" r="1.2" fill="#292820" />
            <circle cx="22.8" cy="27.5" r="1.2" fill="#292820" />
            <path
                d="M18 30.5Q20 32.5 22 30.5"
                stroke="#292820"
                strokeWidth="1.3"
                strokeLinecap="round"
            />
        </svg>
    );

    if (!dancing) {
        return svg;
    }

    return (
        <motion.span
            className="inline-flex origin-bottom items-center justify-center"
            animate={{
                rotate: [-14, 14, -12, 12, 0],
                y: [0, -3, 0, -2, 0],
                scale: [1, 1.08, 0.96, 1.06, 1],
            }}
            transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        >
            {svg}
        </motion.span>
    );
}
