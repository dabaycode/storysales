import React from 'react';
import block from 'bem-cn';
import { StoriesGroup } from '@features/groups';
import './StoryControls.scss';
import { IconStoryClose, IconStoryPause } from '@components';

const b = block('StoryControls');

interface StoryControlsProps {
  group: StoriesGroup;
}

export const StoryControls: React.FC<StoryControlsProps> = ({ group }) => (
  <div className={b()}>
    <div className={b('controls')}>
      {!group?.settings?.isProgressHidden && (
        <div
          className={b('indicators', {
            widePadding: true
          })}
        >
          <div
            className={b('indicator', {
              filled: true
            })}
          />
        </div>
      )}

      <div
        className={b('group', {
          noProgress: group?.settings?.isProgressHidden,
          wideLeft: true
        })}
      >
        {group?.image && (
          <div className={b('groupImgWrapper')}>
            <img alt="" className={b('groupImg')} src={group?.image} />
          </div>
        )}
        {group?.title && <p className={b('groupTitle')}>{group?.title}</p>}
      </div>

      <div className={b('rightTopContainer')}>
        {!group?.settings?.isProgressHidden && (
          <div className={b('topBtn')}>
            <IconStoryPause className={b('playBtnIcon').toString()} />
          </div>
        )}

        <div
          className={b('close', {
            noProgress: group?.settings?.isProgressHidden,
            wideRight: true
          })}
        >
          <IconStoryClose />
        </div>
      </div>
    </div>
  </div>
);
