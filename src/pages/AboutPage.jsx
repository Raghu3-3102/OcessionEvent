import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Award, Clock, MapPin } from 'lucide-react'
import event3 from "../assets/Events/image_3.png"

const AboutPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="bg-luxury-black text-white pt-32 pb-20">
            <div className="container mx-auto px-6">
                {/* Hero section for About */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center mb-24"
                >
                    <h2 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">Our Story</h2>
                    <h1 className="text-5xl md:text-8xl font-serif mb-12">The Architects of Atmosphere</h1>
                    <p className="text-gray-400 text-xl font-light leading-relaxed">
                        Occasion Events was founded on the belief that a truly memorable event shouldn't just be seen—it should be felt.
                        Since 2013, we have been crafting bespoke experiences that blend traditional grandeur with modern innovation.
                    </p>
                </motion.div>

                {/* Timeline / History */}
                <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <h3 className="text-4xl font-serif mb-8 text-gold-premium italic">A Decade of Excellence</h3>
                        <p className="text-gray-400 text-lg font-light leading-relaxed mb-8">
                            Based in Jamshedpur, Jharkhand, we began as a small boutique planning firm. Today, we are one of the region's
                            most sought-after event management agencies, known for our signature "10 Lakh" luxury standard.
                        </p>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <Award className="text-gold-premium mt-1 shrink-0" size={24} />
                                <div>
                                    <h4 className="font-bold text-white uppercase tracking-widest text-sm mb-1">Award Winning Designs</h4>
                                    <p className="text-gray-500 text-sm">Recognized for innovation in stage decorative arts and wedding production.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <Clock className="text-gold-premium mt-1 shrink-0" size={24} />
                                <div>
                                    <h4 className="font-bold text-white uppercase tracking-widest text-sm mb-1">12+ Years Experience</h4>
                                    <p className="text-gray-500 text-sm">Over 750+ elite events executed across 25+ cities in India.</p>
                                </div>
                            </li>
                        </ul>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2 }}
                        className="relative"
                    >
                        <img
                            src={event3}
                            alt="Event Team"
                            className="rounded-sm border border-white/10 shadow-2xl relative z-10"
                        />
                        <div className="absolute -top-6 -right-6 w-32 h-32 border-t border-r border-gold-premium/30" />
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b border-l border-gold-premium/30" />
                    </motion.div>
                </div>

            </div>
        </div>
    )
}

export default AboutPage
