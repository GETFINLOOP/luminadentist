'use strict';
import { useState, useEffect } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavbarProps {
    activeSection: string;
    scrollTo: (id: string) => void;
}

export function Navbar({ activeSection, scrollTo }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'Services', id: 'services' },
        { name: 'Pricing', id: 'pricing' },
        { name: 'About', id: 'about' },
        { name: 'Reviews', id: 'reviews' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <nav className={cn(
            "fixed w-full z-50 transition-all duration-300",
            scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
        )}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('home')}>
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <Sparkles className="text-white w-6 h-6" />
                        </div>
                        <span className={cn("text-2xl font-bold tracking-tight", scrolled ? 'text-gray-900' : 'text-blue-900')}>
                            Lumina<span className="text-blue-600">Dental</span>
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => scrollTo(link.id)}
                                className={cn("text-sm font-medium transition-colors hover:text-blue-600",
                                    activeSection === link.id ? 'text-blue-600' : 'text-gray-600'
                                )}
                            >
                                {link.name}
                            </button>
                        ))}
                        <button
                            onClick={() => scrollTo('booking')}
                            className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                        >
                            Book Appointment
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 p-2">
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <div className={cn("md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 transition-all duration-300 overflow-hidden",
                isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
            )}>
                <div className="px-4 pt-2 pb-6 space-y-1 bg-white shadow-xl">
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => { scrollTo(link.id); setIsMenuOpen(false); }}
                            className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                        >
                            {link.name}
                        </button>
                    ))}
                    <button
                        onClick={() => { scrollTo('booking'); setIsMenuOpen(false); }}
                        className="w-full mt-4 bg-blue-600 text-white px-3 py-4 rounded-lg font-semibold"
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </nav>
    );
}
