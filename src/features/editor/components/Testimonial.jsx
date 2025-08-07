import React from 'react';

// The SVG icon for the Testimonial component.
export const TestimonialIcon = (props) => (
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
        <path d="M14 2h8v8h-8zM2 14h8v8h-8z" />
        <path d="M18 2v8h-8V2h8zm-12 12v8H2v-8h8z" />
    </svg>
);

// A Testimonial component for displaying a customer quote.
// It accepts a 'content' prop with 'quote', 'customerName', and 'customerTitle' fields.
export const Testimonial = ({ content }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 flex flex-col items-center text-center w-full h-full">
            <p className="italic text-slate-700 mb-4 text-base">"{content.quote}"</p>
            <p className="font-semibold text-slate-800">{content.customerName}</p>
            <p className="text-sm text-slate-500">{content.customerTitle}</p>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderTestimonial = {
    category: 'Content',
    name: "Testimonial",
    icon: TestimonialIcon,
    default: {
        size: { width: 400, height: 200 },
        content: {
            quote: "This service is amazing and has completely changed the way I work. I highly recommend it to everyone!",
            customerName: "Jane Doe",
            customerTitle: "CEO of TechCorp"
        }
    },
    component: Testimonial
};
