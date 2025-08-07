import React, { useMemo } from 'react';

// The SVG icon for the Navbar component.
export const NavbarIcon = (props) => (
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
        <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="9" y1="16" x2="15" y2="16" />
    </svg>
);

// A Navbar component for website navigation.
// It accepts a 'content' prop with 'logo' and a JSON string for 'links'.
export const Navbar = ({ content }) => {
    // Parse the JSON string for links to get the array of strings.
    const links = useMemo(() => {
        try {
            const parsedLinks = JSON.parse(content.links);
            return Array.isArray(parsedLinks) ? parsedLinks : [];
        } catch (e) {
            console.error("Invalid JSON for navbar links content:", e);
            return [];
        }
    }, [content.links]);

    return (
        <nav className="bg-gray-800 text-white p-4 flex items-center justify-between w-full h-full rounded-md shadow-md">
            <div className="font-bold text-lg">{content.logo}</div>
            <div className="space-x-4">
                {links.length > 0 ? (
                    links.map((link, index) => (
                        <a key={index} href="#" className="hover:text-blue-300 transition-colors duration-200">
                            {link.trim()}
                        </a>
                    ))
                ) : (
                    <span className="text-gray-500">No links to display.</span>
                )}
            </div>
        </nav>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderNavbar = {
    category: 'Navigation',
    name: "Navbar",
    icon: NavbarIcon,
    default: {
        size: { width: 900, height: 60 },
        content: {
            logo: "My App",
            links: JSON.stringify([
                "Home",
                "About",
                "Services",
                "Contact"
            ], null, 2),
        },
    },
    component: Navbar
};
