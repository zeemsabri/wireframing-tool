import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { verifySharedToken } from '../api/clientApi';

const SharedPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      const token = searchParams.get('token');
      if (!token) {
        setError('Missing token. Please use the full shared link you received.');
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const { data } = await verifySharedToken(token);
        if (data && data.auth_token && data.project_id) {
          localStorage.setItem('client_auth_token', data.auth_token);
          localStorage.setItem('client_project_id', String(data.project_id));
          navigate('/client/dashboard', { replace: true });
        } else {
          setError('Token verification failed: missing auth token or project id in response.');
        }
      } catch (e) {
        console.error('Verification failed', e);
        setError(
          (e?.response?.data?.message) || 'Verification failed. Your link may have expired or is invalid.'
        );
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [searchParams, navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-50 p-4 text-center">
      {loading ? (
        <>
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
          <p className="mt-4 text-slate-500">Verifying your access...</p>
        </>
      ) : error ? (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg shadow-md max-w-lg">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      ) : null}
    </div>
  );
};

export default SharedPage;
