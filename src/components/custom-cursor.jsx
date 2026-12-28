
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
    const [enabled, setEnabled] = useState(false);
    const [isMoving, setIsMoving] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    const stopTimer = useRef(null);
    const lastPosition = useRef({ x: -100, y: -100 });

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
            const { clientX, clientY } = event;

            mouseX.set(clientX);
            mouseY.set(clientY);

            const dx = clientX - lastPosition.current.x;
            const dy = clientY - lastPosition.current.y;

            lastPosition.current = {
                x: clientX,
                y: clientY,
            };

            if (Math.hypot(dx, dy) < 1.5) return;

            setIsMoving(true);
            clearTimeout(stopTimer.current);

            stopTimer.current = setTimeout(() => {
                setIsMoving(false);
            }, 140);
        };

        const handlePointerOver = (event) => {
            if (
                event.target instanceof Element &&
                event.target.closest("a, button, [role='button']")
            ) {
                setIsHovering(true);
            }
        };

        const handlePointerOut = (event) => {
            if (
                event.target instanceof Element &&
                event.target.closest("a, button, [role='button']")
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
            clearTimeout(stopTimer.current);
            document.body.classList.remove("has-custom-cursor");

            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("pointerover", handlePointerOver);
            document.removeEventListener("pointerout", handlePointerOut);
        };
    }, [mouseX, mouseY]);

    if (!enabled) return null;

    const walkingTransition = {
        duration: 0.38,
        repeat: isMoving ? Infinity : 0,
        ease: "easeInOut",
    };

    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[99999] hidden h-16 w-16 items-center justify-center lg:flex"
            style={{
                x: springX,
                y: springY,
                translateX: "-50%",
                translateY: "-50%",
            }}
            animate={{
                scale: isHovering ? 1.12 : 1,
            }}
            transition={{
                type: "spring",
                stiffness: 280,
                damping: 18,
            }}
        >
            <motion.svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-full drop-shadow-[0_5px_8px_rgba(41,40,32,0.22)]"
            >
                {/* Left arm - holding the plate */}
                <motion.g
                    style={{ transformOrigin: "31px 60px" }}
                    animate={{
                        rotate: isMoving ? [0, -18, 8, -12, 0] : 0,
                    }}
                    transition={walkingTransition}
                >
                    <path
                        d="M32 57C25 59 22 66 17 69"
                        stroke="#486B50"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />

                    {/* Left hand */}
                    <circle cx="16" cy="70" r="3.8" fill="#D9B58A" />

                    {/* Bigger serving plate */}
                    <ellipse
                        cx="13"
                        cy="78"
                        rx="14"
                        ry="5"
                        fill="#FFF5E8"
                        stroke="#486B50"
                        strokeWidth="1.8"
                    />
                    <ellipse
                        cx="13"
                        cy="77.5"
                        rx="9.5"
                        ry="2.6"
                        fill="#EECB70"
                    />

                    {/* Food on plate */}
                    <circle cx="8" cy="77" r="1.6" fill="#DF513E" />
                    <circle cx="14" cy="78" r="1.6" fill="#486B50" />
                    <circle cx="19" cy="77" r="1.4" fill="#DF513E" />
                </motion.g>

                {/* Right arm - holding two utensils */}
                <motion.g
                    style={{ transformOrigin: "69px 60px" }}
                    animate={{
                        rotate: isMoving ? [0, 18, -8, 12, 0] : 0,
                    }}
                    transition={{
                        ...walkingTransition,
                        delay: isMoving ? 0.1 : 0,
                    }}
                >
                    <path
                        d="M68 57C75 59 78 66 83 69"
                        stroke="#486B50"
                        strokeWidth="6"
                        strokeLinecap="round"
                    />

                    {/* Right hand */}
                    <circle cx="84" cy="70" r="4" fill="#D9B58A" />

                    {/* Black bold spoon */}
                    <g>
                        <ellipse
                            cx="78"
                            cy="56"
                            rx="3.3"
                            ry="5"
                            fill="#171714"
                            stroke="#080807"
                            strokeWidth="1.4"
                        />
                        <path
                            d="M78 61L82 71"
                            stroke="#171714"
                            strokeWidth="3.4"
                            strokeLinecap="round"
                        />
                    </g>

                    {/* Black bold fork */}
                    <g
                        stroke="#171714"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M89 55V63L85 71" />
                        <path d="M86 55V61" />
                        <path d="M89 55V61" />
                        <path d="M92 55V61" />
                    </g>
                </motion.g>

                {/* Left leg */}
                <motion.g
                    style={{ transformOrigin: "41px 78px" }}
                    animate={{
                        rotate: isMoving ? [0, 22, 0, -22, 0] : 0,
                        y: isMoving ? [0, -2, 0, -2, 0] : 0,
                    }}
                    transition={walkingTransition}
                >
                    <path
                        d="M41 77L36 86L29 89"
                        stroke="#486B50"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M28 89H34"
                        stroke="#292820"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </motion.g>

                {/* Right leg */}
                <motion.g
                    style={{ transformOrigin: "59px 78px" }}
                    animate={{
                        rotate: isMoving ? [0, -22, 0, 22, 0] : 0,
                        y: isMoving ? [0, -2, 0, -2, 0] : 0,
                    }}
                    transition={{
                        ...walkingTransition,
                        delay: isMoving ? 0.19 : 0,
                    }}
                >
                    <path
                        d="M59 77L64 86L71 89"
                        stroke="#486B50"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M66 89H72"
                        stroke="#292820"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </motion.g>

                {/* Mushroom stem */}
                <path
                    d="M36 40C37 53 33 68 34 80C42 84 58 84 66 80C67 68 63 53 64 40Z"
                    fill="#FFF5E8"
                    stroke="#486B50"
                    strokeWidth="2.5"
                />

                {/* Stem details */}
                <path
                    d="M42 48C41 57 40 68 41 77M50 48V79M58 48C59 58 60 68 59 77"
                    stroke="#D9CBB5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />

                {/* Waiter coat */}
                <path
                    d="M36 48C39 45 44 44 50 44C56 44 61 45 64 48L66 79C57 83 43 83 34 79Z"
                    fill="#486B50"
                    stroke="#292820"
                    strokeWidth="1.5"
                />

                {/* White shirt */}
                <path
                    d="M44 46L50 52L56 46L59 79H41L44 46Z"
                    fill="#FFF5E8"
                    stroke="#D9CBB5"
                    strokeWidth="1"
                />

                {/* Coat lapels */}
                <path
                    d="M37 48L44 46L50 56L45 62L39 55Z"
                    fill="#35563E"
                    stroke="#292820"
                    strokeWidth="0.8"
                />
                <path
                    d="M63 48L56 46L50 56L55 62L61 55Z"
                    fill="#35563E"
                    stroke="#292820"
                    strokeWidth="0.8"
                />

                {/* Bow tie */}
                <path
                    d="M46 49L50 51L54 49L53 55L50 57L47 55Z"
                    fill="#DF513E"
                    stroke="#792D28"
                    strokeWidth="0.8"
                />
                <circle cx="50" cy="53" r="1.3" fill="#EECB70" />

                {/* Bold black coat buttons */}
                <circle cx="50" cy="63" r="2.1" fill="#171714" />
                <circle cx="50" cy="70" r="2.1" fill="#171714" />
                <circle cx="50" cy="77" r="2.1" fill="#171714" />

                {/* Coat pocket */}
                <path
                    d="M56 65H62V72H56"
                    stroke="#D9B58A"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />
                <path
                    d="M57 65L60 61L63 65"
                    fill="#DF513E"
                    stroke="#792D28"
                    strokeWidth="0.8"
                />

                {/* Mushroom cap */}
                <path
                    d="M8 38C8 20 25 8 50 8C75 8 92 20 92 38C92 45 73 49 50 49C27 49 8 45 8 38Z"
                    fill="#DF513E"
                    stroke="#486B50"
                    strokeWidth="2.5"
                />

                {/* Cap highlights */}
                <path
                    d="M15 34C23 20 35 14 50 14C65 14 77 20 85 34"
                    stroke="#F58B72"
                    strokeWidth="2"
                    strokeLinecap="round"
                />

                {/* Mushroom spots */}
                <circle cx="24" cy="28" r="3" fill="#FFF5E8" />
                <circle cx="42" cy="17" r="2.5" fill="#FFF5E8" />
                <circle cx="67" cy="19" r="2.5" fill="#FFF5E8" />
                <circle cx="79" cy="31" r="3" fill="#FFF5E8" />

                {/* Bigger, bolder face */}
                <g>
                    <ellipse
                        cx="41"
                        cy="35"
                        rx="4.2"
                        ry="5.2"
                        fill="#171714"
                    />
                    <ellipse
                        cx="59"
                        cy="35"
                        rx="4.2"
                        ry="5.2"
                        fill="#171714"
                    />

                    <circle cx="42.5" cy="33" r="1.7" fill="white" />
                    <circle cx="60.5" cy="33" r="1.7" fill="white" />

                    <ellipse
                        cx="32"
                        cy="42"
                        rx="4.8"
                        ry="2.7"
                        fill="#F5A18D"
                    />
                    <ellipse
                        cx="68"
                        cy="42"
                        rx="4.8"
                        ry="2.7"
                        fill="#F5A18D"
                    />

                    <path
                        d="M43 42C46 48 54 48 57 42"
                        stroke="#54201C"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </g>
            </motion.svg>
        </motion.div>
    );
}











