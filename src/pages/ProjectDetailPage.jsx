import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProjects, createWireframe, deleteWireframe } from '../api/projectApi';
import { useAuth } from '../components/auth/AuthProvider';

const ProjectDetailPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newWireframeName, setNewWireframeName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true);
        const resp = await getProjects(); // includes wireframes per project
        setProjects(resp.data || []);
      } catch (e) {
        console.error(e);
        setError('Failed to load project.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const project = useMemo(() => projects.find(p => String(p.id) === String(projectId)), [projects, projectId]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newWireframeName.trim() || !project) return;
    try {
      setIsCreating(true);
      const resp = await createWireframe(project.id, { name: newWireframeName });
      // Update local state
      setProjects(prev => prev.map(p => p.id === project.id ? { ...p, wireframes: [...p.wireframes, resp.data.wireframe] } : p));
      setNewWireframeName('');
      setIsModalOpen(false);
      setToastMessage(`Wireframe "${resp.data.wireframe.name}" created!`);
      setTimeout(() => setToastMessage(''), 2500);
    } catch (e) {
      console.error(e);
      setError('Failed to create wireframe.');
    } finally {
      setIsCreating(false);
    }
  };

  const handleOpenEditor = (wireframeId) => {
    navigate(`/project/${project.id}/${wireframeId}`);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
        <p className="mt-4 text-slate-500">Loading project...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow border">
          <p className="text-slate-600">Project not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 font-inter">
      {toastMessage && (
        <div className="fixed bottom-4 right-4 z-50 p-4 rounded-lg shadow-xl bg-slate-800 text-white transition-opacity duration-300">
          {toastMessage}
        </div>
      )}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/wireframe')} className="px-3 py-1.5 text-sm border rounded-md hover:bg-slate-50">Back</button>
            <h1 className="text-2xl font-bold text-slate-900">{project.name}</h1>
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <span className="text-sm text-slate-600 hidden sm:block">{user.name || user.email}</span>
            )}
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 text-sm font-semibold rounded-md shadow-md bg-blue-600 text-white hover:bg-blue-700"
            >
              + New Wireframe
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-lg">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-800">All Wireframes</h2>
          </div>

          {project.wireframes.length === 0 ? (
            <div className="p-8 text-center text-slate-500">No wireframes yet. Create the first one!</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {project.wireframes
                .slice()
                .sort((a,b) => new Date(b.updated_at) - new Date(a.updated_at))
                .map(w => (
                <div key={w.id} className="bg-slate-50 rounded-lg p-3 border border-slate-200 group">
                  <div onClick={() => handleOpenEditor(w.id)} className="w-full h-24 bg-slate-200 rounded-md mb-2 flex items-center justify-center overflow-hidden cursor-pointer hover:bg-slate-300 transition-colors">
                    <svg className="w-10 h-10 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 14.899A7 7 0 0 1 11 9h1a7 7 0 0 1 6.5 4.399" />
                      <path d="M16 16.299A3 3 0 0 1 12 19a3 3 0 0 1-4-2.701" />
                      <rect width="18" height="13" x="3" y="6" rx="2" ry="2" />
                      <path d="M7 11h.001" />
                      <path d="M11 11h.001" />
                      <path d="M15 11h.001" />
                    </svg>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-700 truncate" title={w.name}>{w.name}</p>
                    </div>
                    <button
                      onClick={async (e) => {
                        e.stopPropagation();
                        try {
                          await deleteWireframe(project.id, w.id);
                          setProjects(prev => prev.map(p => p.id === project.id ? { ...p, wireframes: p.wireframes.filter(x => x.id !== w.id) } : p));
                          setToastMessage('Wireframe deleted');
                          setTimeout(() => setToastMessage(''), 2000);
                        } catch (err) {
                          console.error(err);
                          setError('Failed to delete wireframe.');
                        }
                      }}
                      className="text-xs text-red-600 hover:text-red-700 px-2 py-1 border border-red-200 rounded-md hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Create New Wireframe</h3>
            <form onSubmit={handleCreate}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Wireframe Name</label>
                <input value={newWireframeName} onChange={(e) => setNewWireframeName(e.target.value)} className="block w-full rounded-md border border-slate-300 py-2.5 px-4 text-md placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500" placeholder="e.g., Checkout Flow" required />
              </div>
              <div className="flex justify-end gap-3 mt-8">
                <button type="button" onClick={() => { setIsModalOpen(false); setNewWireframeName(''); }} className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-transparent rounded-lg border border-slate-300 hover:bg-slate-100">
                  Cancel
                </button>
                <button type="submit" disabled={isCreating || !newWireframeName.trim()} className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 disabled:opacity-50">
                  {isCreating ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetailPage;
