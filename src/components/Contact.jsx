import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <>
            {/* Why Choose Us */}
            <section className="py-16 bg-gradient-to-b from-white to-[#fcf8f9]">
                <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: "bakery_dining", title: "Freshly Baked Daily", desc: "We bake everything from scratch every morning to ensure peak freshness." },
                            { icon: "palette", title: "Custom Designs", desc: "Your vision, our expertise. We create cakes that match your theme perfectly." },
                            { icon: "recommend", title: "Premium Ingredients", desc: "Only the finest chocolate, real butter, and fresh fruits make it into our bowls." }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-white hover:shadow-soft transition-all duration-300 group"
                            >
                                <div className="size-14 rounded-full bg-[#fcf8f9] flex items-center justify-center text-[#1b0d11] mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                                </div>
                                <h3 className="text-lg font-bold text-[#1b0d11]">{item.title}</h3>
                                <p className="text-[#1b0d11]/60 mt-2 text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Order / Contact Form */}
            <section id="contact" className="py-20 px-4 md:px-10 relative">
                <div className="max-w-[1000px] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass-panel rounded-3xl p-8 md:p-12 shadow-glass border border-white relative overflow-hidden"
                    >
                        {/* Decorative background blob */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                            <div className="flex flex-col justify-center">
                                <h2 className="text-3xl md:text-4xl font-bold text-[#1b0d11] mb-4">Let's Bake Something Special!</h2>
                                <p className="text-[#1b0d11]/70 mb-8">Fill out the form to start your order or just say hello. We'll get back to you within 24 hours.</p>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-[#1b0d11]/80">
                                        <span className="material-symbols-outlined text-primary">location_on</span>
                                        <span>123 Baker Street, Sweet City</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-[#1b0d11]/80">
                                        <span className="material-symbols-outlined text-primary">mail</span>
                                        <span>hello@sweetmoments.com</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-[#1b0d11]/80">
                                        <span className="material-symbols-outlined text-primary">call</span>
                                        <span>(555) 123-4567</span>
                                    </div>
                                </div>

                                <div className="mt-8 flex gap-4">
                                    {['instagram', 'facebook'].map((social, idx) => (
                                        <motion.a
                                            key={idx}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="size-10 rounded-full bg-white flex items-center justify-center text-[#1b0d11] hover:bg-primary hover:text-white transition-colors shadow-sm"
                                            href="#"
                                        >
                                            {/* Simplified SVG Icons for social media */}
                                            <div className="w-5 h-5 bg-current opacity-50 rounded-sm"></div>
                                        </motion.a>
                                    ))}
                                </div>
                            </div>

                            <form className="space-y-6 bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-white/40 shadow-sm">
                                <div className="space-y-4">
                                    {/* Name */}
                                    <div className="relative">
                                        <input className="peer w-full h-12 rounded-lg border-none bg-white px-4 pt-4 pb-1 text-[#1b0d11] placeholder-transparent focus:ring-2 focus:ring-primary shadow-sm outline-none" id="name" placeholder="Your Name" type="text" />
                                        <label className="absolute left-4 top-1 text-xs text-[#1b0d11]/50 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary" htmlFor="name">Your Name</label>
                                    </div>
                                    {/* Email */}
                                    <div className="relative">
                                        <input className="peer w-full h-12 rounded-lg border-none bg-white px-4 pt-4 pb-1 text-[#1b0d11] placeholder-transparent focus:ring-2 focus:ring-primary shadow-sm outline-none" id="email" placeholder="Email Address" type="email" />
                                        <label className="absolute left-4 top-1 text-xs text-[#1b0d11]/50 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary" htmlFor="email">Email Address</label>
                                    </div>
                                    {/* Date & Flavor Grid */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="relative">
                                            <input className="peer w-full h-12 rounded-lg border-none bg-white px-4 pt-4 pb-1 text-[#1b0d11] placeholder-transparent focus:ring-2 focus:ring-primary shadow-sm outline-none" id="date" placeholder="Date" type="date" />
                                            <label className="absolute left-4 top-1 text-xs text-[#1b0d11]/50 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary" htmlFor="date">Event Date</label>
                                        </div>
                                        <div className="relative">
                                            <select className="peer w-full h-12 rounded-lg border-none bg-white px-4 pt-4 pb-1 text-[#1b0d11] focus:ring-2 focus:ring-primary shadow-sm appearance-none outline-none" id="flavor">
                                                <option disabled selected value="">Select Flavor</option>
                                                <option value="vanilla">Vanilla Bean</option>
                                                <option value="chocolate">Rich Chocolate</option>
                                                <option value="redvelvet">Red Velvet</option>
                                                <option value="custom">Custom</option>
                                            </select>
                                            <label className="absolute left-4 top-1 text-xs text-[#1b0d11]/50 peer-focus:text-primary" htmlFor="flavor">Flavor</label>
                                            <span className="absolute right-4 top-3.5 pointer-events-none text-[#1b0d11]/50 material-symbols-outlined">expand_more</span>
                                        </div>
                                    </div>
                                    {/* Message */}
                                    <div className="relative">
                                        <textarea className="peer w-full rounded-lg border-none bg-white px-4 pt-6 pb-2 text-[#1b0d11] placeholder-transparent focus:ring-2 focus:ring-primary shadow-sm resize-none outline-none" id="message" placeholder="Message" rows="4"></textarea>
                                        <label className="absolute left-4 top-2 text-xs text-[#1b0d11]/50 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary" htmlFor="message">Tell us about your dream cake...</label>
                                    </div>
                                </div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full h-12 rounded-lg bg-primary text-white font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                                    type="button"
                                >
                                    <span>Send Inquiry</span>
                                    <span className="material-symbols-outlined text-sm">send</span>
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Contact;
