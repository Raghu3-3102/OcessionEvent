import React from 'react'
import { motion } from 'framer-motion'
import { Star, MessageSquare, Quote } from 'lucide-react'

const ReviewsPage = () => {
    const allReviews = [
        { name: "Rahul Sharma", title: "CEO, TechFlow Solutions", content: "Occasion Events handled our annual gala with absolute perfection. Their attention to detail in the AV setup was unlike anything we've seen in Jamshedpur.", rating: 5 },
        { name: "Anjali Mehta", title: "Private Commission", content: "The wedding stage was a dream. They turned our vague ideas into a floral masterpiece. Truly the Gold standard for luxury in the city.", rating: 5 },
        { name: "Vikram Aditya", title: "Marketing Director, Orion Corp", content: "Seamless execution. Their production team is world-class. The LED mapping for our launch event was breathtakingly futuristic.", rating: 5 },
        { name: "Sanjana Roy", title: "Fashion Designer", content: "Atmosphere is everything in fashion. Occasion created a runway experience that felt like it belonged in Milan or Paris. Meticulous planning.", rating: 5 },
        { name: "Deepak Kumar", title: "Chairman, DK Metals", content: "Professionalism at its peak. They managed a 2000+ guest event without a single lag in services. Highly recommended for corporate meets.", rating: 5 },
        { name: "Priya Singh", title: "Art Curator", content: "The level of aesthetic maturity displayed by the design team is commendable. They understand minimalism as well as grandeur.", rating: 5 },
        { name: "Amitabh Verma", title: "Event Consultant", content: "I've worked with agencies across Mumbai and Delhi, and Occasion stands neck-to-neck with the best. Their logistics team is disciplined and precise.", rating: 5 },
        { name: "Sneha Kapoor", title: "Bride", content: "My wedding was like a cinematic set. The way they used lighting to highlight the decor was magical. Every guest was in awe.", rating: 5 },
        { name: "Rohan Das", title: "Conference Organizer", content: "Technical reliability is what matters most to me. Occasion's AV team delivered a zero-failure event over three days of intense sessions.", rating: 5 },
        { name: "Meera Iyer", title: "Gala Coordinator", content: "Sophistication at every touchpoint. From the digital invites to the final production, everything felt premium and bespoke.", rating: 5 }
    ]

    return (
        <div className="pt-32 pb-40 bg-luxury-black min-h-screen text-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-4xl mx-auto mb-32">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-8xl font-serif text-white mb-8"
                    >
                        Voices of <span className="gold-text-gradient italic">Excellence</span>
                    </motion.h1>
                    <p className="text-gray-500 text-xl font-light tracking-wide leading-relaxed">
                        Our reputation is built on the experiences we create.
                        Read testimonials from our most distinguished clients and collaborators.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allReviews.map((rev, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-luxury-dark border border-white/5 p-12 relative group"
                        >
                            <Quote className="absolute top-8 right-8 text-gold-premium/5 group-hover:text-gold-premium/20 transition-colors" size={60} />
                            <div className="flex gap-1 mb-6">
                                {[...Array(rev.rating)].map((_, j) => (
                                    <Star key={j} size={12} className="fill-gold-premium text-gold-premium" />
                                ))}
                            </div>
                            <p className="text-gray-300 font-light italic leading-relaxed mb-10 text-lg">"{rev.content}"</p>
                            <div>
                                <h4 className="text-gold-premium font-sans text-xs tracking-[0.3em] uppercase font-bold mb-1">{rev.name}</h4>
                                <p className="text-gray-600 text-[10px] tracking-widest uppercase">{rev.title}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-40 text-center">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-block"
                    >
                        <a href="#contact" className="gold-gradient text-black px-16 py-6 font-bold tracking-[0.3em] uppercase text-xs shadow-2xl">
                            Join Our Distinguished Clients
                        </a>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default ReviewsPage
