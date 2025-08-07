import React from 'react';

// The SVG icon for the Quote component, representing a quote with quotation marks.
export const QuoteIcon = (props) => (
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
        <path d='M10 12h2a2 2 0 012 2v2a2 2 0 01-2 2H6m-4-6h2a2 2 0 012 2v2a2 2 0 01-2 2H2v-6z' />
        <path d='M18 12h2a2 2 0 012 2v2a2 2 0 01-2 2h-4v-6z' />
    </svg>
);

// A Quote component for displaying a blockquote.
// It accepts a 'content' prop with 'quoteText' and 'author' fields.
export const Quote = ({ content }) => {
    return (
        <blockquote className="p-4 border-l-4 border-blue-500 bg-blue-50 text-blue-800 italic w-full h-full flex flex-col justify-center rounded-r-md">
            <p className="text-lg mb-2">{content.quoteText}</p>
            <footer className="text-sm font-semibold text-blue-600">
                - {content.author}
            </footer>
        </blockquote>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderQuote = {
    category: 'Typography',
    name: "Quote",
    icon: QuoteIcon,
    default: {
        size: { width: 400, height: 150 },
        content: {
            quoteText: "The only way to do great work is to love what you do.",
            author: "Steve Jobs"
        }
    },
    component: Quote
};
