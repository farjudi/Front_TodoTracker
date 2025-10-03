// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // برای routing ساده
import LoginPage from './features/auth/LoginPage.jsx'; // صفحه لاگین
import RegisterPage from './features/auth/RegisterPage.jsx'; // صفحه ثبت‌نام
import TodosPage from './features/todos/TodosPage.jsx'; // صفحه اصلی (فعلاً خالی)

const App = () => {
  return (
    <Router> {/* BrowserRouter برای مدیریت URLها */}
      <Routes> {/* جایی که مسیرها رو تعریف می‌کنیم */}
        <Route path="/" element={<LoginPage />} /> {/* صفحه پیش‌فرض: لاگین */}
        <Route path="/register" element={<RegisterPage />} /> {/* صفحه ثبت‌نام */}
        <Route path="/todos" element={<TodosPage />} /> {/* صفحه اصلی بعد از لاگین/ثبت‌نام */}
      </Routes>
    </Router>
  );
};

export default App;