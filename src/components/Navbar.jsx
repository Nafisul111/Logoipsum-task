"use client";
import React, { useState } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { ImageHolder } from "@/utilities/Utilities";
import companyLogo from "/public/assets/logo.svg";
const Navbar = () => {
    const [mobileMenu, setMobileMenu] = useState(false);

    return (
        <header className="w-full bg-white shadow-sm relative z-10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2 font-bold text-xl text-[#0F2239]">
                    <span className=" flex items-center justify-center text-white font-bold"><ImageHolder title={"logo"} imageName={companyLogo} imgHeight={42} imgWidth={42} /></span>
                    Logoipsum
                </div>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex items-center gap-10 text-[#0F2239] font-medium">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-green-600 transition">
                        Software Team <ChevronDown size={18} />
                    </div>
                    <span className="cursor-pointer hover:text-green-600 transition">Services</span>
                    <span className="cursor-pointer hover:text-green-600 transition">Technologies</span>
                    <span className="cursor-pointer hover:text-green-600 transition">Resources</span>
                    <span className="cursor-pointer hover:text-green-600 transition">Company</span>
                    <button className=" hidden md:flex items-center gap-2 border border-green-500 text-green-600 px-5 py-2 rounded-lg hover:bg-green-50 transition font-medium">
                        Get In Touch <ArrowUpRight size={18} />
                    </button>
                </nav>

                {/* CTA Button */}


                {/* Mobile Menu Button */}
                <button className="lg:hidden " onClick={() => setMobileMenu(!mobileMenu)}>
                    {mobileMenu ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenu && (
                <div className="absolute z-50 lg:hidden flex flex-col gap-4 px-6 pb-6 text-[#0F2239] font-medium">
                    <div className="flex items-center gap-1 mt-4">Software Team <ChevronDown size={18} /></div>
                    <span>Services</span>
                    <span>Technologies</span>
                    <span>Resources</span>
                    <span>Company</span>

                    <button className="w-full min-w-[260px] flex items-center justify-center gap-2 border border-green-500 text-green-600 px-5 py-2 rounded-lg hover:bg-green-50 transition font-medium mt-2">
                        Get In Touch <ArrowUpRight size={18} />
                    </button>
                </div>
            )}
        </header>
    );
}
export default Navbar;