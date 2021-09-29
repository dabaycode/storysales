import React, { FunctionComponent } from 'react';
import block from 'bem-cn';
import './StoriesGroup.scss';
import StoryEditor from '../StoryEditor/StoryEditor';
import AddStory from './_components/AddStory/AddStory';
import ToolBar from './_components/ToolBar/ToolBar';
import WidgetPopup from './_components/WidgetPopup/WidgetPopup';

const b = block('StoriesGroup');

const StoriesGroup: FunctionComponent = (props) => (
  <section className={b()}>
    <ul className={b('stories-carousel')}>
      <li className={b('carousel-item')}>
        <div className={b('card')}>
          <StoryEditor />
        </div>
        <div className={b('toolbar-wrapper')}>
          <ToolBar />
        </div>
        <div className={b('widget-popup-wrapper')}>
          <WidgetPopup />
        </div>
      </li>
      <li className={b('carousel-item')}>
        <div className={b('card')}>
          <AddStory
            onClick={() => {}}
            // buttons={[
            //   {
            //     icon: 'blank',
            //     title: 'Blank story',
            //     onClick: () => {}
            //   },
            //   {
            //     icon: 'image',
            //     title: 'Upload image',
            //     onClick: () => {}
            //   }
            // ]}
          />
        </div>
      </li>
    </ul>
  </section>
);

export default StoriesGroup;
