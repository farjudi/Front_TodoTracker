
import React from 'react';

const Input = ({ type, value, onChange, placeholder, style }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{ ...style }} // استایل قابل تغییر
    />
  );
};

export default Input;