import React from 'react';

// The SVG icon for the Subheading component, representing a smaller title with a horizontal line.
export const SubheadingIcon = (props) => (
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
        <path d='M6 10h12M6 14h12' />
    </svg>
);

// A Subheading component for displaying a subtitle.
// It accepts a 'content' prop with a 'text' field.
export const Subheading = ({ content }) => {
    return (
        <div className="flex items-center h-full p-4">
            <h3 className="text-xl font-medium text-slate-700 truncate">
                {content.text}
            </h3>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderSubheading = {
    category: 'Typography',
    name: "Subheading",
    icon: SubheadingIcon,
    default: {
        size: { width: 400, height: 50 },
        content: {
            text: "Subheading Text"
        }
    },
    component: Subheading
};
