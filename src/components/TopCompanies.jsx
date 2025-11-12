import React from 'react';
import { features, ImageHolder } from '@/utilities/Utilities';
import codeTyping from '/public/assets/Code-typing-bro.svg';
import { CircleCheckBig } from 'lucide-react';


const TopCompanies = () => {


    return (

        <div className=" w-full bg-white font-['Inter'] p-8">

            {/* Content Card/Wrapper */}
            <div className="max-w-7xl  px-2">

                {/* Responsive Grid: Swaps illustration and text on mobile */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10   ">

                    {/* Left Column (Illustration) */}


                    <ImageHolder
                        title={"code-typing-bro"}
                        imageName={codeTyping}
                        imgHeight={520}
                        imgWidth={520}
                        classNames={" w-full h-full mx-auto flex items-center justify-center     "}
                    />



                    {/* Right Column (Content) */}
                    <div className="order-1 lg:order-2">
                        <h2 className="text-[30px] sm:text-[32px] lg:text-[34px] font-extrabold text-gray-900 leading-tight pt-16">
                            Top Companies Trust ValueCoders <br className="hidden sm:inline" />For Hiring Software Developers
                        </h2>

                        {/* Description Text */}
                        <p className="text-base text-gray-500 mt-6 mb-8">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                        </p>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-start">
                                    <CircleCheckBig className='text-[#2FC980] h-[18px] w-[18px]' />
                                    <span className="ml-3 text-gray-700 text-base font-medium">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopCompanies;