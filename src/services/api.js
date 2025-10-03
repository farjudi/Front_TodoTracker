
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7071',  // URL بک‌اندت (تغییر بده اگر پورت دیگه‌ای هست)
  headers: {
    'Content-Type': 'application/json',
  },
});

//// اضافه کردن توکن به هر درخواست (برای APIهای امن)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;