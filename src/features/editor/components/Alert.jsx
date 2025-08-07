import React from 'react';

// An Alert component for displaying various types of messages.
// It accepts a 'content' prop with 'message' and 'type' fields.
export const Alert = ({ content }) => {
    const alertClasses = {
        info: 'bg-blue-100 border-blue-400 text-blue-800',
        warning: 'bg-yellow-100 border-yellow-400 text-yellow-800',
        error: 'bg-red-100 border-red-400 text-red-800',
        success: 'bg-green-100 border-green-400 text-green-800',
    };

    const type = content?.type || 'info';

    const getIconPaths = () => {
        switch (type) {
            case 'info':
                return (
                    <>
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </>
                );
            case 'warning':
                return (
                    <>
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                    </>
                );
            case 'error':
                return (
                    <>
                        <circle cx="12" cy="12" r="10" />
                        <line x1="15" y1="9" x2="9" y2="15" />
                        <line x1="9" y1="9" x2="15" y2="15" />
                    </>
                );
            case 'success':
                return (
                    <>
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-8.15" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                    </>
                );
            default:
                return (
                    <>
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </>
                );
        }
    };

    return (
        <div className={`w-full h-full p-4 rounded-md flex items-center border ${alertClasses[type]}`}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-3 flex-shrink-0"
            >
                {getIconPaths()}
            </svg>
            <span className="text-sm">{content.message}</span>
        </div>
    );
};

// The SVG icon for the Alert component, now a proper React component.
export const AlertIcon = (props) => (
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
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
);


export const renderAlert = {
    category: 'Feedback',
    name: "Alert",
    icon: AlertIcon,
    default: {
        size: { width: 350, height: 80 },
        content: { type: "info", message: "This is an alert message!" }
    },
    component: Alert
}