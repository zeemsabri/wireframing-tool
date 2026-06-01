import React, { useMemo } from 'react';

// The SVG icon for the ShoppingCartSummary component.
export const ShoppingCartIcon = (props) => (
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
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 12.08a2 2 0 002 1.92h11a2 2 0 002-1.92L23 6H6" />
    </svg>
);

// A ShoppingCartSummary component that displays a summary of items in a cart.
// It accepts a 'content' prop with 'cartTitle', 'totalText', 'totalAmount', 'checkoutButtonText', and a JSON string for 'items'.
export const ShoppingCartSummary = ({ content }) => {
    // Parse the JSON string for items to get the array of objects.
    const items = useMemo(() => {
        try {
            const parsedItems = JSON.parse(content.items);
            return Array.isArray(parsedItems) ? parsedItems : [];
        } catch (e) {
            console.error("Invalid JSON for shopping cart items content:", e);
            return [];
        }
    }, [content.items]);

    return (
        <div className="w-full h-full bg-white rounded-lg shadow-md p-6 flex flex-col space-y-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">{content.cartTitle}</h2>
            <div className="space-y-2 flex-grow overflow-y-auto">
                {items.length > 0 ? (
                    items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-sm text-gray-700 border-b border-gray-100 py-1">
                            <span className="truncate">{item.name}</span>
                            <span className="flex-shrink-0">{`${item.qty} x ${item.price}`}</span>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-gray-400">
                        No items in cart. Edit the 'items' property to add some.
                    </div>
                )}
            </div>
            <div className="flex justify-between items-center font-bold text-lg border-t pt-4">
                <span>{content.totalText}</span>
                <span>{content.totalAmount}</span>
            </div>
            <button className="bg-green-600 text-white p-3 rounded-md hover:bg-green-700 w-full transition-colors duration-200">
                {content.checkoutButtonText}
            </button>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderShoppingCartSummary = {
    category: 'Commerce',
    name: "Shopping Cart Summary",
    icon: ShoppingCartIcon,
    default: {
        size: { width: 350, height: 400 },
        content: {
            cartTitle: "Order Summary",
            items: JSON.stringify([
                { name: "Product A", qty: 2, price: "$15.00" },
                { name: "Product B", qty: 1, price: "$25.00" },
                { name: "Product C", qty: 3, price: "$5.00" }
            ], null, 2),
            totalText: "Total",
            totalAmount: "$60.00",
            checkoutButtonText: "Checkout"
        },
    },
    component: ShoppingCartSummary
};
