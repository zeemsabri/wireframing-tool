import React, { useState, useMemo } from 'react';

// The SVG icon for the TestimonialCarousel component.
export const TestimonialCarouselIcon = (props) => (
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
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        <path d="M14 2h8v8h-8zM2 14h8v8h-8z" />
    </svg>
);

// A TestimonialCarousel component that displays client testimonials.
// It accepts a 'content' prop with 'carouselTitle' and a JSON string for 'testimonials'.
export const TestimonialCarousel = ({ content }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Parse the JSON string for testimonials to get the array of objects.
    const testimonials = useMemo(() => {
        try {
            const parsedTestimonials = JSON.parse(content.testimonials);
            return Array.isArray(parsedTestimonials) ? parsedTestimonials : [];
        } catch (e) {
            console.error("Invalid JSON for testimonials content:", e);
            return [];
        }
    }, [content.testimonials]);

    // Handle carousel navigation (next testimonial).
    const nextTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    };

    // Handle carousel navigation (previous testimonial).
    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };

    const currentTestimonial = testimonials[currentIndex];

    return (
        <section className="w-full h-full p-8 bg-blue-50 flex flex-col items-center space-y-8">
            <h2 className="text-3xl font-bold text-blue-800">{content.carouselTitle}</h2>
            <div className="relative w-full max-w-2xl overflow-hidden rounded-lg shadow-md">
                {testimonials.length > 0 ? (
                    <div className="bg-white p-6 rounded-lg text-center space-y-3 mx-auto flex items-center justify-center">
                        <button onClick={prevTestimonial} className="text-blue-500 p-2 rounded-full hover:bg-blue-100 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                        </button>
                        <div className="flex-grow">
                            <p className="italic text-gray-700 mb-2">"{currentTestimonial.quote}"</p>
                            <p className="font-semibold text-gray-900">{currentTestimonial.customerName}</p>
                            <p className="text-sm text-gray-500">{currentTestimonial.customerTitle}</p>
                        </div>
                        <button onClick={nextTestimonial} className="text-blue-500 p-2 rounded-full hover:bg-blue-100 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </button>
                    </div>
                ) : (
                    <div className="bg-white p-6 rounded-lg text-center space-y-3 mx-auto text-gray-400">
                        No testimonials to display. Edit the 'testimonials' property to add some.
                    </div>
                )}
            </div>
        </section>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderTestimonialCarousel = {
    category: 'Content',
    name: "Testimonial Carousel",
    icon: TestimonialCarouselIcon,
    default: {
        size: { width: 700, height: 350 },
        content: {
            carouselTitle: "What Our Clients Say",
            testimonials: JSON.stringify([
                {
                    quote: "The service is fantastic and the support is top-notch. I highly recommend it!",
                    customerName: "Alice Doe",
                    customerTitle: "CEO of Acme Corp"
                },
                {
                    quote: "I've never been happier with a product. It's user-friendly and incredibly powerful.",
                    customerName: "Bob Smith",
                    customerTitle: "CTO of Innovate Inc."
                },
                {
                    quote: "A game-changer for our business. We've seen a massive increase in productivity.",
                    customerName: "Charlie Brown",
                    customerTitle: "Founder of Creative Solutions"
                }
            ], null, 2),
        },
    },
    component: TestimonialCarousel
};
