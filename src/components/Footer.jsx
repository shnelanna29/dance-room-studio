import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Dance Room</h3>
            <p>Современная студия танцев для всех возрастов и уровней подготовки</p>
            <div className="social-links">
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Telegram">✈️</a>
              <a href="#" aria-label="VK">👥</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Навигация</h4>
            <ul>
              <li><Link to="/">Главная</Link></li>
              <li><Link to="/schedule">Расписание</Link></li>
              <li><Link to="/contacts">Контакты</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Контакты</h4>
            <ul>
              <li>📞 +7 (495) 765-43-21</li>
              <li>✉️ info@danceroom.ru</li>
              <li>📍 ул. Танцевальная, 45, Москва</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Часы работы</h4>
            <ul>
              <li>Пн-Пт: 9:00-22:00</li>
              <li>Сб-Вс: 10:00-20:00</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Dance Room. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;