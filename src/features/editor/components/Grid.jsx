import React from 'react';

// The SVG icon for the Grid component, representing a grid with four cells.
export const GridIcon = (props) => (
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

// A flexible grid layout component that dynamically renders columns.
// It accepts a 'content' prop with a 'columns' field to define the layout.
export const Grid = ({ content }) => {
    // Parse the number of columns from the content prop, defaulting to 2.
    const columnCount = parseInt(content.columns) || 2;
    // The grid-cols-{n} class is dynamic based on the columnCount.
    return (
        <div className={`w-full h-full p-4 bg-gray-100 border-2 border-dashed border-gray-400 rounded-md grid grid-cols-${columnCount} gap-4 place-items-center`}>
            {[...Array(columnCount)].map((_, colIndex) => (
                <div key={colIndex} className="bg-white w-full h-full p-4 border border-dashed border-gray-300 rounded flex items-center justify-center text-gray-500 text-sm shadow-sm">
                    {`Col ${colIndex + 1}`}
                </div>
            ))}
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderGrid = {
    category: 'Layout',
    name: "Grid",
    icon: GridIcon,
    default: {
        size: { width: 450, height: 250 },
        content: {
            columns: "2"
        }
    },
    component: Grid
};
