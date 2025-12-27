import React from 'react';
import { motion } from 'framer-motion';

const Menu = () => {
    const highlights = [
        {
            title: "Cupcakes",
            description: "Bite-sized happiness in every flavor imaginable.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChi30wvnShmpg27LLKMqTggxGMQI1gQoKm29MRhlXWLrGIdq2uCVeVCRE2Un6BVGPxsaMxPD4IszGRpQG7RiKqcrFkzRkrbMLakv5f0PsQZNZm28FtFt0CRRsXptOeBlnbEoANmTMkzCeSjt2EwrB6584zUcvjg01LQO74zyub-yq6Cd8tlICArW_cBZxfEFS9xiNhuHQ8mjP8dddDvhnPt-RMvHZwlDIf3t03WwToWE4RuZVLqp1UBjHIhZMq2Zh9fw9fzmKYU90"
        },
        {
            title: "Celebration Cakes",
            description: "Custom designed masterpieces for your big moments.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQK00qA3qdA_qDPmDTJGXpuJsEq45Fa9Hr7VPXO3WLExpkZ7pqkiw1miOe_mPwdLcSKWnoOLccETvtv8r3F--Ov7Olr7l6X4N8iJE43iaSpWmLzlexCN20ogG66Ze53TAeJoAuLL6SizFxOsSowP17vX7MNCZHtq2uyHQjt90RYFox74b1lNzkNB8f9kZR6pgeSa0CLq_5iiXzy8lC3BbFKDg9rmFsJV0QKaVLpGO89wnYOK3iTU5KTJCZl5dWGN8URIUGNFjDX_s"
        },
        {
            title: "Artisan Pastries",
            description: "Cookies, macarons, and more sweet treats.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWMNuKM-3SnLEGU-RNMuBO0sVZfURmfHJlB190nwI0D6QEsnatY0IKld7R3FTY2b6tZLuAaWN57ims32RtatsYmxWB5Lt50FJfbtsJlvmSXPUS8x0rf12VXvdiaYPtVbBAuzL6T53MB5FwqZzyJdIy5ZNaX_I_NeJQcLuATJHcBisWbbooW-tmzTeSpZ9wGBZzrECxG0ibwHekBA7qqxQsDn7N32BzvQ-jhElZ_rda15CF1iZLlyLPzQAb567tDp-Dv0n6OL2yoQw"
        }
    ];

    return (
        <section id="menu" className="py-20 px-4 md:px-10 relative">
            <div className="max-w-[1280px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[#1b0d11] text-3xl md:text-4xl font-bold leading-tight tracking-tight"
                        >
                            Sweet Highlights
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-[#1b0d11]/60 mt-2"
                        >
                            Explore our most loved categories
                        </motion.p>
                    </div>
                    <motion.a
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ x: 5 }}
                        className="hidden md:flex items-center gap-2 text-primary font-bold hover:underline"
                        href="#"
                    >
                        View Full Menu <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </motion.a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-soft"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <div className="glass-panel rounded-xl p-4 border border-white/20">
                                    <h3 className="text-[#1b0d11] text-xl font-bold">{item.title}</h3>
                                    <p className="text-[#1b0d11]/80 text-sm mt-1 line-clamp-2">{item.description}</p>
                                    <div className="mt-3 flex items-center gap-2 text-primary font-bold text-sm">
                                        <span>Order Now</span>
                                        <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <a className="inline-flex items-center gap-2 text-primary font-bold" href="#">
                        View Full Menu <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Menu;
