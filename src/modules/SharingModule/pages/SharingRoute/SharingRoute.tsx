import React, { useEffect, useRef } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import Story from '@storysdk/core';
import '@storysdk/core/dist/bundle.css';

import './SharingRoute.scss';

const b = block('SharingRoute');

export const SharingRoute: React.FC = () => {
  const { appToken, groupId, storyId } = useParams<{
    appToken: string;
    groupId: string;
    storyId?: string;
  }>();

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = new Story(appToken, {
      devMode: process.env.REACT_APP_SITE_URL !== 'https://app.storysdk.com',
      autoplay: true,
      forbidClose: true,
      groupId,
      startStoryId: storyId
    });

    const element = containerRef.current;
    story.renderGroups(element);
  }, []);

  return <div className={b()} ref={containerRef} />;
};
