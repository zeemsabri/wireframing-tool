import React from 'react';

// The SVG icon for the VideoPlayer component.
export const VideoPlayerIcon = (props) => (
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
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <polygon points="10 9 16 12 10 15 10 9" />
    </svg>
);

// A VideoPlayer component that embeds an iframe for a video.
// It accepts a 'content' prop with 'videoSrc' and 'videoTitle' fields.
export const VideoPlayer = ({ content }) => {
    return (
        <div className="w-full h-full relative overflow-hidden rounded-md shadow-md" style={{ paddingTop: '56.25%' }}>
            <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={content.videoSrc}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen={true}
                title={content.videoTitle}
            ></iframe>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderVideoPlayer = {
    category: 'Media',
    name: "Video Player",
    icon: VideoPlayerIcon,
    default: {
        size: { width: 600, height: 400 },
        content: {
            videoTitle: "Sample Video",
            videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ"
        }
    },
    component: VideoPlayer
};
