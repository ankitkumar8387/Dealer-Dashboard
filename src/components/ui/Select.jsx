import React from 'react';

const Select = ({ value, onChange, options, placeholder, name }) => {
  return (
    <select
      name={name}
      value={value}
      onChange={onChange}
      style={{
        width: '100%',
        padding: '0.45rem 0.6rem',
        fontSize: '0.8rem',
        borderRadius: 999,
        border: '1px solid rgba(55,65,81,0.9)',
        background: 'rgba(15,23,42,0.96)',
        color: value ? '#e5e7eb' : '#9ca3af',
        outline: 'none',
        appearance: 'none',
        backgroundImage:
          'linear-gradient(45deg, transparent 50%, #9ca3af 50%), linear-gradient(135deg, #9ca3af 50%, transparent 50%)',
        backgroundPosition: 'calc(100% - 13px) 55%, calc(100% - 9px) 55%',
        backgroundSize: '4px 4px, 4px 4px',
        backgroundRepeat: 'no-repeat'
      }}
      onFocus={(e) => {
        e.target.style.borderColor = 'rgba(59,130,246,0.9)';
        e.target.style.boxShadow = '0 0 0 1px rgba(59,130,246,0.8)';
      }}
      onBlur={(e) => {
        e.target.style.borderColor = 'rgba(55,65,81,0.9)';
        e.target.style.boxShadow = 'none';
      }}
    >
      <option value="">{placeholder}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} style={{ color: '#0f172a' }}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
