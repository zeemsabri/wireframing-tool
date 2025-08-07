import React from 'react';

// The SVG icon for the Checkbox component.
export const CheckboxIcon = (props) => (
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
        <line x1="9" y1="12" x2="15" y2="12" />
    </svg>
);

// A Checkbox component with a label.
// It accepts a 'content' prop with a 'label' field.
export const Checkbox = ({ content }) => {
    return (
        <div className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" readOnly={true} />
            <label className="text-sm text-gray-700">{content.label}</label>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderCheckbox = {
    category: 'Form',
    name: "Checkbox",
    icon: CheckboxIcon,
    default: {
        size: { width: 200, height: 40 },
        content: {
            label: "Check this box"
        }
    },
    component: Checkbox
};
