import React, { useEffect, useState, memo, useRef, useMemo } from 'react';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { EditorWidgetObjectType, fetchUpdateApp } from '@features';
import { WidgetsTypes } from '@storysdk/react';
import block from 'bem-cn';
import { useDebounce, useWidgetElementsSize } from '@hooks';
import { getRenderContent } from '@utils';
import { WidgetElementsSizes, getIncreasedValuePosition, renderWidgetControl } from '../../utils';
import { WidgetLines } from './_components/WidgetLines';
import { WidgetOutline } from './_components/WidgetLines/WidgetOutline';
import './WidgetFactory.scss';

const b = block('StoryObjectComponent');

interface WidgetFactoryProps {
  widget: EditorWidgetObjectType;
  hoveredWidget?: EditorWidgetObjectType;
  isSelected: boolean;
  isHovered: boolean;
  isGroupMode?: boolean;
  isAltPressed?: boolean;
  hasSelected?: boolean;
  isLargeStory?: boolean;
  onChangeWidget?(payload: EditorWidgetObjectType, isFirst?: boolean): void;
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
  const { id, editorPosition, content } = widget;

  const renderContent = useMemo(() => getRenderContent(content), [content]);

  const app = useSelector((state: RootState) => state.appManager);
  const dispatch = useAppDispatch();
  const widgetChanged = useDebounce(widget.content);

  const positionLimits = getWidgetPositionLimits(widget.content.type);
  const [isFirst, setIsFirst] = useState(true);

  const widgetRef = useRef<HTMLDivElement>(null);

  const [widgetSize, setWidgetSize] = useState({
    width: editorPosition.realWidth,
    height: editorPosition.realHeight
  });

  useEffect(() => {
    if (!widgetRef.current) {
      return;
    }
    const resizeObserver = new ResizeObserver(() => {
      if (widgetRef.current?.offsetWidth !== widgetSize.width) {
        setWidgetSize((prevState) => ({
          ...prevState,
          width: widgetRef.current?.offsetWidth ?? editorPosition.realWidth
        }));
      }
      if (widgetRef.current?.offsetHeight !== widgetSize.height) {
        setWidgetSize((prevState) => ({
          ...prevState,
          height: widgetRef.current?.offsetHeight ?? editorPosition.realHeight
        }));
      }
    });

    resizeObserver.observe(widgetRef.current);
    // eslint-disable-next-line consistent-return
    return () => resizeObserver.disconnect();
  }, [widgetRef.current]);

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

  const elementsSize = useWidgetElementsSize(widget, widgetSize);
  const elementsSizeDebounce = useDebounce(elementsSize);
  const widgetSizeDebounce = useDebounce(widgetSize);

  useEffect(() => {
    if (!elementsSizeDebounce) return;

    const newPosition = { ...editorPosition };

    if (widgetSize.width) {
      newPosition.realWidth = widgetSize.width;
    }

    if (widgetSize.height) {
      newPosition.realHeight = widgetSize.height;
    }

    onChangeWidget &&
      onChangeWidget({
        ...widget,
        editorPosition: newPosition,
        elementsSize: getIncreasedValuePosition(elementsSizeDebounce),
        editorElementsSize: elementsSizeDebounce
      });
  }, [elementsSizeDebounce]);

  useEffect(() => {
    if (
      elementsSizeDebounce ||
      (!widgetSizeDebounce.width && !widgetSizeDebounce.height) ||
      (widgetSizeDebounce.width === editorPosition.realWidth &&
        widgetSizeDebounce.height === editorPosition.realHeight)
    )
      return;

    const newPosition = { ...editorPosition };

    if (widgetSize.width) {
      newPosition.realWidth = widgetSizeDebounce.width;
    }

    if (widgetSize.height) {
      newPosition.realHeight = widgetSizeDebounce.height;
    }

    onChangeWidget &&
      onChangeWidget({
        ...widget,
        editorPosition: newPosition
      });
  }, [widgetSizeDebounce]);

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
      ref={widgetRef}
      style={{
        width: positionLimits.isAutoWidth ? 'auto' : editorPosition.width,
        minWidth: positionLimits.minWidth ? positionLimits.minWidth : 0,
        height: positionLimits.isAutoHeight ? 'auto' : editorPosition.height,
        left: editorPosition.x,
        top: editorPosition.y,
        transform: `rotate(${editorPosition.rotate}deg)`
      }}
      onContextMenu={handleContextMenu}
      onMouseEnter={handleHoverObject}
      onMouseLeave={handleUnhoverObject}
    >
      <div className={b('wrapper')}>
        {renderWidgetControl(renderContent, editorPosition, positionLimits, elementsSize)}
      </div>
      {isAltPressed && !isGroupMode && (
        <>
          {isSelected ? (
            <WidgetLines
              hoveredPosition={hoveredWidget?.id !== id ? hoveredWidget?.editorPosition : undefined}
              isLargeStory={isLargeStory}
              selectedPosition={editorPosition}
            />
          ) : (
            isHovered && hasSelected && <WidgetOutline position={editorPosition} />
          )}
        </>
      )}
    </div>
  );
});

export default WidgetFactory;
