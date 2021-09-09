import React from 'react';
import block from 'bem-cn';
import './SettingsTab.scss';
import { useSelector } from 'react-redux';
import { Field, reduxForm } from 'redux-form';
import { Button } from '@custom';
import { Typography } from '@components';
import { renderField, renderLightField, validators } from '@utils';
import { RootState } from '../../../../../../store';
import { IconSave } from '../../../../../../components/Icon/icons';

const b = block('SettingsTab');

export const SettingsTab = reduxForm({
  form: 'groupSettings'
})((props) => {
  const storiesGroupState = useSelector((state: RootState) => state.storiesGroup);

  const handleChange = () => {};

  if (!storiesGroupState.data) {
    return null;
  }
  const storiesGroup = storiesGroupState.data;

  return (
    <form className={b()}>
      <div className={b('formColumn')}>
        <div className={b('filedSet')}>
          <Typography styling="h5" tag="h5">
            Name and date
          </Typography>
          <Field
            component={renderLightField}
            label="Group Name"
            name="name"
            type="text"
            validate={[validators.required]}
          />
        </div>
        <div className={b('filedSet')}>
          <Typography styling="h5" tag="h5">
            Additional settings
          </Typography>
        </div>
      </div>
      <div className={b('controls')}>
        <Button color="pink" leftIcon={IconSave} text="Save settings" />
      </div>
    </form>
  );
});
