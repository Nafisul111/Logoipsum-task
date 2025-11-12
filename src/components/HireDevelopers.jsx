import React from 'react'
import { RigorousVetting, HighQualityRatio } from './RigorousVetting'
import srcImg from '/public/assets/image6.png'
import image1 from '/public/assets/image1.png'
import image9 from '/public/assets/image9.svg'
import { ImageHolder } from '@/utilities/Utilities'
const HireDevelopers = () => {

    return (
        // Main Container with subtle gradient background added
        <div className="font-['Inter'] z-0 relative overflow-hidden py-16 sm:py-24 lg:py-32 
    " >
            <div className='absolute top-4 left-0 bg-no-repeat min-h-full min-w-[200px]' style={{ backgroundImage: `url(${srcImg.src})` }}></div>

            <div className='absolute top-0 right-1 bg-no-repeat min-h-full min-w-[200px] not-first-of-type:' style={{ backgroundImage: `url(${image1.src})` }}></div>

            {/* Decorative Swiggle (Bottom Right) */}
            <ImageHolder
                title="Developer at Desk Illustration"
                imageName={image9}
                classNames={` absolute bottom-38 right-6  h-72   rounded-xl text-gray-500 `}
                imgWidth={64}
                imgHeight={86}
            />
            {/* <div className="absolute  inset-y-0 top-2 left-0 w-1/3 
bg-linear-to-r from-transparent to-[#ffffff00] blur-3xl   pointer-events-none"></div>

            <div className="absolute inset-y-0 top-190 left-0 w-1/3 bg-linear-to-r from-[#FFF2E6] to-[#ffffff00] blur-[33%] pointer-events-none"></div> */}
            {/* Layer 1: Vertical Fade (Bottom to Top White) - Clean edge, no blur */}
            {/* <div
                className="absolute h-[120px] inset-x-0 top-0 left-0 w-full 
               bg-gradient-to-t from-transparent to-white pointer-events-none"
            ></div> */}

            {/* Layer 2: Horizontal Glow (Left to Right Color) - Blurred for effect */}
            <div
                className="absolute h-full inset-y-0 top-190 left-0 w-1/3 
               bg-gradient-to-r from-[#FFF2E6] to-[#ffffff00] blur-3xl pointer-events-none"
            ></div>
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                {/* Header Section: "Why Hire Developers From Our Name" */}
                <div className="text-center mb-16 lg:mb-20">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                        Why Hire Developers From Our Name
                    </h1>
                    <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
                        Lorem Ipsum is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since
                    </p>
                </div>

                {/* Render the modular feature components */}
                <HighQualityRatio />
                <RigorousVetting />

            </div>
        </div>

    )
}

export default HireDevelopers
