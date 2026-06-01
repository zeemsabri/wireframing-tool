import React from 'react';

// The SVG icon for the Spacer component, representing empty space with a dashed line.
export const SpacerIcon = (props) => (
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
        <line x1="2" y1="12" x2="22" y2="12" strokeDasharray="4" />
    </svg>
);

// A simple spacer component to add vertical or horizontal space.
// It accepts a 'content' prop with a 'text' field to display.
export const Spacer = ({ content }) => {
    return (
        <div className="w-full h-full p-4 bg-gray-200 border-2 border-dashed border-gray-400 rounded-md flex items-center justify-center text-gray-500 text-xs">
            {content.text}
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderSpacer = {
    category: 'Layout',
    name: "Spacer",
    icon: SpacerIcon,
    default: {
        size: { width: 400, height: 50 },
        content: {
            text: "Spacer"
        }
    },
    component: Spacer
};
