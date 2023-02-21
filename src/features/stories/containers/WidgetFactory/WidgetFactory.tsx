import React, { useEffect, useState } from 'react';
import cn from 'classnames';
import './WidgetFactory.scss';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { fetchUpdateApp } from '@features';
import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';
import { useDebounce } from '@hooks';
import { renderWidgetControl } from '../../utils';
import { WidgetLines } from './_components/WidgetLines';
import { WidgetOutline } from './_components/WidgetLines/WidgetOutline';

interface WidgetFactoryProps {
  widget: WidgetObjectType;
  hoveredWidget?: WidgetObjectType;
  isSelected: boolean;
  isHovered: boolean;
  isGroupMode?: boolean;
  isAltPressed?: boolean;
  hasSelected?: boolean;
  isLargeStory?: boolean;
  onHover(id: string | null): void;
  onRightClick?(id: string | null): void;
}

const widgetRememberTypes = [
  WidgetsTypes.RECTANGLE,
  WidgetsTypes.ELLIPSE,
  WidgetsTypes.TEXT,
  WidgetsTypes.CLICK_ME
];

const WidgetFactory: React.FC<WidgetFactoryProps> = (props) => {
  const {
    widget,
    hoveredWidget,
    isSelected,
    isHovered,
    hasSelected,
    isAltPressed,
    isGroupMode,
    isLargeStory,
    onHover,
    onRightClick
  } = props;
  const { id, position, content } = widget;

  const app = useSelector((state: RootState) => state.appManager);
  const dispatch = useAppDispatch();
  const widgetChanged = useDebounce(widget.content);

  const positionLimits = getWidgetPositionLimits(widget.content.type);
  const [isFirst, setIsFirst] = useState(true);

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

  useEffect(() => {
    if (!isFirst && widgetRememberTypes.includes(widgetChanged.type)) {
      if (app?.current) {
        dispatch(
          fetchUpdateApp({
            id: app.current,
            settings: {
              ...app.settings,
              defaultWidgetsContent: {
                ...app.settings.defaultWidgetsContent,
                [widgetChanged.type]: widgetChanged
              }
            },
            noNotification: true
          })
        );
      }
    } else {
      setIsFirst(false);
    }
  }, [widgetChanged]);

  return (
    <div
      className={cn('storyObjectComponent', {
        storyObjectComponent_isSelected: isSelected,
        storyObjectComponent_isSelectedTop: isSelected && isAltPressed,
        storyObjectComponent_isHoveredTop: isHovered && isAltPressed
      })}
      id={id}
      style={{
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
              isLargeStory={isLargeStory}
              selectedPosition={position}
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
