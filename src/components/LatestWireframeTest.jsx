import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getLatestWireframe } from '../api/editorApi';

/**
 * Test component to verify the latest wireframe endpoint
 * Gets projectId from URL parameters
 */
const LatestWireframeTest = () => {
  const { projectId } = useParams();
  const [wireframe, setWireframe] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLatestWireframe = async () => {
      if (!projectId) return;

      try {
        setIsLoading(true);
        setError(null);

        const response = await getLatestWireframe(projectId);
        setWireframe(response.data);
        console.log('Latest wireframe data:', response.data);
      } catch (err) {
        console.error('Error fetching latest wireframe:', err);
        setError('Failed to load latest wireframe. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchLatestWireframe();
  }, [projectId]);

  if (isLoading) {
    return (
      <div className="p-4 flex justify-center">
        <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-500 text-sm">
        {error}
      </div>
    );
  }

  if (!wireframe) {
    return (
      <div className="p-4 text-slate-500 text-sm text-center">
        No latest wireframe found for this project.
      </div>
    );
  }

  return (
    <div className="p-4 border rounded-md">
      <h2 className="text-lg font-semibold mb-2">Latest Wireframe</h2>
      <div className="space-y-2">
        <p><span className="font-medium">Name:</span> {wireframe.name}</p>
        <p><span className="font-medium">ID:</span> {wireframe.id}</p>
        {wireframe.version && (
          <>
            <p><span className="font-medium">Version:</span> {wireframe.version.number}</p>
            <p><span className="font-medium">Status:</span> {wireframe.version.status}</p>
            <p><span className="font-medium">Created:</span> {new Date(wireframe.version.created_at).toLocaleString()}</p>
          </>
        )}
        <p><span className="font-medium">Components:</span> {wireframe.components ? wireframe.components.length : 0}</p>
      </div>
    </div>
  );
};

export default LatestWireframeTest;