// client/src/context/AuthContext.tsx
import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  token: string | null;
  role: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [role, setRole] = useState<string | null>(localStorage.getItem('role'));
  const navigate = useNavigate();

  const login = async (email: string, password: string) => {
    try {
      const res = await axios.post('http://localhost:3000/api/auth/connexion', { email, motDePasse: password });
      const { token } = res.data;
      localStorage.setItem('token', token);
      const decoded = JSON.parse(atob(token.split('.')[1]));
      localStorage.setItem('role', decoded.role);
      setToken(token);
      setRole(decoded.role);
      navigate('/');
    } catch (err) {
      alert('Identifiants invalides');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setToken(null);
    setRole(null);
    navigate('/connexion');
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      const decoded = JSON.parse(atob(storedToken.split('.')[1]));
      setRole(decoded.role);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
