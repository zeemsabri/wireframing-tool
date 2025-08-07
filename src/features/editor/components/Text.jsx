import React from 'react';

// The SVG icon for the Text component.
export const TextIcon = (props) => (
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
        <path d='M4 6h16M4 10h16M4 14h16M4 18h16' />
    </svg>
);

// A Text component for displaying a paragraph.
// It accepts a 'content' prop with a 'text' field.
export const Text = ({ content }) => {
    return (
        <div className="p-2 h-full w-full">
            <p className="text-sm text-slate-700">
                {content.text}
            </p>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderText = {
    category: 'Typography',
    name: "Text",
    icon: TextIcon,
    default: {
        size: { width: 400, height: 100 },
        content: {
            text: "This is a sample paragraph. You can edit this text to provide a description, details, or any other textual content."
        }
    },
    component: Text
};
