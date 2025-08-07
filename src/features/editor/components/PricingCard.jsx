import React, { useMemo } from 'react';

// The SVG icon for the PricingCardComponent.
export const PricingCardIcon = (props) => (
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
        <path d="M16 21V3H8v18M8 8h8" />
    </svg>
);

// A PricingCard component for displaying a pricing plan.
// It accepts a 'content' prop with 'planName', 'price', 'frequency', and a JSON string for 'features'.
export const PricingCard = ({ content }) => {
    // Parse the JSON string for features to get the array of strings.
    const features = useMemo(() => {
        try {
            const parsedFeatures = JSON.parse(content.features);
            return Array.isArray(parsedFeatures) ? parsedFeatures : [];
        } catch (e) {
            console.error("Invalid JSON for pricing card features content:", e);
            return [];
        }
    }, [content.features]);

    return (
        <div className="w-full h-full bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center space-y-4">
            <h3 className="text-xl font-bold text-gray-800">{content.planName}</h3>
            <div className="flex items-baseline my-2">
                <span className="text-4xl font-extrabold text-blue-600">{content.price}</span>
                <span className="text-gray-500 ml-1">{content.frequency}</span>
            </div>
            <ul className="space-y-2 text-gray-700 flex-grow text-left w-full">
                {features.length > 0 ? (
                    features.map((feature, index) => (
                        <li key={index} className="text-sm flex items-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-green-500 mr-2 flex-shrink-0"
                            >
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span className="truncate">{feature}</span>
                        </li>
                    ))
                ) : (
                    <li className="text-gray-400 text-sm">No features to display.</li>
                )}
            </ul>
            <button className="mt-6 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 w-full font-semibold">
                {content.buttonText}
            </button>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderPricingCard = {
    category: 'Display',
    name: "Pricing Card",
    icon: PricingCardIcon,
    default: {
        size: { width: 300, height: 450 },
        content: {
            planName: "Basic Plan",
            price: "$10",
            frequency: "/mo",
            features: JSON.stringify([
                "5 GB of storage",
                "10 users included",
                "24/7 support",
                "Custom domain"
            ], null, 2),
            buttonText: "Choose Plan"
        }
    },
    component: PricingCard
};
