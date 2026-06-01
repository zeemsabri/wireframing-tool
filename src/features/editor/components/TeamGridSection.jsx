import React, { useMemo } from 'react';

// The SVG icon for the TeamGridSection component.
export const TeamGridSectionIcon = (props) => (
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
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="10" y1="3" x2="10" y2="21" />
    </svg>
);

// A TeamGridSection component that displays a grid of team members.
// It accepts a 'content' prop with a 'sectionTitle' and a JSON string for 'teamMembers'.
export const TeamGridSection = ({ content }) => {
    // Parse the JSON string for team members to get the array of objects.
    const teamMembers = useMemo(() => {
        try {
            const parsedMembers = JSON.parse(content.teamMembers);
            return Array.isArray(parsedMembers) ? parsedMembers : [];
        } catch (e) {
            console.error("Invalid JSON for team members content:", e);
            return [];
        }
    }, [content.teamMembers]);

    return (
        <section className="w-full h-full p-8 bg-gray-100 flex flex-col items-center space-y-8 overflow-y-auto">
            <h2 className="text-3xl font-bold text-gray-800">{content.sectionTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                {teamMembers.length > 0 ? (
                    teamMembers.map((member, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center space-y-3">
                            <img
                                src={member.memberImage}
                                alt={member.memberName}
                                className="w-24 h-24 rounded-full object-cover"
                                onError={(e) => {
                                    e.target.onerror = null; // prevents infinite loop
                                    e.target.src = 'https://placehold.co/96x96/cccccc/333333?text=TM';
                                }}
                            />
                            <h3 className="font-semibold text-lg text-gray-900">{member.memberName}</h3>
                            <p className="text-sm text-blue-600">{member.memberTitle}</p>
                        </div>
                    ))
                ) : (
                    <div className="sm:col-span-2 lg:col-span-3 text-center text-gray-400">
                        No team members to display. Edit the 'teamMembers' property to add some.
                    </div>
                )}
            </div>
        </section>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderTeamGridSection = {
    category: 'Content',
    name: "Team Grid Section",
    icon: TeamGridSectionIcon,
    default: {
        size: { width: 900, height: 600 },
        content: {
            sectionTitle: "Meet Our Team",
            teamMembers: JSON.stringify([
                {
                    memberName: "Alice Johnson",
                    memberTitle: "CEO",
                    memberImage: "https://placehold.co/96x96/a1a1a1/ffffff?text=AJ"
                },
                {
                    memberName: "Bob Williams",
                    memberTitle: "CTO",
                    memberImage: "https://placehold.co/96x96/a1a1a1/ffffff?text=BW"
                },
                {
                    memberName: "Charlie Brown",
                    memberTitle: "Lead Designer",
                    memberImage: "https://placehold.co/96x96/a1a1a1/ffffff?text=CB"
                },
            ], null, 2),
        },
    },
    component: TeamGridSection
};
