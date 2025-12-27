import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="sticky top-0 z-50 w-full glass-panel border-b border-white/50"
        >
            <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-3">
                <div className="flex items-center justify-between">
                    {/* Logo Area */}
                    <div className="flex items-center gap-3">
                        <motion.div
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.6 }}
                            className="size-8 text-primary flex items-center justify-center"
                        >
                            <span className="material-symbols-outlined text-3xl">cake</span>
                        </motion.div>
                        <h1 className="text-[#1b0d11] text-lg md:text-xl font-bold tracking-tight">Sweet Moments</h1>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {['Home', 'Story', 'Menu', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-[#1b0d11]/80 hover:text-primary transition-colors text-sm font-semibold relative group"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                            </a>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="flex items-center justify-center rounded-full h-10 px-6 bg-primary hover:bg-primary/90 transition-all text-white text-sm font-bold shadow-soft"
                        >
                            Order Now
                        </motion.a>
                    </div>

                    {/* Mobile Menu Icon */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-[#1b0d11]"
                    >
                        <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 backdrop-blur-md border-b border-white/50 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {['Home', 'Story', 'Menu', 'Contact'].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-[#1b0d11] font-semibold py-2 px-4 hover:bg-primary/5 rounded-lg"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
