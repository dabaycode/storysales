import React, { memo } from 'react';
import cn from 'classnames';

import { ClickMeWidgetSettings } from './_components/ClickMeWidgetSettings';

const CLASS_NAME = 'ClickMeWidget';

export const ClickMeWidget = memo(() => (
  <div className={cn(CLASS_NAME)}>
    <ClickMeWidgetSettings />
  </div>
));
