import React from 'react';

// The SVG icon for the TeamMember component.
export const TeamMemberIcon = (props) => (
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
        <circle cx="12" cy="10" r="3" />
        <path d='M17.94 17.5a7 7 0 00-11.88 0' />
    </svg>
);

// A TeamMember component for displaying an individual team member's details.
// It accepts a 'content' prop with 'memberName', 'memberTitle', 'memberBio', and 'memberImage' fields.
export const TeamMember = ({ content }) => {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-lg text-center">
            <div className="w-24 h-24 rounded-full bg-gray-200 mb-4 flex items-center justify-center overflow-hidden">
                <img
                    src={content.memberImage}
                    alt={content.memberName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.target.onerror = null; // prevents infinite loop
                        e.target.src = 'https://placehold.co/96x96/aabbcc/ffffff?text=JS';
                    }}
                />
            </div>
            <h3 className="font-semibold text-lg text-gray-900 mb-1">{content.memberName}</h3>
            <p className="text-sm text-blue-600 mb-2">{content.memberTitle}</p>
            <p className="text-xs text-gray-600 leading-relaxed">{content.memberBio}</p>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderTeamMember = {
    category: 'Content',
    name: "Team Member",
    icon: TeamMemberIcon,
    default: {
        size: { width: 250, height: 350 },
        content: {
            memberName: "John Smith",
            memberTitle: "Software Engineer",
            memberBio: "John is a passionate software engineer with over 5 years of experience in web development.",
            memberImage: "https://placehold.co/96x96/aabbcc/ffffff?text=JS"
        }
    },
    component: TeamMember
};
