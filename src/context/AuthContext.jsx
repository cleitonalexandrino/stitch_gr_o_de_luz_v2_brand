import React, { createContext, useContext, useState, useEffect } from 'react';
import { cmsService, DEFAULT_USERS } from '../services/cmsService';

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = 'grao_de_luz_auth_session_v1';

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [currentUser]);

  // Login simulado ou Firebase
  const login = async (email, password) => {
    setLoading(true);
    try {
      const cleanEmail = (email || '').trim().toLowerCase();
      const users = cmsService.getUsers();
      let targetUser = users.find(u => u.email.toLowerCase() === cleanEmail);

      if (!targetUser) {
        if (cleanEmail === 'cleitonalexandrino@gmail.com') {
          targetUser = DEFAULT_USERS.find(u => u.email === 'cleitonalexandrino@gmail.com') || DEFAULT_USERS[1];
        } else if (cleanEmail === 'dona@graodeluz.com.br') {
          targetUser = DEFAULT_USERS[0];
        } else if (cleanEmail === 'editor@graodeluz.com.br') {
          targetUser = DEFAULT_USERS[2];
        }
      }

      if (!targetUser) {
        throw new Error('E-mail não cadastrado na equipe do ateliê.');
      }

      // Validação estrita da senha de Cleiton Alexandrino (via variável de ambiente)
      if (cleanEmail === 'cleitonalexandrino@gmail.com') {
        const expectedPassword = import.meta.env.VITE_ADMIN_PASSWORD;
        if (!expectedPassword || password !== expectedPassword) {
          throw new Error('Senha incorreta. Digite sua senha cadastrada.');
        }
      } else {
        // Senha dos demais usuários de demonstração
        if (!password || password.length < 4) {
          throw new Error('Senha incorreta.');
        }
      }

      setCurrentUser(targetUser);
      return { success: true, user: targetUser };
    } finally {
      setLoading(false);
    }
  };

  // Login rápido de 1 clique (para testes de Cleiton, Dona ou Editor)
  const quickLoginAs = (target = 'cleiton') => {
    const users = cmsService.getUsers();
    let user;
    if (target === 'cleiton') {
      user = users.find(u => u.email === 'cleitonalexandrino@gmail.com') || DEFAULT_USERS.find(u => u.email === 'cleitonalexandrino@gmail.com');
    } else if (target === 'dona') {
      user = users.find(u => u.email === 'dona@graodeluz.com.br') || DEFAULT_USERS[0];
    } else {
      user = users.find(u => u.role === 'editor') || DEFAULT_USERS[2];
    }
    setCurrentUser(user);
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const isDona = currentUser?.role === 'dona';
  const isEditor = currentUser?.role === 'editor';
  const isAuthenticated = Boolean(currentUser);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role: currentUser?.role || null,
        isAuthenticated,
        isDona,
        isEditor,
        login,
        quickLoginAs,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth deve ser utilizado dentro de um <AuthProvider>');
  }
  return ctx;
}

