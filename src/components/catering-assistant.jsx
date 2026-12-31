
"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, X, Send, LoaderCircle } from "lucide-react";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "https://agaricas-server.vercel.app";

export default function CateringAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const bottomRef = useRef(null);
    const audioContextRef = useRef(null);

    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "Hello! 👋 Welcome to Agaricas Cloud Kitchen. I'm your AI catering assistant. Ask me about our packages, menus, pricing or booking process!",
        },
    ]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading, isOpen]);

    // Double beep notification
    const playNotificationSound = async () => {
        try {
            const AudioContext =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContext) return;

            if (!audioContextRef.current) {
                audioContextRef.current = new AudioContext();
            }

            const context = audioContextRef.current;

            await context.resume();

            [0, 1].forEach((index) => {
                const oscillator = context.createOscillator();
                const gain = context.createGain();

                oscillator.connect(gain);
                gain.connect(context.destination);

                oscillator.type = "sine";
                oscillator.frequency.value = index === 0 ? 740 : 920;

                const startTime = context.currentTime + index * 0.15;

                gain.gain.setValueAtTime(0.0001, startTime);
                gain.gain.exponentialRampToValueAtTime(
                    0.12,
                    startTime + 0.02
                );
                gain.gain.exponentialRampToValueAtTime(
                    0.0001,
                    startTime + 0.12
                );

                oscillator.start(startTime);
                oscillator.stop(startTime + 0.13);
            });
        } catch (error) {
            console.error("Notification sound error:", error);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const userMessage = message.trim();

        if (!userMessage || loading) return;

        const previousMessages = messages;

        setMessages((prev) => [
            ...prev,
            { role: "user", text: userMessage },
        ]);

        setMessage("");
        setLoading(true);

        try {
            const history = previousMessages.map((item) => ({
                role: item.role === "assistant" ? "model" : "user",
                text: item.text,
            }));

            const response = await fetch(
                `${API_URL}/api/assistant/chat`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        message: userMessage,
                        history,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Something went wrong. Please try again."
                );
            }

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text: data.reply,
                },
            ]);

            playNotificationSound();
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text:
                        error.message ||
                        "Sorry! I couldn't connect right now. Please try again.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-5 right-5 z-[90] font-sans">
            {isOpen && (
                <div className="mb-4 flex h-[min(570px,75vh)] w-[min(370px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-2xl">

                    {/* Header */}
                    <div className="flex items-center justify-between bg-emerald-800 px-4 py-4 text-white">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                                <Bot size={23} />
                            </div>

                            <div>
                                <h3 className="font-semibold">
                                    Agaricas Assistant
                                </h3>
                                <p className="text-xs text-emerald-100">
                                    <span className="mr-1 inline-block h-2 w-2 rounded-full bg-green-300" />
                                    AI Catering Support
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                            className="rounded-full p-2 transition hover:bg-white/15"
                        >
                            <X size={21} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 space-y-4 overflow-y-auto bg-[#f8faf7] p-4">
                        <div className="text-center">
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                                🍄
                                Powered by Gemini AI
                            </span>
                        </div>

                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={`flex ${item.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-6 ${item.role === "user"
                                        ? "rounded-br-sm bg-emerald-800 text-white"
                                        : "rounded-bl-sm border border-gray-100 bg-white text-gray-700 shadow-sm"
                                        }`}
                                >
                                    {item.text}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="flex justify-start">
                                <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
                                    <LoaderCircle
                                        size={16}
                                        className="animate-spin"
                                    />
                                    Thinking...
                                </div>
                            </div>
                        )}

                        <div ref={bottomRef} />
                    </div>

                    {/* Input */}
                    <form
                        onSubmit={handleSubmit}
                        className="flex items-center gap-2 border-t border-gray-100 bg-white p-3"
                    >
                        <input
                            type="text"
                            value={message}
                            onChange={(event) =>
                                setMessage(event.target.value)
                            }
                            placeholder="Ask about our packages..."
                            maxLength={1000}
                            disabled={loading}
                            className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-600 focus:bg-white disabled:opacity-60"
                        />

                        <button
                            type="submit"
                            disabled={!message.trim() || loading}
                            aria-label="Send message"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Send size={18} />
                        </button>
                    </form>

                    <p className="bg-white pb-2 text-center text-[10px] text-gray-400">
                        AI responses may occasionally be inaccurate.
                    </p>
                </div>
            )}

            {/* Floating Chatbot Button */}
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={
                        isOpen
                            ? "Close AI assistant"
                            : "Open AI assistant"
                    }
                    className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-800 text-white shadow-xl shadow-emerald-900/20 transition duration-300 hover:scale-105 hover:bg-emerald-700"
                >
                    {!isOpen && (
                        <>
                            {/* Red signal glow */}
                            <span className="absolute inset-0 rounded-full bg-red-500/50 animate-ping" />

                            <span className="absolute -inset-1 rounded-full border-2 border-red-400/70 animate-pulse" />

                            {/* Small red indicator */}
                            <span className="absolute right-1 top-1 z-20 h-3 w-3 rounded-full border-2 border-emerald-800 bg-red-500 shadow-[0_0_10px_3px_rgba(239,68,68,0.8)] animate-pulse" />
                        </>
                    )}

                    <span className="relative z-10">
                        {isOpen ? <X size={25} /> : <Bot size={27} />}
                    </span>
                </button>
            </div>
        </div>
    );
}

