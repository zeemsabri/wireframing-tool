import React from 'react';

// The SVG icon for the FileUpload component.
export const FileUploadIcon = (props) => (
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
        <path d='M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4' />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
);

// A FileUpload component with a styled button.
// It accepts a 'content' prop with a 'labelText' field.
export const FileUpload = ({ content }) => {
    return (
        <div className="flex items-center space-x-2 w-full h-full p-2">
            <input type="file" className="hidden" id="file-upload-input" disabled={true} />
            <label
                htmlFor="file-upload-input"
                className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md shadow-sm hover:bg-blue-700 transition-colors duration-200"
            >
                {content.labelText}
            </label>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderFileUpload = {
    category: 'Form',
    name: "File Upload",
    icon: FileUploadIcon,
    default: {
        size: { width: 200, height: 50 },
        content: {
            labelText: "Upload File"
        }
    },
    component: FileUpload
};
