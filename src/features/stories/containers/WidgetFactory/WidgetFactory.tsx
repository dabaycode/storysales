import React from 'react';
import cn from 'classnames';
import './WidgetFactory.scss';
import { WidgetType } from '@features';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { renderWidgetControl } from '../../utils';
import { WidgetLines } from './components/WidgetLines';
import { WidgetOutline } from './components/WidgetLines/WidgetOutline';

interface Props {
  widget: WidgetType;
  hoveredWidget?: WidgetType;
  zIndex: number;
  isSelected: boolean;
  isHovered: boolean;
  isGroupMode?: boolean;
  isAltPressed?: boolean;
  hasSelected?: boolean;
  onHover(id: string | null): void;
}

const WidgetFactory: React.FC<Props> = (props) => {
  const {
    widget,
    hoveredWidget,
    isSelected,
    isHovered,
    hasSelected,
    zIndex,
    isAltPressed,
    isGroupMode,
    onHover
  } = props;
  const { id, position, content } = widget;

  const positionLimits = getWidgetPositionLimits(widget.content.type);
  const targetRef = React.useRef(null);

  const handleHoverObject = () => {
    onHover(widget.id);
  };

  const handleUnhoverObject = () => {
    onHover(null);
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions,jsx-a11y/click-events-have-key-events */}
      <div
        className={cn('storyObjectComponent', {
          storyObjectComponent_isSelected: isSelected && !isGroupMode,
          storyObjectComponent_isSelectedTop: !isGroupMode && isSelected && isAltPressed,
          storyObjectComponent_isHoveredTop: !isGroupMode && isHovered && isAltPressed
        })}
        id={id}
        ref={targetRef}
        style={{
          zIndex,
          width: positionLimits.isAutoWidth ? 'auto' : position.width,
          minWidth: positionLimits.minWidth ? positionLimits.minWidth : 0,
          height: positionLimits.isAutoHeight ? 'auto' : position.height,
          left: position.x,
          top: position.y,
          transform: `rotate(${position.rotate}deg)`
        }}
        onMouseEnter={handleHoverObject}
        onMouseLeave={handleUnhoverObject}
      >
        {renderWidgetControl(content, position, positionLimits)}

        {isAltPressed && !isGroupMode && (
          <>
            {isSelected ? (
              <WidgetLines
                hoveredPosition={
                  hoveredWidget?.id !== widget.id ? hoveredWidget?.position : undefined
                }
                selectedPosition={position}
              />
            ) : (
              isHovered && hasSelected && <WidgetOutline position={widget.position} />
            )}
          </>
        )}
      </div>
    </>
  );
};

export default WidgetFactory;
