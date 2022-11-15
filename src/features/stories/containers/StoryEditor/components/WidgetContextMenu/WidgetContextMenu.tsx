import React, { useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { WidgetType } from '@features/stories/types';
import { STORY_HEIGHT, STORY_WIDTH } from '@features/consts';
import { getReducedValue, getScalableValue, makeNewWidgetFromExist } from '@features/stories/utils';
import './WidgetContextMenu.scss';
import { storiesSlice } from '@features';
import { useDispatch } from 'react-redux';
import { DEFAULT_WIDGET_ZINDEX } from '@modules/EditorModule/_components/EditorLayout/_components/EditorSidebar/_components/consts';

const b = block('WidgetContextMenu');

interface WidgetContextMenuProps {
  scaleIndex: number;
  widgets: WidgetType[];
  widget: WidgetType;
  onClose?(): void;
  onRender?(element: HTMLDivElement): void;
}

type PositionType = {
  top: number | string;
  right: number | string;
  left: number | string;
  bottom: number | string;
};

const MENU_MARGIN = 5;

export const WidgetContextMenu: React.FC<WidgetContextMenuProps> = ({
  scaleIndex,
  widget,
  widgets,
  onClose,
  onRender
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<PositionType | null>(null);

  const dispatch = useDispatch();

  const handleLayerUp = (e: any) => {
    e.preventDefault();

    const sortedWidgets = [...widgets].sort(
      (prevItem, currentItem) => prevItem.position.zIndex - currentItem.position.zIndex
    );

    let currentIndex = 0;
    let newZIndex = widget.position.zIndex + 1;

    sortedWidgets.find((item, index) => {
      if (item.id === widget.id) {
        currentIndex = index;
        return true;
      }
      return false;
    });

    const nextWidget = sortedWidgets[currentIndex + 1];

    if (nextWidget) {
      newZIndex = nextWidget.position.zIndex + 1;
    }

    const newWidget = {
      ...widget,
      position: {
        ...widget.position,
        zIndex: newZIndex
      }
    };

    dispatch(storiesSlice.actions.updateStoryWidget({ widgetId: newWidget.id, widget: newWidget }));
  };

  const handleLayerDown = (e: any) => {
    e.preventDefault();

    const sortedWidgets = [...widgets].sort(
      (prevItem, currentItem) => prevItem.position.zIndex - currentItem.position.zIndex
    );

    let currentIndex = 0;
    let newZIndex = widget.position.zIndex - 1;

    sortedWidgets.find((item, index) => {
      if (item.id === widget.id) {
        currentIndex = index;
        return true;
      }
      return false;
    });

    const prevWidget = sortedWidgets[currentIndex - 1];

    if (prevWidget) {
      newZIndex =
        prevWidget.position.zIndex - 1 < DEFAULT_WIDGET_ZINDEX
          ? DEFAULT_WIDGET_ZINDEX
          : prevWidget.position.zIndex - 1;
    } else if (newZIndex < DEFAULT_WIDGET_ZINDEX) {
      newZIndex = DEFAULT_WIDGET_ZINDEX;
    }

    const newWidget = {
      ...widget,
      position: {
        ...widget.position,
        zIndex: newZIndex
      }
    };

    dispatch(storiesSlice.actions.updateStoryWidget({ widgetId: newWidget.id, widget: newWidget }));
  };

  const handleDublicate = (e: any) => {
    e.preventDefault();

    dispatch(storiesSlice.actions.addStoryWidget(makeNewWidgetFromExist(widget)));

    if (onClose) {
      onClose();
    }
  };

  const handleDelete = (e: any) => {
    e.preventDefault();

    dispatch(storiesSlice.actions.removeStoryWidgets());

    if (onClose) {
      onClose();
    }
  };

  useEffect(() => {
    const newPosition = {
      right: 0,
      left: 0,
      top: 0,
      bottom: 0
    } as PositionType;

    const menuWidth = ref.current?.clientWidth ?? 0;
    const menuHeight = ref.current?.clientHeight ?? 0;

    if (widget.position.x < 0) {
      newPosition.left = MENU_MARGIN;
      newPosition.right = 'auto';
    } else if (widget.position.x + getReducedValue(menuWidth, scaleIndex) > STORY_WIDTH) {
      newPosition.right = MENU_MARGIN;
      newPosition.left = 'auto';
    } else {
      newPosition.left = getScalableValue(widget.position.x, scaleIndex) + MENU_MARGIN;
      newPosition.right = 'auto';
    }

    if (getScalableValue(widget.position.y, scaleIndex) < 0) {
      newPosition.top = MENU_MARGIN;
      newPosition.bottom = 'auto';
    } else if (
      widget.position.y + widget.position.realHeight + getReducedValue(menuHeight, scaleIndex) >
      STORY_HEIGHT
    ) {
      newPosition.top = 'auto';
      newPosition.bottom = MENU_MARGIN;
    } else {
      newPosition.top =
        getScalableValue(widget.position.y, scaleIndex) +
        getScalableValue(widget.position.realHeight, scaleIndex) +
        MENU_MARGIN;
      newPosition.bottom = 'auto';
    }

    setPosition(newPosition);
  }, [widget, scaleIndex]);

  useEffect(() => {
    if (ref.current && onRender) {
      onRender(ref.current);
    }
  }, [ref.current]);

  return (
    <div className={b({ show: !!position })} ref={ref} style={position || undefined}>
      <button className={b('item')} onClick={handleLayerUp}>
        Layer Up
      </button>
      <button className={b('item')} onClick={handleLayerDown}>
        Layer Down
      </button>
      <button className={b('item')} onClick={handleDublicate}>
        Duplicate
      </button>
      <button className={b('item')} onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
};
