import React, { useState, useEffect, memo } from 'react';
import block from 'bem-cn';
import './StoryPreview.scss';
import { LARGE_DEFAULT_WINDOW_HEIGHT, Story } from '@features';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { StoryVideoBackground } from '@features/stories/components';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { useCardScale } from '@hooks';
import { renderWidgetControl } from '../../utils';

const b = block('StoryPreview');

interface StoryPreviewProps {
  story: Story;
  scaleIndex?: number;
  dashboardVariant?: boolean;
  className?: string;
  isLarge?: boolean;
}

export const StoryPreview: React.FC<StoryPreviewProps> = memo((props) => {
  const { story, dashboardVariant, className, scaleIndex, isLarge } = props;
  const [isVideoLoading, setVideoLoading] = useState(false);

  useEffect(() => {
    if (story.background.type === 'video') {
      setVideoLoading(true);
    }
  }, [story.background.type]);

  const scale = useCardScale(isLarge ? LARGE_DEFAULT_WINDOW_HEIGHT : undefined);

  return (
    <div
      className={`${b({
        dashboardVariant,
        large: isLarge
      })} ${className ?? ''}`}
      style={{
        background: renderBackgroundStyles(story.background),
        transform: !dashboardVariant ? `scale(${scaleIndex ?? scale})` : undefined,
        transformOrigin: scale > 1 && !dashboardVariant ? 'left' : 'top left'
      }}
    >
      {story.widgets.map((widget) => {
        const positionLimits = getWidgetPositionLimits(widget.content.type);

        return (
          <div
            className={b('widget')}
            key={widget.id}
            style={{
              width: positionLimits.isAutoWidth ? 'auto' : widget.position.width,
              height: positionLimits.isAutoHeight ? 'auto' : widget.position.height,
              left: widget.position.x,
              top: widget.position.y,
              transform: `rotate(${widget.position.rotate}deg)`
            }}
          >
            {renderWidgetControl(
              widget.content,
              widget.position,
              positionLimits,
              widget.elementsSize
            )}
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
});
