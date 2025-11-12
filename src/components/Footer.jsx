import React from 'react';
import companyLogo from '/public/assets/logo.svg';
import { contactAddress, ImageHolder, quickLinks, services, socialLinks } from '@/utilities/Utilities';
import { Mail, MapPin, Phone } from 'lucide-react';
// Reusable Icon component for social media (inline SVG for standard icons)
const SocialIcon = ({ children, ariaLabel, href }) => (
    <a
        href={href}
        aria-label={ariaLabel}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-green-600 hover:bg-green-600 hover:text-white transition-colors duration-200 shadow-md"
    >
        {children}
    </a>
);

// Reusable Link component
const FooterLink = ({ children }) => (
    <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
        {children}
    </a>
);

// Reusable Contact Info component
const ContactItem = ({ icon, text }) => (
    <div className="flex items-start mb-3">
        {icon}
        <p className="text-gray-400 ml-3">{text}</p>
    </div>
);


const Footer = () => {

    return (
        // Main Footer Container (Dark background)
        <footer className="bg-gray-900 font-['Inter']">

            {/* Top Section: Grid Layout for Links and Contact */}
            <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-white">

                    {/* Column 1: Logo and About */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center mb-4">
                            <ImageHolder title={"logo"} imageName={companyLogo} imgHeight={40} imgWidth={40} />
                            <h3 className="text-2xl font-bold ml-3 text-white">Logoipsum</h3> {/* Increased margin for icon circle */}
                        </div>
                        <p className="text-sm text-gray-400 mb-6 max-w-xs">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                        </p>
                        <div className="flex space-x-3 items-center">
                            {socialLinks.map(link => (
                                <SocialIcon key={link.name} ariaLabel={link.name} href={link.href}>
                                    <ImageHolder title={"social icons"} imageName={link.icon} imgHeight={14} imgWidth={18} classNames={"  h-[20px] flex w-[20px] justify-center"} />
                                </SocialIcon>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-6">Quick Links</h4>
                        <div className="space-y-3 flex flex-col">
                            {quickLinks && quickLinks.map(link => (
                                <FooterLink key={link}>{link}</FooterLink>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h4 className="text-xl font-bold mb-6">Services</h4>
                        <div className="space-y-3 flex flex-col">
                            {services && services.map(service => (
                                <FooterLink key={service}>{service}</FooterLink>
                            ))}
                        </div>
                    </div>

                    {/* Column 4: Contact Us */}
                    <div>
                        <h4 className="text-xl font-bold mb-6">Contact Us</h4>
                        {contactAddress && contactAddress.map((link, index) => (
                            <ContactItem key={index} icon={link.icon} text={link.title} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="bg-[#2FC980] p-4 sm:p-5 text-center">
                <p className="text-sm text-white">
                    logoname, 2023. All rights reserved
                </p>
            </div>
        </footer>
    );
};

export default Footer;