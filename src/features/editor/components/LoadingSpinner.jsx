import React from 'react';

// The SVG icon for the LoadingSpinner component.
export const LoadingSpinnerIcon = (props) => (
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
        <path d="M12 2v4M12 18v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M2 12h4M18 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
);

// A LoadingSpinner component for indicating a loading state.
export const LoadingSpinner = () => {
    return (
        <div className="w-full h-full flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderLoadingSpinner = {
    category: 'Feedback',
    name: "Loading Spinner",
    icon: LoadingSpinnerIcon,
    default: {
        size: { width: 50, height: 50 },
        content: {}
    },
    component: LoadingSpinner
};
