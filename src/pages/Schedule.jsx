import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Schedule = () => {
  const { user, isAuthenticated } = useAuth();
  const [selectedClass, setSelectedClass] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookedClasses, setBookedClasses] = useState([]);

  // Расписание на неделю
  const weeklySchedule = {
    monday: [
      { id: 1, time: '18:00-19:00', name: 'Хип-Хоп (Начинающие)', teacher: 'Максим Петров', level: 'Начинающий', spots: 8 },
      { id: 2, time: '19:00-20:00', name: 'Сальса', teacher: 'Анна Иванова', level: 'Средний', spots: 6 },
      { id: 3, time: '20:00-21:00', name: 'Бальные танцы', teacher: 'Елена Смирнова', level: 'Продвинутый', spots: 4 }
    ],
    tuesday: [
      { id: 4, time: '18:00-19:00', name: 'Латина', teacher: 'Анна Иванова', level: 'Начинающий', spots: 10 },
      { id: 5, time: '19:00-20:00', name: 'Contemporary', teacher: 'Дарья Козлова', level: 'Средний', spots: 7 },
      { id: 6, time: '20:00-21:00', name: 'Бачата', teacher: 'Анна Иванова', level: 'Начинающий', spots: 8 }
    ],
    wednesday: [
      { id: 7, time: '18:00-19:00', name: 'Брейк-Данс', teacher: 'Максим Петров', level: 'Средний', spots: 5 },
      { id: 8, time: '19:00-20:00', name: 'Танго', teacher: 'Елена Смирнова', level: 'Продвинутый', spots: 6 },
      { id: 9, time: '20:00-21:00', name: 'Хип-Хоп (Продвинутые)', teacher: 'Максим Петров', level: 'Продвинутый', spots: 4 }
    ],
    thursday: [
      { id: 10, time: '18:00-19:00', name: 'Сальса (Продвинутые)', teacher: 'Анна Иванова', level: 'Продвинутый', spots: 5 },
      { id: 11, time: '19:00-20:00', name: 'Латина', teacher: 'Анна Иванова', level: 'Средний', spots: 8 },
      { id: 12, time: '20:00-21:00', name: 'Бальные танцы', teacher: 'Елена Смирнова', level: 'Начинающий', spots: 10 }
    ],
    friday: [
      { id: 13, time: '18:00-19:00', name: 'Бачата', teacher: 'Анна Иванова', level: 'Средний', spots: 7 },
      { id: 14, time: '19:00-20:00', name: 'Contemporary', teacher: 'Дарья Козлова', level: 'Продвинутый', spots: 5 },
      { id: 15, time: '20:00-21:00', name: 'Танго', teacher: 'Елена Смирнова', level: 'Средний', spots: 6 }
    ],
    saturday: [
      { id: 16, time: '11:00-12:00', name: 'Детская хореография', teacher: 'Дарья Козлова', level: 'Дети', spots: 12 },
      { id: 17, time: '12:00-13:00', name: 'Хип-Хоп', teacher: 'Максим Петров', level: 'Начинающий', spots: 10 },
      { id: 18, time: '13:00-14:00', name: 'Сальса', teacher: 'Анна Иванова', level: 'Начинающий', spots: 8 }
    ],
    sunday: [
      { id: 19, time: '11:00-12:00', name: 'Йога для танцоров', teacher: 'Дарья Козлова', level: 'Все уровни', spots: 15 },
      { id: 20, time: '12:00-13:00', name: 'Стретчинг', teacher: 'Елена Смирнова', level: 'Все уровни', spots: 12 }
    ]
  };

  const days = [
    { key: 'monday', name: 'Понедельник' },
    { key: 'tuesday', name: 'Вторник' },
    { key: 'wednesday', name: 'Среда' },
    { key: 'thursday', name: 'Четверг' },
    { key: 'friday', name: 'Пятница' },
    { key: 'saturday', name: 'Суббота' },
    { key: 'sunday', name: 'Воскресенье' }
  ];

  const handleBookClass = (classItem) => {
    if (!isAuthenticated) {
      alert('Для записи на занятия необходимо войти в систему');
      return;
    }
    setSelectedClass(classItem);
    setShowBookingModal(true);
  };

  const confirmBooking = () => {
    if (selectedClass) {
      const booking = {
        ...selectedClass,
        bookingDate: new Date().toLocaleDateString(),
        bookingId: Date.now()
      };
      setBookedClasses(prev => [...prev, booking]);
      
      // Сохраняем в localStorage
      const userBookings = JSON.parse(localStorage.getItem('danceroom_bookings') || '[]');
      userBookings.push(booking);
      localStorage.setItem('danceroom_bookings', JSON.stringify(userBookings));
      
      setShowBookingModal(false);
      setSelectedClass(null);
      alert('Вы успешно записались на занятие!');
    }
  };

  const isClassBooked = (classId) => {
    return bookedClasses.some(booking => booking.id === classId);
  };

  return (
    <div className="container">
      <div className="schedule-page">
        <h1>Расписание занятий</h1>
        <p className="page-subtitle">Выберите удобное время и запишитесь на занятие</p>

        <div className="schedule-week">
          {days.map(day => (
            <div key={day.key} className="schedule-day">
              <h3>{day.name}</h3>
              <div className="classes-list">
                {weeklySchedule[day.key].map(classItem => (
                  <div key={classItem.id} className={`class-card ${isClassBooked(classItem.id) ? 'booked' : ''}`}>
                    <div className="class-time">{classItem.time}</div>
                    <div className="class-info">
                      <h4>{classItem.name}</h4>
                      <p className="class-teacher">Преподаватель: {classItem.teacher}</p>
                      <p className="class-level">Уровень: {classItem.level}</p>
                      <p className="class-spots">Места: {classItem.spots}</p>
                    </div>
                    <button 
                      className={`btn ${isClassBooked(classItem.id) ? 'btn-secondary' : 'btn-primary'}`}
                      onClick={() => handleBookClass(classItem)}
                      disabled={isClassBooked(classItem.id)}
                    >
                      {isClassBooked(classItem.id) ? 'Записан' : 'Записаться'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Модальное окно подтверждения записи */}
        {showBookingModal && selectedClass && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>Подтверждение записи</h3>
              <div className="booking-details">
                <p><strong>Занятие:</strong> {selectedClass.name}</p>
                <p><strong>Время:</strong> {selectedClass.time}</p>
                <p><strong>Преподаватель:</strong> {selectedClass.teacher}</p>
                <p><strong>Уровень:</strong> {selectedClass.level}</p>
              </div>
              <div className="modal-actions">
                <button className="btn btn-primary" onClick={confirmBooking}>
                  Подтвердить запись
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setShowBookingModal(false)}
                >
                  Отмена
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Schedule;