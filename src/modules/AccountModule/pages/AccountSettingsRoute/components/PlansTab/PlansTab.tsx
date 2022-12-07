import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { FreshButton } from '@components/_fresh';
import { IconSwitch } from '@components';

import './PlansTab.scss';

const b = block('PlansTab');
const s = block('SettingsTab');

export const PlansTab: React.FunctionComponent = () => (
  <div>
    <div className={s('formHeader')}>
      <h1 className={s('formHeaderTitle')}>Plans</h1>

      {/* TODO: Uncomment when user info can be changed */}

      <FreshButton leftIcon={IconSwitch} size="md" text="Switch to Monthly" type="submit" />
    </div>
    <div className={b()}>11</div>
  </div>
);
