import React, { useMemo } from 'react';

// The SVG icon for the Table component.
export const TableIcon = (props) => (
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

// A Table component that dynamically renders content from props.
// It accepts a 'content' prop with 'headers' and 'rows' fields.
export const Table = ({ content }) => {
    // Parse the headers and rows from the content prop.
    const headers = useMemo(() => (content.headers || '').split(',').map(h => h.trim()), [content.headers]);
    const rows = useMemo(() => (content.rows || '').split('\n').map(row => row.split(',').map(cell => cell.trim())), [content.rows]);

    return (
        <div className="h-full w-full border border-gray-300 rounded-lg overflow-auto shadow-sm">
            <table className="min-w-full bg-white text-sm">
                <thead className="sticky top-0 bg-gray-50">
                <tr className="border-b border-gray-200">
                    {headers.map((h, index) => (
                        <th key={index} className="py-3 px-4 text-left font-bold text-gray-700">
                            {h}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {rows.length > 0 ? (
                    rows.map((row, i) => (
                        <tr key={i} className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150">
                            {row.map((cell, j) => (
                                <td key={j} className="py-2 px-4 text-gray-600">
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={headers.length} className="text-center text-gray-400 p-4">
                            No data to display. Edit the 'headers' and 'rows' properties to add some.
                        </td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderTable = {
    category: 'Display',
    name: "Table",
    icon: TableIcon,
    default: {
        size: { width: 600, height: 400 },
        content: {
            headers: "Name, Email, Role",
            rows: "John Doe, john.doe@example.com, User\nJane Smith, jane.smith@example.com, Admin\nPeter Jones, peter.jones@example.com, Guest"
        }
    },
    component: Table
};
