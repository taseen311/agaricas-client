
"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
    const [enabled, setEnabled] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    const springX = useSpring(mouseX, {
        stiffness: 550,
        damping: 38,
        mass: 0.45,
    });

    const springY = useSpring(mouseY, {
        stiffness: 550,
        damping: 38,
        mass: 0.45,
    });

    useEffect(() => {
        const pointerQuery = window.matchMedia(
            "(pointer: fine) and (min-width: 1024px)"
        );

        const motionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (!pointerQuery.matches || motionQuery.matches) return;

        setEnabled(true);
        document.body.classList.add("has-custom-cursor");

        const handlePointerMove = (event) => {
            mouseX.set(event.clientX);
            mouseY.set(event.clientY);
        };

        const handlePointerOver = (event) => {
            const target = event.target;

            if (
                target instanceof Element &&
                target.closest("a, button, [role='button']")
            ) {
                setIsHovering(true);
            }
        };

        const handlePointerOut = (event) => {
            const target = event.target;

            if (
                target instanceof Element &&
                target.closest("a, button, [role='button']")
            ) {
                const nextTarget = event.relatedTarget;

                if (
                    !(nextTarget instanceof Element) ||
                    !nextTarget.closest("a, button, [role='button']")
                ) {
                    setIsHovering(false);
                }
            }
        };

        window.addEventListener("pointermove", handlePointerMove);
        document.addEventListener("pointerover", handlePointerOver);
        document.addEventListener("pointerout", handlePointerOut);

        return () => {
            document.body.classList.remove("has-custom-cursor");

            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("pointerover", handlePointerOver);
            document.removeEventListener("pointerout", handlePointerOut);
        };
    }, [mouseX, mouseY]);

    if (!enabled) return null;

    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center lg:flex"
            style={{
                x: springX,
                y: springY,
            }}
            animate={{
                scale: isHovering ? 1.35 : 1,
                rotate: isHovering ? -9 : 0,
            }}
            transition={{
                type: "spring",
                stiffness: 280,
                damping: 18,
            }}
        >
            {/* Mushroom symbol inspired by Agaricas logo */}
            <motion.svg
                viewBox="0 0 72 72"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-full drop-shadow-[0_4px_8px_rgba(41,40,32,0.22)]"
            >
                <path
                    d="M8 32C8 17 20 8 36 8C52 8 64 17 64 32C64 36 51 39 36 39C21 39 8 36 8 32Z"
                    fill="#D9B58A"
                    stroke="#486B50"
                    strokeWidth="2.5"
                />

                <path
                    d="M14 28C19 17 27 13 36 13C45 13 53 18 58 28"
                    stroke="#B68B60"
                    strokeWidth="2"
                    strokeLinecap="round"
                />

                <circle cx="25" cy="21" r="2.2" fill="#FFF5E8" />
                <circle cx="45" cy="18" r="2" fill="#FFF5E8" />
                <circle cx="53" cy="27" r="1.8" fill="#FFF5E8" />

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
            </motion.svg>

            {/* Tiny decorative sparkle */}
            <motion.span
                className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-primary"
                animate={{
                    scale: [1, 1.35, 1],
                    opacity: [0.7, 1, 0.7],
                }}
                transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </motion.div>
    );
}

