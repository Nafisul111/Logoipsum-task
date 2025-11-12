"use client"
import { features, ImageHolder, navItems } from '@/utilities/Utilities';
import React, { useState } from 'react';
import softwareDevMonitor from '/public/assets/software-dev-monitor.svg';
import { CircleCheckBig } from 'lucide-react';


const MainContent = () => {

    return (
        <div className=" bg-white p-6 sm:p-8 w-full border border-gray-100 h-full">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Benefits Of Hiring Developers
            </h3>

            {/* Text Content */}
            <p className="text-gray-600 mb-6">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-8">
                {features && features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                        <CircleCheckBig className='text-[#2FC980] h-[18px] w-[18px]' />
                        <span className="ml-2 text-gray-700 text-base">
                            {feature}
                        </span>
                    </div>
                ))}
            </div>

            <ImageHolder imgHeight={200} imgWidth={785} imageName={softwareDevMonitor} title={"Software developer coding on a large monitor"} />

        </div>
    );
};

const HireDedicatedSoftDev = () => {
    const [activeItem, setActiveItem] = useState("Key Factors To Consider While Hiring");

    return (
        <div className=" min-h-screen bg-gray-50 font-['Inter'] p-4 sm:p-8 lg:p-20">

            {/* Main Header */}
            <header className="max-w-7xl mx-auto text-center px-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight   pb-6">
                    User Guide To Hire Dedicated Software Developers
                </h1>
            </header>

            {/* Main Layout Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-6 gap-6 px-8">

                {/* Left Column: Sidebar Navigation (Collapses on Mobile) */}
                <aside className="lg:col-span-2 bg-white ">

              
                    <h2 className="text-xl font-semibold text-gray-800 lg:hidden px-3 pt-3">Guide Topics</h2>

                    <nav className="space-y-1 py-4">
                        {navItems && navItems.map((item) => (
                            <div
                                key={item}
                                onClick={() => setActiveItem(item)}
                                className={`
                  p-3   text-gray-700 cursor-pointer transition-all duration-200
                  ${item === activeItem
                                        ? 'bg-emerald-500 py-4 text-white font-semibold shadow-md' // Active state
                                        : 'hover:bg-gray-50 hover:text-gray-900' // Inactive state
                                    }
                `}
                            >
                                {item}
                            </div>
                        ))}
                    </nav>
                </aside>

                {/* Right Column: Main Content Area */}
                <div className="lg:col-span-4">
                    <MainContent />
                </div>
            </div>
        </div>
    );
};

export default HireDedicatedSoftDev;