import React from 'react';

// The SVG icon for the Textarea component.
export const TextareaIcon = (props) => (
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
        <line x1="8" y1="7" x2="16" y2="7" />
        <line x1="8" y1="11" x2="16" y2="11" />
        <line x1="8" y1="15" x2="12" y2="15" />
    </svg>
);

// A Textarea component for multi-line text input.
// It accepts a 'content' prop with 'placeholder' and 'value' fields.
export const Textarea = ({ content }) => {
    return (
        <textarea
            className="border border-gray-300 rounded-md p-2 w-full h-full text-sm placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            placeholder={content.placeholder}
            value={content.value}
            readOnly={true}
        />
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderTextarea = {
    category: 'Form',
    name: "Textarea",
    icon: TextareaIcon,
    default: {
        size: { width: 400, height: 150 },
        content: {
            placeholder: "Enter multi-line text here...",
            value: ""
        }
    },
    component: Textarea
};
