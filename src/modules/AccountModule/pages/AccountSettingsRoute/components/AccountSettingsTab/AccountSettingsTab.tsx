import React from 'react';
import { Field, reduxForm, Form } from 'redux-form';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators } from '@utils';
import { Button } from '@custom';
import { IconSave } from '@components';

export const AccountSettingsTab = reduxForm({
  form: 'appAndroidSettings'
})(() => {
  const handleSave = (e: any, data: any) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <Form onSubmit={handleSave}>
      <SettingsTabLayout title="Accounts Settings">
        <Field
          component={renderLightField}
          label="Your Name"
          name="name"
          placeholder="Name"
          type="text"
          validate={[validators.required]}
        />

        <Field
          component={renderLightField}
          label="Email"
          name="email"
          placeholder="Email"
          type="text"
          validate={[validators.required]}
        />

        <Button color="pink" leftIcon={IconSave} text="Save settings" type="submit" />
      </SettingsTabLayout>
    </Form>
  );
});
