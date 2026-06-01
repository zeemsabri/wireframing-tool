import React, { useMemo } from 'react';

// The SVG icon for the SimpleHeader component.
export const SimpleHeaderIcon = (props) => (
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
        <line x1="16" y1="16" x2="16" y2="16" />
    </svg>
);

// A SimpleHeader component with a logo and navigation links.
// It accepts a 'content' prop with 'logoText' and a JSON string for 'navLinks'.
export const SimpleHeader = ({ content }) => {
    // Parse the JSON string for nav links to get the array of strings.
    const navLinks = useMemo(() => {
        try {
            const parsedLinks = JSON.parse(content.navLinks);
            return Array.isArray(parsedLinks) ? parsedLinks : [];
        } catch (e) {
            console.error("Invalid JSON for navigation links content:", e);
            return [];
        }
    }, [content.navLinks]);

    return (
        <header className="w-full h-full bg-white shadow-sm p-4 flex items-center justify-between">
            <div className="text-xl font-bold text-gray-800">{content.logoText}</div>
            <nav>
                <ul className="flex space-x-6">
                    {navLinks.length > 0 ? (
                        navLinks.map((link, index) => (
                            <li key={index}>
                                <a href="#" className="text-gray-600 hover:text-blue-500 transition-colors duration-200">
                                    {link.trim()}
                                </a>
                            </li>
                        ))
                    ) : (
                        <li className="text-gray-400">No links to display.</li>
                    )}
                </ul>
            </nav>
        </header>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderSimpleHeader = {
    category: 'Layout',
    name: "Simple Header",
    icon: SimpleHeaderIcon,
    default: {
        size: { width: 900, height: 60 },
        content: {
            logoText: "My Brand",
            navLinks: JSON.stringify([
                "Home",
                "Features",
                "Pricing"
            ], null, 2),
        },
    },
    component: SimpleHeader
};
