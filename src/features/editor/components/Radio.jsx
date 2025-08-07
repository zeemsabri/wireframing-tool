import React from 'react';

// The SVG icon for the Radio component.
export const RadioIcon = (props) => (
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
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
    </svg>
);

// A Radio component for a single-choice input.
// It accepts a 'content' prop with a 'label' field.
export const Radio = ({ content }) => {
    return (
        <div className="flex items-center gap-2">
            <input type="radio" className="form-radio h-4 w-4 text-blue-600 rounded-full border-gray-300 focus:ring-blue-500" readOnly={true} />
            <label className="text-sm text-gray-700">{content.label}</label>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderRadio = {
    category: 'Form',
    name: "Radio",
    icon: RadioIcon,
    default: {
        size: { width: 200, height: 40 },
        content: {
            label: "Radio Option"
        }
    },
    component: Radio
};
