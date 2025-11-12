import React from 'react';
import bgHireProcessImg from '/public/assets/blog-bg1.svg';
import { MoveRight } from 'lucide-react';
import { processSteps } from '@/utilities/Utilities';
// Reusable component for a single step in the process
const ProcessStep = ({ number, title, description, icon }) => {
    return (
        <div className="flex flex-col items-center text-center px-4">
            {/* Circle with Number and Icon */}
            <div className="relative mb-6">
                {/* Outer Ring (Green) */}
                <div className="w-32 h-32 rounded-full border-4 border-emerald-400 flex items-center justify-center">
                    {/* Inner Icon Circle (White) */}
                    <div className="h-full w-full rounded-full bg-white flex items-center justify-center ">
                        {icon}
                    </div>
                </div>
                {/* Number Badge (Pink/Red) */}
                <div className="absolute top-4 right-4 transform translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-pink-400 flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-sm">{number}</span>
                </div>
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold text-gray-800 uppercase tracking-tight mb-2">
                {title}
            </h3>
            <p className="text-sm text-gray-500 max-w-xs">
                {description}
            </p>
        </div>
    );
};

const HiringProcess = () => {

    return (
        <div className="bg-cover bg-center bg-no-repeat w-full  py-20  font-['Inter'] min-h-full"
            style={{ backgroundImage: `url(${bgHireProcessImg.src})` }}>



            {/* Main Content Wrapper */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <header className="text-center mb-12 lg:mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
                        Our Hiring Process
                    </h1>
                    <p className="text-base text-gray-600 max-w-2xl mx-auto">
                        Take A Look At Our Simple And Straightforward Process To Hire Software Developers From ValueCoders.
                    </p>
                </header>

                {/* Process Flow Container */}
                <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start space-y-12 lg:space-y-0">

                    {processSteps && processSteps.map((step, index) => (

                        <React.Fragment key={step.number}>
                            <ProcessStep {...step} />
                            {/* Only show separator if it's not the last step */}
                            {index < processSteps.length - 1 && <MoveRight />}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HiringProcess;