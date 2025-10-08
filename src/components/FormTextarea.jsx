import React from 'react';
import { Controller } from 'react-hook-form';

const FormTextarea = ({ 
  control, 
  name, 
  label, 
  rules = {}, 
  error,
  rows = 4,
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
          <textarea
            {...field}
            rows={rows}
            className={`form-control ${error ? 'error' : ''}`}
            {...props}
          />
        )}
      />
      {error && <span className="error-text">{error.message}</span>}
    </div>
  );
};

export default FormTextarea;