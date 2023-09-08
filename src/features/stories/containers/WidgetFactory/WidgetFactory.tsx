import React, { useEffect, useState, memo, useRef, useMemo } from 'react';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import {
  EditorWidgetObjectType,
  SIZE_PRESETS,
  STORY_HEIGHT,
  STORY_WIDTH,
  fetchUpdateApp
} from '@features';
import { WidgetsTypes } from '@storysdk/react';
import block from 'bem-cn';
import { useDebounce, useWidgetElementsSize } from '@hooks';
import { WidgetElementsSizes, renderWidgetControl } from '../../utils';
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
  presetHeight?: number;
  presetWidth?: number;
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
    presetHeight,
    presetWidth,
    isGroupMode,
    isLargeStory,
    onChangeWidget,
    onHover,
    onRightClick
  } = props;
  const { id, position, positionByResolutions, content } = widget;

  const app = useSelector((state: RootState) => state.appManager);
  const dispatch = useAppDispatch();
  const widgetChanged = useDebounce(widget.content);

  const positionLimits = getWidgetPositionLimits(widget.content.type);
  const [isFirst, setIsFirst] = useState(true);

  const widgetRef = useRef<HTMLDivElement>(null);

  const [widgetSize, setWidgetSize] = useState({
    width: position.realWidth,
    height: position.realHeight
  });

  const defaultPreset = useMemo(
    () =>
      Object.values(SIZE_PRESETS).find((preset) => preset.isDefault) ?? {
        width: STORY_WIDTH,
        height: STORY_HEIGHT
      },
    []
  );

  const [currentPosition, setCurrentPosition] = useState(position);

  useEffect(() => {
    if (!presetHeight || !presetWidth) return;

    const currentPreset = `${presetWidth}x${presetHeight}`;
    const defaultResolution = `${defaultPreset.width}x${defaultPreset.height}`;

    if (positionByResolutions?.[currentPreset]) {
      setCurrentPosition(positionByResolutions[currentPreset]);
    } else if (positionByResolutions?.[defaultResolution]) {
      setCurrentPosition(positionByResolutions?.[defaultResolution]);
    } else {
      setCurrentPosition(position);
    }
  }, [
    defaultPreset.height,
    defaultPreset.width,
    positionByResolutions,
    presetHeight,
    presetWidth,
    position
  ]);

  useEffect(() => {
    if (!widgetRef.current) {
      return;
    }
    const resizeObserver = new ResizeObserver(() => {
      if (widgetRef.current?.offsetWidth !== widgetSize.width) {
        setWidgetSize((prevState) => ({
          ...prevState,
          width: widgetRef.current?.offsetWidth ?? position.realWidth
        }));
      }
      if (widgetRef.current?.offsetHeight !== widgetSize.height) {
        setWidgetSize((prevState) => ({
          ...prevState,
          height: widgetRef.current?.offsetHeight ?? position.realHeight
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

    const newPosition = { ...position };

    if (widgetSize.width) {
      newPosition.realWidth = widgetSize.width;
    }

    if (widgetSize.height) {
      newPosition.realHeight = widgetSize.height;
    }

    onChangeWidget &&
      onChangeWidget({
        ...widget,
        position: { ...newPosition, elementsSize: elementsSizeDebounce }
      });
  }, [elementsSizeDebounce]);

  useEffect(() => {
    if (
      elementsSizeDebounce ||
      (!widgetSizeDebounce.width && !widgetSizeDebounce.height) ||
      (widgetSizeDebounce.width === position.realWidth &&
        widgetSizeDebounce.height === position.realHeight)
    )
      return;

    const newPosition = { ...position };

    if (widgetSize.width) {
      newPosition.realWidth = widgetSizeDebounce.width;
    }

    if (widgetSize.height) {
      newPosition.realHeight = widgetSizeDebounce.height;
    }

    onChangeWidget &&
      onChangeWidget({
        ...widget,
        position: newPosition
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
        width: positionLimits.isAutoWidth ? 'auto' : currentPosition.width,
        minWidth: positionLimits.minWidth ? positionLimits.minWidth : 0,
        height: positionLimits.isAutoHeight ? 'auto' : currentPosition.height,
        left: currentPosition.x,
        top: currentPosition.y,
        transform: `rotate(${currentPosition.rotate}deg)`
      }}
      onContextMenu={handleContextMenu}
      onMouseEnter={handleHoverObject}
      onMouseLeave={handleUnhoverObject}
    >
      <div className={b('wrapper')}>
        {renderWidgetControl(
          content,
          currentPosition,
          positionLimits,
          currentPosition.elementsSize
        )}
      </div>
      {isAltPressed && !isGroupMode && (
        <>
          {isSelected ? (
            <WidgetLines
              hoveredPosition={hoveredWidget?.id !== id ? hoveredWidget?.position : undefined}
              isLargeStory={isLargeStory}
              selectedPosition={currentPosition}
            />
          ) : (
            isHovered && hasSelected && <WidgetOutline position={currentPosition} />
          )}
        </>
      )}
    </div>
  );
});

export default WidgetFactory;
