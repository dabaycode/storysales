import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { CustomGroupControl, Group } from '@storysdk/react';
import { DateTime } from 'luxon';
import { getNavigatorLanguage } from '@utils';
import './SharingRoute.scss';

const b = block('SharingRoute');

export const SharingRoute: React.FC = () => {
  const { appToken, groupId, storyId } = useParams<{
    appToken: string;
    groupId: string;
    storyId?: string;
  }>();

  const apiUrl = process.env.SDK_API_URL ?? 'https://api.diffapp.link/sdk/v1';

  const [isLoading, setIsLoading] = useState(true);
  const [currentLocale, setCurrentLocale] = useState<string | null>(null);
  const [currentGroup, setCurrentGroup] = useState<Group | null>(null);

  const fetchAppData = async () => {
    const appResult = await fetch(`${apiUrl}/app`, {
      headers: { Authorization: `SDK ${appToken}` }
    });
    const appData = await appResult.json();

    const userLocale = getNavigatorLanguage(appData.data.localization);

    setCurrentLocale(userLocale);
  };

  const fetchGroupData = async () => {
    if (!groupId || !currentLocale) {
      return;
    }

    const headers = { Authorization: `SDK ${appToken}`, 'Accept-Language': currentLocale };

    const groupResult = await fetch(`${apiUrl}/groups/${groupId}`, {
      headers
    });
    const groupData = await groupResult.json();

    if (!groupData.data.active) {
      return;
    }

    const storiesResult = await fetch(`${apiUrl}/groups/${groupId}/stories`, {
      headers
    });
    const storiesData = await storiesResult.json();

    const stories = storiesData.data.filter(
      (storyItem: any) =>
        storyItem.story_data.status === 'active' &&
        DateTime.fromISO(storyItem.story_data.start_time).toSeconds() <
        DateTime.now().toSeconds() &&
        (storyItem.story_data.end_time
          ? DateTime.fromISO(storyItem.story_data.end_time).toSeconds() > DateTime.now().toSeconds()
          : true)
    );

    const adaptedGroup = {
      id: groupData.data.id,
      imageUrl: groupData.data.image_url,
      title: groupData.data.title,
      stories: stories
        .filter((story: any) => {
          if (storyId) {
            return story.id === storyId;
          }

          return true;
        })
        .map((story: any, index: number) => ({
          id: story.id,
          background: story.story_data.background,
          storyData: story.story_data.widgets,
          layerData: story.layer_data,
          positionIndex: index
        })),
      type: groupData.data.type,
      settings: groupData.data.settings
    };

    setCurrentGroup(adaptedGroup);
    setIsLoading(false);
  };

  useEffect(() => {
    if (currentLocale) {
      fetchGroupData();
    } else {
      fetchAppData();
    }
  }, [currentLocale]);

  return (
    <div className={b()}>
      {currentGroup ? (
        <CustomGroupControl
          group={{
            id: currentGroup.id,
            imageUrl: currentGroup.imageUrl,
            title: currentGroup.title,
            type: currentGroup.type,
            settings: { ...currentGroup.settings, isProhibitToClose: true },
            stories: currentGroup.stories
          }}
          handleCloseModal={() => undefined}
          handleNextGroup={() => undefined}
          handlePrevGroup={() => undefined}
          isCacheDisabled
          isFirstGroup
          isLastGroup
          isShowing={!isLoading}
          isStatusBarActive
          startStoryId={storyId ?? undefined}
        />
      ) : (
        'Loading...'
      )}
    </div>
  );
};
