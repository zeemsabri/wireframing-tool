import React from 'react';

// The SVG icon for the Input component.
export const InputIcon = (props) => (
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
        <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
        <line x1="6" y1="10" x2="10" y2="10" />
    </svg>
);

// An Input component for a single-line text input.
// It accepts a 'content' prop with 'placeholder' and 'value' fields.
export const Input = ({ content }) => {
    return (
        <input
            type="text"
            className="border border-gray-300 rounded-md p-2 w-full h-full text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder={content.placeholder}
            value={content.value}
            readOnly={true}
        />
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderInput = {
    category: 'Form',
    name: "Input",
    icon: InputIcon,
    default: {
        size: { width: 300, height: 44 },
        content: {
            placeholder: "Enter text here...",
            value: ""
        }
    },
    component: Input
};
