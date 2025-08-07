import React, { useMemo } from 'react';

// The SVG icon for the BlogListSection component.
export const BlogListSectionIcon = (props) => (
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
        <path d="M3 10V3h18v18H3z" />
    </svg>
);

// A BlogListSection component that displays a responsive grid of blog post cards.
// It accepts a 'content' prop with a 'sectionTitle' and a JSON string for 'posts'.
export const BlogListSection = ({ content }) => {
    // Parse the JSON string for posts to get the array of post objects.
    const posts = useMemo(() => {
        try {
            const parsedPosts = JSON.parse(content.posts);
            return Array.isArray(parsedPosts) ? parsedPosts : [];
        } catch (e) {
            console.error("Invalid JSON for blog posts content:", e);
            return [];
        }
    }, [content.posts]);

    return (
        <section className="w-full h-full p-8 bg-gray-50 flex flex-col items-center space-y-8 overflow-y-auto">
            <h2 className="text-3xl font-bold text-gray-800">{content.sectionTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
                {posts.length > 0 ? (
                    posts.map((post, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                            <img
                                src={post.postImage}
                                alt={post.postTitle}
                                className="w-full h-48 object-cover"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://placehold.co/320x180/a1a1a1/ffffff?text=Post';
                                }}
                            />
                            <div className="p-4 flex flex-col flex-grow space-y-2">
                                <h3 className="text-xl font-semibold text-gray-900">{post.postTitle}</h3>
                                <p className="text-sm text-gray-600 flex-grow">{post.postExcerpt}</p>
                                <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                                    <span>{post.authorName}</span>
                                    <span>{post.publishDate}</span>
                                </div>
                                <a href="#" className="text-blue-600 hover:underline mt-2">
                                    Read More
                                </a>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="md:col-span-2 lg:col-span-3 text-center text-gray-400">
                        No blog posts to display. Edit the 'posts' property to add some.
                    </div>
                )}
            </div>
        </section>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderBlogListSection = {
    category: 'Content',
    name: "Blog List Section",
    icon: BlogListSectionIcon,
    default: {
        size: { width: 900, height: 600 },
        content: {
            sectionTitle: "Latest Blog Posts",
            posts: JSON.stringify([
                {
                    postImage: 'https://placehold.co/400x250/a1a1a1/ffffff?text=Post+1',
                    postTitle: 'First Blog Post',
                    postExcerpt: 'This is a brief summary of the first blog post. It gives a quick overview of the content.',
                    authorName: 'Jane Doe',
                    publishDate: '2023-01-15'
                },
                {
                    postImage: 'https://placehold.co/400x250/a1a1a1/ffffff?text=Post+2',
                    postTitle: 'Second Blog Post',
                    postExcerpt: 'Here is the summary for the second post. It highlights the key points and topics discussed.',
                    authorName: 'John Smith',
                    publishDate: '2023-02-20'
                },
                {
                    postImage: 'https://placehold.co/400x250/a1a1a1/ffffff?text=Post+3',
                    postTitle: 'Third Blog Post',
                    postExcerpt: 'A quick look into the third post, covering the main ideas and takeaways for the reader.',
                    authorName: 'Jane Doe',
                    publishDate: '2023-03-05'
                },
            ], null, 2),
        },
    },
    component: BlogListSection
};
