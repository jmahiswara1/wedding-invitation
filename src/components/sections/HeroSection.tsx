"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import { ScrollReveal } from "@/components/ui/ScrollReveal"

export function HeroSection() {
    const { scrollY } = useScroll()
    const yRef = useTransform(scrollY, [0, 500], [0, 150])
    const opacityRef = useTransform(scrollY, [0, 300], [1, 0])

    return (
        <section className="relative h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-primary">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y: yRef, opacity: opacityRef }}
                className="absolute inset-0 z-0 bg-[url('/wedding.jpg')] bg-cover bg-center opacity-80"
            >
                <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-background/90" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 w-full h-full text-surface pt-12 pb-24">
                <ScrollReveal delay={0.2}>
                    <p className="text-xs md:text-sm tracking-[0.4em] uppercase mb-6 text-accent">
                        The Wedding Of
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.4}>
                    <h1 className="font-script text-6xl md:text-7xl mb-6 drop-shadow-xl tracking-wide text-surface">
                        Naruto & Hinata
                    </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.6}>
                    <div className="flex items-center justify-center gap-4 text-sm tracking-[0.2em] font-light text-surface/90 border-y border-accent/40 py-4 px-8 mt-4 backdrop-blur-sm">
                        <span>15</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        <span>06</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        <span>2025</span>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={1} className="absolute bottom-10">
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="flex flex-col items-center gap-3"
                    >
                        <span className="text-[10px] uppercase tracking-[0.3em] text-accent/80 font-medium">Scroll to open</span>
                        <div className="w-[1px] h-16 bg-gradient-to-b from-accent to-transparent"></div>
                    </motion.div>
                </ScrollReveal>
            </div>
        </section>
    )
}
