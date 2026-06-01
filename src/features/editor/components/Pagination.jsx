import React from 'react';

// The SVG icon for the Pagination component.
export const PaginationIcon = (props) => (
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
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="12" y1="3" x2="12" y2="21" />
    </svg>
);

// A Pagination component for navigating through pages.
// It accepts a 'content' prop with 'currentPage' and 'totalPages' fields.
export const Pagination = ({ content }) => {
    const { currentPage, totalPages } = content;
    const pages = Array.from({ length: parseInt(totalPages) || 0 }, (_, i) => i + 1);

    return (
        <nav className="flex justify-center items-center space-x-2 w-full h-full p-4">
            <button className="px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200">
                Previous
            </button>
            {pages.map(page => (
                <span
                    key={page}
                    className={`px-3 py-1 rounded-md cursor-pointer transition-colors duration-200 ${
                        page === parseInt(currentPage)
                            ? 'bg-blue-500 text-white font-semibold'
                            : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                    }`}
                >
          {page}
        </span>
            ))}
            <button className="px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200">
                Next
            </button>
        </nav>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderPagination = {
    category: 'Navigation',
    name: "Pagination",
    icon: PaginationIcon,
    default: {
        size: { width: 400, height: 50 },
        content: {
            currentPage: "1",
            totalPages: "5"
        }
    },
    component: Pagination
};
