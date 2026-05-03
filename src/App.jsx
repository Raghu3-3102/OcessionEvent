import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import GalleryPage from './pages/GalleryPage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import EventManagementPage from './pages/EventManagementPage'
import SignatureDecorationPage from './pages/SignatureDecorationPage'
import ProductionAVPage from './pages/ProductionAVPage'
import ReviewsPage from './pages/ReviewsPage'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
    const { pathname, hash } = useLocation()

    useEffect(() => {
        const scrollToHash = () => {
            if (hash) {
                const id = hash.replace('#', '')
                const element = document.getElementById(id)
                if (element) {
                    // Calculate offset for fixed navbar
                    const navbarHeight = 80 // py-8 (32) + 24 (logo) + padding approx
                    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                    const offsetPosition = elementPosition - navbarHeight

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    })
                } else {
                    // Retry after a short delay if element not found (component mounting)
                    setTimeout(scrollToHash, 100)
                }
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' })
            }
        }

        scrollToHash()
    }, [pathname, hash])

    return (
        <div className="min-h-screen bg-[#050505] text-gray-100 flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/services/event-management" element={<EventManagementPage />} />
                    <Route path="/services/signature-decoration" element={<SignatureDecorationPage />} />
                    <Route path="/services/production-av" element={<ProductionAVPage />} />
                    <Route path="/reviews" element={<ReviewsPage />} />
                </Routes>
            </main>
            <Footer />
            <WhatsAppButton />
        </div>
    )
}

export default App
