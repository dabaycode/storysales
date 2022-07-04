import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import './StoryPreview.scss';
import { Story } from '@features';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { StoryVideoBackground } from '@features/stories/components';
import { WidgetPositionLimits } from '@features/stories/consts';
import { useCardScale } from '@hooks';
import { renderWidgetControl } from '../../utils';
import { WidgetPositionLimitsType } from '../../types';

const b = block('StoryPreview');

interface Props {
  story: Story;
  dashboardVariant?: boolean;
  className?: string;
}

const StoryPreview: React.FC<Props> = (props) => {
  const { story, dashboardVariant, className } = props;
  const [isVideoLoading, setVideoLoading] = useState(false);

  useEffect(() => {
    if (story.background.type === 'video') {
      setVideoLoading(true);
    }
  }, [story.background.type]);

  const scale = useCardScale();

  return (
    <div
      className={`${b({
        dashboardVariant
      })} ${className || ''}`}
      style={{
        background: renderBackgroundStyles(story.background),
        transform: !dashboardVariant ? `scale(${scale})` : undefined,
        transformOrigin: scale > 1 && !dashboardVariant ? 'left' : 'top left'
      }}
    >
      {story.widgets.map((widget, index) => {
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
              transform: `rotate(${widget.position.rotate}deg)`,
              zIndex: index + 3
            }}
          >
            {renderWidgetControl(widget.content, widget.position, positionLimits)}
          </div>
        );
      })}

      {story.background.type === 'video' && (
        <StoryVideoBackground
          isLoading={isVideoLoading}
          src={story.background.value}
          onLoadEnd={() => {
            setVideoLoading(false);
          }}
        />
      )}
    </div>
  );
};

export default StoryPreview;
