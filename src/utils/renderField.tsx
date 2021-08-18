import React from 'react';
import { FormGroup, FormLabel, Input } from '@components';

export const renderField = ({ input, label, type, meta: { touched, error, warning } }: any) => (
  <FormGroup>
    <FormLabel>{label}</FormLabel>
    <Input inputProps={input} placeholder={label} type={type} />
    {touched && ((error && <span>{error}</span>) || (warning && <span>{warning}</span>))}
    {type === 'password' && (
      <div style={{ fontSize: '12px', lineHeight: '15px', color: '#6c757d' }}>
        Password must contain at least 8 characters
      </div>
    )}
  </FormGroup>
);

export const renderLightField = ({
  input,
  label,
  type,
  meta: { touched, error, warning }
}: any) => (
  <FormGroup>
    <FormLabel color="black">{label}</FormLabel>
    <Input color="white" inputProps={input} placeholder={label} type={type} />
    {touched && ((error && <span>{error}</span>) || (warning && <span>{warning}</span>))}
  </FormGroup>
);
