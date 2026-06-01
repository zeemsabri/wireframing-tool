import React from 'react';

// The SVG icon for the Avatar component.
export const AvatarIcon = (props) => (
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
        <path d='M12 2a10 10 0 100 20 10 10 0 000-20z' />
        <circle cx="12" cy="10" r="3" />
        <path d='M17.94 17.5a7 7 0 00-11.88 0' />
    </svg>
);

// An Avatar component for displaying a user's profile image.
// It accepts a 'content' prop with 'src' and 'altText' fields.
export const Avatar = ({ content }) => {
    return (
        <div className="h-full w-full bg-slate-200 rounded-full overflow-hidden flex items-center justify-center text-slate-400">
            <img
                src={content.src}
                alt={content.altText}
                className="w-full h-full object-cover"
                // onError event to handle broken image links
                onError={(e) => {
                    e.target.onerror = null; // prevents infinite loop
                    e.target.src = 'https://placehold.co/80x80/e2e8f0/64748b?text=AV';
                }}
            />
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderAvatar = {
    category: 'Display',
    name: "Avatar",
    icon: AvatarIcon,
    default: {
        size: { width: 80, height: 80 },
        content: {
            src: 'https://placehold.co/120x120/4f46e5/ffffff?text=User',
            altText: "User Avatar"
        }
    },
    component: Avatar
};
