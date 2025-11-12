import { ImageHolder, techData } from "@/utilities/Utilities";
import React from "react";
import image8 from "/public/assets/image8.svg";


const OurDiverseTech = () => {

    return (
        <section className="pb-20 bg-white">
            <div className="relative z-10">

                <div className="absolute max-h-30 inset-y-0 top-0 left-0 w-1/3 bg-linear-to-r from-[#FFF2E6] to-[#ffffff0] blur-[33%]   pointer-events-none"></div>
                {/* <div className="absolute max-h-10 inset-y-0 top-2 left-0 w-1/3 bg-linear-to-b from-transparent to-white  pointer-events-none"></div> */}

                <ImageHolder
                    title={"Upward arrow"}
                    classNames={"absolute top-2 left-8 sm:left-16 transform -translate-x-1/2 -translate-y-1/2"}
                    imageName={image8}
                    imgWidth={50}
                    imgHeight={40} />

                <div className="max-w-7xl mx-auto text-center px-6">
                    <h2 className="text-4xl font-extrabold text-[#0F2239] mb-4">
                        Our Diverse Technology Competency
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-14">
                        Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry.
                        Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {techData && techData.map((item, index) => (
                            <div
                                key={index}
                                className={`p-8 rounded-xl border ${item.border} ${item.bg} shadow-sm hover:shadow-lg transition duration-300`}
                            >
                                <div className="mb-4 text-gray-800">{item.icon}</div>
                                <h3 className="font-semibold text-lg mb-4 text-[#0F2239]">{item.title}</h3>
                                <div className="flex flex-wrap gap-3 text-sm text-gray-700">
                                    {item.tech.map((tech, i) => (
                                        <span key={i} className="border-r pr-2 last:border-r-0">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
export default OurDiverseTech;