import React from 'react';

// The SVG icon for the SocialLinks component.
export const SocialLinksIcon = (props) => (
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
        <path d='M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' />
    </svg>
);

// A SocialLinks component with icons for social media profiles.
// It accepts a 'content' prop with links for Facebook, Twitter, and LinkedIn.
export const SocialLinks = ({ content }) => {
    return (
        <div className="flex space-x-4 w-full h-full items-center justify-center">
            <a href={content.facebookLink} className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.243-1.333 1.542-1.333h2.458v-4h-3.5c-4 0-5 3.104-5 5v2.667z" />
                </svg>
            </a>
            <a href={content.twitterLink} className="text-gray-600 hover:text-blue-400 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.407 0-6.17 2.763-6.17 6.17 0 .485.055.958.162 1.404-5.13-.259-9.664-2.728-12.708-6.472-.53.91-.837 1.972-.837 3.1.0 2.132 1.085 4.004 2.726 5.107-.996-.032-1.93-.305-2.75-.714v.077c0 2.99 2.13 5.47 4.943 6.046-.51.137-1.045.21-1.59.21-.387.0-.0-.0-.0-.0 2.793 4.36 8.62 7.502 16.297 7.502 19.553.0 32.075-16.229 32.075-30.347.0-.464-.015-.92-.048-1.373 1.32-.952 2.47-2.14 3.38-3.485z" />
                </svg>
            </a>
            <a href={content.linkedinLink} className="text-gray-600 hover:text-blue-700 transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.381 1.11-2.5 2.48-2.5s2.48 1.119 2.48 2.5zm.02 6.5h-5s.002 14 0 14h5v-14zM12 9.5c-1.285 0-2.563.477-3.57 1.484l-2.93 2.93c-.997.997-1.48 2.274-1.48 3.57v.002c0 1.285.477 2.563 1.484 3.57l2.93 2.93c.997.997 2.274 1.48 3.57 1.48h.002c1.285 0 2.563-.477 3.57-1.484l2.93-2.93c.997-.997 1.48-2.274 1.48-3.57v-.002c0-1.285-.477-2.563-1.484-3.57l-2.93-2.93c-.997-.997-2.274-1.48-3.57-1.48z" />
                </svg>
            </a>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderSocialLinks = {
    category: 'Actions',
    name: "Social Links",
    icon: SocialLinksIcon,
    default: {
        size: { width: 200, height: 40 },
        content: {
            facebookLink: "#",
            twitterLink: "#",
            linkedinLink: "#"
        }
    },
    component: SocialLinks
};
