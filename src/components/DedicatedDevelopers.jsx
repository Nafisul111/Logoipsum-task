import React from "react";
import bgImg from '/public/assets/section-bg.png'
import { ArrowUpRight } from "lucide-react";

const CreateTeamForm = () => {
    return (

        <div className="bg-white w-full md:w-auto rounded-[10px] ">
            {/* Header Section */}
            <div className="bg-[#2DC67D0F] py-8">
                <h3 className="text-2xl font-bold text-gray-800 text-center">
                    Create Your Team
                </h3>
                <p className="text-gray-500 text-sm text-center">
                    Lorem Ipsum Is Simply Dummy Text Of The Printing
                </p>
            </div>

            {/* Form Section */}
            <form className="p-8 space-y-5">
                {/* Row 1: Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-semibold mb-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter Your Name"
                            className="border border-gray-200 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter Your Email"
                            className="border border-gray-200 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                </div>

                {/* Row 2: Phone + Country */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                        <label className="block text-sm font-semibold mb-1">Phone No</label>
                        <input
                            type="text"
                            placeholder="Enter Your Number"
                            className="border border-gray-200 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-1">Country</label>
                        <input
                            type="text"
                            placeholder="Enter Your Country"
                            className="border border-gray-200 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                </div>

                {/* Project Brief */}
                <div>
                    <label className="block text-sm font-semibold mb-1">Project Brief</label>
                    <textarea
                        rows="4"
                        placeholder="Enter Your Project Brief"
                        className="border border-gray-200 rounded-md p-3 w-full text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                    ></textarea>
                </div>

                {/* Button */}
                <button
                    type="submit"
                    className=" whitespace-nowrap bg-[#FF252F87] text-white w-full py-3 rounded-lg font-semibold hover:bg-[#ff252f] transition flex items-center justify-center gap-2"
                >
                    Hire Software Developer <ArrowUpRight className="text-white" />
                </button>
            </form>
        </div>

    );
};



const DedicatedDevelopers = () => {
    return (
        // bg - linear - to - r from - [#E9F7F5] to - [#FAE9E9]
        <section className="  bg-cover bg-center bg-no-repeat w-full  py-20 "

            style={{ backgroundImage: `url(${bgImg.src})` }}
        >

            <div className="max-w-7xl mx-auto w-full  grid md:grid-cols-2 gap-4 px-5">
                {/* Left Content */}
                <div className="flex flex-col justify-center">
                    <h4 className="text-[#2FC980] leading-[100%] font-medium text-[26px] sm:text-[38px] xl:text-[46px] uppercase tracking-wide flex items-center gap-2">
                        Hire Dedicated <span className="h-1 w-20 bg-[#2FC980] inline-block"></span>
                    </h4>
                    <h1 className="text-[40px] sm:text-[50px]  xl:text-[75px] font-bold text-[#233A41] uppercase leading-tight mb-4">
                        Developers
                    </h1>
                    <p className="text-gray-600 text-sm mb-6">
                        Top 1% Pre-Vetted, In-House & Dedicated Software Programmers
                    </p>
                    <p className="text-gray-600 text-sm mb-8">
                        Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting
                        Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text
                        Ever Since The 1500s, When An Unknown Printer Took A Galley Of Type
                        And Scrambled.
                    </p>

                    <div className="flex gap-4">
                        <button className="whitespace-nowrap bg-[#FF252F87] text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold hover:bg-pink-600 transition flex items-center gap-2">
                            View More <ArrowUpRight className="text-white" />
                        </button>
                        <button className="whitespace-nowrap border border-green-500 text-green-600 px-4 py-2 sm:px-6 sm:py-3 rounded-lg font-semibold hover:bg-green-50 transition flex items-center gap-2">
                            Get In Touch <ArrowUpRight className="text-black" />
                        </button>
                    </div>
                </div>

                {/* Right Form */}
                <div className="flex  md:justify-end items-center md:w-full">
                    <CreateTeamForm />
                </div>
            </div>
        </section>
    );
}
export default DedicatedDevelopers