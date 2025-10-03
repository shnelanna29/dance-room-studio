import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import { usersAPI } from '../api/api';
import FormInput from '../components/FormInput';
import FormTextarea from '../components/FormTextarea';
import { profileSchema } from '../validation/schemas';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();

  const { data: userData, loading, error } = useApi(
    () => usersAPI.getUser(1),
    user
  );

  // Загружаем записи пользователя
  const [bookedClasses, setBookedClasses] = React.useState([]);

  React.useEffect(() => {
    const userBookings = JSON.parse(localStorage.getItem('danceroom_bookings') || '[]');
    setBookedClasses(userBookings);
  }, []);

  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: userData || {}
  });

  const onSubmit = async (data) => {
    try {
      await usersAPI.updateUser(1, data);
      updateUser(data);
      alert('Профиль успешно обновлен!');
    } catch (error) {
      alert('Ошибка при обновлении профиля');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cancelBooking = (bookingId) => {
    if (window.confirm('Вы уверены, что хотите отменить запись?')) {
      const updatedBookings = bookedClasses.filter(booking => booking.bookingId !== bookingId);
      setBookedClasses(updatedBookings);
      localStorage.setItem('danceroom_bookings', JSON.stringify(updatedBookings));
      alert('Запись отменена');
    }
  };

  if (loading) return <div className="loading">Загрузка профиля...</div>;
  if (error) return <div className="error">Ошибка: {error}</div>;

  return (
    <div className="container">
      <div className="profile-page">
        <div className="profile-header">
          <h2>Личный кабинет Dance Room</h2>
          <p>Управляйте вашим профилем и записями на занятия</p>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h3>Личная информация</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
              <FormInput
                control={control}
                name="name"
                label="Имя"
                error={errors.name}
              />
              <FormInput
                control={control}
                name="email"
                label="Email"
                type="email"
                error={errors.email}
              />
              <FormInput
                control={control}
                name="phone"
                label="Телефон"
                error={errors.phone}
              />
              <FormTextarea
                control={control}
                name="about"
                label="О себе"
                error={errors.about}
              />
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Сохранение...' : 'Сохранить изменения'}
              </button>
            </form>
          </div>

          <div className="profile-section">
            <h3>Мои записи на занятия</h3>
            {bookedClasses.length === 0 ? (
              <div className="no-bookings">
                <p>У вас пока нет записей на занятия</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/schedule')}
                >
                  Записаться на занятие
                </button>
              </div>
            ) : (
              <div className="bookings-list">
                {bookedClasses.map(booking => (
                  <div key={booking.bookingId} className="booking-card">
                    <div className="booking-info">
                      <h4>{booking.name}</h4>
                      <p><strong>Время:</strong> {booking.time}</p>
                      <p><strong>Преподаватель:</strong> {booking.teacher}</p>
                      <p><strong>Уровень:</strong> {booking.level}</p>
                      <p><strong>Дата записи:</strong> {booking.bookingDate}</p>
                    </div>
                    <button 
                      className="btn btn-danger"
                      onClick={() => cancelBooking(booking.bookingId)}
                    >
                      Отменить запись
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="profile-actions">
          <button 
            onClick={handleLogout}
            className="btn btn-secondary"
          >
            Выйти из аккаунта
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;