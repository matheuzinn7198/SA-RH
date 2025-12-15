import { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Persistência do login ao recarregar página
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = async (email, senha) => {
    // Busca usuário que combine email e senha
    const { data } = await api.get(`/usuarios?email=${email}&senha=${senha}`);
    
    if (data.length > 0) {
      const userData = data[0];
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: 'Credenciais inválidas' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const register = async (nome, email, senha) => {
    // Verifica se email já existe
    const check = await api.get(`/usuarios?email=${email}`);
    if (check.data.length > 0) return { success: false, message: 'E-mail já cadastrado' };

    const newUser = { nome, email, senha, tipo: 'usuario' };
    await api.post('/usuarios', newUser);
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isAdmin: user?.tipo === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};