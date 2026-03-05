"use client"
import { ScrollReveal } from "@/components/ui/ScrollReveal"

const storyTimeline = [
    {
        year: "2010",
        title: "Pertemuan Pertama",
        description: "Kami berteman sejak masa akademi, sering berjuang bersama dan saling mendukung satu sama lain dalam menghadapi berbagai ujian.",
    },
    {
        year: "2015",
        title: "Menyadari Perasaan",
        description: "Setelah masa-masa sulit berlalu, kami mulai menyadari ada perasaan yang tumbuh melebihi ikatan persahabatan biasa.",
    },
    {
        year: "2024",
        title: "Lamaran",
        description: "Di bawah langit berbintang yang indah, dengan restu keluarga, kami akhirnya memutuskan untuk mengikat janji suci dan melangkah ke jenjang pernikahan.",
    },
]

export function LoveStorySection() {
    return (
        <section className="w-full py-24 px-6 bg-surface relative">
            <div className="max-w-md mx-auto relative z-10">
                <ScrollReveal className="text-center mb-16">
                    <p className="font-serif text-sm tracking-widest text-text/60 uppercase mb-4">Our Journey</p>
                    <h2 className="font-script text-5xl md:text-6xl text-primary">Kisah Cinta Kami</h2>
                </ScrollReveal>

                <div className="relative border-l border-primary/20 ml-4 md:ml-8">
                    {storyTimeline.map((item, index) => (
                        <ScrollReveal key={index} delay={index * 0.2} className="mb-12 relative pl-8 before:content-[''] before:absolute before:left-[-5px] before:top-2 before:w-2.5 before:h-2.5 before:bg-primary before:rounded-full before:shadow-[0_0_0_4px_var(--color-background)]">
                            <div className="font-serif text-accent font-bold tracking-widest text-sm mb-1">{item.year}</div>
                            <h3 className="font-serif text-xl font-semibold text-primary mb-2">{item.title}</h3>
                            <p className="font-serif text-sm text-text/70 leading-relaxed">
                                {item.description}
                            </p>
                        </ScrollReveal>
                    ))}
                    <ScrollReveal delay={0.6} className="relative pl-8 before:content-[''] before:absolute before:left-[-5px] before:top-2 before:w-2.5 before:h-2.5 before:bg-accent before:rounded-full before:shadow-[0_0_0_4px_var(--color-background)]">
                        <div className="font-script text-3xl text-primary mb-2">Hari H...</div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
