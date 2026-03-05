"use client"
import Image from "next/image"
import { ScrollReveal } from "@/components/ui/ScrollReveal"

// Placeholder images for gallery
const galleryImages = [
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1583939411023-14783179e581?q=80&w=2070&auto=format&fit=crop",
    "/wedding.jpg",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
]

export function GallerySection() {
    return (
        <section className="w-full py-24 px-6 bg-surface relative">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
                <ScrollReveal className="text-center mb-12">
                    <p className="font-serif text-sm tracking-widest text-text/60 uppercase mb-4">Galeri Kami</p>
                    <h2 className="font-script text-5xl md:text-6xl text-primary">Memori Bersama</h2>
                </ScrollReveal>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 w-full">
                    {galleryImages.map((src, index) => (
                        <ScrollReveal
                            key={index}
                            delay={index * 0.1}
                            className={`relative overflow-hidden group rounded-lg shadow-sm ${index === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-[4/3]" : "aspect-[3/4]"
                                }`}
                        >
                            <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none"></div>
                            <Image
                                src={src}
                                alt={`Gallery ${index + 1}`}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[20%] sepia-[10%] group-hover:grayscale-0 group-hover:sepia-0"
                            />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
