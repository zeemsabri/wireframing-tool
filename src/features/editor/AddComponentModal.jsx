import React, { useState } from 'react';
import { uploadComponent } from '../../api/editorApi';
import sampleComponent from './sampleComponent.json';

const AddComponentModal = ({ isOpen, onClose, onComponentAdded }) => {
    const [jsonInput, setJsonInput] = useState('');
    const [error, setError] = useState(null);
    const [isUploading, setIsUploading] = useState(false);

    if (!isOpen) return null;

    const handleDownloadSample = () => {
        const jsonString = JSON.stringify(sampleComponent, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sample-component.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const validateJson = (data) => {
        if (typeof data !== 'object' || data === null) return 'Input must be a valid JSON object.';
        if (!data.type || typeof data.type !== 'string') return 'Component must have a "type" (string).';
        if (!data.name || typeof data.name !== 'string') return 'Component must have a "name" (string).';
        if (typeof data.definition !== 'object' || data.definition === null) return 'Component must have a "definition" object.';
        if (typeof data.icon !== 'object' || data.icon === null) return 'Component must have an "icon" object.';
        if (!data.icon.name || typeof data.icon.name !== 'string') return 'Icon must have a "name" (string).';
        if (!data.icon.svg_content || typeof data.icon.svg_content !== 'string') return 'Icon must have "svg_content" (string).';
        return null;
    };

    const handleSave = async () => {
        setError(null);
        let parsedData;
        try {
            parsedData = JSON.parse(jsonInput);
        } catch (e) {
            setError('Invalid JSON format.');
            return;
        }

        const validationError = validateJson(parsedData);
        if (validationError) {
            setError(validationError);
            return;
        }

        // The definition needs to be a string for the API
        const payload = {
            ...parsedData,
            definition: JSON.stringify(parsedData.definition)
        };

        setIsUploading(true);
        try {
            await uploadComponent(payload);
            onComponentAdded();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to upload component.');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl">
                <h2 className="text-xl font-bold mb-4">Add New Component</h2>
                <p className="text-sm text-slate-600 mb-4">
                    Paste the component's JSON definition below. You can{' '}
                    <button onClick={handleDownloadSample} className="text-blue-600 hover:underline">
                        download a sample file
                    </button>
                    {' '}to see the required format.
                </p>
                <textarea
                    className="w-full h-64 p-2 border border-slate-300 rounded-md font-mono text-sm"
                    value={jsonInput}
                    onChange={(e) => setJsonInput(e.target.value)}
                    placeholder='Paste component JSON here...'
                />
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                <div className="flex justify-end gap-4 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isUploading}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300"
                    >
                        {isUploading ? 'Saving...' : 'Save Component'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddComponentModal;
