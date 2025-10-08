import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { scheduleAPI, bookingsAPI } from '../api/api';

const Schedule = () => {
  const { user, isAuthenticated } = useAuth();
  const [selectedClass, setSelectedClass] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookedClasses, setBookedClasses] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const days = [
    { key: 'monday', name: 'Понедельник' },
    { key: 'tuesday', name: 'Вторник' },
    { key: 'wednesday', name: 'Среда' },
    { key: 'thursday', name: 'Четверг' },
    { key: 'friday', name: 'Пятница' },
    { key: 'saturday', name: 'Суббота' },
    { key: 'sunday', name: 'Воскресенье' }
  ];

  useEffect(() => {
    loadSchedule();
    if (user && user.id) {
      loadBookings();
    }
  }, [user]);

  const loadSchedule = async () => {
    try {
      setLoading(true);
      const scheduleData = await scheduleAPI.getSchedule();
      setSchedule(Array.isArray(scheduleData) ? scheduleData : []);
    } catch (error) {
      console.error('Error loading schedule:', error);
      setError('Ошибка загрузки расписания');
      setSchedule([]);
    } finally {
      setLoading(false);
    }
  };

  const loadBookings = async () => {
    if (!user || !user.id) {
      setBookedClasses([]);
      return;
    }
    
    try {
      const bookings = await bookingsAPI.getBookings(user.id);
      setBookedClasses(Array.isArray(bookings) ? bookings : []);
    } catch (error) {
      console.error('Error loading bookings:', error);
      setBookedClasses([]);
    }
  };

  const handleBookClass = (classItem) => {
    if (!isAuthenticated || !user) {
      alert('Для записи на занятия необходимо войти в систему');
      return;
    }
    setSelectedClass(classItem);
    setShowBookingModal(true);
  };

  const confirmBooking = async () => {
    if (selectedClass && user && user.id) {
      try {
        const bookingData = {
          ...selectedClass,
          userId: user.id,
          userName: user.name || user.email,
          bookingDate: new Date().toISOString()
        };
        
        await bookingsAPI.createBooking(bookingData);
        await loadBookings();
        
        setShowBookingModal(false);
        setSelectedClass(null);
        alert('Вы успешно записались на занятие!');
      } catch (error) {
        console.error('Booking error:', error);
        alert('Ошибка при записи на занятие: ' + error.message);
      }
    }
  };

  const isClassBooked = (classId) => {
    return Array.isArray(bookedClasses) && bookedClasses.some(booking => 
      booking.id === classId
    );
  };

  const getClassesByDay = (dayKey) => {
    if (!Array.isArray(schedule)) return [];
    return schedule.filter(classItem => classItem.day === dayKey);
  };

  if (loading) return <div className="loading">Загрузка расписания...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="container">
      <div className="schedule-page">
        <h1>Расписание занятий</h1>
        <p className="page-subtitle">Выберите удобное время и запишитесь на занятие</p>

        {!isAuthenticated && (
          <div className="auth-warning">
            <p>Для записи на занятия необходимо <a href="/login">войти в систему</a></p>
          </div>
        )}

        <div className="schedule-week">
          {days.map(day => {
            const dayClasses = getClassesByDay(day.key);
            return (
              <div key={day.key} className="schedule-day">
                <h3>{day.name}</h3>
                <div className="classes-list">
                  {dayClasses.length > 0 ? (
                    dayClasses.map(classItem => (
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
                          disabled={isClassBooked(classItem.id) || !isAuthenticated}
                        >
                          {isClassBooked(classItem.id) ? 'Записан' : 'Записаться'}
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="no-classes">
                      <p>На этот день занятий нет</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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