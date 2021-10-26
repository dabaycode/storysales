import React from 'react';
import block from 'bem-cn';
import './EditorSettings.scss';
import WidgetSettingsFactory from '../../../../../../features/stories/containers/WidgetSettingsFactory/WidgetSettingsFactory';

const b = block('EditorSettings');

export function EditorSettings() {
  return (
    <div className={b()}>
      <WidgetSettingsFactory />
    </div>
  );
}
