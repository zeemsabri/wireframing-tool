import React, { useMemo } from 'react';

// The SVG icon for the List component.
export const ListIcon = (props) => (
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
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3" y2="6" />
        <line x1="3" y1="12" x2="3" y2="12" />
        <line x1="3" y1="18" x2="3" y2="18" />
    </svg>
);

// A list component for displaying an unordered list.
// It accepts a 'content' prop with a JSON string for 'listItems'.
export const List = ({ content }) => {
    // Parse the JSON string for list items to get the array of strings.
    const listItems = useMemo(() => {
        try {
            const parsedItems = JSON.parse(content.listItems);
            return Array.isArray(parsedItems) ? parsedItems : [];
        } catch (e) {
            console.error("Invalid JSON for list items content:", e);
            return [];
        }
    }, [content.listItems]);

    return (
        <ul className="list-disc list-inside p-4 w-full h-full overflow-auto bg-white rounded-md border border-gray-200 shadow-sm">
            {listItems.length > 0 ? (
                listItems.map((item, index) => (
                    <li key={index} className="text-gray-700 text-sm py-1">
                        {item}
                    </li>
                ))
            ) : (
                <li className="text-gray-400 text-sm">
                    No list items to display. Edit the 'listItems' property to add some.
                </li>
            )}
        </ul>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderList = {
    category: 'Typography',
    name: "List",
    icon: ListIcon,
    default: {
        size: { width: 300, height: 200 },
        content: {
            listItems: JSON.stringify([
                "Item one for the list.",
                "Item two is another example.",
                "And here is the third item."
            ], null, 2),
        },
    },
    component: List
};
