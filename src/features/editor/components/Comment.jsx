import React from 'react';

// The SVG icon for the Comment component.
export const CommentIcon = (props) => (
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
        <path d='M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z' />
    </svg>
);

// A Comment component for displaying a single comment.
// It accepts a 'content' prop with 'author', 'date', and 'commentText' fields.
export const Comment = ({ content }) => {
    return (
        <div className="w-full h-full bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center mb-2">
                <span className="font-semibold text-gray-800 mr-2">{content.author}</span>
                <span className="text-xs text-gray-500">{content.date}</span>
            </div>
            <p className="text-sm text-gray-700">{content.commentText}</p>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderComment = {
    category: 'Content',
    name: "Comment",
    icon: CommentIcon,
    default: {
        size: { width: 400, height: 150 },
        content: {
            author: "John Doe",
            date: "August 8, 2023",
            commentText: "This is a sample comment to showcase the component's structure and styling. The text can be edited directly in the properties panel."
        }
    },
    component: Comment
};
