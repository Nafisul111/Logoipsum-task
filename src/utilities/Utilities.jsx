import Image from "next/image";
import backDevImg from "/public/assets/web-settings1.svg";
import frontDevImg from "/public/assets/web-settings2.svg";
import mobDevImg from "/public/assets/web-settings3.svg";
import blockchainDevImg from "/public/assets/web-settings4.svg";
import devOpsImg from "/public/assets/web-settings5.svg";
import ecommerceImg from "/public/assets/web-settings6.svg";
import inquiryIcon from "/public/assets/inquiry.svg";
import selectIcon from "/public/assets/select_del.svg";
import teamIcon from "/public/assets/team-integration.svg";
import teamScalingIcon from "/public/assets/team_scaling.svg";
import vector1 from "/public/assets/vector1.png";
import vector2 from "/public/assets/vector2.png";
import vector3 from "/public/assets/vector3.png";
import vector4 from "/public/assets/vector4.png";
import socialIcon1 from "/public/assets/social1.svg";
import socialIcon2 from "/public/assets/social2.svg";
import socialIcon3 from "/public/assets/social3.svg";
import socialIcon4 from "/public/assets/social4.svg";
import { Mail, MapPin, Phone } from "lucide-react";

export const ImageHolder = ({ title, classNames, imageName, imgWidth, imgHeight }) => (
    <div className={classNames} >
        <Image src={imageName} alt={title} width={imgWidth} height={imgHeight} />

    </div>
);
export const techData = [
    {
        title: "Backend Development",
        icon: <ImageHolder title={"Backend development"} imageName={backDevImg} imgHeight={48} imgWidth={47} />,
        bg: "bg-[#EAF0FF]",
        border: "border-[#9BB4FF]",
        tech: [".NET", "C/C++", "DJANGO", "Firebase", "GOLANG", "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON", "RUBY ON RAILS", "JAVA"],
    },
    {
        title: "Frontend Development",
        icon: <ImageHolder title={"Frontend development"} imageName={frontDevImg} imgHeight={48} imgWidth={47} />,
        bg: "bg-[#FFF2E6]",
        border: "border-[#FFBC80]",
        tech: [".NET", "C/C++", "DJANGO", "Firebase", "GOLANG", "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON", "RUBY ON RAILS", "JAVA"],
    },
    {
        title: "Mobile Development",
        icon: <ImageHolder title={"Mobile development"} imageName={mobDevImg} imgHeight={48} imgWidth={47} />,
        bg: "bg-[#F4E9FF]",
        border: "border-[#A983FF]",
        tech: [".NET", "C/C++", "DJANGO", "Firebase", "GOLANG", "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON", "RUBY ON RAILS", "JAVA"],
    },
    {
        title: "Blockchain, AI/ML",
        icon: <ImageHolder title={"Blockchain, AI/ML"} imageName={blockchainDevImg} imgHeight={48} imgWidth={47} />,
        bg: "bg-[#E9FBFF]",
        border: "border-[#6AD9E8]",
        tech: [".NET", "C/C++", "DJANGO", "Firebase", "GOLANG", "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON", "RUBY ON RAILS", "JAVA"],
    },
    {
        title: "DevOps & Low-Code",
        icon: <ImageHolder title={"DevOps & Low-Code"} imageName={devOpsImg} imgHeight={48} imgWidth={47} />,
        bg: "bg-[#FCFFEB]",
        border: "border-[#E4F277]",
        tech: [".NET", "C/C++", "DJANGO", "Firebase", "GOLANG", "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON", "RUBY ON RAILS", "JAVA"],
    },
    {
        title: "E-commerce & CMS",
        icon: <ImageHolder title={"E-commerce & CMS"} imageName={ecommerceImg} imgHeight={48} imgWidth={47} />,
        bg: "bg-[#FFEBEA]",
        border: "border-[#FF9A95]",
        tech: [".NET", "C/C++", "DJANGO", "Firebase", "GOLANG", "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON", "RUBY ON RAILS", "JAVA"],
    },
];

export const processSteps = [
    {
        number: 1, title: "Inquiry", icon:
            <ImageHolder title={"Inquiry"} imageName={inquiryIcon} imgHeight={48} imgWidth={47} />, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
    },
    {
        number: 2, title: "Select Developers", icon:
            <ImageHolder title={"Select Developers"} imageName={selectIcon} imgHeight={48} imgWidth={47} />, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
    },
    {
        number: 3, title: "Team Integration", icon:
            <ImageHolder title={"Team Integration"} imageName={teamIcon} imgHeight={48} imgWidth={47} />, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
    },
    {
        number: 4, title: "Team Scaling", icon:
            <ImageHolder title={"Team Scaling"} imageName={teamScalingIcon} imgHeight={48} imgWidth={47} />, description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
    },
];


export const testimonials = [
    { clientName: "Krish Bruynson", role: "Director", company: "Storloft", rating: 5, imageUrl: vector1 },
    { clientName: "Sarah Miller", role: "CTO", company: "TechNova", rating: 4, imageUrl: vector2 },
    { clientName: "John Doe", role: "Founder", company: "GlobalSoft", rating: 5, imageUrl: vector3 },
    { clientName: "Emily Chen", role: "VP Strategy", company: "InnovateX", rating: 4, imageUrl: vector4 },
];

export const features = [
    "Client-Centric Approach",
    "Best-in-Class Project Management",
    "Global Quality Standards",
    "Time-Zone Compatibility",
    "Cutting-edge Infrastructure",
    "Agile Adaptability",
];

export const navItems = [
    "Benefits Of Hiring Developers",
    "Key Factors To Consider While Hiring",
    "Defining Your Project Requirements",
    "Choosing The Right Development Model",
    "Typical Challenges For Hiring Developers",
    "Hiring Freelancers Vs. Dedicated Developers",
    "Communication With Remote Developers",
];


export const quickLinks = [
    "Software Team", "Technologies", "Resources", "Company", "Contact us", "FAQ"
];

export const services = [
    "Dedicated Development", "Staff Augmentation Services", "Software Development", "Development Center"
];



export const socialLinks = [
    {
        name: "Facebook", href: "#", icon: socialIcon1
    },
    {
        name: "Twitter", href: "#", icon: socialIcon2
    },
    {
        name: "LinkedIn", href: "#", icon: socialIcon3
    },
    {
        name: "Email", href: "mailto:ezyoga@gmail.com", icon: socialIcon4
    },
];

export const contactAddress = [
    {
        icon: (<MapPin className='text-[#2FC980] h-6 w-6' />), title: "Envato, Level 13, 2 Elizabeth Victoria 3000 India"
    },
    {
        icon: (<Phone className='text-[#2FC980]  h-6 w-6' />), title: "+91 981 944 1176"
    },
    {
        icon: (<Mail className='text-[#2FC980]  h-6 w-6' />), title: "ezyoga@gmail.com"
    },
];
