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

// Icons for the component palette
export const ICONS = {
  chevronLeft: createSvg(
    { width: "20", height: "20" },
    React.createElement('polyline', { points: "15 18 9 12 15 6" })
  ),
  chevronRight: createSvg(
    { width: "20", height: "20" },
    React.createElement('polyline', { points: "9 18 15 12 9 6" })
  ),
  hero: createSvg(
    {},
    React.createElement('rect', { width: "18", height: "10", x: "3", y: "11", rx: "2" }),
    React.createElement('path', { d: "m7 11-4 4" }),
    React.createElement('path', { d: "M21 11.1c.33.34.66.68 1 1" }),
    React.createElement('path', { d: "m21 16-4-4" }),
    React.createElement('path', { d: "M3 21h18" }),
    React.createElement('path', { d: "M12 3v8" })
  ),
  image: createSvg(
    {},
    React.createElement('rect', { width: "18", height: "18", x: "3", y: "3", rx: "2" }),
    React.createElement('circle', { cx: "9", cy: "9", r: "2" }),
    React.createElement('path', { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })
  ),
  text: createSvg(
    {},
    React.createElement('path', { d: "M17 6.1H3" }),
    React.createElement('path', { d: "M21 12.1H3" }),
    React.createElement('path', { d: "M15.1 18.1H3" })
  ),
  button: createSvg(
    {},
    React.createElement('rect', { width: "18", height: "10", x: "3", y: "7", rx: "2" }),
    React.createElement('path', { d: "M8 12h8" })
  ),
  input: createSvg(
    {},
    React.createElement('rect', { width: "20", height: "8", x: "2", y: "10", rx: "2" }),
    React.createElement('path', { d: "M8 14h.01" })
  ),
  navbar: createSvg(
    {},
    React.createElement('rect', { width: "20", height: "6", x: "2", y: "4", rx: "1" }),
    React.createElement('path', { d: "M6 8h.01" }),
    React.createElement('path', { d: "M10 8h.01" }),
    React.createElement('path', { d: "M14 8h.01" })
  ),
  trash: createSvg(
    { width: "16", height: "16" },
    React.createElement('path', { d: "M3 6h18" }),
    React.createElement('path', { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }),
    React.createElement('path', { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
  ),
  copy: createSvg(
    { width: "16", height: "16" },
    React.createElement('rect', { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
    React.createElement('path', { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
  ),
  upload: createSvg(
    { width: "16", height: "16" },
    React.createElement('path', { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    React.createElement('polyline', { points: "17 8 12 3 7 8" }),
    React.createElement('line', { x1: "12", x2: "12", y1: "3", y2: "15" })
  ),
  download: createSvg(
    { width: "16", height: "16" },
    React.createElement('path', { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    React.createElement('polyline', { points: "7 10 12 15 17 10" }),
    React.createElement('line', { x1: "12", x2: "12", y1: "15", y2: "3" })
  ),
  container: createSvg(
    {},
    React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" })
  ),
  heading: createSvg(
    {},
    React.createElement('path', { d: "M6 12h12M6 5v14m12-14v14" })
  ),
  hr: createSvg(
    {},
    React.createElement('line', { x1: "3", y1: "12", x2: "21", y2: "12" })
  ),
  textarea: createSvg(
    {},
    React.createElement('path', { d: "M3 12h18M3 7h18M3 17h12" })
  ),
  checkbox: createSvg(
    {},
    React.createElement('polyline', { points: "9 11 12 14 22 4" }),
    React.createElement('path', { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
  ),
  radio: createSvg(
    {},
    React.createElement('circle', { cx: "12", cy: "12", r: "10" }),
    React.createElement('circle', { cx: "12", cy: "12", r: "4" })
  ),
  select: createSvg(
    {},
    React.createElement('rect', { x: "3", y: "4", width: "18", height: "6", rx: "2" }),
    React.createElement('path', { d: "m6 8 6 6 6-6" })
  ),
  card: createSvg(
    {},
    React.createElement('rect', { x: "2", y: "5", width: "20", height: "14", rx: "2" }),
    React.createElement('path', { d: "M2 10h20" })
  ),
  table: createSvg(
    {},
    React.createElement('rect', { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }),
    React.createElement('line', { x1: "3", y1: "9", x2: "21", y2: "9" }),
    React.createElement('line', { x1: "3", y1: "15", x2: "21", y2: "15" }),
    React.createElement('line', { x1: "12", y1: "3", x2: "12", y2: "21" })
  ),
  modal: createSvg(
    {},
    React.createElement('rect', { x: "5", y: "3", width: "14", height: "18", rx: "2" }),
    React.createElement('path', { d: "M9 7h6" }),
    React.createElement('path', { d: "M9 11h6" }),
    React.createElement('path', { d: "M9 15h4" })
  ),
  avatar: createSvg(
    {},
    React.createElement('circle', { cx: "12", cy: "8", r: "5" }),
    React.createElement('path', { d: "M20 21a8 8 0 0 0-16 0" })
  ),
};

// Component definitions
export const COMPONENT_DEFS = {
  Container: {
    category: 'Layout',
    name: "Container",
    icon: ICONS.container,
    default: {
      size: { width: 400, height: 200 },
      content: {}
    },
    render: () => React.createElement(
      'div',
      { className: "h-full w-full bg-slate-100 border-2 border-dashed border-slate-400 rounded-lg" }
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
      content: {}
    },
    render: () => React.createElement(
      'div',
      { className: "h-full w-full bg-slate-200 border-2 border-dashed border-slate-400 rounded-full flex items-center justify-center text-slate-400" },
      ICONS.avatar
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
      { className: "p-2" },
      React.createElement('p', { className: "text-sm text-slate-700" }, content.text)
    )
  },
  
  Input: {
    category: 'Forms',
    name: "Input",
    icon: ICONS.input,
    default: {
      size: { width: 240, height: 40 },
      content: { placeholder: "Enter text..." }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "flex items-center h-full w-full bg-white rounded-md text-sm text-slate-500 border-2 border-dashed border-slate-400 px-3" },
      content.placeholder
    )
  },
  
  Textarea: {
    category: 'Forms',
    name: "Text Area",
    icon: ICONS.textarea,
    default: {
      size: { width: 240, height: 80 },
      content: { placeholder: "Enter more text..." }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "h-full w-full bg-white rounded-md text-sm text-slate-500 border-2 border-dashed border-slate-400 p-3" },
      content.placeholder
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
      'div',
      { className: "flex items-center justify-center h-full w-full bg-slate-800 text-white rounded-md text-sm font-semibold" },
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
      { className: "flex items-center gap-2" },
      React.createElement('div', { className: "w-5 h-5 border-2 border-slate-400 rounded" }),
      React.createElement('span', { className: "text-sm text-slate-700" }, content.label)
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
      { className: "flex items-center gap-2" },
      React.createElement('div', { className: "w-5 h-5 border-2 border-slate-400 rounded-full" }),
      React.createElement('span', { className: "text-sm text-slate-700" }, content.label)
    )
  },
  
  Select: {
    category: 'Forms',
    name: "Select",
    icon: ICONS.select,
    default: {
      size: { width: 180, height: 40 },
      content: { text: "Choose an option" }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "flex items-center justify-between h-full w-full bg-white rounded-md text-sm text-slate-700 border-2 border-dashed border-slate-400 px-3" },
      React.createElement('span', null, content.text),
      React.createElement(
        'svg',
        { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24" },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M19 9l-7 7-7-7" })
      )
    )
  },
  
  Image: {
    category: 'Content',
    name: "Image",
    icon: ICONS.image,
    default: {
      size: { width: 300, height: 200 },
      content: { alt: "Placeholder Image" }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "flex items-center justify-center h-full w-full p-4 border-2 border-dashed border-slate-400 bg-slate-100 rounded-lg text-slate-500 font-sans text-sm" },
      React.createElement(
        'div',
        { className: "text-center" },
        ICONS.image,
        React.createElement('span', { className: "mt-2 block" }, content.alt)
      )
    )
  },
  
  Navbar: {
    category: 'Content',
    name: "Navbar",
    icon: ICONS.navbar,
    default: {
      size: { width: 600, height: 60 },
      content: { logo: "Logo", links: "Home,About,Contact" }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "flex items-center justify-between h-full w-full bg-slate-100 rounded-lg text-sm font-medium border-2 border-dashed border-slate-400 px-4" },
      React.createElement('div', { className: "font-bold text-slate-800" }, content.logo),
      React.createElement(
        'div',
        { className: "flex gap-4 text-slate-600" },
        content.links.split(',').map(link => 
          React.createElement('span', { key: link }, link.trim())
        )
      )
    )
  },
  
  HeroSection: {
    category: 'Content',
    name: "Hero Section",
    icon: ICONS.hero,
    default: {
      size: { width: 500, height: 220 },
      content: {
        heading: "Welcome to Our Site",
        subheading: "Your amazing subtitle goes here.",
        buttonText: "Learn More"
      }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "flex flex-col items-center justify-center h-full p-6 text-center bg-slate-100 border-2 border-dashed border-slate-400 rounded-lg" },
      React.createElement('h3', { className: "text-2xl font-bold text-slate-800" }, content.heading),
      React.createElement('p', { className: "text-md text-slate-600 mt-2" }, content.subheading),
      React.createElement(
        'div',
        { className: "mt-4 px-4 py-2 bg-slate-800 text-white rounded-md text-sm font-semibold" },
        content.buttonText
      )
    )
  },
  
  Card: {
    category: 'Content',
    name: "Card",
    icon: ICONS.card,
    default: {
      size: { width: 250, height: 300 },
      content: {
        title: "Card Title",
        text: "Some quick example text to build on the card title."
      }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "h-full w-full bg-white border-2 border-dashed border-slate-400 rounded-lg shadow-sm p-4 flex flex-col" },
      React.createElement('div', { className: "h-32 bg-slate-200 rounded mb-4" }),
      React.createElement('h4', { className: "font-bold text-slate-800 mb-1" }, content.title),
      React.createElement('p', { className: "text-xs text-slate-600 flex-grow" }, content.text)
    )
  },
  
  Table: {
    category: 'Content',
    name: "Table",
    icon: ICONS.table,
    default: {
      size: { width: 500, height: 200 },
      content: {
        headers: "Col 1,Col 2,Col 3",
        rows: "Val A,Val B,Val C\nVal D,Val E,Val F"
      }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "h-full w-full border-2 border-dashed border-slate-400 rounded-lg p-2 text-xs" },
      React.createElement(
        'table',
        { className: "w-full" },
        React.createElement(
          'thead',
          null,
          React.createElement(
            'tr',
            { className: "border-b-2 border-dashed border-slate-400" },
            content.headers.split(',').map(h => 
              React.createElement('th', { key: h, className: "p-1 text-left font-bold" }, h.trim())
            )
          )
        ),
        React.createElement(
          'tbody',
          null,
          content.rows.split('\n').map((row, i) => 
            React.createElement(
              'tr',
              { key: i, className: "border-b border-dashed border-slate-300" },
              row.split(',').map((cell, j) => 
                React.createElement('td', { key: j, className: "p-1" }, cell.trim())
              )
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
      content: {
        title: "Modal Title",
        text: "This is the modal body text."
      }
    },
    render: ({ content }) => React.createElement(
      'div',
      { className: "h-full w-full bg-white border-2 border-dashed border-slate-400 rounded-lg shadow-lg p-4 flex flex-col" },
      React.createElement(
        'h4',
        { className: "font-bold text-slate-800 mb-2 pb-2 border-b-2 border-dashed border-slate-300" },
        content.title
      ),
      React.createElement('p', { className: "text-sm text-slate-600 py-2 flex-grow" }, content.text),
      React.createElement(
        'div',
        { className: "flex justify-end gap-2 pt-2 border-t-2 border-dashed border-slate-300" },
        React.createElement('div', { className: "px-3 py-1 bg-slate-200 rounded text-sm" }, "Close"),
        React.createElement('div', { className: "px-3 py-1 bg-slate-800 text-white rounded text-sm" }, "Save")
      )
    )
  },
};