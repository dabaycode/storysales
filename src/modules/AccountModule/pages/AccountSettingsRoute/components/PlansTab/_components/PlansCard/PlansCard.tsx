import React, { FC } from 'react';
import block from 'bem-cn';

import './PlansCard.scss';

const b = block('PlansCard');

export const PlansCard: FC = () => (
  <div className={b()}>
    <p className={b('name')}>Free</p>
    <p className={b('price')}>
      <span>$0</span> / month
    </p>
  </div>
);
