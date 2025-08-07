import React, { useState, useMemo } from 'react';

// The SVG icon for the Tabs component.
export const TabsIcon = (props) => (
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
        <line x1="3" y1="8" x2="21" y2="8" />
        <line x1="8" y1="3" x2="8" y2="8" />
        <line x1="16" y1="3" x2="16" y2="8" />
    </svg>
);

// A Tabs component for displaying content in a tabbed interface.
// It accepts a 'content' prop with a JSON string for 'tabs'.
export const Tabs = ({ content }) => {
    const [activeTab, setActiveTab] = useState(0);

    // Parse the JSON string for tabs to get the array of objects.
    const tabs = useMemo(() => {
        try {
            const parsedTabs = JSON.parse(content.tabs);
            return Array.isArray(parsedTabs) ? parsedTabs : [];
        } catch (e) {
            console.error("Invalid JSON for tabs content:", e);
            return [];
        }
    }, [content.tabs]);

    return (
        <div className="w-full h-full flex flex-col bg-white border border-gray-300 rounded-md overflow-hidden">
            <div className="flex border-b border-gray-200">
                {tabs.length > 0 ? (
                    tabs.map((tab, index) => (
                        <button
                            key={index}
                            className={`px-4 py-2 text-sm font-medium ${activeTab === index ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
                            onClick={() => setActiveTab(index)}
                        >
                            {tab.title}
                        </button>
                    ))
                ) : (
                    <div className="p-4 text-gray-400">No tabs to display.</div>
                )}
            </div>
            <div className="p-4 flex-grow text-gray-700 text-sm">
                {tabs[activeTab]?.content || ''}
            </div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderTabs = {
    category: 'Layout',
    name: "Tabs",
    icon: TabsIcon,
    default: {
        size: { width: 500, height: 300 },
        content: {
            tabs: JSON.stringify([
                { title: "Tab 1", content: "This is the content for tab one." },
                { title: "Tab 2", content: "This is the content for tab two." },
                { title: "Tab 3", content: "This is the content for tab three." }
            ], null, 2),
        },
    },
    component: Tabs
};
