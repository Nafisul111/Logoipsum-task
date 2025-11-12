"use client"
import { ImageHolder, testimonials } from '@/utilities/Utilities';
import playIcon from '/public/assets/play-icon.svg';
import React from 'react';
import { Star } from 'lucide-react';
import ratStar from '/public/assets/star.svg';
// Reusable Star Rating Component
// const StarRating = ({ rating = 5 }) => {
//     const stars = Array(5).fill(0).map((_, i) => (
//         // <Star key={i} className={`${i < rating ? 'text-[#2FC980] ' : 'text-gray-300'}`} />
//         <div className={`${i < rating ? (<ImageHolder key={i}
//             title={"star"}
//             imageName={ratStar}
//             imgHeight={20}
//             imgWidth={20}
//             classNames={"flex"} />) : (<Star className='text-gray-300' />)}`}>

//         </div>

//     ));

//     return <div className="flex space-x-0.5 ">{stars}</div>;
// };
const StarRating = ({ rating = 5 }) => {
    // Ensure rating doesn't exceed 5
    const normalizedRating = Math.min(Math.max(0, rating), 5);

    const stars = Array(5).fill(0).map((_, i) => {
        const isFilled = i <= normalizedRating;

        return isFilled && (
            // Render ImageHolder for filled star
            <ImageHolder
                key={i}
                title={"star"}
                imageName={ratStar}
                imgHeight={20}
                imgWidth={20}
                classNames={"flex h-[20px] w-[20px] justify-center items-center"}
            />
        )
        // : (

        //     <Star key={i} className='text-gray-300 h-4 w-4' />
        // );
    });

    return <div className="flex space-x-0.5">{stars}</div>;
};


const TestimonialCard = ({ clientName, role, company, rating, imageUrl }) => {
    return (
        <div className="flex flex-col overflow-hidden  ">
            <div className={`relative w-full aspect-4/3 group cursor-pointer
                 after:content-[''] after:absolute after:bottom-0 after:right-0 after:z-10
                after:border-l-60 after:border-l-transparent
                 after:border-b-60 after:border-b-transparent
                `}>

                <ImageHolder
                    imageName={imageUrl}
                    title={`Testimonial from ${clientName}`}
                    imgHeight={301}
                    imgWidth={300}
                    className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-80"

                />


                <div className="absolute inset-0 top-40 flex items-center justify-center">
                    <ImageHolder title={"play icon"} imgHeight={72} imgWidth={72} imageName={playIcon} />
                </div>
            </div>


            <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 leading-snug">
                    {clientName}
                </h3>
                <p className="text-sm text-gray-600 mb-2">
                    {role}, {company}
                </p>
                <StarRating rating={rating} />

            </div>
        </div>
    );
};
const OurClients = () => {

    return (

        <div className="min-h-screen relative  font-['Inter'] p-4 sm:p-8">
            <div className="max-w-7xl mx-auto p-6 sm:p-10 lg:p-12  ">

                {/* Header Section */}
                <header className="text-center mb-10 sm:mb-12">
                    <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-gray-900 leading-tight">
                        What Our Clients Have To Say About Us
                    </h2>
                    <p className="text-base text-gray-600 mt-2 max-w-2xl mx-auto">
                        Take A Look At Our Simple And Straightforward Process To Hire Software Developers.
                    </p>
                </header>

                {/* Testimonial Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials && testimonials.map((testimonial, index) => (
                        <TestimonialCard
                            key={index}
                            clientName={testimonial.clientName}
                            role={testimonial.role}
                            company={testimonial.company}
                            rating={testimonial.rating}
                            imageUrl={testimonial.imageUrl}
                        />
                    ))}
                </div>
            </div>


            <div className='h-full -z-10 w-1/3  absolute top-0 right-0 bg-linear-to-t from-white to-[#2FC98042] blur-[160px] '> </div>
            <div className='h-full -z-10 w-1/3  absolute top-0 left-0 bg-linear-to-b from-white to-[#FF85784A] blur-[160px] '> </div>
        </div>
    );
};

export default OurClients;