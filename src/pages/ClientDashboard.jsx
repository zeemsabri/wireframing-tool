import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getClientProjectWireframes, requestClientMagicLink } from '../api/clientApi';
import React from 'react';

// A complete, single-file React component for the client dashboard.
// All components, logic, and styling are contained within this file.

const ClientDashboard = () => {
    const [wireframes, setWireframes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchWireframes = async () => {
            const authToken = localStorage.getItem('client_auth_token');
            const projectId = localStorage.getItem('client_project_id');
            // If no token or project ID, do not try to fetch wireframes.
            if (!authToken || !projectId) {
                setIsLoading(false);
                return;
            }
            try {
                setIsLoading(true);
                const response = await getClientProjectWireframes(projectId);
                setWireframes(response.data);
            } catch (err) {
                console.error('Error fetching client wireframes:', err);
                const status = err.response?.status;
                if (status === 403) {
                    setError('Your session has expired. Please request a new magic link.');
                    localStorage.removeItem('client_auth_token');
                    localStorage.removeItem('client_project_id');
                } else {
                    setError('Failed to load wireframes. Please try again or reopen your shared link.');
                }
            } finally {
                setIsLoading(false);
            }
        };
        fetchWireframes();
    }, []);

    const handleOpenWireframe = (wireframeId) => {
        navigate(`/wireframe/${wireframeId}`);
    };

    const hasAuth = !!localStorage.getItem('client_auth_token') && !!localStorage.getItem('client_project_id');

    if (isLoading && hasAuth) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
                <p className="mt-4 text-slate-500">Loading your wireframes...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 font-sans p-8">
            <header className="mb-10 text-center">
                <h1 className="text-4xl font-bold text-slate-900 mb-2">Client Dashboard</h1>
                <p className="text-slate-600">View the wireframes shared with you.</p>
            </header>

            {!hasAuth ? (
                <MagicLinkRequest />
            ) : (
                <>
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-lg max-w-lg mx-auto">
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    )}

                    {wireframes.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {wireframes.map(wireframe => (
                                <div
                                    key={wireframe.id}
                                    onClick={() => handleOpenWireframe(wireframe.id)}
                                    className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-[1.01] cursor-pointer"
                                >
                                    <div className="w-full h-20 bg-slate-200 rounded-md mb-3 flex items-center justify-center overflow-hidden">
                                        <svg className="w-10 h-10 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M4 14.899A7 7 0 0 1 11 9h1a7 7 0 0 1 6.5 4.399" />
                                            <path d="M16 16.299A3 3 0 0 1 12 19a3 3 0 0 1-4-2.701" />
                                            <rect width="18" height="13" x="3" y="6" rx="2" ry="2" />
                                            <path d="M7 11h.001" />
                                            <path d="M11 11h.001" />
                                            <path d="M15 11h.001" />
                                        </svg>
                                    </div>
                                    <h2 className="text-lg font-bold text-slate-800 leading-tight text-center">{wireframe.name}</h2>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl shadow-md p-8 text-center border border-dashed border-slate-300 mt-10 max-w-xl mx-auto">
                            <h3 className="text-xl font-medium text-slate-600">No Wireframes Found</h3>
                            <p className="text-sm text-slate-500 mt-2">
                                It looks like there are no wireframes shared with you yet.
                            </p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

const MagicLinkRequest = () => {
    const [email, setEmail] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setSuccess('');
        setError('');
        setFieldErrors({});
        try {
            await requestClientMagicLink(email);
            setSuccess('If this email is associated with an active project, a magic link has been sent. Please check your inbox.');
        } catch (err) {
            const status = err?.response?.status;
            if (status === 422) {
                const data = err.response.data;
                const errors = data?.errors || {};
                setFieldErrors(errors);
                setError(data?.message || 'Validation error. Please check the form.');
            } else {
                setError(err?.response?.data?.message || 'We could not find an active project for this email.');
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white rounded-xl shadow p-6 border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-800">Access your wireframes</h3>
            <p className="text-sm text-slate-600 mt-1">Enter your email and we’ll send you a magic link if you have an active project with us.</p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div>
                    <label className="block text-sm font-medium text-slate-700" htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`mt-1 w-full border ${fieldErrors.email ? 'border-red-300' : 'border-slate-300'} rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                        placeholder="you@example.com"
                    />
                    {Array.isArray(fieldErrors.email) && fieldErrors.email.length > 0 && (
                        <p className="text-xs text-red-600 mt-1">{fieldErrors.email[0]}</p>
                    )}
                </div>
                {error && <p className="text-sm text-red-600">{error}</p>}
                {success && <p className="text-sm text-green-700">{success}</p>}
                <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex justify-center items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {submitting ? 'Sending...' : 'Send Magic Link'}
                </button>
            </form>
        </div>
    );
};

export default ClientDashboard;
