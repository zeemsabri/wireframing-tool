import React from 'react';

// Helper function to create SVG elements
const createSvg = (props, ...paths) => {
    return React.createElement(
        'svg',
        {
            xmlns: "http://www.w3.org/2000/svg",
            width: props.width || "24",
            height: props.height || "24",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        },
        ...paths
    );
};

export const ICONS = {
    chevronLeft: createSvg({ width: "20", height: "20" }, React.createElement('polyline', { points: "15 18 9 12 15 6" })),
    chevronRight: createSvg({ width: "20", height: "20" }, React.createElement('polyline', { points: "9 18 15 12 9 6" })),
    hero: createSvg({}, React.createElement('rect', { width: "18", height: "10", x: "3", y: "11", rx: "2" }), React.createElement('path', { d: "m7 11-4 4" }), React.createElement('path', { d: "M21 11.1c.33.34.66.68 1 1" }), React.createElement('path', { d: "m21 16-4-4" }), React.createElement('path', { d: "M3 21h18" }), React.createElement('path', { d: "M12 3v8" })),
    image: createSvg({}, React.createElement('rect', { width: "18", height: "18", x: "3", y: "3", rx: "2" }), React.createElement('circle', { cx: "9", cy: "9", r: "2" }), React.createElement('path', { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })),
    text: createSvg({}, React.createElement('path', { d: "M17 6.1H3" }), React.createElement('path', { d: "M21 12.1H3" }), React.createElement('path', { d: "M15.1 18.1H3" })),
    button: createSvg({}, React.createElement('rect', { width: "18", height: "10", x: "3", y: "7", rx: "2" }), React.createElement('path', { d: "M8 12h8" })),
    input: createSvg({}, React.createElement('rect', { width: "20", height: "8", x: "2", y: "10", rx: "2" }), React.createElement('path', { d: "M8 14h.01" })),
    navbar: createSvg({}, React.createElement('rect', { width: "20", height: "6", x: "2", y: "4", rx: "1" }), React.createElement('path', { d: "M6 8h.01" }), React.createElement('path', { d: "M10 8h.01" }), React.createElement('path', { d: "M14 8h.01" })),
    trash: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
    copy: createSvg({ width: "16", height: "16" }, React.createElement('rect', { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }), React.createElement('path', { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })),
    upload: createSvg({ width: "16", height: "16" }, React.createElement('path', { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), React.createElement('polyline', { points: "17 8 12 3 7 8" }), React.createElement('line', { x1: "12", x2: "12", y1: "3", y2: "15" })),
    download: createSvg({ width: "16", height: "16" }, React.createElement('path', { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), React.createElement('polyline', { points: "7 10 12 15 17 10" }), React.createElement('line', { x1: "12", x2: "12", y1: "15", y2: "3" })),
    container: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" })),
    heading: createSvg({}, React.createElement('path', { d: "M6 12h12M6 5v14m12-14v14" })),
    hr: createSvg({}, React.createElement('line', { x1: "3", y1: "12", x2: "21", y2: "12" })),
    textarea: createSvg({}, React.createElement('path', { d: "M3 12h18M3 7h18M3 17h12" })),
    checkbox: createSvg({}, React.createElement('polyline', { points: "9 11 12 14 22 4" }), React.createElement('path', { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })),
    radio: createSvg({}, React.createElement('circle', { cx: "12", cy: "12", r: "10" }), React.createElement('circle', { cx: "12", cy: "12", r: "4" })),
    select: createSvg({}, React.createElement('rect', { x: "3", y: "4", width: "18", height: "6", rx: "2" }), React.createElement('path', { d: "m6 8 6 6 6-6" })),
    card: createSvg({}, React.createElement('rect', { x: "2", y: "5", width: "20", height: "14", rx: "2" }), React.createElement('path', { d: "M2 10h20" })),
    table: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), React.createElement('line', { x1: "3", y1: "9", x2: "21", y2: "9" }), React.createElement('line', { x1: "3", y1: "15", x2: "21", y2: "15" }), React.createElement('line', { x1: "12", y1: "3", x2: "12", y2: "21" })),
    modal: createSvg({}, React.createElement('rect', { x: "5", y: "3", width: "14", height: "18", rx: "2" }), React.createElement('path', { d: "M9 7h6" }), React.createElement('path', { d: "M9 11h6" }), React.createElement('path', { d: "M9 15h4" })),
    testimonial: createSvg({}, React.createElement('path', { d: "M17 17H22L17 22V17ZM21 3H3C1.89543 3 1 3.89543 1 5V19C1 20.1046 1.89543 21 3 21H16L22 15V5C22 3.89543 21.1046 3 20 3H21Z" })),
    gallery: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), React.createElement('circle', { cx: "8.5", cy: "8.5", r: "1.5" }), React.createElement('polyline', { points: "21 15 16 10 5 21" })),
    teamMember: createSvg({}, React.createElement('path', { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }), React.createElement('circle', { cx: "9", cy: "7", r: "4" }), React.createElement('path', { d: "M23 21v-2a4 4 0 0 0-3-3.87" }), React.createElement('path', { d: "M16 3.13a4 4 0 0 1 0 7.75" })),
    contactForm: createSvg({}, React.createElement('path', { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" })),
    featureList: createSvg({}, React.createElement('path', { d: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" })),
    pricingCard: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), React.createElement('path', { d: "M16 8h-6a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h6" }), React.createElement('path', { d: "M12 16v2" }), React.createElement('path', { d: "M12 6v2" }), React.createElement('path', { d: "M10 12h4" })),
    callToAction: createSvg({}, React.createElement('path', { d: "M5 12h14M12 5l7 7-7 7" })),
    footer: createSvg({}, React.createElement('rect', { x: "2", y: "14", width: "20", height: "8", rx: "1" }), React.createElement('path', { d: "M12 14v-4" }), React.createElement('path', { d: "M12 10h.01" })),
    section: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), React.createElement('line', { x1: "3", y1: "9", x2: "21", y2: "9" }), React.createElement('line', { x1: "9", y1: "3", x2: "9", y2: "21" })),
    column: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), React.createElement('line', { x1: "12", y1: "3", x2: "12", y2: "21" })),
    grid: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), React.createElement('line', { x1: "3", y1: "12", x2: "21", y2: "12" }), React.createElement('line', { x1: "12", y1: "3", x2: "12", y2: "21" })),
    spacer: createSvg({}, React.createElement('line', { x: "12", y:"5" }), React.createElement('polyline', { points: "19 12 12 19 5 12" })),
    divider: createSvg({}, React.createElement('line', { x1: "5", y1: "12", x2: "19", y2: "12" })),
    subheading: createSvg({}, React.createElement('path', { d: "M4 12h8m-8-4h16m-16 8h16" })),
    quote: createSvg({}, React.createElement('path', { d: "M3 21h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" })),
    list: createSvg({}, React.createElement('line', { x1: "8", y1: "6", x2: "21", y2: "6" }), React.createElement('line', { x1: "8", y1: "12", x2: "21", y2: "12" }), React.createElement('line', { x1: "8", y1: "18", x2: "21", y2: "18" }), React.createElement('line', { x1: "3", y1: "6", x2: "3.01", y2: "6" }), React.createElement('line', { x1: "3", y1: "12", x2: "3.01", y2: "12" }), React.createElement('line', { x1: "3", y1: "18", x2: "3.01", y2: "18" })),
    radioGroup: createSvg({}, React.createElement('circle', { cx: "12", cy: "12", r: "10" }), React.createElement('circle', { cx: "12", cy: "12", r: "4" }), React.createElement('line', { x1: "12", y1: "2", x2: "12", y2: "22" })),
    checkboxGroup: createSvg({}, React.createElement('polyline', { points: "9 11 12 14 22 4" }), React.createElement('path', { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })),
    dropdown: createSvg({}, React.createElement('rect', { x: "3", y: "4", width: "18", height: "6", rx: "2" }), React.createElement('path', { d: "m6 8 6 6 6-6" })),
    fileUpload: createSvg({}, React.createElement('path', { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), React.createElement('polyline', { points: "17 8 12 3 7 8" }), React.createElement('line', { x1: "12", x2: "12", y1: "3", y2: "15" })),
    searchInput: createSvg({}, React.createElement('circle', { cx: "11", cy: "11", r: "8" }), React.createElement('line', { x1: "21", y1: "21", x2: "16.65", y2: "16.65" })),
    accordion: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), React.createElement('line', { x1: "3", y1: "9", x2: "21", y2: "9" }), React.createElement('line', { x1: "3", y1: "15", x2: "21", y2: "15" })),
    tabs: createSvg({}, React.createElement('rect', { x: "3", y: "3", width:"18", height:"18", rx:"2", ry:"2" }), React.createElement('line', { x1: "3", y1: "9", x2: "21", y2: "9" })),
    progressBar: createSvg({}, React.createElement('rect', { x: "2", y: "10", width: "20", height: "4", rx: "2" }), React.createElement('rect', { x: "4", y: "11", width: "10", height: "2", rx: "1", fill: "currentColor" })),
    alert: createSvg({}, React.createElement('path', { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }), React.createElement('line', { x1: "12", y1: "9", x2: "12", y2: "13" }), React.createElement('line', { x1: "12", y1: "17", x2: "12.01", y2: "17" })),
    badge: createSvg({}, React.createElement('path', { d: "M12 2L2 7l10 5 10-5-10-5z" }), React.createElement('path', { d: "M2 17l10 5 10-5" }), React.createElement('path', { d: "M2 12l10 5 10-5" })),
    breadcrumbs: createSvg({}, React.createElement('polyline', { points: "9 18 15 12 9 6" })),
    pagination: createSvg({}, React.createElement('circle', { cx: "12", cy: "12", r: "10" }), React.createElement('path', { d: "M12 8v8m-4-4h8" })),
    comment: createSvg({}, React.createElement('path', { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" })),
    socialLinks: createSvg({}, React.createElement('path', { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" })),
    map: createSvg({}, React.createElement('polygon', { points: "1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" }), React.createElement('line', { x1: "16", y1: "6", x2: "16", y2: "22" }), React.createElement('line', { x1: "8", y1: "2", x2: "8", y2: "18" })),
    videoPlayer: createSvg({}, React.createElement('rect', { x: "2", y: "6", width: "20", height: "12", rx: "2" }), React.createElement('polygon', { points: "10 9 16 12 10 15 10 9" })),
    audioPlayer: createSvg({}, React.createElement('circle', { cx: "12", cy: "12", r: "10" }), React.createElement('polygon', { points: "10 8 16 12 10 16 10 8" })),
    productCard: createSvg({}, React.createElement('rect', { x: "2", y: "4", width: "20", height: "16", rx: "2" }), React.createElement('path', { d: "M12 8V4" }), React.createElement('path', { d: "M8 8V4" }), React.createElement('path', { d: "M16 8V4" }), React.createElement('line', { x1: "2", y1: "12", x2: "22", y2: "12" }), React.createElement('line', { x1: "2", y1: "16", x2: "22", y2: "16" })),
    shoppingCart: createSvg({}, React.createElement('circle', { cx: "9", cy: "21", r: "1" }), React.createElement('circle', { cx: "20", cy: "21", r: "1" }), React.createElement('path', { d: "M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" })),
    blogPostCard: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height:"18", rx:"2", ry:"2" }), React.createElement('line', { x1: "9", y1: "3", x2: "9", y2: "21" }), React.createElement('line', { x1: "15", y1: "3", x2: "15", y2: "21" }), React.createElement('line', { x1: "3", y1: "9", x2: "21", y2: "9" }), React.createElement('line', { x1: "3", y1: "15", x2: "21", y2: "15" })),
    blogList: createSvg({}, React.createElement('path', { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }), React.createElement('rect', { x: "8", y: "2", width: "8", height: "4", rx: "1", ry: "1" })),
    loadingSpinner: createSvg({}, React.createElement('path', { d: "M12 2v4m0 16v-4m8-8h-4m-16 0h4m-2.828 9.172l2.828-2.828m-5.656-5.656l2.828-2.828m5.656 0l-2.828 2.828m5.656 5.656l-2.828-2.828" })),
    emptyState: createSvg({}, React.createElement('rect', { x: "3", y: "3", width: "18", height:"18", rx:"2", ry:"2" }), React.createElement('line', { x1: "9", y1: "9", x2: "15", y2: "15" }), React.createElement('line', { x1: "15", y1: "9", x2: "9", y2: "15" })),
    sendToFront: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5"></path><path d="M21 3h-6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM3 13v-2a2 2 0 0 1 2-2h3"></path></svg>',
    sendToBack: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v12M7 15l5 5 5-5"></path><path d="M21 3h-6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM3 13v-2a2 2 0 0 1 2-2h3"></path></svg>'
};

export const COMPONENT_DEFS = {
    Container: {
        category: 'Layout',
        name: "Container",
        icon: ICONS.container,
        default: {
            size: { width: 400, height: 200 },
            content: { text: "Container" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: "h-full w-full bg-slate-100 border-2 border-dashed border-slate-400 rounded-lg flex items-center justify-center text-slate-500 font-sans text-sm" },
            content.text
        )
    },
    Section: {
        category: 'Layout',
        name: "Section",
        icon: ICONS.section,
        default: {
            size: { width: 800, height: 300 },
            content: { title: 'Section Title', description: 'A brief description of this section.' }
        },
        render: ({ content }) => React.createElement(
            'section',
            { className: 'w-full h-full p-8 bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center text-center space-y-4' },
            React.createElement('h2', { className: 'text-3xl font-bold text-gray-800' }, content.title),
            React.createElement('p', { className: 'text-gray-600' }, content.description)
        )
    },
    Column: {
        category: 'Layout',
        name: "Column",
        icon: ICONS.column,
        default: {
            size: { width: 200, height: 300 },
            content: { text: 'Column Content' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full p-4 bg-white border border-gray-300 rounded-md flex items-center justify-center text-gray-700' },
            content.text
        )
    },
    Grid: {
        category: 'Layout',
        name: "Grid",
        icon: ICONS.grid,
        default: {
            size: { width: 600, height: 400 },
            content: { columns: 2 }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: `w-full h-full p-4 bg-gray-100 border-2 border-dashed border-gray-400 rounded-md grid grid-cols-${content.columns || 2} gap-4 place-items-center` },
            [...Array(parseInt(content.columns) || 2)].map((_, colIndex) => (
                React.createElement('div', { key: colIndex, className: "bg-white w-full h-full border border-dashed border-gray-300 rounded flex items-center justify-center text-gray-500 text-sm" }, `Col ${colIndex + 1}`)
            ))
        )
    },
    Spacer: {
        category: 'Layout',
        name: "Spacer",
        icon: ICONS.spacer,
        default: {
            size: { width: 100, height: 50 },
            content: {text: "Spacer"}
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full bg-gray-200 border-2 border-dashed border-gray-400 flex items-center justify-center text-gray-500 text-xs' },
            content.text
        )
    },
    Divider: {
        category: 'Layout',
        name: "Divider",
        icon: ICONS.divider,
        default: {
            size: { width: 400, height: 20 },
            content: { text: "Divider" }
        },
        render: () => React.createElement(
            'div',
            { className: "flex items-center justify-center h-full w-full bg-white text-gray-400 text-xs" },
            React.createElement('div', { className: "h-0.5 w-full bg-slate-400" })
        )
    },
    Hr: {
        category: 'Layout',
        name: "H-Rule",
        icon: ICONS.hr,
        default: {
            size: { width: 400, height: 20 },
            content: {}
        },
        render: () => React.createElement(
            'div',
            { className: "flex items-center justify-center h-full w-full" },
            React.createElement('div', { className: "h-0.5 w-full bg-slate-400" })
        )
    },
    Avatar: {
        category: 'Layout',
        name: "Avatar",
        icon: ICONS.avatar,
        default: {
            size: { width: 80, height: 80 },
            content: { altText: 'User Avatar', src: 'https://placehold.co/80x80/e2e8f0/64748b?text=AV' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'h-full w-full bg-slate-200 rounded-full overflow-hidden flex items-center justify-center text-slate-400' },
            React.createElement('img', { src: content.src, alt: content.altText, className: "w-full h-full object-cover" })
        )
    },
    Heading: {
        category: 'Typography',
        name: "Heading",
        icon: ICONS.heading,
        default: {
            size: { width: 300, height: 50 },
            content: { text: "Main Heading" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: "flex items-center h-full" },
            React.createElement('h1', { className: "text-2xl font-bold text-slate-800 truncate" }, content.text)
        )
    },
    Subheading: {
        category: 'Typography',
        name: "Subheading",
        icon: ICONS.subheading,
        default: {
            size: { width: 300, height: 40 },
            content: { text: "A compelling subtitle" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: "flex items-center h-full" },
            React.createElement('h3', { className: "text-lg font-medium text-slate-700 truncate" }, content.text)
        )
    },
    Text: {
        category: 'Typography',
        name: "Paragraph",
        icon: ICONS.text,
        default: {
            size: { width: 300, height: 100 },
            content: { text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: "p-2 h-full w-full" },
            React.createElement('p', { className: "text-sm text-slate-700" }, content.text)
        )
    },
    Quote: {
        category: 'Typography',
        name: "Quote",
        icon: ICONS.quote,
        default: {
            size: { width: 350, height: 120 },
            content: { quoteText: "The only way to do great work is to love what you do.", author: 'Steve Jobs' }
        },
        render: ({ content }) => React.createElement(
            'blockquote',
            { className: 'p-4 border-l-4 border-blue-500 bg-blue-50 text-blue-800 italic w-full h-full flex flex-col justify-center' },
            React.createElement('p', { className: 'mb-2' }, content.quoteText),
            React.createElement('footer', { className: 'text-sm font-semibold text-blue-600' }, `- ${content.author}`)
        )
    },
    List: {
        category: 'Typography',
        name: "List",
        icon: ICONS.list,
        default: {
            size: { width: 250, height: 150 },
            content: { listItems: ["Item One", "Item Two", "Item Three"] }
        },
        render: ({ content }) => React.createElement(
            'ul',
            { className: 'list-disc list-inside p-4 w-full h-full overflow-auto' },
            (content.listItems || []).map((item, index) => React.createElement('li', { key: index, className: 'text-gray-700 text-sm' }, item))
        )
    },
    Input: {
        category: 'Forms',
        name: "Input",
        icon: ICONS.input,
        default: {
            size: { width: 240, height: 40 },
            content: { placeholder: "Enter text...", value: '' }
        },
        render: ({ content }) => React.createElement(
            'input',
            { type: 'text', className: 'border border-gray-300 rounded-md p-2 w-full h-full text-sm', placeholder: content.placeholder, value: content.value, readOnly: true }
        )
    },
    Textarea: {
        category: 'Forms',
        name: "Text Area",
        icon: ICONS.textarea,
        default: {
            size: { width: 240, height: 80 },
            content: { placeholder: "Enter more text...", value: '' }
        },
        render: ({ content }) => React.createElement(
            'textarea',
            { className: 'border border-gray-300 rounded-md p-2 w-full h-full text-sm resize-none', placeholder: content.placeholder, value: content.value, readOnly: true }
        )
    },
    Button: {
        category: 'Forms',
        name: "Button",
        icon: ICONS.button,
        default: {
            size: { width: 120, height: 40 },
            content: { text: "Click Me" }
        },
        render: ({ content }) => React.createElement(
            'button',
            { className: 'bg-blue-600 text-white px-4 py-2 rounded shadow w-full h-full flex items-center justify-center' },
            content.text
        )
    },
    Checkbox: {
        category: 'Forms',
        name: "Checkbox",
        icon: ICONS.checkbox,
        default: {
            size: { width: 120, height: 24 },
            content: { label: "Option" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'flex items-center gap-2' },
            React.createElement('input', { type: 'checkbox', className: 'form-checkbox h-4 w-4 text-blue-600', readOnly: true }),
            React.createElement('label', { className: 'text-sm text-gray-700' }, content.label)
        )
    },
    Radio: {
        category: 'Forms',
        name: "Radio",
        icon: ICONS.radio,
        default: {
            size: { width: 120, height: 24 },
            content: { label: "Choice" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'flex items-center gap-2' },
            React.createElement('input', { type: 'radio', className: 'form-radio h-4 w-4 text-blue-600', readOnly: true }),
            React.createElement('label', { className: 'text-sm text-gray-700' }, content.label)
        )
    },
    Select: {
        category: 'Forms',
        name: "Select",
        icon: ICONS.select,
        default: {
            size: { width: 180, height: 40 },
            content: { placeholder: "Choose an option", options: ["Option 1", "Option 2", "Option 3"] }
        },
        render: ({ content }) => React.createElement(
            'select',
            { className: 'border border-gray-300 rounded-md p-2 w-full h-full text-sm', readOnly: true },
            (content.options || []).map((option, index) => React.createElement('option', { key: index, value: option }, option))
        )
    },
    FileUpload: {
        category: 'Forms',
        name: "File Upload",
        icon: ICONS.fileUpload,
        default: {
            size: { width: 240, height: 60 },
            content: { labelText: 'Upload File' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'flex items-center space-x-2 w-full h-full' },
            React.createElement('input', { type: 'file', className: 'hidden', id: 'file-upload-input', disabled: true }),
            React.createElement('label', { htmlFor: 'file-upload-input', className: 'cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600' }, content.labelText)
        )
    },
    SearchInput: {
        category: 'Forms',
        name: "Search Input",
        icon: ICONS.searchInput,
        default: {
            size: { width: 280, height: 40 },
            content: { placeholder: "Search..." }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'relative w-full h-full' },
            React.createElement('input', { type: 'search', className: 'border border-gray-300 rounded-full pl-10 pr-4 py-2 w-full h-full text-sm', placeholder: content.placeholder, readOnly: true }),
            React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', className: 'absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' },
                React.createElement('circle', { cx: '11', cy: '11', r: '8' }),
                React.createElement('line', { x1: '21', y1: '21', x2: '16.65', y2: '16.65' })
            )
        )
    },
    Image: {
        category: 'Content',
        name: "Image",
        icon: ICONS.image,
        default: {
            size: { width: 300, height: 200 },
            content: { alt: "Placeholder Image", src: 'https://placehold.co/300x200/e2e8f0/64748b?text=Image' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: "flex items-center justify-center h-full w-full p-4 border-2 border-dashed border-slate-400 bg-slate-100 rounded-lg text-slate-500 font-sans text-sm" },
            React.createElement('img', { src: content.src, alt: content.alt, className: 'object-cover w-full h-full rounded-md' })
        )
    },
    Navbar: {
        category: 'Navigation',
        name: "Navbar",
        icon: ICONS.navbar,
        default: {
            size: { width: 600, height: 60 },
            content: { logo: "Logo", links: "Home,About,Contact" }
        },
        render: ({ content }) => React.createElement(
            'nav',
            { className: 'bg-gray-800 text-white p-4 flex items-center justify-between w-full h-full' },
            React.createElement('div', { className: 'font-bold text-lg' }, content.logo),
            React.createElement('div', { className: 'space-x-4' },
                (content.links || '').split(',').map((link, index) => React.createElement('a', { key: index, href: '#', className: 'hover:text-blue-300' }, link.trim()))
            )
        )
    },
    HeroSection: {
        category: 'Content',
        name: "Hero Section",
        icon: ICONS.hero,
        default: {
            size: { width: 500, height: 220 },
            content: { heading: "Welcome to Our Site", subheading: "Your amazing subtitle goes here.", buttonText: "Learn More" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'bg-blue-700 text-white p-8 flex flex-col items-center justify-center text-center w-full h-full rounded-md' },
            React.createElement('h1', { className: 'text-3xl font-bold mb-2' }, content.heading),
            React.createElement('p', { className: 'text-lg mb-4' }, content.subheading),
            React.createElement('button', { className: 'bg-white text-indigo-700 px-6 py-2 rounded-full font-semibold hover:bg-indigo-100' }, content.buttonText)
        )
    },
    Card: {
        category: 'Content',
        name: "Card",
        icon: ICONS.card,
        default: {
            size: { width: 250, height: 300 },
            content: { title: "Card Title", text: "Some quick example text to build on the card title.", imageUrl: 'https://placehold.co/250x150/e2e8f0/64748b?text=Card+Image' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'bg-white rounded-lg shadow-md flex flex-col w-full h-full' },
            React.createElement('img', { src: content.imageUrl, alt: 'Card Image', className: 'w-full h-1/2 object-cover rounded-t-lg' }),
            React.createElement('div', { className: 'p-4 flex flex-col flex-grow' },
                React.createElement('h3', { className: 'text-lg font-semibold mb-2' }, content.title),
                React.createElement('p', { className: 'text-sm text-gray-600' }, content.text)
            )
        )
    },
    Table: {
        category: 'Content',
        name: "Table",
        icon: ICONS.table,
        default: {
            size: { width: 500, height: 200 },
            content: { headers: "Col 1,Col 2,Col 3", rows: "Val A,Val B,Val C\nVal D,Val E,Val F" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'h-full w-full border border-gray-300 rounded-lg overflow-auto' },
            React.createElement(
                'table',
                { className: 'min-w-full bg-white text-sm' },
                React.createElement(
                    'thead',
                    null,
                    React.createElement(
                        'tr',
                        { className: 'border-b border-gray-200' },
                        (content.headers || '').split(',').map(h => React.createElement('th', { key: h, className: 'py-2 px-4 text-left font-bold' }, h.trim()))
                    )
                ),
                React.createElement(
                    'tbody',
                    null,
                    (content.rows || '').split('\n').map((row, i) =>
                        React.createElement(
                            'tr',
                            { key: i, className: 'border-b border-gray-200' },
                            row.split(',').map((cell, j) => React.createElement('td', { key: j, className: 'py-2 px-4' }, cell.trim()))
                        )
                    )
                )
            )
        )
    },
    Modal: {
        category: 'Content',
        name: "Modal",
        icon: ICONS.modal,
        default: {
            size: { width: 400, height: 250 },
            content: { title: "Modal Title", text: "This is the modal body text." }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'h-full w-full bg-white border border-gray-300 rounded-lg shadow-lg p-4 flex flex-col' },
            React.createElement('h4', { className: 'font-bold text-slate-800 mb-2 pb-2 border-b-2 border-dashed border-slate-300' }, content.title),
            React.createElement('p', { className: 'text-sm text-slate-600 py-2 flex-grow' }, content.text),
            React.createElement('div', { className: 'flex justify-end gap-2 pt-2 border-t-2 border-dashed border-slate-300' },
                React.createElement('div', { className: 'px-3 py-1 bg-slate-200 rounded text-sm' }, "Close"),
                React.createElement('div', { className: 'px-3 py-1 bg-slate-800 text-white rounded text-sm' }, "Save")
            )
        )
    },
    TestimonialComponent: {
        category: 'Content',
        name: "Testimonial",
        icon: ICONS.testimonial,
        default: {
            size: { width: 300, height: 200 },
            content: { quote: "This is an amazing product! It has truly transformed our workflow and boosted our productivity.", customerName: "Jane Doe", customerTitle: "CEO, Example Corp." }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'bg-white p-4 rounded-lg shadow-md border border-slate-200 flex flex-col items-center text-center w-full h-full' },
            React.createElement('p', { className: 'italic text-slate-700 mb-2' }, `"${content.quote}"`),
            React.createElement('p', { className: 'font-semibold text-slate-800' }, content.customerName),
            React.createElement('p', { className: 'text-sm text-slate-500' }, content.customerTitle)
        )
    },
    GallerySectionComponent: {
        category: 'Media',
        name: "Image Gallery Section",
        icon: ICONS.gallery,
        default: {
            size: { width: 600, height: 400 },
            content: {
                sectionTitle: "Our Latest Creations",
                galleryItems: [
                    { imageUrl: 'https://placehold.co/300x200/cccccc/333333?text=Image+1', caption: 'Beautiful Landscape' },
                    { imageUrl: 'https://placehold.co/300x200/dddddd/444444?text=Image+2', caption: 'Urban Exploration' },
                    { imageUrl: 'https://placehold.co/300x200/eeeeee/555555?text=Image+3', caption: 'Abstract Art' }
                ]
            }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full p-6 bg-gray-50 rounded-lg shadow-inner flex flex-col items-center overflow-auto' },
            React.createElement('h2', { className: 'text-2xl font-bold text-gray-800 mb-6' }, content.sectionTitle),
            React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full' },
                (content.galleryItems || []).map((item, index) => React.createElement('div', { key: index, className: 'bg-white rounded-lg shadow-md overflow-hidden flex flex-col' },
                    React.createElement('img', { src: item.imageUrl, alt: item.caption, className: 'w-full h-32 object-cover' }),
                    React.createElement('p', { className: 'p-3 text-sm text-gray-700 font-medium' }, item.caption)
                ))
            )
        )
    },
    TeamMemberComponent: {
        category: 'Team',
        name: "Team Member",
        icon: ICONS.teamMember,
        default: {
            size: { width: 250, height: 300 },
            content: { memberName: "John Smith", memberTitle: "Lead Developer", memberBio: "John is a passionate software engineer...", memberImage: 'https://placehold.co/96x96/aabbcc/ffffff?text=JS' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-lg text-center' },
            React.createElement('div', { className: 'w-24 h-24 rounded-full bg-gray-200 mb-4 flex items-center justify-center overflow-hidden' },
                React.createElement('img', { src: content.memberImage, alt: 'Team Member Avatar', className: 'w-full h-full object-cover' })
            ),
            React.createElement('h3', { className: 'font-semibold text-lg text-gray-900 mb-1' }, content.memberName),
            React.createElement('p', { className: 'text-sm text-blue-600 mb-2' }, content.memberTitle),
            React.createElement('p', { className: 'text-xs text-gray-600 leading-relaxed' }, content.memberBio)
        )
    },
    TeamGridSection: {
        category: 'Team',
        name: "Team Grid Section",
        icon: ICONS.teamMember,
        default: {
            size: { width: 800, height: 500 },
            content: {
                sectionTitle: "Meet Our Team",
                teamMembers: [
                    { memberName: 'Alice Johnson', memberTitle: 'CEO', memberImage: 'https://placehold.co/96x96/ffcc99/333333?text=AJ' },
                    { memberName: 'Bob Williams', memberTitle: 'CTO', memberImage: 'https://placehold.co/96x96/99ccff/333333?text=BW' },
                    { memberName: 'Charlie Brown', memberTitle: 'Lead Designer', memberImage: 'https://placehold.co/96x96/cc99ff/333333?text=CB' }
                ]
            }
        },
        render: ({ content }) => React.createElement(
            'section',
            { className: 'w-full h-full p-8 bg-gray-100 flex flex-col items-center space-y-8' },
            React.createElement('h2', { className: 'text-3xl font-bold text-gray-800' }, content.sectionTitle),
            React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full' },
                (content.teamMembers || []).map((member, index) => React.createElement('div', { key: index, className: 'bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center space-y-3' },
                    React.createElement('img', { src: member.memberImage, alt: 'Team Member Avatar', className: 'w-24 h-24 rounded-full object-cover' }),
                    React.createElement('h3', { className: 'font-semibold text-lg text-gray-900' }, member.memberName),
                    React.createElement('p', { className: 'text-sm text-blue-600' }, member.memberTitle)
                ))
            )
        )
    },
    ContactFormComponent: {
        category: 'Forms',
        name: "Contact Form",
        icon: ICONS.contactForm,
        default: {
            size: { width: 400, height: 450 },
            content: { formTitle: "Get in Touch", namePlaceholder: "Your Name", emailPlaceholder: "Your Email", messagePlaceholder: "Your Message", buttonText: "Send Message" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full p-6 bg-white rounded-lg shadow-md flex flex-col space-y-4' },
            React.createElement('h2', { className: 'text-xl font-bold text-gray-800 mb-2' }, content.formTitle),
            React.createElement('input', { type: 'text', className: 'border border-gray-300 p-2 rounded-md w-full', placeholder: content.namePlaceholder, readOnly: true }),
            React.createElement('input', { type: 'email', className: 'border border-gray-300 p-2 rounded-md w-full', placeholder: content.emailPlaceholder, readOnly: true }),
            React.createElement('textarea', { className: 'border border-gray-300 p-2 rounded-md w-full h-24 resize-y', placeholder: content.messagePlaceholder, readOnly: true }),
            React.createElement('button', { className: 'bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 w-full' }, content.buttonText)
        )
    },
    FeatureListComponent: {
        category: 'Content',
        name: "Feature List",
        icon: ICONS.featureList,
        default: {
            size: { width: 400, height: 250 },
            content: {
                listTitle: "Key Features",
                features: ["Feature One: Describe it here.", "Feature Two: Another great point.", "Feature Three: And a final benefit."]
            }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full p-6 bg-white rounded-lg shadow-md flex flex-col space-y-4' },
            React.createElement('h2', { className: 'text-xl font-bold text-gray-800 mb-2' }, content.listTitle),
            React.createElement('ul', { className: 'list-disc list-inside space-y-2 pl-5' },
                (content.features || []).map((feature, index) => React.createElement('li', { key: index, className: 'text-gray-700 text-sm' }, feature))
            )
        )
    },
    PricingCardComponent: {
        category: 'Content',
        name: "Pricing Card",
        icon: ICONS.pricingCard,
        default: {
            size: { width: 280, height: 400 },
            content: {
                planName: "Basic Plan",
                price: "$19",
                frequency: "/month",
                features: ["5 Users", "10GB Storage", "Email Support"],
                buttonText: "Choose Plan"
            }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center space-y-4' },
            React.createElement('h3', { className: 'text-xl font-bold text-gray-800' }, content.planName),
            React.createElement('div', { className: 'flex items-baseline my-2' },
                React.createElement('span', { className: 'text-4xl font-extrabold text-blue-600' }, content.price),
                React.createElement('span', { className: 'text-gray-500 ml-1' }, content.frequency)
            ),
            React.createElement('ul', { className: 'space-y-2 text-gray-700 flex-grow text-left w-full' },
                (content.features || []).map((feature, index) => React.createElement('li', { key: index, className: 'text-sm flex items-center' },
                    React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', className: 'text-green-500 mr-2' },
                        React.createElement('polyline', { points: '20 6 9 17 4 12' })
                    ),
                    React.createElement('span', null, feature)
                ))
            ),
            React.createElement('button', { className: 'mt-6 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 w-full' }, content.buttonText)
        )
    },
    PricingPlansSection: {
        category: 'Content',
        name: "Pricing Plans Section",
        icon: ICONS.pricingCard,
        default: {
            size: { width: 900, height: 550 },
            content: {
                sectionTitle: "Choose Your Plan",
                plans: [
                    { planName: "Starter", price: "$9", frequency: "/month", features: ["3 Users", "5GB Storage", "Basic Support"], buttonText: "Start Free Trial" },
                    { planName: "Pro", price: "$29", frequency: "/month", features: ["10 Users", "50GB Storage", "Priority Support"], buttonText: "Go Pro" },
                    { planName: "Enterprise", price: "$99", frequency: "/month", features: ["Unlimited Users", "Unlimited Storage", "Dedicated Support"], buttonText: "Contact Sales" }
                ]
            }
        },
        render: ({ content }) => React.createElement(
            'section',
            { className: 'w-full h-full p-8 bg-gray-50 flex flex-col items-center space-y-8' },
            React.createElement('h2', { className: 'text-3xl font-bold text-gray-800' }, content.sectionTitle),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl' },
                (content.plans || []).map((plan, index) => React.createElement('div', { key: index, className: 'bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center space-y-4' },
                    React.createElement('h3', { className: 'text-xl font-bold text-gray-800' }, plan.planName),
                    React.createElement('div', { className: 'flex items-baseline my-2' },
                        React.createElement('span', { className: 'text-4xl font-extrabold text-blue-600' }, plan.price),
                        React.createElement('span', { className: 'text-gray-500 ml-1' }, plan.frequency)
                    ),
                    React.createElement('ul', { className: 'space-y-2 text-gray-700 flex-grow text-left w-full' },
                        (plan.features || []).map((feature, featureIndex) => React.createElement('li', { key: featureIndex, className: 'text-sm flex items-center' },
                            React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: '16', height: '16', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', className: 'text-green-500 mr-2' },
                                React.createElement('polyline', { points: '20 6 9 17 4 12' })
                            ),
                            React.createElement('span', null, feature)
                        ))
                    ),
                    React.createElement('button', { className: 'mt-6 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 w-full' }, plan.buttonText)
                ))
            )
        )
    },
    CallToActionComponent: {
        category: 'CallToAction',
        name: "Call to Action",
        icon: ICONS.callToAction,
        default: {
            size: { width: 500, height: 150 },
            content: { heading: "Ready to Get Started?", subheading: "Join over 10,000 satisfied customers today!", buttonText: "Sign Up Now" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full bg-indigo-700 text-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center text-center space-y-3' },
            React.createElement('h2', { className: 'text-2xl font-bold' }, content.heading),
            React.createElement('p', { className: 'text-indigo-200' }, content.subheading),
            React.createElement('button', { className: 'mt-4 bg-white text-indigo-700 py-2 px-6 rounded-full font-semibold hover:bg-indigo-100' }, content.buttonText)
        )
    },
    FooterComponent: {
        category: 'Footer',
        name: "Website Footer",
        icon: ICONS.footer,
        default: {
            size: { width: 800, height: 150 },
            content: { copyrightText: "© 2024 Your Company. All rights reserved.", links: "Privacy Policy, Terms of Service" }
        },
        render: ({ content }) => React.createElement(
            'footer',
            { className: 'w-full h-full bg-gray-900 text-gray-400 p-6 flex flex-col items-center justify-center text-sm space-y-2' },
            React.createElement('p', null, content.copyrightText),
            React.createElement('div', { className: 'space-x-4' },
                (content.links || '').split(',').map((link, index) => React.createElement('a', { key: index, href: '#', className: 'hover:text-white' }, link.trim()))
            )
        )
    },
    AccordionComponent: {
        category: 'Content',
        name: "Accordion",
        icon: ICONS.accordion,
        default: {
            size: { width: 350, height: 150 },
            content: { accordionTitle: "Click to Expand", accordionContent: "This is the hidden content inside the accordion. It can be a paragraph, list, or any other text." }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full border border-gray-300 rounded-md overflow-hidden' },
            React.createElement('div', { className: 'bg-gray-100 p-3 cursor-pointer flex justify-between items-center hover:bg-gray-200' },
                React.createElement('span', { className: 'font-semibold text-gray-800' }, content.accordionTitle),
                React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', className: 'text-gray-600' },
                    React.createElement('polyline', { points: '6 9 12 15 18 9' })
                )
            ),
            React.createElement('div', { className: 'p-3 bg-white text-gray-700 text-sm' }, content.accordionContent)
        )
    },
    TabsComponent: {
        category: 'Navigation',
        name: "Tabs",
        icon: ICONS.tabs,
        default: {
            size: { width: 400, height: 200 },
            content: { tabTitles: "Tab 1,Tab 2,Tab 3", tabContent1: "Content for Tab 1.", tabContent2: "Content for Tab 2.", tabContent3: "Content for Tab 3" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full flex flex-col bg-white border border-gray-300 rounded-md overflow-hidden' },
            React.createElement('div', { className: 'flex border-b border-gray-200' },
                (content.tabTitles || '').split(',').map((title, index) => React.createElement('button', { key: index, className: `px-4 py-2 text-sm font-medium ${index === 0 ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'}` }, title.trim()))
            ),
            React.createElement('div', { className: 'p-4 flex-grow text-gray-700 text-sm' }, content.tabContent1)
        )
    },
    ProgressBarComponent: {
        category: 'Content',
        name: "Progress Bar",
        icon: ICONS.progressBar,
        default: {
            size: { width: 300, height: 30 },
            content: { progressPercentage: 75 }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full bg-gray-200 rounded-full overflow-hidden' },
            React.createElement('div', { className: 'bg-blue-500 h-full rounded-full', style: { width: `${content.progressPercentage || 0}%` } })
        )
    },
    AlertComponent: {
        category: 'Content',
        name: "Alert Message",
        icon: ICONS.alert,
        default: {
            size: { width: 400, height: 80 },
            content: { message: "This is an important alert message!", type: 'info' }
        },
        render: ({ content }) => {
            const alertClasses = {
                info: 'bg-blue-100 border-blue-400 text-blue-800',
                warning: 'bg-yellow-100 border-yellow-400 text-yellow-800',
                error: 'bg-red-100 border-red-400 text-red-800',
                success: 'bg-green-100 border-green-400 text-green-800',
            };
            const type = content.type || 'info';
            return React.createElement(
                'div',
                { className: `w-full h-full p-4 rounded-md flex items-center border ${alertClasses[type]}` },
                React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round', className: 'mr-3' },
                    React.createElement('circle', { cx: '12', cy: '12', r: '10' }),
                    React.createElement('line', { x1: '12', y1: '8', x2: '12', y2: '12' }),
                    React.createElement('line', { x1: '12', y1: '16', x2: '12.01', y2: '16' })
                ),
                React.createElement('span', { className: 'text-sm' }, content.message)
            );
        }
    },
    BadgeComponent: {
        category: 'Content',
        name: "Badge",
        icon: ICONS.badge,
        default: {
            size: { width: 100, height: 30 },
            content: { text: "New", color: 'blue' }
        },
        render: ({ content }) => React.createElement(
            'span',
            { className: 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 w-full h-full justify-center' },
            content.text
        )
    },
    BreadcrumbsComponent: {
        category: 'Navigation',
        name: "Breadcrumbs",
        icon: ICONS.breadcrumbs,
        default: {
            size: { width: 400, height: 40 },
            content: { path: "Home / Category / Product" }
        },
        render: ({ content }) => React.createElement(
            'nav',
            { className: 'flex w-full h-full items-center text-sm text-gray-500' },
            React.createElement('ol', { className: 'flex space-x-2' },
                (content.path || '').split('/').map((link, index) => React.createElement('li', { key: index },
                    index > 0 && React.createElement('span', { className: 'mr-2' }, '/'),
                    React.createElement('a', { href: '#', className: 'hover:text-gray-700' }, link.trim())
                ))
            )
        )
    },
    PaginationComponent: {
        category: 'Navigation',
        name: "Pagination",
        icon: ICONS.pagination,
        default: {
            size: { width: 300, height: 40 },
            content: { currentPage: 1, totalPages: 5 }
        },
        render: ({ content }) => {
            const { currentPage, totalPages } = content;
            const pages = Array.from({ length: totalPages || 0 }, (_, i) => i + 1);
            return React.createElement(
                'nav',
                { className: 'flex justify-center items-center space-x-2 w-full h-full' },
                React.createElement('button', { className: 'px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100' }, "Previous"),
                pages.map(page => React.createElement('span', { key: page, className: `px-3 py-1 rounded-md ${page === currentPage ? 'bg-blue-500 text-white' : 'border border-gray-300 text-gray-700'}` }, page)),
                React.createElement('button', { className: 'px-3 py-1 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100' }, "Next")
            );
        }
    },
    CommentComponent: {
        category: 'Content',
        name: "Comment",
        icon: ICONS.comment,
        default: {
            size: { width: 400, height: 120 },
            content: { author: 'Commenter Name', date: 'July 25, 2024', commentText: 'This is a sample comment text. Great article!' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full bg-white p-4 rounded-lg shadow-sm border border-gray-200' },
            React.createElement('div', { className: 'flex items-center mb-2' },
                React.createElement('span', { className: 'font-semibold text-gray-800 mr-2' }, content.author),
                React.createElement('span', { className: 'text-xs text-gray-500' }, content.date)
            ),
            React.createElement('p', { className: 'text-sm text-gray-700' }, content.commentText)
        )
    },
    SocialLinksComponent: {
        category: 'Navigation',
        name: "Social Links",
        icon: ICONS.socialLinks,
        default: {
            size: { width: 200, height: 40 },
            content: { facebookLink: '#', twitterLink: '#', linkedinLink: '#' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'flex space-x-4 w-full h-full items-center justify-center' },
            React.createElement('a', { href: content.facebookLink, className: 'text-gray-600 hover:text-blue-500' },
                React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: '24', height: '24', viewBox: '0 0 24 24', fill: 'currentColor' }, React.createElement('path', { d: 'M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.243-1.333 1.542-1.333h2.458v-4h-3.5c-4 0-5 3.104-5 5v2.667z' }))
            ),
            React.createElement('a', { href: content.twitterLink, className: 'text-gray-600 hover:text-blue-500' },
                React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: '24', height: '24', viewBox: '0 0 24 24', fill: 'currentColor' }, React.createElement('path', { d: 'M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.407 0-6.17 2.763-6.17 6.17 0 .485.055.958.162 1.404-5.13-.259-9.664-2.728-12.708-6.472-.53.91-.837 1.972-.837 3.1.0 2.132 1.085 4.004 2.726 5.107-.996-.032-1.93-.305-2.75-.714v.077c0 2.99 2.13 5.47 4.943 6.046-.51.137-1.045.21-1.59.21-.387.0-.0-.0-.0-.0 2.793 4.36 8.62 7.502 16.297 7.502 19.553.0 32.075-16.229 32.075-30.347.0-.464-.015-.92-.048-1.373 1.32-.952 2.47-2.14 3.38-3.485z' }))
            ),
            React.createElement('a', { href: content.linkedinLink, className: 'text-gray-600 hover:text-blue-500' },
                React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: '24', height: '24', viewBox: '0 0 24 24', fill: 'currentColor' }, React.createElement('path', { d: 'M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.381 1.11-2.5 2.48-2.5s2.48 1.119 2.48 2.5zm.02 6.5h-5s.002 14 0 14h5v-14zM12 9.5c-1.285 0-2.563.477-3.57 1.484l-2.93 2.93c-.997.997-1.48 2.274-1.48 3.57v.002c0 1.285.477 2.563 1.484 3.57l2.93 2.93c.997.997 2.274 1.48 3.57 1.48h.002c1.285 0 2.563-.477 3.57-1.484l2.93-2.93c.997-.997 1.48-2.274 1.48-3.57v-.002c0-1.285-.477-2.563-1.484-3.57l-2.93-2.93c-.997-.997-2.274-1.48-3.57-1.48z' }))
            )
        )
    },
    MapComponent: {
        category: 'Content',
        name: "Map Embed",
        icon: ICONS.map,
        default: {
            size: { width: 500, height: 300 },
            content: { embedSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.218001605389!2d144.9630578153164!3d-37.81627997975191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642b9d14a5b9b%3A0x5045678462cf120!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1678234567890!5m2!1sen!2sus', mapTitle: 'Our Location' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full flex flex-col' },
            React.createElement('h3', { className: 'text-lg font-semibold mb-2 text-gray-800' }, content.mapTitle),
            React.createElement('iframe', { className: 'w-full h-full border-0 rounded-md', loading: 'lazy', allowFullScreen: true, referrerPolicy: 'no-referrer-when-downgrade', src: content.embedSrc, title: 'Map Embed' })
        )
    },
    VideoPlayerComponent: {
        category: 'Media',
        name: "Video Player",
        icon: ICONS.videoPlayer,
        default: {
            size: { width: 560, height: 315 },
            content: { videoSrc: 'https://www.youtube.com/embed/dQw4w9WgXcQ', videoTitle: 'Sample Video' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full relative overflow-hidden rounded-md' },
            React.createElement('iframe', { className: 'absolute top-0 left-0 w-full h-full', src: content.videoSrc, frameBorder: '0', allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture', allowFullScreen: true, title: content.videoTitle })
        )
    },
    AudioPlayerComponent: {
        category: 'Media',
        name: "Audio Player",
        icon: ICONS.audioPlayer,
        default: {
            size: { width: 300, height: 50 },
            content: { audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', audioTitle: 'Sample Audio Track' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full flex items-center justify-center bg-gray-100 rounded-md p-2' },
            React.createElement('audio', { controls: true, className: 'w-full', src: content.audioSrc },
                React.createElement('source', { src: content.audioSrc, type: 'audio/mpeg' }),
                "Your browser does not support the audio element."
            )
        )
    },
    ProductCardComponent: {
        category: 'E-commerce',
        name: "Product Card",
        icon: ICONS.productCard,
        default: {
            size: { width: 280, height: 400 },
            content: { productName: "Awesome Gadget", productPrice: "$99.99", productImage: 'https://placehold.co/280x200/abcdef/fedcba?text=Product', productDescription: "A brief description of the product.", buttonText: "Add to Cart" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full bg-white rounded-lg shadow-md overflow-hidden flex flex-col' },
            React.createElement('img', { src: content.productImage, alt: 'Product Image', className: 'w-full h-1/2 object-cover' }),
            React.createElement('div', { className: 'p-4 flex flex-col flex-grow space-y-2' },
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, content.productName),
                React.createElement('p', { className: 'text-blue-600 font-bold' }, content.productPrice),
                React.createElement('p', { className: 'text-sm text-gray-600 flex-grow' }, content.productDescription),
                React.createElement('button', { className: 'bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 w-full' }, content.buttonText)
            )
        )
    },
    ShoppingCartSummary: {
        category: 'E-commerce',
        name: "Shopping Cart Summary",
        icon: ICONS.shoppingCart,
        default: {
            size: { width: 350, height: 300 },
            content: {
                cartTitle: "Your Cart",
                items: [
                    { name: 'Item A', price: '$10.00', qty: 1 },
                    { name: 'Item B', price: '$25.00', qty: 2 }
                ],
                totalText: "Total:",
                totalAmount: "$60.00",
                checkoutButtonText: "Proceed to Checkout"
            }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full bg-white rounded-lg shadow-md p-6 flex flex-col space-y-4' },
            React.createElement('h2', { className: 'text-xl font-bold text-gray-800 mb-4' }, content.cartTitle),
            React.createElement('div', { className: 'space-y-2 flex-grow overflow-y-auto' },
                (content.items || []).map((item, index) => React.createElement('div', { key: index, className: 'flex justify-between items-center text-sm text-gray-700' },
                    React.createElement('span', null, item.name),
                    React.createElement('span', null, `${item.qty} x ${item.price}`)
                ))
            ),
            React.createElement('div', { className: 'flex justify-between items-center font-bold text-lg border-t pt-4' },
                React.createElement('span', null, content.totalText),
                React.createElement('span', null, content.totalAmount)
            ),
            React.createElement('button', { className: 'bg-green-600 text-white p-3 rounded-md hover:bg-green-700 w-full' }, content.checkoutButtonText)
        )
    },
    BlogPostCardComponent: {
        category: 'Blog',
        name: "Blog Post Card",
        icon: ICONS.blogPostCard,
        default: {
            size: { width: 320, height: 380 },
            content: { postTitle: "My Awesome Blog Post", postImage: 'https://placehold.co/320x180/abcdef/fedcba?text=Blog+Post', postExcerpt: "A short summary of the blog post, enticing the reader to click and learn more.", readMoreText: "Read More", authorName: "Jane Doe", publishDate: "July 26, 2024" }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full bg-white rounded-lg shadow-md overflow-hidden flex flex-col' },
            React.createElement('img', { src: content.postImage, alt: 'Blog Post Image', className: 'w-full h-48 object-cover' }),
            React.createElement('div', { className: 'p-4 flex flex-col flex-grow space-y-2' },
                React.createElement('h3', { className: 'text-xl font-semibold text-gray-900' }, content.postTitle),
                React.createElement('p', { className: 'text-sm text-gray-600 flex-grow' }, content.postExcerpt),
                React.createElement('div', { className: 'flex justify-between items-center text-xs text-gray-500 mt-2' },
                    React.createElement('span', null, content.authorName),
                    React.createElement('span', null, content.publishDate)
                ),
                React.createElement('a', { href: '#', className: 'text-blue-600 hover:underline mt-2' }, content.readMoreText)
            )
        )
    },
    BlogListSection: {
        category: 'Blog',
        name: "Blog List Section",
        icon: ICONS.blogList,
        default: {
            size: { width: 900, height: 600 },
            content: {
                sectionTitle: "Latest Blog Posts",
                posts: [
                    { postTitle: "First Post", postImage: 'https://placehold.co/320x180/a1a1a1/ffffff?text=Post+1', postExcerpt: 'Summary of first post.', authorName: 'Author A', publishDate: 'Aug 1, 2024' },
                    { postTitle: "Second Post", postImage: 'https://placehold.co/320x180/b2b2b2/ffffff?text=Post+2', postExcerpt: 'Summary of second post.', authorName: 'Author B', publishDate: 'Aug 2, 2024' },
                    { postTitle: "Third Post", postImage: 'https://placehold.co/320x180/c3c3c3/ffffff?text=Post+3', postExcerpt: 'Summary of third post.', authorName: 'Author C', publishDate: 'Aug 3, 2024' }
                ]
            }
        },
        render: ({ content }) => React.createElement(
            'section',
            { className: 'w-full h-full p-8 bg-gray-50 flex flex-col items-center space-y-8' },
            React.createElement('h2', { className: 'text-3xl font-bold text-gray-800' }, content.sectionTitle),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl' },
                (content.posts || []).map((post, index) => React.createElement('div', { key: index, className: 'bg-white rounded-lg shadow-md overflow-hidden flex flex-col' },
                    React.createElement('img', { src: post.postImage, alt: 'Blog Post Image', className: 'w-full h-48 object-cover' }),
                    React.createElement('div', { className: 'p-4 flex flex-col flex-grow space-y-2' },
                        React.createElement('h3', { className: 'text-xl font-semibold text-gray-900' }, post.postTitle),
                        React.createElement('p', { className: 'text-sm text-gray-600 flex-grow' }, post.postExcerpt),
                        React.createElement('div', { className: 'flex justify-between items-center text-xs text-gray-500 mt-2' },
                            React.createElement('span', null, post.authorName),
                            React.createElement('span', null, post.publishDate)
                        ),
                        React.createElement('a', { href: '#', className: 'text-blue-600 hover:underline mt-2' }, 'Read More')
                    )
                ))
            )
        )
    },
    TestimonialCarousel: {
        category: 'Content',
        name: "Testimonial Carousel",
        icon: ICONS.testimonial,
        default: {
            size: { width: 700, height: 300 },
            content: {
                carouselTitle: "What Our Clients Say",
                testimonials: [
                    { quote: "This product changed everything for us!", customerName: 'Client A', customerTitle: 'CEO, Company X' },
                    { quote: "Incredible quality and support, highly recommend.", customerName: 'Client B', customerTitle: 'Founder, Startup Y' },
                    { quote: "A truly indispensable tool for our daily operations.", customerName: 'Client C', customerTitle: 'Manager, Business Z' }
                ]
            }
        },
        render: ({ content }) => React.createElement(
            'section',
            { className: 'w-full h-full p-8 bg-blue-50 flex flex-col items-center space-y-8' },
            React.createElement('h2', { className: 'text-3xl font-bold text-blue-800' }, content.carouselTitle),
            React.createElement('div', { className: 'relative w-full max-w-2xl overflow-hidden' },
                (content.testimonials || []).map((testimonial, index) => React.createElement('div', { key: index, className: 'bg-white p-6 rounded-lg shadow-md text-center space-y-3 mx-auto' },
                    React.createElement('p', { className: 'italic text-gray-700 mb-2' }, `"${testimonial.quote}"`),
                    React.createElement('p', { className: 'font-semibold text-gray-900' }, testimonial.customerName),
                    React.createElement('p', { className: 'text-sm text-gray-500' }, testimonial.customerTitle)
                ))
            )
        )
    },
    LoadingSpinnerComponent: {
        category: 'Misc',
        name: "Loading Spinner",
        icon: ICONS.loadingSpinner,
        default: {
            size: { width: 60, height: 60 },
            content: {}
        },
        render: () => React.createElement(
            'div',
            { className: 'w-full h-full flex items-center justify-center' },
            React.createElement('div', { className: 'animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500' })
        )
    },
    EmptyStateComponent: {
        category: 'Misc',
        name: "Empty State",
        icon: ICONS.emptyState,
        default: {
            size: { width: 400, height: 200 },
            content: { message: "No items found. Add some to get started!", iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="10" y2="9"></line></svg>' }
        },
        render: ({ content }) => React.createElement(
            'div',
            { className: 'w-full h-full flex flex-col items-center justify-center p-4 bg-gray-50 text-gray-500 rounded-md border border-dashed border-gray-300 text-center space-y-3' },
            React.createElement('div', { dangerouslySetInnerHTML: { __html: content.iconSvg }, className: 'text-gray-400' }),
            React.createElement('p', { className: 'text-sm' }, content.message)
        )
    },
    HeaderSimpleComponent: {
        category: 'Navigation',
        name: "Simple Header",
        icon: ICONS.navbar,
        default: {
            size: { width: 800, height: 80 },
            content: { logoText: 'Your Brand', navLinks: 'Home, About, Services, Contact' }
        },
        render: ({ content }) => React.createElement(
            'header',
            { className: 'w-full h-full bg-white shadow-sm p-4 flex items-center justify-between' },
            React.createElement('div', { className: 'text-xl font-bold text-gray-800' }, content.logoText),
            React.createElement('nav', null,
                React.createElement('ul', { className: 'flex space-x-6' },
                    (content.navLinks || '').split(',').map((link, index) => React.createElement('li', { key: index }, React.createElement('a', { href: '#', className: 'text-gray-600 hover:text-blue-500' }, link.trim())))
                )
            )
        )
    },
    FooterSimpleComponent: {
        category: 'Footer',
        name: "Simple Footer",
        icon: ICONS.footer,
        default: {
            size: { width: 800, height: 100 },
            content: { copyright: '© 2024 All rights reserved.', links: 'Privacy, Terms' }
        },
        render: ({ content }) => React.createElement(
            'footer',
            { className: 'w-full h-full bg-gray-800 text-gray-400 p-4 flex flex-col items-center justify-center text-sm space-y-2' },
            React.createElement('p', null, content.copyright),
            React.createElement('div', { className: 'space-x-4' },
                (content.links || '').split(',').map((link, index) => React.createElement('a', { key: index, href: '#', className: 'hover:text-white' }, link.trim()))
            )
        )
    }
};

