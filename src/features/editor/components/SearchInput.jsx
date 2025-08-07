import React from 'react';

// The SVG icon for the SearchInput component.
export const SearchInputIcon = (props) => (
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
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

// A SearchInput component with an integrated search icon.
// It accepts a 'content' prop with a 'placeholder' field.
export const SearchInput = ({ content }) => {
    return (
        <div className="relative w-full h-full">
            <input
                type="search"
                className="border border-gray-300 rounded-full pl-10 pr-4 py-2 w-full h-full text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder={content.placeholder}
                readOnly={true}
            />
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderSearchInput = {
    category: 'Form',
    name: "Search Input",
    icon: SearchInputIcon,
    default: {
        size: { width: 300, height: 44 },
        content: {
            placeholder: "Search..."
        }
    },
    component: SearchInput
};
