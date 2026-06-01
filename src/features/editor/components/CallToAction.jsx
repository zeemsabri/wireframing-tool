import React from 'react';

// The SVG icon for the CallToAction component.
export const CallToActionIcon = (props) => (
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
        <polyline points="15 9 12 12 9 9" />
    </svg>
);

// A CallToAction component with a heading, subheading, and a button.
// It accepts a 'content' prop with 'heading', 'subheading', and 'buttonText' fields.
export const CallToAction = ({ content }) => {
    return (
        <div className="w-full h-full bg-indigo-700 text-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center text-center space-y-3">
            <h2 className="text-2xl font-bold">{content.heading}</h2>
            <p className="text-indigo-200">{content.subheading}</p>
            <button className="mt-4 bg-white text-indigo-700 py-2 px-6 rounded-full font-semibold hover:bg-indigo-100 transition-colors duration-200">
                {content.buttonText}
            </button>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderCallToAction = {
    category: 'Content',
    name: "Call to Action",
    icon: CallToActionIcon,
    default: {
        size: { width: 500, height: 250 },
        content: {
            heading: "Ready to get started?",
            subheading: "Join our community and start building amazing things today.",
            buttonText: "Sign Up Now"
        }
    },
    component: CallToAction
};
