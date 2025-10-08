import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import { loginSchema } from '../validation/schemas';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    const result = await login(data);
    if (result.success) {
      navigate('/profile');
    } else {
      alert(`Ошибка входа: ${result.error}`);
    }
  };

  return (
    <div className="container">
      <div className="auth-form">
        <h2>Вход в Dance Room</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormInput
            control={control}
            name="email"
            label="Email"
            type="email"
            error={errors.email}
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
            {isSubmitting ? 'Вход...' : 'Войти'}
          </button>
        </form>
        <p>
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;