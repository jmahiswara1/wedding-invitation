"use client"
import { useState, useEffect } from "react"
import { ScrollReveal } from "@/components/ui/ScrollReveal"
import { motion } from "framer-motion"

// Target date: 15 Jun 2025 (months are 0-indexed in JS: 5 = June)
const TARGET_DATE = new Date(2025, 5, 15, 8, 0, 0).getTime()

export function CountdownSection() {
    const [timeLeft, setTimeLeft] = useState<{
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
    }>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    })

    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        const interval = setInterval(() => {
            const now = new Date().getTime()
            const difference = TARGET_DATE - now

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000),
                })
            } else {
                clearInterval(interval)
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    if (!mounted) return null // Prevent hydration mismatch

    return (
        <section className="w-full py-20 px-6 flex flex-col items-center justify-center bg-background text-center">
            <ScrollReveal>
                <h2 className="font-script text-4xl text-primary mb-2">Menuju Hari Bahagia</h2>
                <p className="font-serif text-sm tracking-widest uppercase text-text/60 mb-10">
                    15 Juni 2025
                </p>

                <div className="grid grid-cols-4 gap-3 md:gap-6 max-w-sm mx-auto">
                    <TimeBlock value={timeLeft.days} label="Hari" />
                    <TimeBlock value={timeLeft.hours} label="Jam" />
                    <TimeBlock value={timeLeft.minutes} label="Menit" />
                    <TimeBlock value={timeLeft.seconds} label="Detik" />
                </div>
            </ScrollReveal>
        </section>
    )
}

function TimeBlock({ value, label }: { value: number; label: string }) {
    return (
        <div className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-surface shadow-sm rounded-lg flex items-center justify-center mb-2 border border-accent/20 relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <motion.span
                    key={value}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-serif text-2xl md:text-3xl font-medium text-primary"
                >
                    {value.toString().padStart(2, '0')}
                </motion.span>
            </div>
            <span className="font-serif text-[10px] md:text-xs uppercase tracking-widest text-text/70">
                {label}
            </span>
        </div>
    )
}
