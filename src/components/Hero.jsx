import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="relative w-full min-h-[90vh] flex items-center justify-center pt-10 pb-20 px-4 md:px-10 z-10">
            <div className="absolute inset-0 hero-pattern z-[-1]"></div>

            {/* Background Decorations */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                    className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-3xl ml-0"
                ></motion.div>
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, 20, 0]
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                    className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] bg-[#ffd1dc]/20 rounded-full blur-3xl"
                ></motion.div>
            </div>

            <div className="max-w-[1280px] w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Hero Text Content */}
                <div className="flex flex-col gap-6 text-center md:text-left z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary w-fit mx-auto md:mx-0 border border-primary/20"
                    >
                        <span className="material-symbols-outlined text-sm">verified</span>
                        <span className="text-xs font-bold uppercase tracking-wider">Premium Home Bakery</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight text-[#1b0d11]"
                    >
                        Baked with <span className="text-primary">Love</span> for Your Special Moments
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-[#1b0d11]/70 text-lg md:text-xl font-medium leading-relaxed max-w-lg mx-auto md:mx-0"
                    >
                        Premium custom cakes handcrafted for life's sweetest celebrations. Experience the taste of home with a touch of modern elegance.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4"
                    >
                        <motion.a
                            whileHover={{ scale: 1.05, y: -4 }}
                            whileTap={{ scale: 0.95 }}
                            href="#contact"
                            className="flex items-center justify-center rounded-full h-12 px-8 bg-primary text-white text-base font-bold shadow-lg shadow-primary/30"
                        >
                            Order Your Cake
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05, backgroundColor: "#fafafa" }}
                            whileTap={{ scale: 0.95 }}
                            href="#menu"
                            className="flex items-center justify-center rounded-full h-12 px-8 bg-white border border-[#e7cfd5] text-[#1b0d11] text-base font-bold"
                        >
                            View Menu
                        </motion.a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="flex items-center justify-center md:justify-start gap-4 pt-6 text-sm text-[#1b0d11]/60 font-medium"
                    >
                        <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-primary text-lg">star</span>
                            <span>4.9/5 Rating</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                        <div className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-primary text-lg">local_shipping</span>
                            <span>Local Delivery</span>
                        </div>
                    </motion.div>
                </div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="relative flex justify-center items-center h-full min-h-[400px]"
                >
                    <div className="absolute inset-0 bg-gradient-radial from-primary/20 to-transparent opacity-50 blur-2xl transform scale-75"></div>
                    <motion.div
                        animate={{ y: [-10, 10, -10] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-full max-w-[500px] aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700 group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                        <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKN3GAlifVRje4QBRMZ5LxW9cLU6o108AzYQX7oPFPciOSjh4_CB-ZwEPe6JvAc_sSuRcGV8E5BNqk7w4DMyMk6dj2sBKC5J6HJhM5gvNaU8gxlUkvXSJuS737ikySSUYA7AiFHEChREyazLOn2PzFksDZxFbA5ExLN6H7nlOyclnD-Q6RbT6jLenv-O9Z499imkXkmA2AqMclXC5ZJXr5zArf5PH4Q_di0Pam3D8AC0_E546MptZeS6mLYqAWRI39sPbVJ9Bx7pQ"
                            alt="Signature Berry Delight"
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                        />
                        <div className="absolute bottom-6 left-6 z-20 text-white">
                            <p className="font-bold text-lg">Signature Berry Delight</p>
                            <p className="text-sm text-white/80">Starting at $45</p>
                        </div>
                    </motion.div>

                    {/* Floating Card Decoration */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                        className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 glass-panel p-4 rounded-xl shadow-glass flex items-center gap-3"
                    >
                        <div className="size-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <span className="material-symbols-outlined">eco</span>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-[#1b0d11]">100% Organic</p>
                            <p className="text-[10px] text-[#1b0d11]/60">Fresh Ingredients</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
