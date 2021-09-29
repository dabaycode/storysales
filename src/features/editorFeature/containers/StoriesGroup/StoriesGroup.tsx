import React, { FunctionComponent } from 'react';
import block from 'bem-cn';
import './StoriesGroup.scss';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { Link, useHistory, useParams } from 'react-router-dom';
import { editorSlice, fetchCreateStory, fetchStoriesGroup } from '@features';
import StoryEditor from '../StoryEditor/StoryEditor';
import ToolBar from '../ToolBar/ToolBar';
import WidgetPopup from '../WidgetPopup/WidgetPopup';
import AddStory from './_components/AddStory/AddStory';

const b = block('StoriesGroup');

const StoriesGroup: FunctionComponent = (props) => {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const stories = useSelector((store: RootState) => store.storiesGroup.data?.stories);
  const { appId, groupId, storyId } = useParams<{
    appId: string;
    groupId: string;
    storyId: string;
  }>();

  // React.useEffect(() => {
  //   const story = stories?.find(({ id }) => id === storyId);
  //   story &&
  //     dispatch(
  //       editorSlice.actions.init({
  //         id: story.id,
  //         objects: story.objects,
  //         status: story.status,
  //         lastIndex: 0,
  //         selectedObject: null,
  //         viewWidgetSettings: false,
  //         background: { type: 'color', value: '#4A90E2' },
  //         positionIndex: 1
  //       })
  //     );
  // }, [appId, dispatch, groupId, stories, storyId]);

  React.useEffect(() => {
    if (storyId === 'null') {
      dispatch(fetchStoriesGroup({ appId, groupId }));
    }
  }, [storyId, dispatch, appId, groupId]);

  const handleCreateStory = () => {
    dispatch(fetchCreateStory({ appId, groupId }));
  };

  const handleToggleStory = (id: string) => () => {
    history.push(`/editor/${appId}/${groupId}/${id}`);
  };

  return (
    <section className={b()}>
      <ul className={b('stories-carousel')}>
        {stories?.map((story) => (
          <li className={b('carousel-item')} key={story.id}>
            {story.id === storyId ? (
              <>
                <div className={b('card')}>
                  <StoryEditor />
                </div>
                <div className={b('toolbar-wrapper')}>
                  <ToolBar />
                </div>
                <div className={b('widget-popup-wrapper')}>
                  <WidgetPopup />
                </div>
              </>
            ) : (
              <button className={b('card')} onClick={handleToggleStory(story.id)}>
                {story.id}
              </button>
            )}
          </li>
        ))}
        <li className={b('carousel-item')}>
          <div className={b('card')}>
            <AddStory onClick={handleCreateStory} />
          </div>
        </li>
      </ul>
    </section>
  );
};

export default StoriesGroup;
