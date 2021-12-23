import React, { useEffect, useCallback } from 'react';
import block from 'bem-cn';
import Skeleton from 'react-loading-skeleton';
import { ErrorBoundary } from 'react-error-boundary';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { storiesSlice } from '../../storiesSlice';
import AddStory from '../AddStory/AddStory';
import StoryEditor from '../StoryEditor/StoryEditor';
import StoryPreview from '../../components/StoryPreview/StoryPreview';
import './EditorStories.scss';
import { useFetchStories } from '../../hooks';
import { StoryRenderingFallback } from '../../components/StoryRenderingFallback/StoryRenderingFallback';

const b = block('EditorStories');

export const EditorStories: React.FC = () => {
  useFetchStories();
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const state = useSelector((store: RootState) => store.stories);
  const selectedStory = useSelector((store: RootState) => store.stories.editor.selectedStory);

  const handleToggleStory = (id: string) => () => {
    dispatch(storiesSlice.actions.selectStory(id));
  };

  const removeWidget = useCallback(
    (event: KeyboardEvent) => {
      if (
        (event.code === 'Backspace' || event.code === 'Delete') &&
        // @ts-ignore
        event.target.localName !== 'input' &&
        // @ts-ignore
        event.target.localName !== 'textarea'
      ) {
        dispatch(storiesSlice.actions.removeStoryWidget());
      }
    },
    [dispatch]
  );

  useEffect(() => {
    document.addEventListener('keydown', removeWidget);
    return () => document.removeEventListener('keydown', removeWidget);
  }, [removeWidget]);

  if (Object.values(stories).length === 0 && state.status === 'pending') {
    return (
      <section className={b({ skeleton: true })}>
        <ul className={b('stories-carousel')}>
          <li className={b('carousel-item')}>
            <div className={b('card', { skeleton: true })}>
              <Skeleton height="100%" width="100%" />
            </div>
            <div className={b('toolbar-wrapper')}>
              <Skeleton height={30} />
            </div>
          </li>
          <li className={b('carousel-item')}>
            <div className={b('card', { skeleton: true })}>
              <Skeleton height="100%" width="100%" />
            </div>
          </li>
          <li className={b('carousel-item')}>
            <div className={b('card', { skeleton: true })}>
              <Skeleton height="100%" width="100%" />
            </div>
          </li>
          <li className={b('carousel-item')}>
            <div className={b('card', { skeleton: true })}>
              <Skeleton height="100%" width="100%" />
            </div>
          </li>
        </ul>
      </section>
    );
  }

  return (
    <section className={b()}>
      <ul className={b('stories-carousel', { pending: stories && state.status === 'pending' })}>
        {Object.values(stories)
          .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
          .map((story) => (
            <li className={b('carousel-item')} key={story.id}>
              {story.id === selectedStory ? (
                <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                  <div className={b('card', { selected: story.id === selectedStory })}>
                    <StoryEditor />
                  </div>
                </ErrorBoundary>
              ) : (
                <button className={b('card')} onClick={handleToggleStory(story.id)}>
                  <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                    <StoryPreview story={story} />
                  </ErrorBoundary>
                </button>
              )}
            </li>
          ))}
        <li className={b('carousel-item')}>
          <div className={b('card')}>
            <AddStory editorVariant />
          </div>
        </li>
      </ul>
    </section>
  );
};

export default EditorStories;
