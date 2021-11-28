import React, { useMemo } from 'react';
import block from 'bem-cn';
import './StoryPreview.scss';
import { Story } from '@features';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { renderWidgetControl } from '../../utils';
import { StoryObjectType, WidgetPositionLimitsType } from '../../types';
import { WidgetPositionLimits } from '../../consts';

const b = block('StoryPreview');

interface Props {
  story: Story;
  dashboardVariant?: boolean;
  className?: string;
}

const StoryPreview: React.FC<Props> = (props) => {
  const { story, dashboardVariant, className } = props;

  return (
    <div
      className={`${b({ dashboardVariant })} ${className || ''}`}
      style={{ background: renderBackgroundStyles(story.background) }}
    >
      {story.widgets.map((widget) => {
        const positionLimits = WidgetPositionLimits[
          widget.content.type
        ] as WidgetPositionLimitsType;
        return (
          <div
            className={b('widget')}
            key={widget.id}
            style={{
              width: positionLimits.isAutoWidth ? 'auto' : `${widget.position.width}px`,
              height: positionLimits.isAutoHeight ? 'auto' : `${widget.position.height}px`,
              left: `${widget.position.x}px`,
              top: `${widget.position.y}px`,
              transform: `rotate(${widget.position.rotate}deg)`
            }}
          >
            {renderWidgetControl(widget.content)}
          </div>
        );
      })}
    </div>
  );
};

export default StoryPreview;
