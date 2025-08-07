import React from 'react';

// The SVG icon for the Badge component.
export const BadgeIcon = (props) => (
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
        <circle cx="12" cy="12" r="3" />
        <path d="M17 17l-1-1" />
        <path d="M17 7l-1 1" />
        <path d="M7 7l1 1" />
        <path d="M7 17l1 1" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="M20 12h2" />
        <path d="M2 12h2" />
    </svg>
);

// A Badge component for displaying a small label.
// It accepts a 'content' prop with 'text' and 'color' fields.
export const Badge = ({ content }) => {
    const colorClasses = {
        blue: 'bg-blue-100 text-blue-800',
        gray: 'bg-gray-100 text-gray-800',
        green: 'bg-green-100 text-green-800',
        red: 'bg-red-100 text-red-800',
        yellow: 'bg-yellow-100 text-yellow-800',
    };
    const color = content.color || 'blue';

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium w-full h-full justify-center ${colorClasses[color]}`}>
      {content.text}
    </span>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderBadge = {
    category: 'Display',
    name: "Badge",
    icon: BadgeIcon,
    default: {
        size: { width: 80, height: 28 },
        content: {
            text: "Badge",
            color: "blue"
        }
    },
    component: Badge
};
