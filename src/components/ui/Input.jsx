import React from 'react';

const Input = ({ value, onChange, placeholder, type = 'text', name, ...rest }) => {
  return (
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      {...rest}
      style={{
        width: '100%',
        padding: '0.45rem 0.6rem',
        fontSize: '0.8rem',
        borderRadius: 999,
        border: '1px solid rgba(55,65,81,0.9)',
        background: 'rgba(15,23,42,0.96)',
        color: '#e5e7eb',
        outline: 'none',
        transition: 'border-color 0.15s ease-out, box-shadow 0.15s ease-out'
      }}
      onFocus={(e) => {
        e.target.style.borderColor = 'rgba(59,130,246,0.9)';
        e.target.style.boxShadow = '0 0 0 1px rgba(59,130,246,0.8)';
      }}
      onBlur={(e) => {
        e.target.style.borderColor = 'rgba(55,65,81,0.9)';
        e.target.style.boxShadow = 'none';
      }}
    />
  );
};

export default Input;
