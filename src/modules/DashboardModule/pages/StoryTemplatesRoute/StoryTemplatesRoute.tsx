import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { StoryTemplatesContainer } from '@features';
import './StoryTemplatesRoute.scss';

const b = block('StoryTemplatesRoute');

export const StoryTemplatesRoute: React.FC = () => {
  const { templateId } = useParams<{ templateId?: string }>();

  return <div className={b()}>{templateId ? <StoryTemplatesContainer /> : null}</div>;
};
