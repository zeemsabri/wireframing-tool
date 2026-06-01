import React from 'react';

// The SVG icon for the BlogPostCard component.
export const BlogPostCardIcon = (props) => (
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
        <path d="M10 21V10h4v11" />
    </svg>
);

// A BlogPostCard component for displaying a single blog post.
// It accepts a 'content' prop with post details.
export const BlogPostCard = ({ content }) => {
    return (
        <div className="w-full h-full bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <img
                src={content.postImage}
                alt={content.postTitle}
                className="w-full h-48 object-cover"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/320x180/abcdef/fedcba?text=Blog+Post';
                }}
            />
            <div className="p-4 flex flex-col flex-grow space-y-2">
                <h3 className="text-xl font-semibold text-gray-900">{content.postTitle}</h3>
                <p className="text-sm text-gray-600 flex-grow">{content.postExcerpt}</p>
                <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                    <span>{content.authorName}</span>
                    <span>{content.publishDate}</span>
                </div>
                <a href="#" className="text-blue-600 hover:underline mt-2">
                    {content.readMoreText}
                </a>
            </div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderBlogPostCard = {
    category: 'Content',
    name: "Blog Post Card",
    icon: BlogPostCardIcon,
    default: {
        size: { width: 320, height: 450 },
        content: {
            postImage: 'https://placehold.co/320x180/abcdef/fedcba?text=Blog+Post',
            postTitle: 'Sample Blog Post Title',
            postExcerpt: 'This is a short excerpt from the blog post. It provides a brief summary of the content to entice the reader to click and read more.',
            authorName: 'John Doe',
            publishDate: '2023-08-08',
            readMoreText: 'Read More'
        }
    },
    component: BlogPostCard
};
