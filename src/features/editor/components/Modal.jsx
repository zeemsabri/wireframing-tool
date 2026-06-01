import React from 'react';

// The SVG icon for the Modal component.
export const ModalIcon = (props) => (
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
        <line x1="3" y1="16" x2="21" y2="16" />
    </svg>
);

// A Modal component for displaying a dialog box.
// It accepts a 'content' prop with 'title', 'text', 'closeButtonText', and 'saveButtonText' fields.
export const Modal = ({ content }) => {
    return (
        <div className="h-full w-full bg-white border border-gray-300 rounded-lg shadow-lg p-4 flex flex-col">
            <h4 className="font-bold text-slate-800 mb-2 pb-2 border-b-2 border-dashed border-slate-300">{content.title}</h4>
            <p className="text-sm text-slate-600 py-2 flex-grow">{content.text}</p>
            <div className="flex justify-end gap-2 pt-2 border-t-2 border-dashed border-slate-300">
                <div className="px-3 py-1 bg-slate-200 rounded-md text-sm text-slate-700 cursor-pointer hover:bg-slate-300">
                    {content.closeButtonText}
                </div>
                <div className="px-3 py-1 bg-slate-800 text-white rounded-md text-sm cursor-pointer hover:bg-slate-700">
                    {content.saveButtonText}
                </div>
            </div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderModal = {
    category: 'Layout',
    name: "Modal",
    icon: ModalIcon,
    default: {
        size: { width: 400, height: 250 },
        content: {
            title: "Modal Title",
            text: "This is a sample modal message. It can be used to display important information or to gather user input.",
            closeButtonText: "Close",
            saveButtonText: "Save"
        }
    },
    component: Modal
};
