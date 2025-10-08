import React from 'react';
import { Controller } from 'react-hook-form';

const FormInput = ({ 
  control, 
  name, 
  label, 
  type = 'text', 
  rules = {}, 
  error,
  defaultValue = '',
  ...props 
}) => {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <Controller
        name={name}
        control={control}
        rules={rules}
        defaultValue={defaultValue}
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