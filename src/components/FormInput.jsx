import React from 'react';
import { Controller } from 'react-hook-form';

const FormInput = ({ 
  control, 
  name, 
  label, 
  type = 'text', 
  rules = {}, 
  error,
  ...props 
}) => {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <input
            {...field}
            type={type}
            className={`form-control ${error ? 'error' : ''}`}
            {...props}
          />
        )}
      />
      {error && <span className="error-text">{error.message}</span>}
    </div>
  );
};

export default FormInput;