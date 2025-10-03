import * as yup from 'yup';

export const registerSchema = yup.object({
  name: yup.string().required('Имя обязательно'),
  email: yup.string().email('Неверный формат email').required('Email обязателен'),
  password: yup.string().min(6, 'Пароль должен быть не менее 6 символов').required('Пароль обязателен'),
  phone: yup.string().required('Телефон обязателен'),
});

export const loginSchema = yup.object({
  email: yup.string().email('Неверный формат email').required('Email обязателен'),
  password: yup.string().required('Пароль обязателен'),
});

export const profileSchema = yup.object({
  name: yup.string().required('Имя обязательно'),
  email: yup.string().email('Неверный формат email').required('Email обязателен'),
  phone: yup.string().required('Телефон обязателен'),
  about: yup.string(),
});

export const contactSchema = yup.object({
  name: yup.string().required('Имя обязательно'),
  email: yup.string().email('Неверный формат email').required('Email обязателен'),
  message: yup.string().min(10, 'Сообщение должно быть не менее 10 символов').required('Сообщение обязательно'),
});

export const postSchema = yup.object({
  title: yup.string().required('Заголовок обязателен'),
  body: yup.string().min(10, 'Текст должен быть не менее 10 символов').required('Текст обязателен'),
});