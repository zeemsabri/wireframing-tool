import React from 'react';

// The SVG icon for the Heading component, representing a title with a horizontal line.
export const HeadingIcon = (props) => (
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
        <path d='M4 12h16M4 18h16M4 6h16' />
        <line x1="4" y1="6" x2="4" y2="18" />
    </svg>
);

// A Heading component for displaying a main title.
// It accepts a 'content' prop with a 'text' field.
export const Heading = ({ content }) => {
    return (
        <div className="flex items-center h-full p-4">
            <h1 className="text-3xl font-extrabold text-gray-800 truncate">
                {content.text}
            </h1>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderHeading = {
    category: 'Typography',
    name: "Heading",
    icon: HeadingIcon,
    default: {
        size: { width: 400, height: 60 },
        content: {
            text: "Heading Title"
        }
    },
    component: Heading
};
