import React from 'react';

// A simple container component with a dashed border for visual separation.
// It accepts a 'content' prop with a 'text' field to display.
export const Container = ({ content }) => {
    return (
        <div className="w-full h-full p-4 bg-slate-100 border-2 border-dashed border-slate-400 rounded-lg flex items-center justify-center text-slate-500 font-sans text-sm">
            {content.text}
        </div>
    );
};

export const ContainerIcon = (props) => (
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
    </svg>
);

export const renderContainer = {
    category: 'Layout',
    name: "Container",
    icon: ContainerIcon,
    default: {
        size: { width: 400, height: 200 },
        content: { text: "Container" }
    },
    component: Container
}