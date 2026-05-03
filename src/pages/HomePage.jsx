import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import Hero3D from '../components/Hero3D'
import ReviewCarousel from '../components/ReviewCarousel'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
    Users, Star, Camera, Layers, MapPin, Phone, Mail, ChevronRight, Megaphone, Loader
} from 'lucide-react'

// ─── EmailJS Config ───────────────────────────────────────────────
// 1. Go to https://www.emailjs.com and sign up (free)
// 2. Add an Email Service (Gmail) → copy the Service ID below
// 3. Create an Email Template → copy the Template ID below
//    Template variables to use: {{name}}, {{email}}, {{message}}
// 4. Go to Account → API Keys → copy your Public Key below
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. 'aBcDeFgHiJkLmNoP'
// ──────────────────────────────────────────────────────────────────
import event3 from "../assets/Events/image_3.png"
import { Link } from 'react-router-dom'

import stage1 from "../assets/Gallary/occesion_1.jpeg"
import stage2 from "../assets/Gallary/ocession_2.jpeg"
import stage3 from "../assets/Gallary/ocession_3.jpeg"
import stage4 from "../assets/Gallary/occesion_4.jpeg"
import stage5 from "../assets/Gallary/ocession_5.jpeg"
import stage6 from "../assets/Gallary/occesion_6.jpeg"
import stage7 from "../assets/Gallary/occesion_7.jpeg"
import stage8 from "../assets/Gallary/ocession_9.jpeg"
import stage10 from "../assets/Gallary/occesion_10.jpeg"
import event1 from "../assets/Events/image_1.png"
import event2 from "../assets/Events/image_2.png"
import event4 from "../assets/Events/image_4.png"
import event5 from "../assets/Events/image_5.png"
import event6 from "../assets/Events/image_6.png"

const HomePage = () => {
    const { scrollYProgress } = useScroll()
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
    const [activeTab, setActiveTab] = useState('stages')
    const formRef = useRef(null)

    const [formState, setFormState] = React.useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })
    const [isSubmitted, setIsSubmitted] = React.useState(false)
    const [isSending, setIsSending] = React.useState(false)
    const [sendError, setSendError] = React.useState(null)

    const handleFormSubmit = (e) => {
        e.preventDefault()
        setIsSending(true)
        setSendError(null)

        emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
            .then(() => {
                setIsSending(false)
                setIsSubmitted(true)
                window.scrollTo({ top: document.getElementById('contact').offsetTop - 100, behavior: 'smooth' })
            })
            .catch((err) => {
                setIsSending(false)
                setSendError('Failed to send. Please try WhatsApp or email us directly.')
                console.error('EmailJS error:', err)
            })
    }

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value })
    }

    const serviceCategories = [
        {
            id: "event-mgmt",
            title: "Event Management",
            path: "/services/event-management",
            icon: <Users className="text-gold-premium" size={40} />,
            items: ["Corporate & Public Events", "Product Launches", "Conferences & Seminars", "Dealer Meets", "Live Shows", "Decoration", "Sports Events"]
        },
        {
            id: "branding",
            title: "Branding & Promotions",
            path: "/services/production-av",
            icon: <Megaphone className="text-gold-premium" size={40} />,
            items: ["Branding", "Outdoor & In-Shop Branding", "Roadshows", "Promotional & Sales"]
        },
        {
            id: "production",
            title: "Production & AV",
            path: "/services/production-av",
            icon: <Layers className="text-gold-premium" size={40} />,
            items: ["Stage Setup", "LED Wall Systems", "Cinematic Lighting", "Drone Photography"]
        }
    ]

    return (
        <div className="bg-luxury-black text-white">
            {/* Hero Section */}
            <Hero3D />

            {/* Philosophy Section (The '10 Lakh' Touch) */}
            <section id="about" className="relative py-20 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center gap-24">
                        <div className="w-full md:w-1/2 relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.5 }}
                                className="relative z-10"
                            >
                                <img
                                    src={event3}
                                    alt="Luxury Setup"
                                    className="rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 w-full h-full object-cover"
                                    style={{ objectPosition: 'center 20%' }}
                                />
                            </motion.div>
                            <div className="absolute -top-10 -left-10 w-40 h-40 border-t border-l border-gold-premium/50" />
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b border-r border-gold-premium/50" />
                        </div>

                        <div className="w-full md:w-1/2">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                            >
                                <h2 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">
                                    Our Philosophy
                                </h2>
                                <h3 className="text-4xl sm:text-5xl md:text-7xl font-serif mb-10 leading-tight">
                                    Where Vision <br /> Meets <span className="italic font-light">Elegance</span>
                                </h3>
                                <p className="text-gray-400 text-xl font-light leading-relaxed mb-12">
                                    Occasion Events isn't just an agency; we are architects of atmosphere.
                                    With over a decade of excellence in Jamshedpur and beyond, we specialize in high-concept
                                    production and meticulous world-class planning. Our events aren't just attended—they are experienced.
                                </p>
                                <Link
                                    to="/about"
                                    className="group inline-flex items-center gap-4 text-gold-premium font-bold tracking-[0.2em] uppercase text-sm border-b border-gold-premium pb-2 hover:text-white hover:border-white transition-all"
                                >
                                    Read Our Full Story <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </div>
                {/* Subtle Background Text */}
                <div className="absolute -bottom-20 -right-20 text-[20vw] font-serif font-black text-white/[0.02] pointer-events-none select-none">
                    EST. 2013
                </div>
            </section>

            {/* Specialized Services Grid */}
            <section id="services" className="py-20 bg-luxury-dark border-y border-white/[0.03]">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">Offerings</h2>
                        <h3 className="text-5xl md:text-6xl font-serif">Curated Masterpieces</h3>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">
                        {serviceCategories.map((cat, i) => (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2, duration: 1 }}
                                className="glass-card group p-8 relative overflow-hidden flex flex-col"
                            >
                                <div className="absolute -right-10 -top-10 text-9xl font-serif text-white/[0.03] group-hover:text-gold-premium/10 transition-colors duration-700 select-none">
                                    {i + 1}
                                </div>
                                <div className="mb-6 text-gold-premium transform group-hover:-translate-y-2 transition-transform duration-500">
                                    {cat.icon}
                                </div>
                                <h4 className="text-2xl font-serif mb-5 text-white group-hover:text-gold-premium transition-colors">
                                    {cat.title}
                                </h4>
                                <ul className="space-y-3 flex-grow">
                                    {cat.items.map((item, j) => (
                                        <li key={j} className="text-gray-500 font-light flex items-center gap-3 text-sm">
                                            <span className="text-gold-premium/70">★</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-auto pt-6">
                                    <Link to={cat.path} className="text-[10px] tracking-[0.3em] uppercase font-bold text-white/30 group-hover:text-gold-premium transition-colors">Details</Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Stage Section (Interactive Highlight) */}
            <section className="relative py-20 overflow-hidden">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="inline-block p-1 border border-gold-premium/30 rounded-full mb-12"
                    >
                        <div className="px-6 py-2 bg-gold-premium/10 rounded-full text-gold-premium text-[10px] tracking-[0.4em] uppercase font-bold">
                            Exclusive Highlights
                        </div>
                    </motion.div>
                    <h2 className="text-4xl md:text-6xl font-serif mb-10 italic">
                        Signature <span className="text-stroke-gold">Stage Designs</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div className="h-[420px] md:h-[480px] rounded-sm overflow-hidden group">
                            <img
                                src={stage1}
                                alt="Wedding Stage"
                                className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100"
                            />
                        </div>
                        <div className="text-left md:pl-12">
                            <h4 className="text-3xl font-serif mb-6 text-gold-premium">The Royal Mandap</h4>
                            <p className="text-gray-500 font-light text-xl mb-10 leading-relaxed">
                                A synthesis of traditional opulence and modern minimalism. Our signature mandaps feature hand-selected
                                orchids and custom LED mapping to create a celestial environment.
                            </p>
                            <Link
                                to="/gallery"
                                className="inline-block bg-white text-black px-12 py-5 font-bold tracking-widest text-xs uppercase hover:bg-gold-premium transition-colors"
                            >
                                View Stage Gallery
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Preview Section */}
            <section className="py-20 bg-luxury-black border-t border-white/[0.03]">
                <div className="container mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-4 font-bold">Portfolio</h2>
                        <h3 className="text-4xl md:text-5xl font-serif">Our Work</h3>
                    </div>

                    {/* Tab Switcher */}
                    <div className="flex justify-center gap-12 mb-12">
                        {[
                            { id: 'stages', label: 'Stage Decoration', icon: <Star size={14} /> },
                            { id: 'events', label: 'Event Highlights', icon: <Camera size={14} /> }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative px-4 py-2 flex items-center gap-3 tracking-[0.3em] uppercase text-[10px] font-bold transition-all ${activeTab === tab.id ? 'text-gold-premium' : 'text-gray-600 hover:text-white'}`}
                            >
                                {tab.icon}
                                {tab.label}
                                {activeTab === tab.id && (
                                    <motion.div layoutId="homeActiveTab" className="absolute -bottom-2 left-0 w-full h-[1px] bg-gold-premium" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Gallery Grid */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.6 }}
                            className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
                        >
                            {(activeTab === 'stages'
                                ? [
                                    { id: 1, title: "Royal Golden Mandap", category: "Wedding", url: stage1 },
                                    { id: 2, title: "Crystal Chandelier Stage", category: "Reception", url: stage2 },
                                    { id: 3, title: "Floral Archway Masterpiece", category: "Entrance", url: stage3 },
                                    { id: 4, title: "Modern Minimalist Glow", category: "Corporate", url: stage4 },
                                    { id: 5, title: "Enchanted Garden Setup", category: "Cocktail", url: stage5 },
                                    { id: 6, title: "Majestic Stage Lighting", category: "Live Show", url: stage6 },
                                    { id: 7, title: "Elegant Reception Backdrop", category: "Reception", url: stage7 },
                                    { id: 8, title: "Grand Celebration Stage", category: "Event", url: stage8 },
                                    { id: 9, title: "Grand Royal Stage", category: "Event", url: stage10 },
                                ]
                                : [
                                    { id: 10, title: "Decoration", category: "Corporate", url: event1 },
                                    { id: 11, title: "TATA CROMA", category: "Gala", url: event2 },
                                    { id: 12, title: "Tech Summit", category: "Concert", url: event3 },
                                    { id: 13, title: "Live Show", category: "Branding", url: event4 },
                                    { id: 14, title: "IIFL CORPORATE EVENT", category: "Branding", url: event5 },
                                    { id: 15, title: "Premium Branding Show", category: "Branding", url: event6 },
                                ]
                            ).map((img) => (
                                <motion.div
                                    key={img.id}
                                    className="relative group overflow-hidden border border-white/5 bg-luxury-dark cursor-crosshair"
                                >
                                    <img
                                        src={img.url}
                                        alt={img.title}
                                        className="w-full h-auto object-cover transition-all duration-700 scale-[1.02] group-hover:scale-100"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-8 flex flex-col justify-end">
                                        <div className="flex items-center gap-4 mb-2">
                                            <div className="w-6 h-[1px] bg-gold-premium" />
                                            <span className="text-gold-premium text-[10px] tracking-[0.4em] uppercase font-bold">{img.category}</span>
                                        </div>
                                        <h4 className="text-xl font-serif text-white">{img.title}</h4>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    <div className="text-center mt-16">
                        <Link
                            to="/gallery"
                            className="inline-block gold-gradient text-black px-12 py-4 font-bold tracking-[0.3em] uppercase text-xs hover:scale-105 active:scale-95 transition-all shadow-2xl"
                        >
                            View Full Gallery
                        </Link>
                    </div>
                </div>
            </section>

            {/* Luxury Stats Reveal */}
            <section className="py-20 bg-[#080808]">
                <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
                    {[
                        { label: "Elite Events", val: "750+" },
                        { label: "VIP Clients", val: "500+" },
                        { label: "Cities", val: "25+" },
                        { label: "Years", val: "12" }
                    ].map((stat, i) => (
                        <div key={i} className="text-center border-r border-white/5 last:border-0">
                            <div className="text-5xl font-serif text-gold-premium mb-4">{stat.val}</div>
                            <div className="text-[10px] tracking-[0.5em] uppercase text-gray-600 font-bold">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-luxury-black border-t border-white/[0.03]">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">Testimonials</h2>
                        <h3 className="text-5xl md:text-6xl font-serif text-white">Distinguished Voices</h3>
                    </div>
                    <ReviewCarousel />
                    <div className="text-center mt-12">
                        <Link to="/reviews" className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-400 hover:text-gold-premium transition-colors border-b border-white/10 pb-2">View All Reviews</Link>
                    </div>
                </div>
            </section>

            {/* Premium Contact Form Section */}
            <section id="contact" className="py-20 bg-luxury-black relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-20">
                            <h2 className="text-gold-premium font-sans text-xs tracking-[0.5em] uppercase mb-8 font-bold">Contact Us</h2>
                            <h3 className="text-5xl md:text-7xl font-serif mb-12 text-white">Let's Create <span className="italic">Magic</span></h3>
                        </div>

                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-luxury-dark border border-gold-premium/20 p-16 text-center rounded-sm"
                            >
                                <div className="w-20 h-20 bg-gold-premium/10 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <Star className="text-gold-premium shadow-[0_0_15px_rgba(197,160,33,0.5)]" size={40} />
                                </div>
                                <h4 className="text-4xl font-serif mb-6 text-white text-gold-premium">Thank You, {formState.name.split(' ')[0]}!</h4>
                                <p className="text-gray-400 text-xl font-light mb-10">
                                    Your vision has been received. Our concierge team will reach out to you within 24 hours to begin crafting your bespoke experience.
                                </p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="text-gold-premium font-bold tracking-[0.2em] uppercase text-sm border-b border-gold-premium pb-1 hover:text-white hover:border-white transition-all"
                                >
                                    Send another inquiry
                                </button>
                            </motion.div>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-20">
                                <div className="space-y-12">
                                    <p className="text-gray-400 text-xl font-light leading-relaxed">
                                        Whether you have a fully formed vision or just the spark of an idea, we're here to bring it to life with unparalleled sophistication.
                                    </p>
                                    <div className="space-y-8">
                                        <div className="flex items-center gap-6 group">
                                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold-premium/50 transition-colors">
                                                <MapPin className="text-gold-premium" size={20} />
                                            </div>
                                            <div>
                                                <h5 className="text-[10px] tracking-[0.3em] uppercase text-gray-500 mb-1">Our Atelier</h5>
                                                <p className="text-white text-sm tracking-wide">Q. No-1766, New Cable Town, Golmuri, Jamshedpur</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6 group">
                                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold-premium/50 transition-colors">
                                                <Phone className="text-gold-premium" size={20} />
                                            </div>
                                            <div>
                                                <h5 className="text-[10px] tracking-[0.3em] uppercase text-gray-500 mb-1">Inquiries</h5>
                                                <p className="text-white text-sm tracking-wide">+91 80514 36534, 62067 88428</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6 group">
                                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold-premium/50 transition-colors">
                                                <Mail className="text-gold-premium" size={20} />
                                            </div>
                                            <div>
                                                <h5 className="text-[10px] tracking-[0.3em] uppercase text-gray-500 mb-1">Digital</h5>
                                                <p className="text-white text-sm tracking-wide underline decoration-gold-premium/30 decoration-1">enquiry.occasionevents@gmail.com</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-8 bg-white/5 p-12 backdrop-blur-sm border border-white/5 rounded-sm">
                                    <div className="grid grid-cols-1 gap-8">
                                        <div className="relative">
                                            <input
                                                required
                                                type="text"
                                                name="name"
                                                value={formState.name}
                                                onChange={handleChange}
                                                placeholder="YOUR FULL NAME"
                                                className="w-full bg-transparent border-b border-white/20 py-4 text-sm font-sans tracking-widest focus:outline-none focus:border-gold-premium transition-all placeholder:text-white/20 text-white"
                                            />
                                        </div>
                                        <div className="relative">
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                value={formState.email}
                                                onChange={handleChange}
                                                placeholder="EMAIL ADDRESS"
                                                className="w-full bg-transparent border-b border-white/20 py-4 text-sm font-sans tracking-widest focus:outline-none focus:border-gold-premium transition-all placeholder:text-white/20 text-white"
                                            />
                                        </div>
                                        <div className="relative">
                                            <textarea
                                                required
                                                name="message"
                                                value={formState.message}
                                                onChange={handleChange}
                                                rows="4"
                                                placeholder="TELL US ABOUT YOUR VISION"
                                                className="w-full bg-transparent border-b border-white/20 py-4 text-sm font-sans tracking-widest focus:outline-none focus:border-gold-premium transition-all placeholder:text-white/20 text-white resize-none"
                                            ></textarea>
                                        </div>
                                    </div>
                                    {sendError && (
                                        <p className="text-red-400 text-xs text-center tracking-wide">{sendError}</p>
                                    )}
                                    <button
                                        type="submit"
                                        disabled={isSending}
                                        className="w-full gold-gradient text-black py-6 rounded-sm font-bold tracking-[0.4em] uppercase text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-2xl disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-3"
                                    >
                                        {isSending ? (
                                            <>
                                                <Loader size={14} className="animate-spin" />
                                                Sending...
                                            </>
                                        ) : 'Initiate Consultation'}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default HomePage
