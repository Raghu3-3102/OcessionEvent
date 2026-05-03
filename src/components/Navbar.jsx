import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import logoNew from '../assets/logo/PNG FILE (1).png'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Services', path: '/#services' },
        { name: 'Reviews', path: '/reviews' },
        { name: 'Experience', path: '/#about' },
        { name: 'Inquire', path: '/#contact' },
    ]

    const handleLinkClick = () => {
        setIsOpen(false)
    }

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'h-14 shadow-lg' : 'h-16 md:h-20'} bg-[#008080]`}>
            <div className="h-full flex items-center px-4 md:px-8 gap-6">

                {/* Logo */}
                <Link to="/" className="shrink-0 flex items-center hover:opacity-90 transition-opacity">
                    <img
                        src={logoNew}
                        alt="Occasion Events"
                        className={`w-auto object-contain transition-all duration-500 ${scrolled ? 'h-8' : 'h-10 md:h-12'}`}
                    />
                </Link>

                {/* Divider */}
                <div className="hidden md:block h-8 w-px bg-white/20 shrink-0" />

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center gap-8 flex-grow">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={handleLinkClick}
                            className={`text-[10px] tracking-[0.4em] uppercase font-black transition-all duration-300 hover:text-[#C5A021] whitespace-nowrap ${
                                location.pathname === link.path || (location.pathname === '/' && link.path === '/')
                                    ? 'text-[#C5A021] underline decoration-2 underline-offset-8'
                                    : 'text-white'
                            }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Inquiry Button */}
                <div className="hidden lg:flex items-center ml-auto">
                    <a
                        href="https://wa.me/918051436534"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#C5A021] text-black px-8 py-3 text-[11px] font-black tracking-[0.4em] uppercase transition-all hover:bg-[#d4af37] hover:scale-105 active:scale-95 shadow-md"
                    >
                        Inquiry
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button className="lg:hidden ml-auto text-white p-2" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="lg:hidden fixed inset-0 z-50 bg-[#006666] flex flex-col"
                    >
                        <div className="flex justify-between items-center p-8 border-b border-white/5">
                            <span className="text-white font-serif tracking-widest text-xl uppercase">Menu</span>
                            <button onClick={() => setIsOpen(false)} className="text-white">
                                <X size={32} />
                            </button>
                        </div>
                        <div className="flex flex-col p-12 gap-10 overflow-y-auto">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-2xl tracking-[0.3em] uppercase font-black text-white hover:text-gold-premium border-b border-white/5 pb-4"
                                    onClick={handleLinkClick}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <a
                                href="https://wa.me/918051436534"
                                className="mt-8 bg-gold-premium text-black px-6 py-6 text-center font-black tracking-[0.3em] uppercase text-sm rounded-sm"
                                onClick={() => setIsOpen(false)}
                            >
                                WhatsApp Inquiry
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}

export default Navbar
