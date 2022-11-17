import React, { useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { GroupPositionType, WidgetType } from '@features/stories/types';
import { STORY_HEIGHT, STORY_WIDTH } from '@features/consts';
import { getReducedValue, getScalableValue, makeNewWidgetFromExist } from '@features/stories/utils';
import './WidgetContextMenu.scss';
import { storiesSlice } from '@features';
import { useDispatch } from 'react-redux';
import { DEFAULT_WIDGET_ZINDEX } from '@modules/EditorModule/_components/EditorLayout/_components/EditorSidebar/_components/consts';

const b = block('WidgetContextMenu');

interface WidgetContextMenuProps {
  scaleIndex: number;
  widgetGroupPosition?: GroupPositionType;
  allWidgets: WidgetType[];
  selectedWidgets: WidgetType[];
  onClose?(): void;
  onRender?(element: HTMLDivElement): void;
}

type PositionType = {
  top: number | string;
  right: number | string;
  left: number | string;
  bottom: number | string;
};

type GroupElementsType = {
  sortedAllWidgets: WidgetType[];
  sortedSelectedWidgets: WidgetType[];
  prevElement: WidgetType;
  nextElement: WidgetType;
};

const MENU_MARGIN = 5;

const convertWidgetPosition = (position: WidgetType['position']) => ({
  x: position.x,
  y: position.y,
  width: position.realWidth,
  height: position.realHeight
});

export const WidgetContextMenu: React.FC<WidgetContextMenuProps> = ({
  scaleIndex,
  widgetGroupPosition,
  selectedWidgets,
  allWidgets,
  onClose,
  onRender
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<PositionType | null>(null);

  const layerPosition =
    selectedWidgets.length === 1
      ? convertWidgetPosition(selectedWidgets[0].position)
      : widgetGroupPosition;

  const dispatch = useDispatch();

  const [groupElements, setGroupElements] = useState<GroupElementsType>();

  useEffect(() => {
    let prevIndex = -1;
    let nextIndex = -1;

    const sortedAllWidgets = [...allWidgets].sort(
      (prevItem, currentItem) => prevItem.position.zIndex - currentItem.position.zIndex
    );

    const sortedAllWidgetIds = sortedAllWidgets.map((item) => item.id);

    const sortedSelectedWidgets = [...selectedWidgets].sort(
      (prevItem, currentItem) => prevItem.position.zIndex - currentItem.position.zIndex
    );

    const sortedSelectedWidgetIds = sortedSelectedWidgets.map((item) => item.id);

    const firstIndex = sortedAllWidgetIds.indexOf(sortedSelectedWidgetIds[0]);
    const lastIndex = sortedAllWidgetIds.indexOf(
      sortedSelectedWidgetIds[sortedSelectedWidgetIds.length - 1]
    );

    if (firstIndex > 0) {
      prevIndex = firstIndex - 1;
    }

    if (lastIndex < sortedAllWidgetIds.length - 1) {
      nextIndex = lastIndex + 1;
    }

    setGroupElements({
      sortedAllWidgets,
      sortedSelectedWidgets,
      prevElement: sortedAllWidgets[prevIndex],
      nextElement: sortedAllWidgets[nextIndex]
    });
  }, [allWidgets, selectedWidgets]);

  const handleLayerUp = (e: any) => {
    e.preventDefault();

    if (!groupElements) {
      return;
    }

    console.log(groupElements);

    let newZIndex =
      groupElements.sortedSelectedWidgets[groupElements.sortedSelectedWidgets.length - 1].position
        .zIndex;

    if (groupElements.nextElement) {
      newZIndex = groupElements.nextElement.position.zIndex + 1;
    }

    groupElements.sortedSelectedWidgets.forEach((widget, index) => {
      const newWidget = {
        ...widget,
        position: {
          ...widget.position,
          zIndex: newZIndex + index
        }
      };

      dispatch(
        storiesSlice.actions.updateStoryWidget({ widgetId: newWidget.id, widget: newWidget })
      );
    });
  };

  const handleLayerDown = (e: any) => {
    e.preventDefault();

    if (!groupElements) {
      return;
    }

    let newZIndex =
      groupElements.sortedSelectedWidgets[0].position.zIndex - 1 < DEFAULT_WIDGET_ZINDEX
        ? DEFAULT_WIDGET_ZINDEX
        : groupElements.sortedSelectedWidgets[0].position.zIndex - 1;

    if (groupElements.prevElement) {
      newZIndex =
        groupElements.prevElement.position.zIndex - 1 < DEFAULT_WIDGET_ZINDEX
          ? DEFAULT_WIDGET_ZINDEX
          : groupElements.prevElement.position.zIndex - 1;
    }

    groupElements.sortedSelectedWidgets.forEach((widget, index) => {
      const newWidget = {
        ...widget,
        position: {
          ...widget.position,
          zIndex:
            newZIndex - index < DEFAULT_WIDGET_ZINDEX ? DEFAULT_WIDGET_ZINDEX : newZIndex - index
        }
      };

      dispatch(
        storiesSlice.actions.updateStoryWidget({ widgetId: newWidget.id, widget: newWidget })
      );
    });
  };

  const handleDublicate = (e: any) => {
    e.preventDefault();

    selectedWidgets.forEach((widget) => {
      dispatch(storiesSlice.actions.addStoryWidget(makeNewWidgetFromExist(widget)));
    });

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

    if (!layerPosition) {
      return;
    }

    if (layerPosition.x < 0) {
      newPosition.left = MENU_MARGIN;
      newPosition.right = 'auto';
    } else if (layerPosition.x + getReducedValue(menuWidth, scaleIndex) > STORY_WIDTH) {
      newPosition.right = MENU_MARGIN;
      newPosition.left = 'auto';
    } else {
      newPosition.left = getScalableValue(layerPosition.x, scaleIndex) + MENU_MARGIN;
      newPosition.right = 'auto';
    }

    if (getScalableValue(layerPosition.y, scaleIndex) < 0) {
      newPosition.top = MENU_MARGIN;
      newPosition.bottom = 'auto';
    } else if (
      layerPosition.y + layerPosition.height + getReducedValue(menuHeight, scaleIndex) >
      STORY_HEIGHT
    ) {
      newPosition.top = 'auto';
      newPosition.bottom = MENU_MARGIN;
    } else {
      newPosition.top =
        getScalableValue(layerPosition.y, scaleIndex) +
        getScalableValue(layerPosition.height, scaleIndex) +
        MENU_MARGIN;
      newPosition.bottom = 'auto';
    }

    setPosition(newPosition);
  }, [selectedWidgets, scaleIndex]);

  useEffect(() => {
    if (ref.current && onRender) {
      onRender(ref.current);
    }
  }, [ref.current]);

  return (
    <div
      className={b({ show: !!position })}
      ref={ref}
      style={position || undefined}
      onContextMenu={(e: React.MouseEvent) => {
        e.preventDefault();
      }}
    >
      <button className={b('item')} disabled={!groupElements?.nextElement} onClick={handleLayerUp}>
        Layer Up
      </button>
      <button
        className={b('item')}
        disabled={!groupElements?.prevElement}
        onClick={handleLayerDown}
      >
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
