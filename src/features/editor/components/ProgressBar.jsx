import React from 'react';

// The SVG icon for the ProgressBar component.
export const ProgressBarIcon = (props) => (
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
        <rect x="3" y="11" width="18" height="2" rx="1" />
        <rect x="3" y="11" width="12" height="2" rx="1" fill="currentColor" />
    </svg>
);

// A ProgressBar component for displaying progress percentage.
// It accepts a 'content' prop with 'progressPercentage' field.
export const ProgressBar = ({ content }) => {
    const percentage = content.progressPercentage || 0;
    return (
        <div className="w-full h-full bg-gray-200 rounded-full overflow-hidden">
            <div
                className="bg-blue-500 h-full rounded-full transition-all duration-300 ease-in-out"
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderProgressBar = {
    category: 'Feedback',
    name: "Progress Bar",
    icon: ProgressBarIcon,
    default: {
        size: { width: 300, height: 20 },
        content: {
            progressPercentage: "75"
        }
    },
    component: ProgressBar
};
