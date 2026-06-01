import React from 'react';

// The SVG icon for the ProductCard component.
export const ProductCardIcon = (props) => (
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
        <line x1="12" y1="16" x2="12" y2="21" />
    </svg>
);

// A ProductCard component for displaying a product's details.
// It accepts a 'content' prop with 'productName', 'productPrice', 'productImage', 'productDescription', and 'buttonText' fields.
export const ProductCard = ({ content }) => {
    return (
        <div className="w-full h-full bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
            <img
                src={content.productImage}
                alt={content.productName}
                className="w-full h-1/2 object-cover"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/280x200/abcdef/fedcba?text=Product';
                }}
            />
            <div className="p-4 flex flex-col flex-grow space-y-2">
                <h3 className="text-lg font-semibold text-gray-900">{content.productName}</h3>
                <p className="text-blue-600 font-bold">{content.productPrice}</p>
                <p className="text-sm text-gray-600 flex-grow">{content.productDescription}</p>
                <button className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 w-full transition-colors duration-200">
                    {content.buttonText}
                </button>
            </div>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderProductCard = {
    category: 'Display',
    name: "Product Card",
    icon: ProductCardIcon,
    default: {
        size: { width: 280, height: 400 },
        content: {
            productImage: 'https://placehold.co/280x200/abcdef/fedcba?text=Product',
            productName: "Product Name",
            productPrice: "$99.99",
            productDescription: "A brief description of the product, highlighting its key features and benefits.",
            buttonText: "Add to Cart"
        }
    },
    component: ProductCard
};
