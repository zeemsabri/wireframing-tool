import React, { useState, useMemo } from 'react';

// The SVG icon for the Accordion component.
export const AccordionIcon = (props) => (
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
        <line x1="3" y1="8" x2="21" y2="8" />
        <line x1="3" y1="16" x2="21" y2="16" />
    </svg>
);

// An Accordion component that shows or hides content for multiple items.
// It accepts a 'content' prop which contains a 'title' for the main accordion
// and a 'content' field which is a JSON string of accordion items.
export const Accordion = ({ content }) => {
    // State to manage which accordion item is currently open.
    const [openIndex, setOpenIndex] = useState(null);

    // Parse the JSON string from the content prop to get the array of items.
    // Use useMemo to prevent re-parsing on every render.
    const items = useMemo(() => {
        try {
            const parsedContent = JSON.parse(content.accordionContent);
            return Array.isArray(parsedContent) ? parsedContent : [];
        } catch (e) {
            console.error("Invalid JSON for accordion content:", e);
            return [];
        }
    }, [content.accordionContent]);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    if (items.length === 0) {
        return (
            <div className="w-full h-full p-4 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center text-gray-400 text-sm">
                No items to display. Edit the 'accordionContent' property to add items.
            </div>
        );
    }

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto border border-gray-200 rounded-md">
            {items.map((item, index) => (
                <div key={index} className="border-b border-gray-200 last:border-b-0">
                    <div
                        className="flex items-center justify-between p-4 cursor-pointer bg-white hover:bg-gray-50 transition-colors"
                        onClick={() => toggleAccordion(index)}
                    >
                        <span className="font-semibold text-gray-800">{item.title}</span>
                        <svg
                            className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                    {openIndex === index && (
                        <div className="p-4 bg-gray-50 text-sm text-gray-600 transition-all duration-300">
                            {item.content}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderAccordion = {
    category: 'Layout',
    name: "Accordion",
    icon: AccordionIcon,
    default: {
        size: { width: 350, height: 250 },
        content: {
            accordionTitle: "Accordion",
            accordionContent: JSON.stringify([
                { title: "Item One", content: "This is the content for the first item." },
                { title: "Item Two", content: "This is the content for the second item." },
                { title: "Item Three", content: "This is the content for the third item." },
            ], null, 2),
        },
    },
    component: Accordion
}
