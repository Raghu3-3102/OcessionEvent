import React from 'react'
import { motion } from 'framer-motion'
import { Star, CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const SignatureDecorationPage = () => {
    const stages = [
        "Thematic Stage Conceptualization",
        "Artisanal Floral Installations",
        "Custom Backdrop Engineering",
        "Luxury Furniture Curation",
        "Immersive Atmosphere Lighting"
    ]

    return (
        <div className="pt-32 pb-40 bg-luxury-black min-h-screen text-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row-reverse gap-20 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:w-1/2"
                    >
                        <h1 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">Services / Decoration</h1>
                        <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">Visual <span className="italic font-light">Extravagante</span></h2>
                        <p className="text-gray-400 text-xl font-light leading-relaxed mb-12">
                            Our signature decor services transform venues into high-fidelity environments.
                            Each design is a bespoke synthesis of light, floral architecture, and structural elegance.
                            We don't just decorate; we tell stories through space.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {stages.map((stage, i) => (
                                <div key={i} className="flex items-center gap-4 text-gray-300">
                                    <CheckCircle size={18} className="text-gold-premium" />
                                    <span className="text-sm tracking-wide font-light">{stage}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:w-1/2 relative"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
                            alt="Signature Decoration"
                            className="rounded-sm border border-white/10 shadow-2xl"
                        />
                        <div className="absolute -top-10 -left-10 w-40 h-40 border-t border-l border-gold-premium/30" />
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop"
                    ].map((img, i) => (
                        <div key={i} className="h-96 overflow-hidden border border-white/5">
                            <img src={img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000 grayscale hover:grayscale-0" />
                        </div>
                    ))}
                </div>

                <div className="mt-40 text-center">
                    <Link to="/gallery" className="gold-gradient text-black px-16 py-6 font-bold tracking-[0.3em] uppercase text-xs hover:scale-105 active:scale-95 transition-all shadow-2xl">
                        EXPLORE FULL GALLERY
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default SignatureDecorationPage
