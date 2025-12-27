import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white py-12 border-t border-[#f3e7ea]">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="size-6 text-primary flex items-center justify-center">
                            <span className="material-symbols-outlined text-2xl">cake</span>
                        </div>
                        <span className="text-[#1b0d11] text-lg font-bold">Sweet Moments</span>
                    </div>
                    <div className="flex gap-8 text-[#1b0d11]/60 text-sm">
                        <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
                        <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
                    </div>
                    <div className="text-[#1b0d11]/40 text-sm text-center md:text-right">
                        © 2024 Sweet Moments Bakery. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
