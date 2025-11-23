// src/components/Header.jsx

import React, { useState } from 'react';
import { FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
    // Definisikan state untuk menu mobile
    const [isOpen, setIsOpen] = useState(false);

    // Daftar menu navigasi sesuai desain Figma
    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Catalog', href: '/catalog' },
        { name: 'Credentials', href: '/credentials' },
        { name: 'Contact', href: '/contact' } // Tambahkan Contact
    ];

    return (
        <header className="bg-schon-dark text-schon-light font-sans sticky top-0 z-50 shadow-lg">
            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-4 flex justify-between items-center">
                
                {/* Logo / Brand Name */}
                <a href="/" className="text-2xl font-serif font-bold text-schon-light">
                    PT. SCHON CRAFT
                </a>

                {/* Navbar Desktop */}
                <nav className="hidden md:flex space-x-8 items-center text-sm font-medium">
                    {navItems.map((item) => (
                        <a key={item.name} href={item.href} className="hover:text-schon-red transition-colors">
                            {item.name}
                        </a>
                    ))}
                    
                    {/* Tombol Contact / WhatsApp */}
                    <a 
                        href="https://wa.me/6281280001670"
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center space-x-2 bg-schon-red text-white px-4 py-2 rounded-full hover:bg-schon-red/90 transition-colors"
                    >
                        <FaWhatsapp className="text-lg" />
                        <span>Contact</span>
                    </a>
                </nav>

                {/* Mobile Menu Icon (Hamburger) */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-2xl">
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>
            
            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-schon-dark border-t border-schon-red pb-4">
                    {navItems.map((item) => (
                        <a key={item.name} href={item.href} onClick={() => setIsOpen(false)} className="block px-6 py-2 text-sm hover:bg-schon-red/20 transition-colors">
                            {item.name}
                        </a>
                    ))}
                    <a 
                        href="https://wa.me/6281280001670"
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center justify-center space-x-2 bg-schon-red text-white mx-4 mt-2 px-4 py-2 rounded-full hover:bg-schon-red/90 transition-colors"
                    >
                        <FaWhatsapp />
                        <span>Contact</span>
                    </a>
                </div>
            )}
        </header>
    );
};

export default Header;