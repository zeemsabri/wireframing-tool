import React, { useMemo } from 'react';

// The SVG icon for the Select component.
export const SelectIcon = (props) => (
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
        <polyline points="9 11 12 14 15 11" />
    </svg>
);

// A Select component for a dropdown menu.
// It accepts a 'content' prop with a 'placeholder' and a JSON string for 'options'.
export const Select = ({ content }) => {
    // Parse the JSON string for options to get the array of strings.
    const options = useMemo(() => {
        try {
            const parsedOptions = JSON.parse(content.options);
            return Array.isArray(parsedOptions) ? parsedOptions : [];
        } catch (e) {
            console.error("Invalid JSON for select options content:", e);
            return [];
        }
    }, [content.options]);

    return (
        <select
            className="border border-gray-300 rounded-md p-2 w-full h-full text-sm appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            readOnly={true}
            value={content.value}
        >
            <option value="" disabled>{content.placeholder}</option>
            {options.map((option, index) => (
                <option key={index} value={option}>
                    {option}
                </option>
            ))}
        </select>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderSelect = {
    category: 'Form',
    name: "Select",
    icon: SelectIcon,
    default: {
        size: { width: 250, height: 44 },
        content: {
            placeholder: "Select an option...",
            options: JSON.stringify([
                "Option 1",
                "Option 2",
                "Option 3"
            ], null, 2),
            value: ""
        },
    },
    component: Select
};
