import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import { registerSchema } from '../validation/schemas';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    const result = await register(data);
    if (result.success) {
      navigate('/profile');
    } else {
      alert(`Ошибка регистрации: ${result.error}`);
    }
  };

  return (
    <div className="container">
      <div className="auth-form">
        <h2>Регистрация в Dance Room</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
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
          <FormInput
            control={control}
            name="password"
            label="Пароль"
            type="password"
            error={errors.password}
          />
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </form>
        <p>
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;