import React, { createContext, useState, useContext, useEffect } from 'react';
import { usersAPI } from '../api/api';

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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('danceRoomUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('danceRoomUser');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      // В реальном приложении здесь был бы запрос к API
      // Для демо просто проверяем email и пароль
      if (credentials.email && credentials.password) {
        const userData = {
          id: Date.now(),
          name: credentials.email.split('@')[0],
          email: credentials.email,
          phone: '+7 (999) 999-99-99',
          about: ''
        };
        
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('danceRoomUser', JSON.stringify(userData));
        
        return { success: true };
      } else {
        return { success: false, error: 'Неверные учетные данные' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Ошибка при входе' };
    }
  };

  const register = async (userData) => {
    try {
      // В реальном приложении здесь был бы запрос к API
      const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        about: ''
      };

      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('danceRoomUser', JSON.stringify(newUser));
      
      return { success: true };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, error: 'Ошибка при регистрации' };
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('danceRoomUser');
  };

  const updateUser = (updatedData) => {
    const newUserData = { ...user, ...updatedData };
    setUser(newUserData);
    localStorage.setItem('danceRoomUser', JSON.stringify(newUserData));
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};