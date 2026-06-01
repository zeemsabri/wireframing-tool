import React from 'react';

// The SVG icon for the Section component.
export const SectionIcon = (props) => (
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
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="3" x2="9" y2="21" />
    </svg>
);

// A section component designed for a header and description.
// It accepts a 'content' prop with 'title' and 'description' fields.
export const Section = ({ content }) => {
    return (
        <section className="w-full h-80 p-8 bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center text-center space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">
                {content.title}
            </h2>
            <p className="text-gray-600">
                {content.description}
            </p>
        </section>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderSection = {
    category: 'Layout',
    name: "Section",
    icon: SectionIcon,
    default: {
        size: { width: 600, height: 400 },
        content: {
            title: "Section Title",
            description: "This is a description for the section. It can be a brief summary of the content within this section."
        }
    },
    component: Section
};
