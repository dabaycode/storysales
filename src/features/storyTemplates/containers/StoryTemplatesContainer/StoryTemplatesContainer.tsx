import React from 'react';
import block from 'bem-cn';
import './StoryTemplatesContainer.scss';

const b = block('StoryTemplatesContainer');

export const StoryTemplatesContainer: React.FC = () => {
  console.log('123');

  return <div className={b()} />;
};
