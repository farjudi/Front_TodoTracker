
import api from '../../services/api';  // ایمپورت از فایل api.js

export const registerUser = async (userData) => {
  const response = await api.post('/api/users/register', userData);
  return response.data;  // برمی‌گردونه AuthResponse از بک‌اند
};

export const loginUser = async (userData) => {
  const response = await api.post('/api/users/authenticate', userData);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);  // ذخیره توکن
  }
  return response.data;
};