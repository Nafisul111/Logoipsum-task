import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import DeveloperSvg from "/public/assets/object.svg";
import image2 from "/public/assets/image2.svg";
import { ImageHolder } from '@/utilities/Utilities';

// === Utility Components ===

/**
 * Reusable component for displaying checkmark/cross list items.
 */
const CheckItem = ({ children, isPositive = true }) => (
  <div className="flex items-start my-2">
    {isPositive ? (
      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-1" />
    ) : (
      // Using XCircle for the "100+ Skills Available" item as it originally used a red circle
      <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-1" />
    )}
    <p className={`ml-3 text-gray-700 leading-relaxed ${isPositive ? 'text-sm' : 'text-base '}`}>
      {children}
    </p>
  </div>
);




// === Feature Component 1: High Quality/Cost Ratio (Why Hire Developers From Our Name) ===

// Note: I named this component based on its content focus, which is the "Why Hire" reason.
export const HighQualityRatio = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 lg:mb-32">

    {/* Left: Image Placeholder (Order 2 on mobile, Order 1 on desktop) */}
    <div className="order-2 lg:order-1 flex justify-center lg:justify-start">
      <ImageHolder
        title="Developer at Desk Illustration"
        imageName={DeveloperSvg}
        classNames={`w-full max-w-sm h-72 lg:max-w-md flex flex-col items-center justify-center rounded-xl text-gray-500  min-h-[300px]`}
        imgWidth={407}
        imgHeight={321}
      />
    </div>

    {/* Right: Content (Order 1 on mobile, Order 2 on desktop) */}
    <div className="order-1 lg:order-2">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
        High Quality/Cost Ratio
      </h2>

      <CheckItem isPositive={true}>
        <span className="font-semibold text-base">Hire Silicon Valley Caliber At Half The Cost</span>
        <br />
        Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.
      </CheckItem>

      <CheckItem isPositive={false}>
        <span className="font-semibold text-base">100+ Skills Available</span>
        <br />
        Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.
      </CheckItem>
    </div>
  </div>
);

// === Feature Component 2: Rigorous Vetting ===

export const RigorousVetting = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

    {/* Left: Content (Order 2 on mobile, Order 1 on desktop) */}
    <div className="order-2 lg:order-1">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
        Rigorous Vetting
      </h2>

      <CheckItem isPositive={true}>
        <span className="font-semibold text-base">5+ Hours Of Tests And Interviews</span>
        <br />
        Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.
      </CheckItem>

      <CheckItem isPositive={false}>
        <span className="font-semibold text-base">Seniority Tests</span>
        <br />
        Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.
      </CheckItem>
    </div>

    {/* Right: Image Placeholder (Order 1 on mobile, Order 2 on desktop) */}
    <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
      <ImageHolder
        title="Developer at Desk Illustration"
        imageName={image2}
        classNames={`w-full max-w-sm h-72 lg:max-w-md flex flex-col items-center justify-center rounded-xl text-gray-500  min-h-[300px]`}
        imgWidth={594}
        imgHeight={594}
      />
    </div>
  </div>
);
