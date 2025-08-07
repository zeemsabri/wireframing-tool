import React from 'react';

// The SVG icon for the HeroSection component.
export const HeroSectionIcon = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <line x1="7" y1="8" x2="17" y2="8" />
        <line x1="7" y1="12" x2="17" y2="12" />
        <line x1="9" y1="16" x2="15" y2="16" />
    </svg>
);

// A HeroSection component for a prominent introductory section.
// It accepts a 'content' prop with 'heading', 'subheading', and 'buttonText' fields.
export const HeroSection = ({ content }) => {
    return (
        <div className="bg-blue-700 text-white p-8 flex flex-col items-center justify-center text-center w-full h-full rounded-lg shadow-xl">
            <h1 className="text-4xl font-extrabold mb-2">{content.heading}</h1>
            <p className="text-xl mb-4 text-blue-100">{content.subheading}</p>
            <button className="bg-white text-blue-700 px-6 py-2 rounded-full font-semibold hover:bg-blue-100 transition-colors duration-200">
                {content.buttonText}
            </button>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderHeroSection = {
    category: 'Content',
    name: "Hero Section",
    icon: HeroSectionIcon,
    default: {
        size: { width: 600, height: 400 },
        content: {
            heading: "Welcome to Our Website!",
            subheading: "This is a great place to showcase your key message and call to action.",
            buttonText: "Learn More"
        }
    },
    component: HeroSection
};
