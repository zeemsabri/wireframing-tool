import React from 'react';

// A helper function to create an SVG icon.
const createSvg = (props, ...children) => (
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
        {children}
    </svg>
);

// The SVG icon for the EmptyState component.
export const EmptyStateIcon = createSvg({},
    React.createElement('path', { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
    React.createElement('polyline', { points: "14 2 14 8 20 8" }),
    React.createElement('line', { x1: "16", y1: "13", x2: "8", y2: "13" }),
    React.createElement('line', { x1: "16", y1: "17", x2: "8", y2: "17" }),
    React.createElement('line', { x1: "10", y1: "9", x2: "10", y2: "9" })
);

// An EmptyState component for displaying a message when there is no content.
// It accepts a 'content' prop with 'message' and 'iconSvg' fields.
export const EmptyState = ({ content }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gray-50 text-gray-500 rounded-md border border-dashed border-gray-300 text-center space-y-3">
            <div dangerouslySetInnerHTML={{ __html: content.iconSvg }} className="text-gray-400 w-12 h-12" />
            <p className="text-sm">{content.message}</p>
        </div>
    );
};
