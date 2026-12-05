
import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

function ProtectedRoute() {
  const { admin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-9 h-9 border-4 border-[#22C55E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />

          <p className="text-gray-400">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <Navigate
        to="/admin/login"
        replace
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
