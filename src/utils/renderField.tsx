import React from 'react';
import { FormGroup, FormLabel, Input } from '@components';

export const renderField = ({ input, label, type, meta: { touched, error, warning } }: any) => (
  <FormGroup>
    <FormLabel>{label}</FormLabel>
    <Input inputProps={input} placeholder={label} type={type} />
    {touched && ((error && <span>{error}</span>) || (warning && <span>{warning}</span>))}
  </FormGroup>
);
