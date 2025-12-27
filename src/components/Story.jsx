import React from 'react';
import { motion } from 'framer-motion';

const Story = () => {
    const steps = [
        {
            title: "Mixing with Passion",
            description: "We start with premium, locally sourced ingredients. No premixes, just pure flavors blended to perfection.",
            icon: "skillet"
        },
        {
            title: "Baking with Care",
            description: "Slow-baked in small batches to ensure moist, fluffy textures that melt in your mouth with every bite.",
            icon: "oven_gen"
        },
        {
            title: "Decorating with Art",
            description: "The finishing touches are where magic happens. Hand-piped flowers, smooth buttercream, and elegant details.",
            icon: "brush"
        }
    ];

    return (
        <section id="story" className="py-20 bg-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="max-w-[960px] mx-auto px-4 md:px-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold tracking-wider text-sm uppercase"
                    >
                        Our Process
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-[#1b0d11] text-3xl md:text-4xl font-bold mt-2 mb-4"
                    >
                        From My Kitchen to Yours
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-[#1b0d11]/60 max-w-2xl mx-auto"
                    >
                        Every cake tells a story. We pour heart and soul into every step, ensuring your celebration is as delicious as it is memorable.
                    </motion.p>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical Line for Desktop */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/10 via-primary/40 to-primary/10 hidden md:block -translate-x-1/2"></div>
                    <div className="flex flex-col gap-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="flex flex-col md:flex-row items-center gap-8 relative"
                            >
                                <div className={`flex-1 md:text-right ${index % 2 === 0 ? 'order-2 md:order-1' : 'order-2 md:order-3 md:text-left'}`}>
                                    <h3 className="text-xl font-bold text-[#1b0d11]">{step.title}</h3>
                                    <p className="text-[#1b0d11]/60 mt-2">{step.description}</p>
                                </div>

                                <div className="relative z-10 order-1 md:order-2">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 10 }}
                                        className="size-16 rounded-full bg-primary-soft border-4 border-white shadow-soft flex items-center justify-center text-primary group hover:bg-primary hover:text-white transition-colors duration-300"
                                    >
                                        <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                                    </motion.div>
                                </div>

                                <div className={`flex-1 hidden md:block ${index % 2 === 0 ? 'order-3' : 'order-1'}`}></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Story;
