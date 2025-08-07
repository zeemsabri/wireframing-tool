import React from 'react';

// The SVG icon for the Button component.
export const ButtonIcon = (props) => (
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
        <rect x="3" y="10" width="18" height="4" rx="2" ry="2" />
        <line x1="12" y1="10" x2="12" y2="14" />
    </svg>
);

// A Button component with primary styling.
// It accepts a 'content' prop with a 'text' field.
export const Button = ({ content }) => {
    return (
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-200 w-full h-full flex items-center justify-center">
            {content.text}
        </button>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderButton = {
    category: 'Actions',
    name: "Button",
    icon: ButtonIcon,
    default: {
        size: { width: 120, height: 44 },
        content: {
            text: "Click Me"
        }
    },
    component: Button
};
