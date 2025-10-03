import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navigation = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">Dance Room</Link>
        <div className="nav-links">
          <Link to="/">Главная</Link>
          <Link to="/schedule">Расписание</Link>
          <Link to="/contacts">Контакты</Link>
          {isAuthenticated ? (
            <>
              <Link to="/profile">Личный кабинет</Link>
              <span>Привет, {user?.name}!</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Вход</Link>
              <Link to="/register">Регистрация</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;