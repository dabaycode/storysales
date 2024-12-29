import React from 'react';
import block from 'bem-cn';

import './UsageTab.scss';

const b = block('UsageTab');

export const UsageTab: React.FC = () => {
  console.log('UsageTab');

  return <div className={b()}>UsageTab</div>;
};
