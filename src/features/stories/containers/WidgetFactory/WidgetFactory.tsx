import React, { useEffect, useState, memo } from 'react';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { fetchUpdateApp } from '@features';
import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';
import block from 'bem-cn';
import { useDebounce, useWidgetElementsSize } from '@hooks';
import { WidgetElementsSizes, renderWidgetControl } from '../../utils';
import { WidgetLines } from './_components/WidgetLines';
import { WidgetOutline } from './_components/WidgetLines/WidgetOutline';
import './WidgetFactory.scss';

const b = block('StoryObjectComponent');

interface WidgetFactoryProps {
  widget: WidgetObjectType;
  hoveredWidget?: WidgetObjectType;
  isSelected: boolean;
  isHovered: boolean;
  isGroupMode?: boolean;
  isAltPressed?: boolean;
  hasSelected?: boolean;
  isLargeStory?: boolean;
  onChangeWidget?(payload: WidgetObjectType, isFirst?: boolean): void;
  onHover?(id: string | null): void;
  onRightClick?(id: string | null): void;
}

const widgetRememberTypes = [
  WidgetsTypes.RECTANGLE,
  WidgetsTypes.ELLIPSE,
  WidgetsTypes.TEXT,
  WidgetsTypes.CLICK_ME
];

const WidgetFactory: React.FC<WidgetFactoryProps> = memo((props) => {
  const {
    widget,
    hoveredWidget,
    isSelected,
    isHovered,
    hasSelected,
    isAltPressed,
    isGroupMode,
    isLargeStory,
    onChangeWidget,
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
    onHover && onHover(id);
  };

  const handleUnhoverObject = () => {
    onHover && onHover(null);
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

  const elementsSize = useWidgetElementsSize(widget);
  const elementsSizeDebounce = useDebounce(elementsSize);

  useEffect(() => {
    if (!elementsSizeDebounce) return;

    onChangeWidget && onChangeWidget({ ...widget, elementsSize: elementsSizeDebounce });
  }, [elementsSizeDebounce]);

  if (widget.content.type in WidgetElementsSizes && !elementsSize) return null;

  return (
    <div
      className={b({
        isSelected,
        isSelectedTop: isSelected && isAltPressed,
        isHoveredTop: isHovered && isAltPressed
      })}
      id={id}
      key={id}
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
      <div className={b('wrapper')}>
        {renderWidgetControl(content, position, positionLimits, elementsSize)}
      </div>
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
});

export default WidgetFactory;
