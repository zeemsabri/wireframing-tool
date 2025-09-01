import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProjects, createWireframe } from '../api/projectApi';
import { logout } from '../api/authApi';
import { useAuth } from '../components/auth/AuthProvider';

// Refactored constants for cleaner code
const STATUS_STYLES = {
  active: 'bg-green-100 text-green-800',
  on_hold: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-blue-100 text-blue-800',
};

const DashboardPage = () => {
  const [allProjects, setAllProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newWireframeName, setNewWireframeName] = useState('');
  const [projectToCreateWireframe, setProjectToCreateWireframe] = useState(null);
  const [isCreatingWireframe, setIsCreatingWireframe] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [toastMessage, setToastMessage] = useState('');

  const navigate = useNavigate();
  const { user, clearUser } = useAuth();

  // Fetch all projects on component mount
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const projects = await getProjects();
        setAllProjects(projects.data);
        setFilteredProjects(projects.data);
      } catch (err) {
        console.error('Error fetching projects:', err);
        setError('Failed to load projects. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Filter projects based on search term and status
  useEffect(() => {
    let tempProjects = allProjects;

    if (filterStatus !== 'all') {
      tempProjects = tempProjects.filter(p => p.status === filterStatus);
    }

    if (searchTerm) {
      tempProjects = tempProjects.filter(p =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.wireframes.some(w => w.name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    setFilteredProjects(tempProjects);
  }, [searchTerm, filterStatus, allProjects]);

  // Handle creating a new wireframe
  const handleCreateWireframe = async (e) => {
    e.preventDefault();
    if (!newWireframeName.trim() || !projectToCreateWireframe) return;

    try {
      setIsCreatingWireframe(true);
      const response = await createWireframe(projectToCreateWireframe.id, { name: newWireframeName });

      const newProjects = allProjects.map(p => {
        if (p.id === projectToCreateWireframe.id) {
          return {
            ...p,
            wireframes: [...p.wireframes, response.data.wireframe]
          };
        }
        return p;
      });
      setAllProjects(newProjects);

      setNewWireframeName('');
      setIsModalOpen(false);

      setToastMessage(`Wireframe "${response.data.wireframe.name}" created successfully!`);
      setTimeout(() => setToastMessage(''), 3000);

      const wireframeData = encodeURIComponent(JSON.stringify(response));
      navigate(`/project/${projectToCreateWireframe.id}/${response.data.wireframe.id}?wireframeData=${wireframeData}`);
    } catch (err) {
      console.error('Error creating wireframe:', err);
      setError('Failed to create wireframe. Please try again.');
    } finally {
      setIsCreatingWireframe(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      clearUser();
      navigate('/login');
    } catch (err) {
      console.error('Error logging out:', err);
    }
  };

  const renderProjectStatusPill = (status) => {
    const formattedStatus = status.replace('_', ' ');
    const statusClasses = STATUS_STYLES[status] || 'bg-gray-100 text-gray-800';
    return (
        <span className={`text-xs font-semibold px-2 py-1 rounded-full uppercase ${statusClasses}`}>
        {formattedStatus}
      </span>
    );
  };

  const ProjectCard = ({ project }) => {
    const sortedWireframes = [...project.wireframes].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 3);

    return (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-[1.01] cursor-pointer" onClick={() => navigate(`/project/${project.id}`)}>
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-slate-800 leading-tight pr-4">{project.name}</h2>
              {project.status && renderProjectStatusPill(project.status)}
            </div>
            <p className="text-sm text-slate-500 mb-4">{project.description}</p>
            <div className="text-sm text-slate-500 mb-4">
              {project.user_role && <p className="font-medium text-slate-600 mb-1">Role: <span className="font-normal">{project.user_role}</span></p>}
              <p>{project.wireframes.length} Wireframes</p>
            </div>
          </div>

          <div className="border-t border-slate-200 p-6 pt-4">
            <h3 className="text-md font-bold text-slate-700 mb-3">Recent Wireframes</h3>

            {/* Always show Start One button and recent wireframes (if any) */}
            {sortedWireframes.length > 0 ? (
                <>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {sortedWireframes.map(wireframe => (
                        <div
                            key={wireframe.id}
                            onClick={(e) => { e.stopPropagation(); navigate(`/project/${project.id}/${wireframe.id}`) }}
                            className="bg-slate-50 rounded-lg p-2 flex flex-col items-center justify-center border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors group relative"
                        >
                          <div className="w-full h-16 bg-slate-200 rounded-md mb-2 flex items-center justify-center overflow-hidden">
                            <svg className="w-10 h-10 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 14.899A7 7 0 0 1 11 9h1a7 7 0 0 1 6.5 4.399" />
                              <path d="M16 16.299A3 3 0 0 1 12 19a3 3 0 0 1-4-2.701" />
                              <rect width="18" height="13" x="3" y="6" rx="2" ry="2" />
                              <path d="M7 11h.001" />
                              <path d="M11 11h.001" />
                              <path d="M15 11h.001" />
                            </svg>
                          </div>
                          <p className="text-xs font-semibold text-slate-700 w-full truncate text-center" title={wireframe.name}>{wireframe.name}</p>
                        </div>
                    ))}
                  </div>
                  <div className="flex">
                    <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setProjectToCreateWireframe(project);
                          setIsModalOpen(true);
                        }}
                        className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                    >
                      + Start One
                    </button>
                  </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                  <p className="text-sm font-medium text-slate-600 mb-2 text-center">No wireframes yet.</p>
                  <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setProjectToCreateWireframe(project);
                        setIsModalOpen(true);
                      }}
                      className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-md"
                  >
                    + Start One
                  </button>
                </div>
            )}
          </div>
        </div>
    );
  };

  if (isLoading) {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
          <p className="mt-4 text-slate-500">Loading projects...</p>
        </div>
    );
  }

  return (
      <div className="min-h-screen bg-slate-100 font-inter">
        {/* Toast Notification */}
        {toastMessage && (
            <div className="fixed bottom-4 right-4 z-50 p-4 rounded-lg shadow-xl bg-slate-800 text-white transition-opacity duration-300">
              {toastMessage}
            </div>
        )}

        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Wireframe <span className="text-blue-600">Pro</span></h1>
            <div className="flex items-center gap-4">
              {user && (
                  <span className="text-sm text-slate-600 font-medium hidden sm:block">
                {user.name || user.email}
              </span>
              )}
              <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-lg">
                <p className="text-sm text-red-700">{error}</p>
              </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-900 leading-tight">Your Projects</h2>
              <p className="mt-1 text-slate-600">All your work, at a glance.</p>
            </div>
            <div className="flex-none flex items-center gap-4">
              <button
                aria-label="Create new wireframe"
                onClick={() => {
                  const targetProject = filteredProjects && filteredProjects.length > 0 ? filteredProjects[0] : null;
                  if (targetProject) {
                    setProjectToCreateWireframe(targetProject);
                    setIsModalOpen(true);
                  }
                }}
                disabled={!filteredProjects || filteredProjects.length === 0}
                className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md shadow-md transition-colors ${filteredProjects && filteredProjects.length > 0 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                New Wireframe
              </button>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.346l3.328 3.328a.75.75 0 11-1.06 1.06l-3.328-3.328A7 7 0 012 9z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                    type="text"
                    placeholder="Search projects or wireframes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="block w-full sm:w-64 rounded-md border border-slate-300 py-2.5 pl-10 pr-3 text-sm placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                />
              </div>
              <div className="flex space-x-2 overflow-x-auto">
                {['all', 'active', 'on_hold', 'completed'].map(status => (
                    <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`
                    px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap
                    ${filterStatus === status ? 'bg-blue-600 text-white shadow-md' : 'bg-transparent text-slate-700 border border-slate-300 hover:bg-slate-100'}
                    transition-colors
                  `}
                    >
                      {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
                    </button>
                ))}
              </div>
            </div>
          </div>

          {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProjects.map(project => (
                    <ProjectCard key={project.id} project={project} />
                ))}
              </div>
          ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center border border-dashed border-slate-300 mt-10">
                <h3 className="text-xl font-medium text-slate-600">No Projects Found</h3>
                <p className="text-sm text-slate-500 mt-2">
                  It looks like there are no projects matching your criteria.
                </p>
                <button
                    onClick={() => {
                      setProjectToCreateWireframe(null);
                      setIsModalOpen(true);
                    }}
                    className="mt-6 px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
                >
                  Create New Project
                </button>
              </div>
          )}
        </main>

        {/* Custom Modal for New Wireframe */}
        {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-8 transition-transform duration-300 scale-95">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Create New Wireframe
                </h3>
                <form onSubmit={handleCreateWireframe}>
                  <div className="mb-6">
                    <label htmlFor="wireframe-name" className="block text-sm font-medium text-slate-700 mb-2">
                      Wireframe Name
                    </label>
                    <input
                        type="text"
                        id="wireframe-name"
                        value={newWireframeName}
                        onChange={(e) => setNewWireframeName(e.target.value)}
                        className="block w-full rounded-md border border-slate-300 py-2.5 px-4 text-md placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                        placeholder="e.g., Homepage Redesign"
                        required
                    />
                  </div>
                  <div className="flex justify-end gap-3 mt-8">
                    <button
                        type="button"
                        onClick={() => {
                          setNewWireframeName('');
                          setIsModalOpen(false);
                        }}
                        className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-transparent rounded-lg border border-slate-300 hover:bg-slate-100 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isCreatingWireframe || !newWireframeName.trim()}
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isCreatingWireframe ? 'Creating...' : 'Create'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
        )}
      </div>
  );
};

export default DashboardPage;