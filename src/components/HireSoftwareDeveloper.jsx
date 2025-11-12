import { ArrowUpRight } from 'lucide-react';
import React from 'react';
import imageUrl from '/public/assets/bg-hire1.svg';
// Reusable component for the list items
const FeatureItem = ({ title }) => {
    return (
        <div className="group border-b border-indigo-700/50 py-4 lg:py-6 cursor-pointer hover:border-indigo-500 transition-colors duration-300">
            <div className="flex justify-between items-center text-white">
                <span className="text-lg lg:text-xl font-medium text-white group-hover:text-indigo-300 transition-colors">
                    {title}
                </span>
                <ArrowUpRight />
            </div>
        </div>
    );
};

const HireSoftwareDeveloper = () => {
    const features = [
        "English Speaking Programmers",
        "Flexible Work Hours",
        "Rapid Onboarding Process",
        "Expertise In Top Technologies",
        "Reliable Partner Credentials",
    ];


    return (
        // Outer container with deep navy background and padding
        <div className="min-h-screen bg-[#00003C] font-['Inter'] flex items-center justify-center p-4 sm:p-8 lg:p-12">

            {/* Content wrapper for max width and rounded corners */}
            <div className="max-w-8xl w-full rounded-2xl overflow-hidden shadow-2xl">

                {/* Responsive Grid Layout: Stacked on mobile, 2 columns on desktop */}
                <div className="grid grid-cols-1 lg:grid-cols-2">

                    {/* Left Section: Image and Text */}
                    <div className="relative p-8 sm:p-12 lg:p-16 flex flex-col justify-end min-h-[400px]">

                        {/* Background Image Container */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${imageUrl.src})` }}
                        >
                            {/* Dark Overlay for text visibility and matching the brand color */}

                        </div>

                        {/* Content (Text) - uses z-10 to stay above the overlay */}
                        <div className="absolute top-5 z-10">
                            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-tight text-white">
                                Why Hire Software Developers
                            </h2>
                            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-tight text-white mt-2">
                                In India?
                            </h2>
                        </div>
                    </div>

                    {/* Right Section: Feature List */}
                    <div className="bg-[#00003C] p-8 sm:p-12 lg:p-16">
                        <div className="space-y-2">
                            {features.map((feature, index) => (
                                <FeatureItem key={index} title={feature} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HireSoftwareDeveloper;