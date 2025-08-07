import React from 'react';

// The SVG icon for the Divider component, with a line and a circle in the middle.
export const DividerIcon = (props) => (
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
        <circle cx="12" cy="12" r="2" />
    </svg>
);

// A divider component with a horizontal line and a text label.
// It accepts a 'content' prop with an optional 'text' field.
export const Divider = ({ content }) => {
    return (
        <div className="flex items-center w-full h-full p-4 text-gray-400 text-xs">
            <div className="flex-grow h-0.5 bg-gray-300"></div>
            {content.text && <span className="mx-4 text-sm text-gray-500">{content.text}</span>}
            <div className="flex-grow h-0.5 bg-gray-300"></div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderDivider = {
    category: 'Layout',
    name: "Divider",
    icon: DividerIcon,
    default: {
        size: { width: 400, height: 40 },
        content: {
            text: "or"
        }
    },
    component: Divider
};
