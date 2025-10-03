import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  // Данные для танцевальных направлений
  const danceDirections = [
    {
      id: 1,
      title: "Хип-Хоп",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&h=200&fit=crop",
      description: "Энергичный уличный стиль с элементами брейк-данса"
    },
    {
      id: 2,
      title: "Латина",
      image: "https://images.unsplash.com/photo-1578319439584-104c94d37305?w=300&h=200&fit=crop",
      description: "Страстные латиноамериканские ритмы"
    },
    {
      id: 3,
      title: "Сальса",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
      description: "Зажигательный кубинский танец"
    },
    {
      id: 4,
      title: "Бачата",
      image: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=300&h=200&fit=crop",
      description: "Романтический танец из Доминиканы"
    },
    {
      id: 5,
      title: "Танго",
      image: "https://images.unsplash.com/photo-1506003096110-faa2338ee70d?w=300&h=200&fit=crop",
      description: "Страстный аргентинский танец"
    },
    {
      id: 6,
      title: "Бальные",
      image: "https://images.unsplash.com/photo-1461897104012-5e0d9ed0f2ef?w=300&h=200&fit=crop",
      description: "Классические парные танцы"
    },
    {
      id: 7,
      title: "Contemporary",
      image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=300&h=200&fit=crop",
      description: "Современная хореография"
    },
    {
      id: 8,
      title: "Брейк-Данс",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=200&fit=crop",
      description: "Акробатические элементы и power moves"
    }
  ];

  return (
    <div>
      {/* Герой секция */}
      <section className="hero">
        <div className="container">
          <h1>Студия танцев Dance Room</h1>
          <p>Откройте для себя мир танца в современной студии</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/register')}
          >
            Записаться на пробный урок
          </button>
        </div>
      </section>

      {/* Секция направлений с каруселью */}
      <section className="directions">
        <div className="container">
          <h2>Танцевальные направления</h2>
          <p className="section-subtitle">Выберите стиль, который вам по душе</p>
          
          <div className="carousel-container">
            <div className="directions-carousel">
              {danceDirections.map(direction => (
                <div key={direction.id} className="direction-card">
                  <div className="direction-image">
                    <img src={direction.image} alt={direction.title} />
                    <div className="direction-overlay">
                      <button className="btn btn-outline">Подробнее</button>
                    </div>
                  </div>
                  <div className="direction-content">
                    <h3>{direction.title}</h3>
                    <p>{direction.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Секция преподавателей */}
      <section className="teachers">
        <div className="container">
          <h2>Наши преподаватели</h2>
          <div className="teachers-grid">
            <div className="teacher-card">
              <div className="teacher-avatar">АИ</div>
              <h3>Анна Иванова</h3>
              <p>Специализация: Латина, Бачата</p>
              <p>Опыт: 8 лет</p>
            </div>
            <div className="teacher-card">
              <div className="teacher-avatar">МП</div>
              <h3>Максим Петров</h3>
              <p>Специализация: Хип-хоп, Брейк-данс</p>
              <p>Опыт: 6 лет</p>
            </div>
            <div className="teacher-card">
              <div className="teacher-avatar">ЕС</div>
              <h3>Елена Смирнова</h3>
              <p>Специализация: Бальные танцы</p>
              <p>Опыт: 10 лет</p>
            </div>
          </div>
        </div>
      </section>

      {/* Расписание занятий */}
      <section className="schedule">
        <div className="container">
          <h2>Расписание занятий</h2>
          <div className="schedule-table">
            <table>
              <thead>
                <tr>
                  <th>Время</th>
                  <th>Понедельник</th>
                  <th>Среда</th>
                  <th>Пятница</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>18:00-19:00</td>
                  <td>Латина (Начинающие)</td>
                  <td>Хип-хоп</td>
                  <td>Бачата</td>
                </tr>
                <tr>
                  <td>19:00-20:00</td>
                  <td>Сальса</td>
                  <td>Брейк-данс</td>
                  <td>Латина (Продвинутые)</td>
                </tr>
                <tr>
                  <td>20:00-21:00</td>
                  <td>Бальные танцы</td>
                  <td>Современные танцы</td>
                  <td>Танго</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;