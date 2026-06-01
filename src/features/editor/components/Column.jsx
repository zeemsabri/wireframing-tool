import React from 'react';

// The SVG icon for the Column component.
export const ColumnIcon = (props) => (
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
        <line x1="12" y1="3" x2="12" y2="21" />
    </svg>
);

// A simple column component.
// It accepts a 'content' prop with a 'text' field to display.
export const Column = ({ content }) => {
    return (
        <div className="w-full h-full p-4 bg-white border border-gray-300 rounded-md flex items-center justify-center text-gray-700">
            {content.text}
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderColumn = {
    category: 'Layout',
    name: "Column",
    icon: ColumnIcon,
    default: {
        size: { width: 250, height: 300 },
        content: {
            text: "Column"
        }
    },
    component: Column
};
