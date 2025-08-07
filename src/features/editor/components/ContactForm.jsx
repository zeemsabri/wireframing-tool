import React from 'react';

// The SVG icon for the ContactForm component.
export const ContactFormIcon = (props) => (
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
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 6L12 13L2 6" />
    </svg>
);

// A ContactForm component for user submissions.
// It accepts a 'content' prop with 'formTitle', and various placeholder texts.
export const ContactForm = ({ content }) => {
    return (
        <div className="w-full h-full p-6 bg-white rounded-lg shadow-md flex flex-col space-y-4">
            <h2 className="text-xl font-bold text-gray-800 mb-2">{content.formTitle}</h2>
            <input type="text" className="border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder={content.namePlaceholder} readOnly={true} />
            <input type="email" className="border border-gray-300 p-2 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder={content.emailPlaceholder} readOnly={true} />
            <textarea className="border border-gray-300 p-2 rounded-md w-full h-24 resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder={content.messagePlaceholder} readOnly={true} />
            <button className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 w-full font-semibold">
                {content.buttonText}
            </button>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderContactForm = {
    category: 'Form',
    name: "Contact Form",
    icon: ContactFormIcon,
    default: {
        size: { width: 450, height: 400 },
        content: {
            formTitle: "Contact Us",
            namePlaceholder: "Your Name",
            emailPlaceholder: "Your Email",
            messagePlaceholder: "Your Message",
            buttonText: "Send Message"
        }
    },
    component: ContactForm
};
