import React from 'react';
import { Field, reduxForm, Form } from 'redux-form';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators } from '@utils';
import { Button } from '@custom';
import { IconSave } from '@components';

export const AndroidSettingsTab = reduxForm({
  form: 'appAndroidSettings'
})(() => {
  const handleSave = () => {};

  return (
    <Form>
      <SettingsTabLayout
        controlsGroup={<Button color="pink" leftIcon={IconSave} text="Save settings" />}
        title="Android Settings"
      >
        <Field
          component={renderLightField}
          label="Google Play package name"
          name="name"
          type="text"
          validate={[validators.required]}
        />
      </SettingsTabLayout>
    </Form>
  );
});
