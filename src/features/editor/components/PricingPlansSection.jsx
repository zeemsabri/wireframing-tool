import React, { useMemo } from 'react';

// The SVG icon for the PricingPlansSection component.
export const PricingPlansSectionIcon = (props) => (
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
        <path d="M12 21V3" />
    </svg>
);

// A PricingPlansSection component that displays a responsive grid of pricing cards.
// It accepts a 'content' prop with 'sectionTitle' and a JSON string for 'plans'.
export const PricingPlansSection = ({ content }) => {
    // Parse the JSON string for plans to get the array of plan objects.
    const plans = useMemo(() => {
        try {
            const parsedPlans = JSON.parse(content.plans);
            return Array.isArray(parsedPlans) ? parsedPlans : [];
        } catch (e) {
            console.error("Invalid JSON for pricing plans content:", e);
            return [];
        }
    }, [content.plans]);

    return (
        <section className="w-full h-full p-8 bg-gray-50 flex flex-col items-center space-y-8 overflow-y-auto">
            <h2 className="text-3xl font-bold text-gray-800">{content.sectionTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                {plans.length > 0 ? (
                    plans.map((plan, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center space-y-4">
                            <h3 className="text-xl font-bold text-gray-800">{plan.planName}</h3>
                            <div className="flex items-baseline my-2">
                                <span className="text-4xl font-extrabold text-blue-600">{plan.price}</span>
                                <span className="text-gray-500 ml-1">{plan.frequency}</span>
                            </div>
                            <ul className="space-y-2 text-gray-700 flex-grow text-left w-full">
                                {(plan.features || []).map((feature, featureIndex) => (
                                    <li key={featureIndex} className="text-sm flex items-center">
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
                                ))}
                            </ul>
                            <button className="mt-6 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 w-full font-semibold">
                                {plan.buttonText}
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="md:col-span-3 text-center text-gray-400">
                        No pricing plans to display. Edit the 'plans' property to add some.
                    </div>
                )}
            </div>
        </section>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderPricingPlansSection = {
    category: 'Content',
    name: "Pricing Plans Section",
    icon: PricingPlansSectionIcon,
    default: {
        size: { width: 900, height: 600 },
        content: {
            sectionTitle: "Pricing Plans",
            plans: JSON.stringify([
                {
                    planName: "Basic",
                    price: "$10",
                    frequency: "/mo",
                    features: ["5 GB storage", "10 users", "Basic support"],
                    buttonText: "Start Free Trial"
                },
                {
                    planName: "Pro",
                    price: "$30",
                    frequency: "/mo",
                    features: ["25 GB storage", "Unlimited users", "Priority support", "Custom analytics"],
                    buttonText: "Buy Now"
                },
                {
                    planName: "Enterprise",
                    price: "$99",
                    frequency: "/mo",
                    features: ["100 GB storage", "Unlimited users", "24/7 support", "Dedicated account manager"],
                    buttonText: "Contact Us"
                }
            ], null, 2),
        },
    },
    component: PricingPlansSection
};
