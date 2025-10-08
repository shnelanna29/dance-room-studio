import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import { usersAPI, bookingsAPI, postsAPI } from '../api/api';
import FormInput from '../components/FormInput';
import FormTextarea from '../components/FormTextarea';
import { profileSchema } from '../validation/schemas';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const [localBookings, setLocalBookings] = useState([]);
  const [userPosts, setUserPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('profile');

  // Загружаем данные пользователя
  const { data: userBookings, loading: bookingsLoading, refetch: refetchBookings } = useApi(
    () => bookingsAPI.getBookings(user?.id),
    [user?.id]
  );

  const { data: userPostsData, loading: postsLoading, refetch: refetchPosts } = useApi(
    () => postsAPI.getUserPosts(user?.id),
    [user?.id]
  );

  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      about: user?.about || ''
    }
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        about: user.about || ''
      });
    }
  }, [user, reset]);

  useEffect(() => {
    if (userBookings) {
      setLocalBookings(userBookings);
    }
  }, [userBookings]);

  useEffect(() => {
    if (userPostsData) {
      setUserPosts(userPostsData);
    }
  }, [userPostsData]);

  const onSubmit = async (data) => {
    try {
      await usersAPI.updateUser(user?.id, data);
      updateUser(data);
      alert('Профиль успешно обновлен!');
    } catch (error) {
      console.log('Ошибка обновления профиля:', error);
      updateUser(data);
      alert('Профиль успешно обновлен! (локально)');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cancelBooking = async (bookingId) => {
    if (window.confirm('Вы уверены, что хотите отменить запись?')) {
      try {
        await bookingsAPI.deleteBooking(bookingId);
        await refetchBookings();
        alert('Запись отменена');
      } catch (error) {
        console.log('Ошибка отмены записи:', error);
        setLocalBookings(prev => prev.filter(booking => booking.id !== bookingId));
        alert('Запись отменена (локально)');
      }
    }
  };

  const createPost = async () => {
    const title = prompt('Введите заголовок поста:');
    const body = prompt('Введите содержание поста:');
    
    if (title && body) {
      try {
        await postsAPI.createPost({
          title,
          body,
          userId: user?.id
        });
        await refetchPosts();
        alert('Пост успешно создан!');
      } catch (error) {
        alert('Ошибка при создании поста: ' + error.message);
      }
    }
  };

  const deletePost = async (postId) => {
    if (window.confirm('Вы уверены, что хотите удалить этот пост?')) {
      try {
        await postsAPI.deletePost(postId);
        await refetchPosts();
        alert('Пост удален');
      } catch (error) {
        console.log('Ошибка удаления поста:', error);
        setUserPosts(prev => prev.filter(post => post.id !== postId));
        alert('Пост удален (локально)');
      }
    }
  };

  const loading = bookingsLoading || postsLoading;

  return (
    <div className="container">
      <div className="profile-page">
        <div className="profile-header">
          <h2>Личный кабинет Dance Room</h2>
          <p>Управляйте вашим профилем и записями на занятия</p>
        </div>

        {/* Навигация по вкладкам */}
        <div className="profile-tabs">
          <button 
            className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Профиль
          </button>
          <button 
            className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            Мои записи ({localBookings.length})
          </button>
          <button 
            className={`tab-button ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            Мои посты ({userPosts.length})
          </button>
        </div>

        <div className="profile-content">
          {/* Вкладка профиля */}
          {activeTab === 'profile' && (
            <div className="profile-section">
              <h3>Личная информация</h3>
              <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
                <FormInput
                  control={control}
                  name="name"
                  label="Имя"
                  error={errors.name}
                  placeholder="Введите ваше имя"
                />
                <FormInput
                  control={control}
                  name="email"
                  label="Email"
                  type="email"
                  error={errors.email}
                  placeholder="Введите ваш email"
                />
                <FormInput
                  control={control}
                  name="phone"
                  label="Телефон"
                  error={errors.phone}
                  placeholder="Введите ваш телефон"
                />
                <FormTextarea
                  control={control}
                  name="about"
                  label="О себе"
                  error={errors.about}
                  placeholder="Расскажите о себе..."
                  rows={4}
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
          )}

          {/* Вкладка записей */}
          {activeTab === 'bookings' && (
            <div className="profile-section">
              <h3>Мои записи на занятия</h3>
              {loading ? (
                <div className="loading">Загрузка записей...</div>
              ) : localBookings.length === 0 ? (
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
                  {localBookings.map(booking => (
                    <div key={booking.id} className="booking-card">
                      <div className="booking-info">
                        <h4>{booking.name || 'Танцевальное занятие'}</h4>
                        <p><strong>Время:</strong> {booking.time}</p>
                        <p><strong>Преподаватель:</strong> {booking.teacher}</p>
                        <p><strong>Уровень:</strong> {booking.level}</p>
                        <p><strong>Дата записи:</strong> {new Date(booking.bookingDate).toLocaleDateString('ru-RU')}</p>
                      </div>
                      <button 
                        className="btn btn-danger"
                        onClick={() => cancelBooking(booking.id)}
                      >
                        Отменить запись
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Вкладка постов */}
          {activeTab === 'posts' && (
            <div className="profile-section">
              <div className="posts-header">
                <h3>Мои посты</h3>
                <button 
                  className="btn btn-primary"
                  onClick={createPost}
                >
                  Создать пост
                </button>
              </div>
              {loading ? (
                <div className="loading">Загрузка постов...</div>
              ) : userPosts.length === 0 ? (
                <div className="no-posts">
                  <p>У вас пока нет постов</p>
                  <button 
                    className="btn btn-primary"
                    onClick={createPost}
                  >
                    Создать первый пост
                  </button>
                </div>
              ) : (
                <div className="posts-list">
                  {userPosts.map(post => (
                    <div key={post.id} className="post-card">
                      <div className="post-header">
                        <h4>{post.title}</h4>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => deletePost(post.id)}
                        >
                          Удалить
                        </button>
                      </div>
                      <p className="post-body">{post.body}</p>
                      <div className="post-footer">
                        <span>Создан: {new Date().toLocaleDateString('ru-RU')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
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