import React from 'react';

// The SVG icon for the AudioPlayer component.
export const AudioPlayerIcon = (props) => (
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
        <circle cx="12" cy="12" r="10" />
        <polygon points="10 8 16 12 10 16 10 8" />
    </svg>
);

// An AudioPlayer component for playing audio files.
// It accepts a 'content' prop with 'audioSrc' and 'audioTitle' fields.
export const AudioPlayer = ({ content }) => {
    return (
        <div className="w-full h-full flex flex-col justify-center bg-gray-100 rounded-md p-4 shadow-sm">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">{content.audioTitle}</h4>
            <audio controls className="w-full rounded-md" src={content.audioSrc}>
                Your browser does not support the audio element.
            </audio>
        </div>
    );
};

// The render object that defines the component's metadata for the properties panel.
export const renderAudioPlayer = {
    category: 'Media',
    name: "Audio Player",
    icon: AudioPlayerIcon,
    default: {
        size: { width: 350, height: 100 },
        content: {
            audioTitle: "Sample Audio",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        }
    },
    component: AudioPlayer
};
