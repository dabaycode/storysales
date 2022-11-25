import React, { useEffect, useRef, useState } from 'react';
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
  isSelected: boolean;
  isHovered: boolean;
  isGroupMode?: boolean;
  isAltPressed?: boolean;
  hasSelected?: boolean;
  onHover(id: string | null): void;
  onRightClick?(id: string | null): void;
}

const WidgetFactory: React.FC<Props> = (props) => {
  const {
    widget,
    hoveredWidget,
    isSelected,
    isHovered,
    hasSelected,
    isAltPressed,
    isGroupMode,
    onHover,
    onRightClick
  } = props;
  const { id, position, content } = widget;

  const positionLimits = getWidgetPositionLimits(widget.content.type);

  const handleHoverObject = () => {
    onHover(id);
  };

  const handleUnhoverObject = () => {
    onHover(null);
  };

  const handleContextMenu = (e: any) => {
    e.preventDefault();

    if (onRightClick) {
      onRightClick(id);
    }
  };

  return (
    <div
      className={cn('storyObjectComponent', {
        storyObjectComponent_isSelected: isSelected,
        storyObjectComponent_isSelectedTop: isSelected && isAltPressed,
        storyObjectComponent_isHoveredTop: isHovered && isAltPressed
      })}
      id={id}
      style={{
        zIndex: position.zIndex,
        width: positionLimits.isAutoWidth ? 'auto' : position.width,
        minWidth: positionLimits.minWidth ? positionLimits.minWidth : 0,
        height: positionLimits.isAutoHeight ? 'auto' : position.height,
        left: position.x,
        top: position.y,
        transform: `rotate(${position.rotate}deg)`
      }}
      onContextMenu={handleContextMenu}
      onMouseEnter={handleHoverObject}
      onMouseLeave={handleUnhoverObject}
    >
      {renderWidgetControl(content, position, positionLimits)}

      {isAltPressed && !isGroupMode && (
        <>
          {isSelected ? (
            <WidgetLines
              hoveredPosition={hoveredWidget?.id !== id ? hoveredWidget?.position : undefined}
              hoveredWidgetId={hoveredWidget?.id}
              selectedPosition={position}
              selectedWidgetId={id}
            />
          ) : (
            isHovered && hasSelected && <WidgetOutline position={position} />
          )}
        </>
      )}
    </div>
  );
};

export default WidgetFactory;
