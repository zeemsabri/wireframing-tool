import React, { useMemo } from 'react';

// The SVG icon for the GallerySection component.
export const GalleryIcon = (props) => (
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

// An Image Gallery component that displays a collection of images.
// It accepts a 'content' prop with a 'sectionTitle' and 'galleryItems' field.
export const GallerySection = ({ content }) => {
    // Parse the JSON string for gallery items to get the array of objects.
    const galleryItems = useMemo(() => {
        try {
            const parsedItems = JSON.parse(content.galleryItems);
            return Array.isArray(parsedItems) ? parsedItems : [];
        } catch (e) {
            console.error("Invalid JSON for gallery items content:", e);
            return [];
        }
    }, [content.galleryItems]);

    return (
        <div className="w-full h-full p-6 bg-gray-50 rounded-lg shadow-inner flex flex-col items-center overflow-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{content.sectionTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                {galleryItems.length > 0 ? (
                    galleryItems.map((item, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                            <img
                                src={item.imageUrl}
                                alt={item.caption}
                                className="w-full h-32 object-cover"
                                onError={(e) => {
                                    e.target.onerror = null; // prevents infinite loop
                                    e.target.src = 'https://placehold.co/300x200/cccccc/333333?text=Image';
                                }}
                            />
                            <p className="p-3 text-sm text-gray-700 font-medium">{item.caption}</p>
                        </div>
                    ))
                ) : (
                    <div className="sm:col-span-2 lg:col-span-3 text-center text-gray-400">
                        No gallery items to display. Edit the 'galleryItems' property to add some.
                    </div>
                )}
            </div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderGallerySection = {
    category: 'Content',
    name: "Gallery Section",
    icon: GalleryIcon,
    default: {
        size: { width: 900, height: 600 },
        content: {
            sectionTitle: "Image Gallery",
            galleryItems: JSON.stringify([
                {
                    imageUrl: 'https://placehold.co/400x300/a1a1a1/ffffff?text=Image+1',
                    caption: 'Caption for Image 1'
                },
                {
                    imageUrl: 'https://placehold.co/400x300/a1a1a1/ffffff?text=Image+2',
                    caption: 'Caption for Image 2'
                },
                {
                    imageUrl: 'https://placehold.co/400x300/a1a1a1/ffffff?text=Image+3',
                    caption: 'Caption for Image 3'
                },
                {
                    imageUrl: 'https://placehold.co/400x300/a1a1a1/ffffff?text=Image+4',
                    caption: 'Caption for Image 4'
                },
                {
                    imageUrl: 'https://placehold.co/400x300/a1a1a1/ffffff?text=Image+5',
                    caption: 'Caption for Image 5'
                },
                {
                    imageUrl: 'https://placehold.co/400x300/a1a1a1/ffffff?text=Image+6',
                    caption: 'Caption for Image 6'
                },
            ], null, 2),
        },
    },
    component: GallerySection
};
