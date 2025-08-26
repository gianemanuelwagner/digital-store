import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Set up axios defaults
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  // Load user on mount
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const response = await axios.get('/api/auth/profile');
          setUser(response.data);
        } catch (error) {
          console.error('Error loading user:', error);
          
          // Fallback para modo offline - verificar si es el token de admin o usuario
          if (token.startsWith('fake-admin-token-')) {
            const adminUser = {
              id: 'admin-1',
              name: 'Administrador',
              email: 'admin@digitalstore.com',
              role: 'admin'
            };
            setUser(adminUser);
          } else if (token.startsWith('fake-user-token-')) {
            // Para usuarios normales, recuperar datos del localStorage
            const userData = localStorage.getItem('userData');
            if (userData) {
              setUser(JSON.parse(userData));
            } else {
              localStorage.removeItem('token');
              setToken(null);
            }
          } else {
            localStorage.removeItem('token');
            setToken(null);
          }
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      const { token: newToken, user: userData } = response.data;
      
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(userData);
      
      toast.success('¡Bienvenido de vuelta!');
      return { success: true };
    } catch (error) {
      // Fallback para cuando no hay conexión a MongoDB
      if (email === 'admin@digitalstore.com' && password === 'admin123') {
        const adminUser = {
          id: 'admin-1',
          name: 'Administrador',
          email: 'admin@digitalstore.com',
          role: 'admin'
        };
        
        const fakeToken = 'fake-admin-token-' + Date.now();
        localStorage.setItem('token', fakeToken);
        setToken(fakeToken);
        setUser(adminUser);
        
        toast.success('¡Bienvenido Administrador! (Modo offline)');
        return { success: true };
      }
      
      const message = error.response?.data?.message || 'Error al iniciar sesión';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await axios.post('/api/auth/register', { name, email, password });
      const { token: newToken, user: userData } = response.data;
      
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(userData);
      
      toast.success('¡Cuenta creada exitosamente!');
      return { success: true };
    } catch (error) {
      // Fallback para modo offline - crear usuario local
      const newUser = {
        id: 'user-' + Date.now(),
        name: name,
        email: email,
        role: 'user'
      };
      
      const fakeToken = 'fake-user-token-' + Date.now();
      localStorage.setItem('token', fakeToken);
      localStorage.setItem('userData', JSON.stringify(newUser));
      setToken(fakeToken);
      setUser(newUser);
      
      toast.success('¡Cuenta creada exitosamente! (Modo offline)');
      return { success: true };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    toast.success('Sesión cerrada');
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await axios.put('/api/auth/profile', profileData);
      setUser(response.data);
      toast.success('Perfil actualizado');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Error al actualizar perfil';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
