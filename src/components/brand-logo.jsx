
"use client";

import { motion } from "motion/react";

const brandName = "Agaricas";

export default function BrandLogo({
    className = "",
    variant = "dark",
}) {
    const isLight = variant === "light";

    return (
        <motion.div
            className={`group flex items-center gap-3 ${className}`}
            initial="hidden"
            animate="visible"
        >
            {/* Mushroom Symbol */}
            <motion.svg
                viewBox="0 0 72 72"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-14 w-14 shrink-0"
                role="img"
                aria-label="Agaricas mushroom logo"
                animate={{
                    y: [0, -2, 0, 1, 0],
                    rotate: [0, 1, 0, -1, 0],
                }}
                whileHover={{
                    scale: 1.08,
                    rotate: [0, -5, 5, 0],
                }}
                transition={{
                    y: {
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    },
                    rotate: {
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    },
                }}
            >
                <path
                    d="M8 32C8 17 20 8 36 8C52 8 64 17 64 32C64 36 51 39 36 39C21 39 8 36 8 32Z"
                    fill="#D9B58A"
                    stroke="#486B50"
                    strokeWidth="2"
                />

                <path
                    d="M14 28C19 17 27 13 36 13C45 13 53 18 58 28"
                    stroke="#B68B60"
                    strokeWidth="2"
                    strokeLinecap="round"
                />

                <circle cx="25" cy="21" r="2" fill="#FFF5E8" />
                <circle cx="45" cy="18" r="1.8" fill="#FFF5E8" />
                <circle cx="53" cy="27" r="1.5" fill="#FFF5E8" />

                <path
                    d="M13 34C20 40 52 40 59 34"
                    stroke="#8E5745"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                />

                <path
                    d="M23 36L26 40M31 37L32 41M40 37L40 41M48 36L46 40"
                    stroke="#A66D55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />

                <path
                    d="M29 38C29 44 25 51 23 58C22 61 26 63 36 63C46 63 50 61 49 58C47 51 43 44 43 38C39 40 33 40 29 38Z"
                    fill="#FFF5E8"
                    stroke="#486B50"
                    strokeWidth="2"
                />

                <path
                    d="M32 45L29 56M36 45V58M40 45L43 56"
                    stroke="#D9CBB5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />

                <motion.circle
                    cx="60"
                    cy="11"
                    r="4"
                    fill="#DF513E"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.75, 1, 0.75],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </motion.svg>

            {/* Wordmark */}
            <div className="flex flex-col">
                <div className="flex">
                    {brandName.split("").map((letter, index) => (
                        <motion.span
                            key={`${letter}-${index}`}
                            className={`inline-block text-[27px] font-black tracking-[-1.5px] ${isLight ? "text-[#FFF5E8]" : "text-[#292820]"
                                }`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.4,
                                delay: index * 0.05,
                            }}
                            whileHover={{
                                y: -3,
                                color: "#DF513E",
                            }}
                        >
                            {letter}
                        </motion.span>
                    ))}
                </div>

                <motion.span
                    className={`mt-1.5 text-[9px] font-bold tracking-[3.5px] ${isLight ? "text-[#D9B58A]" : "text-[#486B50]"
                        }`}
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    CLOUD KITCHEN
                </motion.span>
            </div>
        </motion.div>
    );
}



