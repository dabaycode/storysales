import React from 'react';
import { Field, reduxForm, Form } from 'redux-form';
import { SettingsTabLayout } from '@layouts';
import { renderLightField, validators } from '@utils';
import { Button } from '@custom';
import { IconSave } from '@components';

export const AppSettingsTab = reduxForm({
  form: 'appSettings'
})((props) => {
  const { submitting } = props;

  const handleSave = () => {};

  return (
    <Form>
      <SettingsTabLayout
        controlsGroup={
          <Button color="pink" disabled={submitting} leftIcon={IconSave} text="Save settings" />
        }
        title="App Settings"
      >
        <Field
          component={renderLightField}
          label="App name"
          name="name"
          type="text"
          validate={[validators.required]}
        />
        <button>Transfer ownership</button>
        <button>Leave app</button>
        <button>Delete app</button>
      </SettingsTabLayout>
    </Form>
  );
});
