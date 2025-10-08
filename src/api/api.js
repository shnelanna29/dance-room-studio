import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    throw error;
  }
);

// Локальное хранилище для данных пользователя
let userBookings = [];
let userPosts = [];

// Posts API
export const postsAPI = {
  getPosts: () => api.get('/posts?_limit=5').then(response => response.data),
  getPost: (id) => api.get(`/posts/${id}`).then(response => response.data),
  createPost: (postData) => {
    const newPost = {
      ...postData,
      id: Date.now(),
      title: postData.title || 'Новый пост',
      body: postData.body || 'Содержание поста'
    };
    userPosts.push(newPost);
    return Promise.resolve(newPost);
  },
  getUserPosts: (userId) => {
    return Promise.resolve(userPosts.filter(post => post.userId === userId));
  },
  updatePost: (id, postData) => {
    const index = userPosts.findIndex(post => post.id === id);
    if (index !== -1) {
      userPosts[index] = { ...userPosts[index], ...postData };
      return Promise.resolve(userPosts[index]);
    }
    return Promise.resolve({ ...postData, id });
  },
  deletePost: (id) => {
    userPosts = userPosts.filter(post => post.id !== id);
    return Promise.resolve({});
  }
};

// Users API
export const usersAPI = {
  getUsers: () => api.get('/users').then(response => response.data),
  getUser: (id) => api.get(`/users/${id}`).then(response => response.data),
  createUser: (userData) => {
    return Promise.resolve({
      ...userData,
      id: Date.now()
    });
  },
  updateUser: (id, userData) => {
    return Promise.resolve({
      ...userData,
      id: id
    });
  }
};

// Bookings API
export const bookingsAPI = {
  getBookings: (userId) => {
    const userBookingsList = userBookings.filter(booking => booking.userId === userId);
    return Promise.resolve(userBookingsList);
  },
  createBooking: (data) => {
    const newBooking = {
      ...data,
      id: Date.now(),
      bookingDate: new Date().toISOString()
    };
    userBookings.push(newBooking);
    return Promise.resolve(newBooking);
  },
  deleteBooking: (id) => {
    userBookings = userBookings.filter(booking => booking.id !== id);
    return Promise.resolve({});
  }
};

// Schedule API
export const scheduleAPI = {
  getSchedule: () => Promise.resolve([
    { id: 1, time: "18:00-19:00", name: "Хип-Хоп (Начинающие)", teacher: "Максим Петров", level: "Начинающий", spots: 8, day: "monday" },
    { id: 2, time: "19:00-20:00", name: "Сальса", teacher: "Анна Иванова", level: "Средний", spots: 6, day: "monday" },
    { id: 3, time: "20:00-21:00", name: "Бальные танцы", teacher: "Елена Смирнова", level: "Продвинутый", spots: 4, day: "monday" },
    { id: 4, time: "18:00-19:00", name: "Латина", teacher: "Анна Иванова", level: "Начинающий", spots: 10, day: "tuesday" },
    { id: 5, time: "19:00-20:00", name: "Contemporary", teacher: "Дарья Козлова", level: "Средний", spots: 7, day: "tuesday" },
    { id: 6, time: "18:00-19:00", name: "Бачата", teacher: "Анна Иванова", level: "Средний", spots: 8, day: "wednesday" },
    { id: 7, time: "19:00-20:00", name: "Танго", teacher: "Елена Смирнова", level: "Продвинутый", spots: 5, day: "wednesday" }
  ]),
};

export default api;