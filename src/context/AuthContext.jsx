
import {
    createContext,
    useContext,
    useEffect,
    useState
  } from 'react';
  
  import api, { clearAuthToken, setAuthToken } from '../services/api';
  
  const AuthContext = createContext(null);
  
  export function AuthProvider({ children }) {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);
  
    // Check existing login session
    useEffect(() => {
      let active = true;
  
      async function checkAuth() {
        try {
          const response = await api.get('/auth/me');
  
          if (active) {
            setAdmin(response.data.admin);
          }
  
        } catch {
          clearAuthToken();
          if (active) {
            setAdmin(null);
          }
  
        } finally {
          if (active) {
            setLoading(false);
          }
        }
      }
  
      checkAuth();
  
      return () => {
        active = false;
      };
    }, []);
  
    // Login
    const login = async (email, password, rememberMe = true) => {
      const response = await api.post('/auth/login', {
        email,
        password
      });
  
      if (response.data?.token) {
        setAuthToken(response.data.token, rememberMe);
      }
      setAdmin(response.data.admin);
  
      return response.data;
    };
  
    // Logout
    const logout = async () => {
      try {
        await api.post('/auth/logout');
  
      } finally {
        clearAuthToken();
        setAdmin(null);
      }
    };
  
    return (
      <AuthContext.Provider
        value={{
          admin,
          loading,
          login,
          logout
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  }
  
  export function useAuth() {
    const context = useContext(AuthContext);
  
    if (!context) {
      throw new Error(
        'useAuth must be used inside AuthProvider'
      );
    }
  
    return context;
  }
  