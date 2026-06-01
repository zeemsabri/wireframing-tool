import React from 'react';

// The SVG icon for the Hr component, a simple horizontal line.
export const HrIcon = (props) => (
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
        <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
);

// A simple horizontal rule component for visual separation.
export const Hr = () => {
    return (
        <div className="flex items-center justify-center w-full h-full p-4">
            <div className="h-0.5 w-full bg-slate-400 my-2"></div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderHr = {
    category: 'Layout',
    name: "Horizontal Rule",
    icon: HrIcon,
    default: {
        size: { width: 400, height: 20 },
        content: {} // No content for a simple horizontal rule
    },
    component: Hr
};
