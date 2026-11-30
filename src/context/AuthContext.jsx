
import {
    createContext,
    useContext,
    useEffect,
    useState
  } from 'react';
  
  import api from '../services/api';
  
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
    const login = async (email, password) => {
      const response = await api.post('/auth/login', {
        email,
        password
      });
  
      setAdmin(response.data.admin);
  
      return response.data;
    };
  
    // Logout
    const logout = async () => {
      try {
        await api.post('/auth/logout');
  
      } finally {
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
  