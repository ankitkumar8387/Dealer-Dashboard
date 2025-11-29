import React, { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { isEmailValid, required } from '../../utils/validation';

const emptyForm = {
  name: '',
  address: '',
  email: '',
  phone: '',
  hours: ''
};

const DealerForm = ({ initialValue, onSubmit }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialValue) {
      setForm({
        name: initialValue.name || '',
        address: initialValue.address || '',
        email: initialValue.email || '',
        phone: initialValue.phone || '',
        hours: initialValue.hours || ''
      });
      setSubmitted(false);
      setErrors({});
    } else {
      setForm(emptyForm);
      setSubmitted(false);
      setErrors({});
    }
  }, [initialValue]);

  const validate = () => {
    const nextErrors = {};
    if (!required(form.name)) nextErrors.name = 'Dealer name is required';
    if (!required(form.address)) nextErrors.address = 'Address is required';
    if (!required(form.email)) nextErrors.email = 'Email is required';
    else if (!isEmailValid(form.email)) nextErrors.email = 'Email format is invalid';
    if (!required(form.phone)) nextErrors.phone = 'Phone is required';
    if (!required(form.hours)) nextErrors.hours = 'Operating hours are required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = validate();
    if (!ok) return;
    setSubmitted(true);
    if (onSubmit) onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">Dealer Name *</label>
          <Input value={form.name} onChange={handleChange('name')} placeholder="Dealer name" />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label className="form-label">Email *</label>
          <Input
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="dealer@company.com"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
        <div className="form-field">
          <label className="form-label">Phone *</label>
          <Input
            value={form.phone}
            onChange={handleChange('phone')}
            placeholder="+91-98765-00000"
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>
        <div className="form-field">
          <label className="form-label">Operating Hours *</label>
          <Input
            value={form.hours}
            onChange={handleChange('hours')}
            placeholder="09:30 - 19:00"
          />
          {errors.hours && <span className="form-error">{errors.hours}</span>}
        </div>
        <div className="form-field" style={{ gridColumn: '1 / -1' }}>
          <label className="form-label">Address *</label>
          <textarea
            value={form.address}
            onChange={handleChange('address')}
            placeholder="Complete dealer address"
            rows={3}
            style={{
              width: '100%',
              padding: '0.55rem 0.6rem',
              fontSize: '0.8rem',
              borderRadius: 12,
              border: '1px solid rgba(55,65,81,0.9)',
              background: 'rgba(15,23,42,0.96)',
              color: '#e5e7eb',
              resize: 'vertical',
              outline: 'none'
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
          {errors.address && <span className="form-error">{errors.address}</span>}
        </div>
      </div>
      <div style={{ marginTop: '0.9rem', display: 'flex', justifyContent: 'flex-end' }}>
        <Button type="submit">Save Dealer</Button>
      </div>

      {submitted && (
        <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: '#22c55e' }}>
          Form submitted. Preview updated on the right.
        </div>
      )}
    </form>
  );
};

export default DealerForm;
