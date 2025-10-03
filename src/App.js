// import React, { useContext } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider, AuthContext } from './contexts/AuthContext';  // import Auth
// import LoginPage from './features/auth/LoginPage';  // صفحه لاگین
// import RegisterPage from './features/auth/RegisterPage';  // صفحه ثبت‌نام (اگر داری)
// import TodosPage from './features/todos/TodosPage';  // صفحه تودوها
// import CategoriesPage from './features/categories/CategoriesPage';  // صفحه دسته‌بندی‌ها
// import Navbar from './components/common/Navbar';  // اگر Navbar داری (اختیاری)

// const AppContent = () => {
//   const { user } = useContext(AuthContext);  // چک user از AuthContext


//   return (
//     <Router>
//       <Navbar />  {/* همیشه نشون داده می‌شه – اگر شرطی می‌خوای، {user && <Navbar />} */}
//       <Routes>
//         {/* روت پیش‌فرض: اگر user باشه، به /todos؛ وگرنه /login */}
//         <Route path="/" element={user ? <Navigate to="/todos" /> : <LoginPage />} />
//         {/* لاگین: فقط اگر user نباشه */}
//         <Route path="/login" element={user ? <Navigate to="/todos" /> : <LoginPage />} />
//         {/* ثبت‌نام: فقط اگر user نباشه */}
//         <Route path="/register" element={user ? <Navigate to="/todos" /> : <RegisterPage />} />
//         {/* تودوها: فقط اگر user باشه */}
//         <Route path="/todos" element={user ? <TodosPage /> : <Navigate to="/login" />} />
//         {/* دسته‌بندی‌ها: فقط اگر user باشه */}
//         <Route path="/categories" element={user ? <CategoriesPage /> : <Navigate to="/login" />} />
//       </Routes>
//     </Router>
//   );
// };

// function App() {
//   return (
//     <AuthProvider>  {/* wrap کل اپ با AuthProvider */}
//       <AppContent />
//     </AuthProvider>
//   );
// }

// export default App;






// // /* eslint-disable react/jsx-no-undef */
// // import { AuthProvider } from './contexts/AuthContext';  // import جدید

// // function App() {
// //   // ... کد قبلیت

// //   return (
// //     <AuthProvider>  {/* wrap کل اپ */}
// //       <Router>
// //         <Navbar />
// //         <Routes>
// //           {/* روت‌ها */}
// //         </Routes>
// //       </Router>
// //     </AuthProvider>
// //   );
// // }

// // export default App;




import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './features/auth/LoginPage.jsx';  // صفحه لاگین/ثبت‌نام
import TodosPage from './features/todos/TodosPage.jsx';  // صفحه تودوها (فعلاً خالی)
import CategoriesPage from './features/categories/CategoriesPage.jsx';  // صفحه دسته‌بندی‌ها (فعلاً خالی)

const App = () => {
  console.log("main app");
  return (
    
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />  {/* صفحه اصلی: لاگین */}
        <Route path="/todos" element={<TodosPage />} />  {/* بعد از لاگین */}
        <Route path="/categories" element={<CategoriesPage />} />
      </Routes>
    </Router>
  );
};

export default App;