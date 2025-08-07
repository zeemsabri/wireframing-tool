import React, { useMemo } from 'react';

// The SVG icon for the FeatureListComponent.
export const FeatureListIcon = (props) => (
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
        <path d="M9 12l2 2 4-4" />
    </svg>
);

// A FeatureList component for displaying a list of features.
// It accepts a 'content' prop with a 'listTitle' and 'features' field.
export const FeatureList = ({ content }) => {
    // Parse the JSON string for features to get the array of strings.
    const features = useMemo(() => {
        try {
            const parsedFeatures = JSON.parse(content.features);
            return Array.isArray(parsedFeatures) ? parsedFeatures : [];
        } catch (e) {
            console.error("Invalid JSON for features content:", e);
            return [];
        }
    }, [content.features]);

    return (
        <div className="w-full h-full p-6 bg-white rounded-lg shadow-md flex flex-col space-y-4">
            <h2 className="text-xl font-bold text-gray-800 mb-2">{content.listTitle}</h2>
            <ul className="list-disc list-inside space-y-2 pl-5">
                {features.length > 0 ? (
                    features.map((feature, index) => (
                        <li key={index} className="text-gray-700 text-sm">
                            {feature}
                        </li>
                    ))
                ) : (
                    <li className="text-gray-400 text-sm">
                        No features to display. Edit the 'features' property to add some.
                    </li>
                )}
            </ul>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderFeatureList = {
    category: 'Content',
    name: "Feature List",
    icon: FeatureListIcon,
    default: {
        size: { width: 400, height: 250 },
        content: {
            listTitle: "Key Features",
            features: JSON.stringify([
                "Feature number one with a descriptive text.",
                "Another great feature that you should know about.",
                "The last feature to complete the list."
            ], null, 2),
        },
    },
    component: FeatureList
};
