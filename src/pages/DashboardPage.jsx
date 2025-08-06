import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProjects, getWireframesForProject, createWireframe } from '../api/projectApi';
import { logout } from '../api/authApi';
import { useAuth } from '../components/auth/AuthProvider';

const DashboardPage = () => {
  const [projects, setProjects] = useState([]);
  const [wireframes, setWireframes] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newWireframeName, setNewWireframeName] = useState('');
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [isCreatingWireframe, setIsCreatingWireframe] = useState(false);

  const navigate = useNavigate();
  const { user, clearUser } = useAuth();

  // Fetch projects on component mount
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const response = await getProjects();
        setProjects(response.data);

        // Load wireframes for each project
        if (response.data.length > 0) {
          setActiveProjectId(response.data[0].id);
          await fetchWireframesForProject(response.data[0].id);
        }
      } catch (err) {
        console.error('Error fetching projects:', err);
        setError('Failed to load projects. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Fetch wireframes for a project
  const fetchWireframesForProject = async (projectId) => {
    try {
      const response = await getWireframesForProject(projectId);
      setWireframes(prev => ({
        ...prev,
        [projectId]: response.data
      }));
    } catch (err) {
      console.error(`Error fetching wireframes for project ${projectId}:`, err);
      setError(`Failed to load wireframes for project. Please try again.`);
    }
  };

  // Handle project selection
  const handleProjectSelect = async (projectId) => {
    setActiveProjectId(projectId);

    // Load wireframes if not already loaded
    if (!wireframes[projectId]) {
      await fetchWireframesForProject(projectId);
    }
  };

  // Handle creating a new wireframe
  const handleCreateWireframe = async (e) => {
    e.preventDefault();

    if (!newWireframeName.trim() || !activeProjectId) {
      return;
    }

    try {
      setIsCreatingWireframe(true);
      const response = await createWireframe(activeProjectId, { name: newWireframeName });

      console.log(response);
      // Update wireframes list
      setWireframes(prev => ({
        ...prev,
        [activeProjectId]: [...(prev[activeProjectId] || []), response.data]
      }));

      // Reset form
      setNewWireframeName('');

      // Prepare wireframe data to pass to the editor
      const wireframeData = encodeURIComponent(JSON.stringify(response));

      // Navigate to the editor with the new wireframe and pass data
      navigate(`/project/${activeProjectId}/${response.data.wireframe.id}?wireframeData=${wireframeData}`);
    } catch (err) {
      console.error('Error creating wireframe:', err);
      setError('Failed to create wireframe. Please try again.');
    } finally {
      setIsCreatingWireframe(false);
    }
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      clearUser();
      navigate('/login');
    } catch (err) {
      console.error('Error logging out:', err);
    }
  };

  // Loading state
  if (isLoading && projects.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-800">Wireframe Pro</h1>
          <div className="flex items-center gap-4">
            {user && (
              <span className="text-sm text-slate-600">
                {user.name || user.email}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium text-slate-700">No projects found</h2>
            <p className="mt-2 text-sm text-slate-500">
              You don't have any projects yet. Please contact your administrator to create one.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Project list */}
            <div className="md:col-span-1">
              <h2 className="text-lg font-medium text-slate-800 mb-4">Your Projects</h2>
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <ul className="divide-y divide-slate-200">
                  {projects.map(project => (
                    <li key={project.id}>
                      <div>
                        <button
                          onClick={() => handleProjectSelect(project.id)}
                          className={`w-full px-4 py-3 text-left hover:bg-slate-50 transition-colors ${
                            activeProjectId === project.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                          }`}
                        >
                          <h3 className="font-medium text-slate-800">{project.name}</h3>
                          {project.description && (
                            <p className="text-sm text-slate-500 mt-1 truncate">{project.description}</p>
                          )}
                        </button>
                        <div className="px-4 pb-2">
                          <button
                            onClick={() => navigate(`/project/${project.id}/latest-wireframe`)}
                            className="text-xs text-blue-600 hover:text-blue-800"
                          >
                            View Latest Wireframe
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Wireframes */}
            <div className="md:col-span-2">
              {activeProjectId && (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-medium text-slate-800">
                      Wireframes for {projects.find(p => p.id === activeProjectId)?.name}
                    </h2>
                    <button
                      onClick={() => document.getElementById('new-wireframe-dialog').showModal()}
                      className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      + New Wireframe
                    </button>
                  </div>

                  {/* Wireframes grid */}
                  {wireframes[activeProjectId]?.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {wireframes[activeProjectId].map(wireframe => (
                        <div
                          key={wireframe.id}
                          className="bg-white rounded-lg shadow overflow-hidden hover:shadow-md transition-shadow"
                        >
                          <div className="h-32 bg-slate-100 border-b flex items-center justify-center">
                            <svg
                              className="w-12 h-12 text-slate-400"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <rect width="18" height="18" x="3" y="3" rx="2" strokeWidth="2" />
                              <path d="M3 9h18" strokeWidth="2" />
                            </svg>
                          </div>
                          <div className="p-4">
                            <h3 className="font-medium text-slate-800">{wireframe.name}</h3>
                            <p className="text-xs text-slate-500 mt-1">
                              {wireframe.updated_at
                                ? `Updated ${new Date(wireframe.updated_at).toLocaleDateString()}`
                                : 'New wireframe'}
                            </p>
                            <button
                              onClick={() => navigate(`/project/${activeProjectId}/${wireframe.id}`)}
                              className="mt-3 w-full px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
                            >
                              Open
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-lg shadow p-6 text-center">
                      <p className="text-slate-600">No wireframes found for this project.</p>
                      <p className="text-sm text-slate-500 mt-1">
                        Click the "New Wireframe" button to create one.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* New Wireframe Dialog */}
        <dialog id="new-wireframe-dialog" className="rounded-lg shadow-lg p-0 backdrop:bg-slate-900/50">
          <div className="w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-medium text-slate-800 mb-4">Create New Wireframe</h3>
              <form onSubmit={handleCreateWireframe}>
                <div className="mb-4">
                  <label htmlFor="wireframe-name" className="block text-sm font-medium text-slate-700 mb-1">
                    Wireframe Name
                  </label>
                  <input
                    type="text"
                    id="wireframe-name"
                    value={newWireframeName}
                    onChange={(e) => setNewWireframeName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                      focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="Enter wireframe name"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setNewWireframeName('');
                      document.getElementById('new-wireframe-dialog').close();
                    }}
                    className="px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isCreatingWireframe || !newWireframeName.trim()}
                    className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCreatingWireframe ? 'Creating...' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </dialog>
      </main>
    </div>
  );
};

export default DashboardPage;