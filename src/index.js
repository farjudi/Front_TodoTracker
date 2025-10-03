// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // استایل پایه
import App from './App.jsx'; // کامپوننت اصلی

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);