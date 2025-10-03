import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // برای redirect بعد از ثبت‌نام
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import { registerUser } from './authService'; // تابع برای API call (بعداً می‌سازیم)

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]     = useState('');
  const navigate = useNavigate(); // hook برای routing

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await registerUser({ username, email, password }); // فراخوانی API
      navigate('/todos'); 
    } catch (err) {
      setError('خطا در ثبت‌نام: ' + (err.response?.data?.message || 'مشکل در اتصال'));
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <form onSubmit={handleSubmit} style={{ width: '300px', textAlign: 'center' }}>
        <h2>ثبت‌نام</h2>
        <Input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          style={{ marginBottom: '10px', width: '100%' }}
        />
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{ marginBottom: '10px', width: '100%' }}
        />
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={{ marginBottom: '10px', width: '100%' }}
        />
        <Button type="submit" style={{ width: '100%' }}>
          ثبت‌نام
        </Button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
     <p style={{ marginTop: '10px' }}>
          حساب دارید؟{' '}
          <a href="/" style={{ color: '#8fbc8f' }}>ورود</a> {/* لینک به لاگین */}
        </p>

      </form>
    </div>
  );
};

export default RegisterPage;








// import React, { useState, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { AuthContext } from '../../../contexts/AuthContext';
// import { FaMoon } from 'react-icons/fa';
// import { FiEye, FiEyeOff } from 'react-icons/fi';
// import { BiLockAlt } from 'react-icons/bi';  // آیکون قفل برای password

// const RegisterPage = () => {
//   const [formData, setFormData] = useState({
//     identifier: '',
//     password: ''
//   });
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const { login } = useContext(AuthContext);  // setUser از context
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//     if (error) setError('');
//   };

//   const togglePasswordVisibility = () => {
//     setShowPassword(!showPassword);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formData.identifier || !formData.password) {
//       setError('لطفاً همه فیلدها را پر کنید');
//       return;
//     }
//     if (formData.password.length < 6) {
//       setError('رمز عبور باید حداقل ۶ کاراکتر باشد');
//       return;
//     }

//     setLoading(true);
//     setError('');

//     try {
//       const response = await fetch('/api/register', {  // URL backendت رو تغییر بده
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData)  // {"identifier": "...", "password": "..."}
//       });

//       if (response.ok) {
//         const userData = await response.json();
//         login(userData);  // setUser در AuthContext
//         navigate('/todos');
//       } else {
//         const errorData = await response.json();
//         setError(errorData.message || 'خطا در ثبت‌نام');
//       }
//     } catch (err) {
//       setError('خطای شبکه: لطفاً دوباره تلاش کنید');
//       console.error('Register Error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center min-vh-100 p-3" dir="rtl">
//       <form onSubmit={handleSubmit} className="p-4 shadow-lg" style={{ 
//         width: '100%', maxWidth: '400px', borderRadius: '20px', backgroundColor: '#fff', 
//         boxShadow: '0 4px 20px rgba(0,0,0,0.1)', border: '1px solid #e0e0e0'
//       }}>
//         {/* هدر */}
//         <div className="d-flex justify-content-between align-items-center mb-4">
//           <h2 className="text-dark mb-0" style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>ثبت‌نام</h2>
//           <FaMoon className="text-secondary" style={{ fontSize: '1.5rem', cursor: 'pointer' }} />
//         </div>

//         {/* فیلد identifier (email/username) */}
//         <div className="mb-3">
//           <label htmlFor="identifier" className="form-label text-muted fw-medium">شناسه (ایمیل یا نام کاربری) *</label>
//           <div className="input-group">
//             <span className="input-group-text" style={{ background: 'none', border: '1px solid #ddd', borderRight: 'none', borderRadius: '10px 0 0 10px' }}>
//               <i className="bi bi-person" style={{ color: '#ccc' }}></i>  {/* یا BiUser */}
//             </span>
//             <input
//               type="text"
//               className="form-control"
//               id="identifier"
//               name="identifier"
//               value={formData.identifier}
//               onChange={handleChange}
//               placeholder="ایمیل یا نام کاربری"
//               style={{ borderRadius: '0 10px 10px 0', border: '1px solid #ddd', paddingRight: '10px' }}
//               dir="ltr"
//             />
//           </div>
//         </div>

//         {/* فیلد password */}
//         <div className="mb-3">
//           <label htmlFor="password" className="form-label text-muted fw-medium">رمز عبور *</label>
//           <div className="input-group">
//             <span className="input-group-text" style={{ background: 'none', border: '1px solid #ddd', borderRight: 'none', borderRadius: '10px 0 0 10px' }}>
//               <BiLockAlt style={{ color: '#ccc', fontSize: '1.2rem' }} />
//             </span>
//             <input
//               type={showPassword ? 'text' : 'password'}
//               className="form-control"
//               id="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               placeholder="حداقل ۶ کاراکتر"
//               style={{ borderRadius: '0 10px 10px 0', border: '1px solid #ddd', paddingRight: '10px' }}
//               dir="rtl"
//             />
//             <button
//               type="button"
//               className="btn btn-outline-secondary"
//               onClick={togglePasswordVisibility}
//               style={{ borderRadius: '0 10px 10px 0', border: '1px solid #ddd' }}
//             >
//               {showPassword ? <FiEyeOff style={{ fontSize: '1.2rem' }} /> : <FiEye style={{ fontSize: '1.2rem' }} />}
//             </button>
//           </div>
//         </div>

//         {/* پیام خطا */}
//         {error && (
//           <div className="alert alert-danger d-flex align-items-center" role="alert" style={{ borderRadius: '10px' }}>
//             <i className="bi bi-exclamation-triangle me-2"></i>
//             {error}
//           </div>
//         )}

//         {/* دکمه */}
//         <button 
//           type="submit" 
//           className="btn w-100 mb-3" 
//           disabled={loading}
//           style={{
//             backgroundColor: '#4CAF50', color: 'white', borderRadius: '10px', 
//             padding: '12px', fontWeight: 'bold', border: 'none'
//           }}
//         >
//           {loading ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
//         </button>

//         {/* لینک لاگین */}
//         <div className="text-center">
//           <small className="text-muted">قبلاً حساب دارید؟ <a href="/login" className="text-primary text-decoration-none fw-medium">وارد شوید</a></small>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default RegisterPage;