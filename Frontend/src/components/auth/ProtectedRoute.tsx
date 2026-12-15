import React, { useEffect, useState } from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { authService, AUTH_CHANGE_EVENT } from '../../services/authService';

interface ProtectedRouteProps {
  children?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const location = useLocation();
  const [isAuth, setIsAuth] = useState<boolean>(() => authService.isAuthenticated());

  useEffect(() => {
    let active = true;

    const syncAuth = () => {
      if (active) {
        setIsAuth(authService.isAuthenticated());
      }
    };

    window.addEventListener(AUTH_CHANGE_EVENT, syncAuth);
    window.addEventListener('storage', syncAuth);

    if (authService.getToken()) {
      authService.verifySession().then((user) => {
        if (active && !user) {
          setIsAuth(false);
        }
      });
    }

    return () => {
      active = false;
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  if (!isAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};
