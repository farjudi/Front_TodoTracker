// src/features/auth/AuthPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // برای redirect بعد از موفقیت
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import { loginUser, registerUser } from './authService'; // API calls

const AuthPage = () => {
  // useState برای سوئیچ بین لاگین و ثبت‌نام - ساده از Hooks
  const [mode, setMode] = useState('login'); // 'login' یا 'register'
  const [identifier, setIdentifier] = useState(''); // state برای identifier
  const [password, setPassword] = useState(''); // state برای password
  const [error, setError] = useState(''); // state برای ارور
  const navigate = useNavigate(); // برای رفتن به /todos

  // تابع submit - async برای API call
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      let response;
      if (mode === 'login') {
        response = await loginUser({ identifier, password }); // لاگین
      } else {
        response = await registerUser({ identifier, password }); // ثبت‌نام
      }
      navigate('/todos'); // redirect به صفحه اصلی
    } catch (err) {
      setError('خطا: ' + (err.response?.data?.message || 'مشکل در اتصال'));
    }
  };

  return (
    <div
      style={{
        background: '#f0f0f0', // پس‌زمینه روشن مثل عکس
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          background: '#fff', // کارت سفید
          padding: '30px',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', // سایه ملایم
          textAlign: 'center',
          width: '350px',
        }}
      >
        <h2 style={{ marginBottom: '20px' }}>{mode === 'login' ? 'لاگین' : 'ثبت‌نام'}</h2>
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="نام کاربری یا ایمیل"
            style={{ width: '100%', marginBottom: '10px', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="رمز عبور"
            style={{ width: '100%', marginBottom: '10px', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
          <Button
            type="submit"
            style={{ width: '100%', background: '#8fbc8f', color: '#fff', padding: '10px', borderRadius: '5px' }}
          >
            {mode === 'login' ? 'لاگین' : 'ثبت‌نام'}
          </Button>
        </form>
        <p style={{ marginTop: '10px' }}>
          {mode === 'login' ? 'حساب ندارید؟ ' : 'حساب دارید؟ '}
          <a href="#" onClick={() => setMode(mode === 'login' ? 'register' : 'login')} style={{ color: '#8fbc8f' }}>
            {mode === 'login' ? 'ثبت‌نام کنید' : 'لاگین کنید'}
          </a>
        </p>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    </div>
  );
};

export default AuthPage;