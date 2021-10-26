import React from 'react';
import block from 'bem-cn';
import SimpleBar from 'simplebar-react';
// eslint-disable-next-line import/no-extraneous-dependencies
import 'simplebar/dist/simplebar.min.css';
import './EditorSettings.scss';
import WidgetSettingsFactory from '../../../../../../features/stories/containers/WidgetSettingsFactory/WidgetSettingsFactory';

const b = block('EditorSettings');

export function EditorSettings() {
  return (
    <div className={b()}>
      <SimpleBar style={{ maxHeight: '100%' }}>
        <WidgetSettingsFactory />
      </SimpleBar>
    </div>
  );
}
