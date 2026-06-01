import React, { useMemo } from 'react';

// The SVG icon for the SimpleFooter component.
export const SimpleFooterIcon = (props) => (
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
        <rect x="3" y="16" width="18" height="5" rx="1" />
        <path d="M3 16V5a2 2 0 012-2h14a2 2 0 012 2v11" />
    </svg>
);

// A SimpleFooter component with copyright information and links.
// It accepts a 'content' prop with 'copyright' and a JSON string for 'links'.
export const SimpleFooter = ({ content }) => {
    // Parse the JSON string for links to get the array of strings.
    const links = useMemo(() => {
        try {
            const parsedLinks = JSON.parse(content.links);
            return Array.isArray(parsedLinks) ? parsedLinks : [];
        } catch (e) {
            console.error("Invalid JSON for footer links content:", e);
            return [];
        }
    }, [content.links]);

    return (
        <footer className="w-full h-full bg-gray-800 text-gray-400 p-4 flex flex-col items-center justify-center text-sm space-y-2">
            <p>{content.copyright}</p>
            <div className="space-x-4">
                {links.length > 0 ? (
                    links.map((link, index) => (
                        <a key={index} href="#" className="hover:text-white transition-colors duration-200">
                            {link.trim()}
                        </a>
                    ))
                ) : (
                    <span className="text-gray-500">No links to display.</span>
                )}
            </div>
        </footer>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderSimpleFooter = {
    category: 'Layout',
    name: "Simple Footer",
    icon: SimpleFooterIcon,
    default: {
        size: { width: 900, height: 100 },
        content: {
            copyright: "© 2023 My Website. All rights reserved.",
            links: JSON.stringify([
                "About",
                "Services",
                "Contact"
            ], null, 2),
        },
    },
    component: SimpleFooter
};
