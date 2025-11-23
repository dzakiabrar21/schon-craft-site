import React from 'react';
import { FaWhatsapp, FaInstagram, FaRegEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-schon-dark text-schon-light font-sans py-12 px-6 sm:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-schon-red pb-8">
                
                {/* Section 1: Logo & Tagline */}
                <div>
                    <h3 className="text-2xl font-serif font-bold text-schon-light mb-4">
                        PT. SCHON CRAFT
                    </h3>
                    <p className="text-sm">
                        [cite_start]One Stitch at a Time. [cite: 5] [cite_start]Handcrafted quality from Indonesia for the global market. [cite: 14, 27]
                    </p>
                </div>

                {/* Section 2: Contact Information */}
                <div>
                    <h4 className="text-lg font-bold mb-4 border-b border-schon-light pb-2">Contact</h4>
                    <div className="space-y-2 text-sm">
                        <p className="flex items-center"><FaMapMarkerAlt className="mr-3 text-schon-red" />
                            [cite_start]Perum Taman Sentosa Blok H4/3, Cikarang, Bekasi, Jawa Barat, 17532 Indonesia [cite: 194, 195]
                        </p>
                        <p className="flex items-center"><FaWhatsapp className="mr-3 text-schon-red" />
                            [cite_start]+62 812 8000 1670 [cite: 199]
                        </p>
                        <p className="flex items-center"><FaRegEnvelope className="mr-3 text-schon-red" />
                            [cite_start]dschon.craft@gmail.com [cite: 197]
                        </p>
                    </div>
                </div>

                {/* Section 3: Operational Hours */}
                <div>
                    <h4 className="text-lg font-bold mb-4 border-b border-schon-light pb-2">Operational Hours</h4>
                    <div className="space-y-2 text-sm">
                        <p className="flex items-center"><FaClock className="mr-3 text-schon-red" />
                            [cite_start]Monday - Friday: 8.00 AM - 3.30 PM (WIB) [cite: 201]
                        </p>
                        <p className="flex items-center"><FaClock className="mr-3 text-schon-red" />
                            [cite_start]Saturday: 8.00 AM - 3.00 PM (WIB) [cite: 203]
                        </p>
                        [cite_start]<p className="text-schon-red pl-6">Sunday: Closed [cite: 205]</p>
                    </div>
                </div>

                {/* Section 4: Social Media */}
                <div>
                    <h4 className="text-lg font-bold mb-4 border-b border-schon-light pb-2">Follow Us</h4>
                    <div className="flex space-x-4 text-2xl">
                        <a href="https://www.instagram.com/schon.craft" target="_blank" rel="noopener noreferrer" className="hover:text-schon-red transition-colors">
                            <FaInstagram />
                        </a>
                        <a href="https://wa.me/6281280001670" target="_blank" rel="noopener noreferrer" className="hover:text-schon-red transition-colors">
                            <FaWhatsapp />
                        </a>
                    </div>
                    [cite_start]<p className="mt-2 text-sm">@schon.craft [cite: 207]</p>
                </div>

            </div>

            {/* Copyright */}
            <div className="pt-4 text-center text-sm">
                &copy; {new Date().getFullYear()} PT. Schon Craft Indonesia. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;