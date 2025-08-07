import React from 'react';

// The SVG icon for the MapComponent.
export const MapIcon = (props) => (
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
        <polygon points="1 6 1 22 10 16 10 2 1 6" />
        <polygon points="10 2 10 16 23 22 23 6 10 2" />
    </svg>
);

// A Map component that embeds a Google Maps iframe.
// It accepts a 'content' prop with 'embedSrc' and 'mapTitle' fields.
export const Map = ({ content }) => {
    return (
        <div className="w-full h-full flex flex-col p-4 bg-gray-50 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">{content.mapTitle}</h3>
            <iframe
                className="w-full h-full border-0 rounded-md flex-grow"
                loading="lazy"
                allowFullScreen={true}
                referrerPolicy="no-referrer-when-downgrade"
                src={content.embedSrc}
                title="Map Embed"
            ></iframe>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderMap = {
    category: 'Media',
    name: "Map",
    icon: MapIcon,
    default: {
        size: { width: 500, height: 400 },
        content: {
            mapTitle: "Our Location",
            embedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.2505531060935!2d144.9631626153184!3d-37.81421717975191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218d6e30!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1677024350990!5m2!1sen!2sus"
        }
    },
    component: Map
};
