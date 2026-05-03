import { Link } from 'react-router-dom'
import logoImg from '../assets/logo/PNG FILE (1).png'

const Footer = () => {
    return (
        <footer className="bg-luxury-black pt-32 pb-12 border-t border-white/[0.03]">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex flex-col mb-8">
                            <Link to="/" className="w-40 block">
                                <img
                                    src={logoImg}
                                    alt="Occasion Events"
                                    className="w-full h-auto object-contain brightness-110 rounded-sm"
                                />
                            </Link>
                        </div>
                        <p className="text-gray-500 font-light text-sm leading-relaxed mb-8">
                            Jamshedpur's premier event architectural firm. Specializing in high-concept
                            luxury weddings and corporate masterpieces.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-8 tracking-wide italic">Quick Links</h4>
                        <ul className="space-y-4 text-gray-500 text-xs tracking-widest uppercase font-bold">
                            <li><a href="/" className="hover:text-gold-premium transition-colors">Home</a></li>
                            <li><a href="/gallery" className="hover:text-gold-premium transition-colors">Portfolio</a></li>
                            <li><a href="/#about" className="hover:text-gold-premium transition-colors">Our Story</a></li>
                            <li><a href="/#contact" className="hover:text-gold-premium transition-colors">Inquiry</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-8 tracking-wide italic">Services</h4>
                        <ul className="space-y-4 text-gray-500 text-xs tracking-widest uppercase font-bold">
                            <li><a href="/#services" className="hover:text-gold-premium transition-colors">Wedding Design</a></li>
                            <li><a href="/#services" className="hover:text-gold-premium transition-colors">Corporate Shows</a></li>
                            <li><a href="/#services" className="hover:text-gold-premium transition-colors">Grand Birthdays</a></li>
                            <li><a href="/#services" className="hover:text-gold-premium transition-colors">Production</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-serif text-lg mb-8 tracking-wide italic">Connect</h4>
                        <div className="text-gray-500 text-xs font-light leading-relaxed">
                            <p className="mb-4">New Cable Town, Jamshedpur<br />Jharkhand – 831003</p>
                            <p className="text-gold-premium font-bold tracking-widest mb-1 underline">enquiry.occasionevents@gmail.com</p>
                            <p className="mt-6 font-bold text-white">+91 80514 36534</p>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/[0.03] flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-gray-600 text-[10px] tracking-[0.4em] uppercase font-bold">
                        &copy; {new Date().getFullYear()} OCCASION EVENTS. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-8 text-gray-600 uppercase text-[8px] tracking-[0.5em] font-black">
                        <a href="http://instagram.com/0ccasion_events?utm_source=qr&igsh=dGUwZHdqcDJoZTJx" target="_blank" rel="noopener noreferrer" className="hover:text-gold-premium">Instagram</a>
                        <a href="https://www.facebook.com/profile.php?id=100064377930987&rdid=ytFLwUVJbOwexa49#" target="_blank" rel="noopener noreferrer" className="hover:text-gold-premium">Facebook</a>
                        <a href="#" className="hover:text-gold-premium">YouTube</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
