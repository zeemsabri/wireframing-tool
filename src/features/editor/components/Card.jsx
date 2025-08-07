import React from 'react';

// The SVG icon for the Card component.
export const CardIcon = (props) => (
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
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="12" y1="16" x2="12" y2="21" />
    </svg>
);

// A Card component with an image and text content.
// It accepts a 'content' prop with 'title', 'text', and 'imageUrl' fields.
export const Card = ({ content }) => {
    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col w-full h-full">
            <img
                src={content.imageUrl}
                alt={content.title}
                className="w-full h-1/2 object-cover"
                // onError event to handle broken image links
                onError={(e) => {
                    e.target.onerror = null; // prevents infinite loop
                    e.target.src = 'https://placehold.co/250x150/e2e8f0/64748b?text=Card+Image';
                }}
            />
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{content.title}</h3>
                <p className="text-sm text-gray-600">{content.text}</p>
            </div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderCard = {
    category: 'Content',
    name: "Card",
    icon: CardIcon,
    default: {
        size: { width: 300, height: 400 },
        content: {
            title: "Card Title",
            text: "This is a brief description for the card content. It provides a quick summary of the information.",
            imageUrl: 'https://placehold.co/400x250/e2e8f0/64748b?text=Card+Image'
        }
    },
    component: Card
};
