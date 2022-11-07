import React, { useCallback } from 'react';
import cn from 'classnames';
import './WidgetFactory.scss';
import { useAppDispatch } from '@store';
import { WidgetType } from '@features';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { storiesSlice } from '../../storiesSlice';
import { renderWidgetControl } from '../../utils';
import { WidgetLines } from './components/WidgetLines';
import { WidgetOutline } from './components/WidgetLines/WidgetOutline';

interface Props {
  widget: WidgetType;
  hoveredWidget?: WidgetType;
  zIndex: number;
  isSelected: boolean;
  isHovered: boolean;
  isAltPressed?: boolean;
  hasSelected?: boolean;
  onHover(id: string | null): void;
  onSelect(element: any): void;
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
    onHover,
    onSelect
  } = props;
  const { id, position, content } = widget;

  const positionLimits = getWidgetPositionLimits(widget.content.type);

  const dispatch = useAppDispatch();

  const targetRef = React.useRef(null);

  const handleSelectObject = useCallback(
    (e: React.SyntheticEvent) => {
      e.stopPropagation();

      if (!isSelected) {
        onSelect(targetRef.current);
        // dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([widget.id]));
      }
    },
    [isSelected]
  );

  const handleHoverObject = () => {
    if (isAltPressed) {
      onHover(widget.id);
    }
  };

  const handleUnhoverObject = () => {
    onHover(null);
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions,jsx-a11y/click-events-have-key-events */}
      <div
        className={cn('storyObjectComponent', {
          storyObjectComponent_isSelected: isSelected,
          storyObjectComponent_isSelectedTop: isSelected && isAltPressed,
          storyObjectComponent_isHoveredTop: isHovered && isAltPressed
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
        // onClick={handleSelectObject}
        onMouseEnter={handleHoverObject}
        onMouseLeave={handleUnhoverObject}
      >
        {renderWidgetControl(content, position, positionLimits)}

        {isAltPressed && (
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
