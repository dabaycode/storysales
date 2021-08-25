import React from 'react';
import { Field, reduxForm } from 'redux-form';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators } from '@utils';
import { Button } from '@custom';
import { IconSave } from '@components';

export const IosSettingsTab = reduxForm({
  form: 'appIosSettings'
})(() => {
  const handleSave = () => {};

  return (
    <SettingsTabLayout
      controlsGroup={<Button color="pink" leftIcon={IconSave} text="Save settings" />}
      title="IOS Settings"
    >
      <Field
        component={renderLightField}
        label="Bundle ID"
        name="name"
        type="text"
        validate={[validators.required]}
      />
    </SettingsTabLayout>
  );
});
