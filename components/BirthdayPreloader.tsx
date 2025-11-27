'use client'

import { useState, useEffect } from 'react'
import { Sparkles, Gift, Music } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function BirthdayPreloader() {
    const [show, setShow] = useState(true)
    const [exiting, setExiting] = useState(false)
    const [textIndex, setTextIndex] = useState(0)

    const messages = [
        "Hey lusu Naiye...",
        "Happy birthday thalaivareee 🎉",
        "rombaa look ku vidamaa...",
        "next step animation paru la veenaa",
        "Are you ready?"
    ]

    const [particles, setParticles] = useState<Array<{
        left: string;
        top: string;
        width: string;
        height: string;
        animationDelay: string;
        animationDuration: string;
        opacity: number;
    }>>([])

    useEffect(() => {
        // Generate particles only on client side to avoid hydration mismatch
        const newParticles = [...Array(30)].map(() => ({
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 10 + 10}s`,
            opacity: Math.random() * 0.5 + 0.1
        }))
        setParticles(newParticles)
    }, [])

    useEffect(() => {
        if (!show) return

        const interval = setInterval(() => {
            setTextIndex(prev => {
                if (prev < messages.length - 1) return prev + 1
                return prev
            })
        }, 2000)

        return () => clearInterval(interval)
    }, [show])

    const handleEnter = () => {
        // Trigger Confetti
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };
        frame();

        // Play Audio
        const audio = document.querySelector('audio')
        if (audio) {
            audio.play().catch(e => console.log("Audio play failed", e))
            audio.volume = 0.5
        }

        setExiting(true)
        setTimeout(() => {
            setShow(false)
        }, 2000)
    }

    if (!show) return null

    return (
        <div
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-all duration-[1500ms] ease-in-out ${exiting ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'}`}
        >
            {/* Animated Mesh Gradient Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-black opacity-80" />
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-pink-500/20 via-transparent to-transparent animate-spin-slow" />
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent animate-spin-reverse-slow" />

                {/* Floating Particles */}
                <div className="absolute inset-0">
                    {particles.map((style, i) => (
                        <div
                            key={i}
                            className="absolute rounded-full bg-white mix-blend-overlay animate-float"
                            style={style}
                        />
                    ))}
                </div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center text-center p-6 w-full max-w-4xl">

                {/* Dynamic Text Area */}
                <div className="h-32 flex items-center justify-center mb-12 relative w-full">
                    {messages.map((msg, index) => (
                        <h1
                            key={index}
                            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full font-serif text-5xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 italic tracking-tight transition-all duration-1000 ${index === textIndex
                                ? 'opacity-100 blur-0 translate-y-[-50%]'
                                : index < textIndex
                                    ? 'opacity-0 blur-xl translate-y-[-150%]'
                                    : 'opacity-0 blur-xl translate-y-[50%]'
                                }`}
                        >
                            {msg}
                        </h1>
                    ))}
                </div>

                {/* Action Button */}
                <div className={`transition-all duration-1000 delay-500 ${textIndex === messages.length - 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <button
                        onClick={handleEnter}
                        className="group relative px-10 py-4 bg-white text-black rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                        <span className="relative flex items-center gap-3 font-bold tracking-widest text-sm uppercase">
                            <Gift className="w-5 h-5 group-hover:-rotate-12 transition-transform duration-300" />
                            Open Your Gift
                        </span>
                    </button>

                    <p className="mt-4 text-white/40 text-xs uppercase tracking-widest animate-pulse">
                        <Music className="inline w-3 h-3 mr-1" /> Sound On
                    </p>
                </div>
            </div>
        </div>
    )
}
