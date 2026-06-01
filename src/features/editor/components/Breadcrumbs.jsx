import React from 'react';

// The SVG icon for the Breadcrumbs component.
export const BreadcrumbsIcon = (props) => (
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
        <polyline points="9 18 15 12 9 6" />
        <line x1="15" y1="12" x2="21" y2="12" />
    </svg>
);

// A Breadcrumbs component that displays a navigation path.
// It accepts a 'content' prop with a 'path' string.
export const Breadcrumbs = ({ content }) => {
    const pathItems = (content.path || '').split('/').map(link => link.trim());

    return (
        <nav className="flex w-full h-full items-center text-sm text-gray-500 p-4">
            <ol className="flex space-x-2">
                {pathItems.map((link, index) => (
                    <li key={index} className="flex items-center">
                        {index > 0 && (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="mx-2 text-gray-400"
                            >
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        )}
                        <a href="#" className="hover:text-gray-700 transition-colors duration-200">
                            {link}
                        </a>
                    </li>
                ))}
            </ol>
        </nav>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderBreadcrumbs = {
    category: 'Navigation',
    name: "Breadcrumbs",
    icon: BreadcrumbsIcon,
    default: {
        size: { width: 400, height: 40 },
        content: {
            path: "Home / Category / Subcategory / Current Page"
        }
    },
    component: Breadcrumbs
};
