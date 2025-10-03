import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { postsAPI } from '../api/api';
import FormInput from '../components/FormInput';
import FormTextarea from '../components/FormTextarea';
import { contactSchema } from '../validation/schemas';

const Contacts = () => {
  const [submitStatus, setSubmitStatus] = useState(null);
  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(contactSchema)
  });

  const onSubmit = async (data) => {
    try {
      await postsAPI.createPost(data);
      setSubmitStatus({ type: 'success', message: 'Сообщение успешно отправлено!' });
      reset();
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Ошибка при отправке сообщения' });
    }
  };

  return (
    <div className="container">
      <div className="contacts">
        <h2>Контакты Dance Room</h2>
        
        <div className="contact-info">
          <h3>Наша студия</h3>
          <p>📍 Адрес: ул. Танцевальная, 45, Москва</p>
          <p>📞 Телефон: +7 (495) 765-43-21</p>
          <p>✉️ Email: info@danceroom.ru</p>
          <p>🕒 Время работы: Пн-Пт 9:00-22:00, Сб-Вс 10:00-20:00</p>
        </div>

        <div className="contact-form">
          <h3>Напишите нам</h3>
          
          {submitStatus && (
            <div className={`alert ${submitStatus.type === 'success' ? 'alert-success' : 'alert-error'}`}>
              {submitStatus.message}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <FormInput
              control={control}
              name="name"
              label="Ваше имя"
              error={errors.name}
            />
            <FormInput
              control={control}
              name="email"
              label="Email"
              type="email"
              error={errors.email}
            />
            <FormTextarea
              control={control}
              name="message"
              label="Сообщение"
              error={errors.message}
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Отправка...' : 'Отправить сообщение'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contacts;