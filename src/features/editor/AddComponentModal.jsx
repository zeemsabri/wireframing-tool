import React, { useState } from 'react';
import { uploadComponent } from '../../api/editorApi';
import sampleComponent from './sampleComponent.json'; // Ensure this is the latest sampleComponent.json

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

    // Define a set of HTML void elements that cannot have children
    const VOID_ELEMENTS = new Set([
        'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
        'link', 'meta', 'param', 'source', 'track', 'wbr'
    ]);

    /**
     * Recursively validates a renderSchema node.
     * @param {object} schemaNode - The current node in the renderSchema.
     * @param {object} contentData - The component's content data for contentKey validation.
     * @param {string} path - The path to the current node for error reporting.
     * @returns {string|null} An error message if invalid, otherwise null.
     */
    const validateRenderSchemaNode = (schemaNode, contentData, path = 'renderSchema') => {
        if (typeof schemaNode !== 'object' || schemaNode === null) {
            return `${path}: Must be a valid object.`;
        }
        if (!schemaNode.tag || typeof schemaNode.tag !== 'string') {
            return `${path}.tag: Must be a string representing an HTML tag.`;
        }

        const tagName = schemaNode.tag.toLowerCase();
        const isVoidElement = VOID_ELEMENTS.has(tagName);

        // Validate props
        if (schemaNode.props !== undefined && typeof schemaNode.props !== 'object') {
            return `${path}.props: Must be an object.`;
        }

        // Validate contentKey and text mutual exclusivity and contentKey existence
        const hasContentKey = schemaNode.contentKey !== undefined;
        const hasText = schemaNode.text !== undefined;

        if (hasContentKey && typeof schemaNode.contentKey !== 'string') {
            return `${path}.contentKey: Must be a string.`;
        }
        if (hasText && typeof schemaNode.text !== 'string') {
            return `${path}.text: Must be a string.`;
        }
        if (hasContentKey && hasText) {
            return `${path}: Cannot have both 'contentKey' and 'text'. 'contentKey' takes precedence.`;
        }
        if (hasContentKey && contentData && contentData[schemaNode.contentKey] === undefined) {
            // This is a warning, but we'll make it an error for strict validation
            return `${path}.contentKey: References a key '${schemaNode.contentKey}' not found in 'content' data.`;
        }

        // Validate children
        if (schemaNode.children !== undefined && !Array.isArray(schemaNode.children)) {
            return `${path}.children: Must be an array.`;
        }

        // Void element specific validation
        if (isVoidElement) {
            if (schemaNode.children !== undefined && schemaNode.children.length > 0) {
                return `${path}: Void element <${tagName}> cannot have children.`;
            }
            if (hasContentKey || hasText) {
                return `${path}: Void element <${tagName}> cannot have 'contentKey' or 'text'. Content should be in 'props' (e.g., src, alt, placeholder).`;
            }
        } else {
            // For non-void elements, recursively validate children
            if (schemaNode.children && Array.isArray(schemaNode.children)) {
                for (let i = 0; i < schemaNode.children.length; i++) {
                    const childError = validateRenderSchemaNode(
                        schemaNode.children[i],
                        contentData,
                        `${path}.children[${i}]`
                    );
                    if (childError) return childError;
                }
            }
        }

        return null; // No error
    };


    const validateJson = (data) => {
        if (typeof data !== 'object' || data === null) return 'Input must be a valid JSON object.';
        if (!data.type || typeof data.type !== 'string') return 'Component must have a "type" (string).';
        if (!data.name || typeof data.name !== 'string') return 'Component must have a "name" (string).';
        if (typeof data.category !== 'string') return 'Component must have a "category" (string).'; // Added category validation
        if (typeof data.definition !== 'object' || data.definition === null) return 'Component must have a "definition" object.';
        if (typeof data.icon !== 'object' || data.icon === null) return 'Component must have an "icon" object.';
        if (!data.icon.name || typeof data.icon.name !== 'string') return 'Icon must have a "name" (string).';
        if (!data.icon.svg_content || typeof data.icon.svg_content !== 'string') return 'Icon must have "svg_content" (string).';

        // Validate definition structure
        if (typeof data.definition.size !== 'object' || data.definition.size === null) return 'Definition must have a "size" object.';
        if (typeof data.definition.size.width !== 'number') return 'Definition.size must have a numeric "width".';
        if (typeof data.definition.size.height !== 'number') return 'Definition.size must have a numeric "height".';
        if (typeof data.definition.content !== 'object' || data.definition.content === null) return 'Definition must have a "content" object.';

        // Validate renderSchema if present
        if (data.definition.renderSchema !== undefined) {
            const schemaError = validateRenderSchemaNode(data.definition.renderSchema, data.definition.content);
            if (schemaError) return `Invalid renderSchema: ${schemaError}`;
        } else {
            // Optional: You could enforce renderSchema presence if all components are expected to use it
            // return 'Definition must contain a "renderSchema" object.';
        }


        return null;
    };

    const handleSave = async () => {
        setError(null);
        let parsedData;
        try {
            parsedData = JSON.parse(jsonInput);
        } catch (e) {
            setError('Invalid JSON format. Please ensure it is valid JSON.');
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
            setError(err.response?.data?.message || 'Failed to upload component. Check server logs for details.');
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
                {error && <p className="text-red-500 text-sm mt-2">Error: {error}</p>}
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
