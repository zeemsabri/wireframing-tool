import React from 'react';

// The SVG icon for the Image component.
export const ImageIcon = (props) => (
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
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
    </svg>
);

// An Image component for displaying an image with a fallback.
// It accepts a 'content' prop with 'src' and 'alt' fields.
export const Image = ({ content }) => {
    return (
        <div className="flex items-center justify-center h-full w-full p-4 border-2 border-dashed border-slate-400 bg-slate-100 rounded-lg text-slate-500 font-sans text-sm">
            <img
                src={content.src}
                alt={content.alt}
                className="object-cover w-full h-full rounded-md"
                // onError event to handle broken image links
                onError={(e) => {
                    e.target.onerror = null; // prevents infinite loop
                    e.target.src = 'https://placehold.co/300x200/e2e8f0/64748b?text=Image';
                }}
            />
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderImage = {
    category: 'Media',
    name: "Image",
    icon: ImageIcon,
    default: {
        size: { width: 300, height: 200 },
        content: {
            src: 'https://placehold.co/300x200/e2e8f0/64748b?text=Image',
            alt: "Placeholder Image"
        }
    },
    component: Image
};
