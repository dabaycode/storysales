import React, { RefObject, useEffect, useMemo, useRef, useState } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import {
  BondsType,
  checkWidgetSizeChange,
  getStoryObject,
  GroupPositionType,
  GroupsType,
  sortByString,
  Story
} from '@features';
import { OnSnap } from 'react-moveable';
import { WidgetsToImage } from '@features/stories/consts';
import { WidgetObjectType } from '@storysdk/react';
import _ from 'lodash';
import { useParams } from 'react-router-dom';
import { useCurrentStoriesSlice, useCurrentStoriesType } from '@features/stories/hooks';
import { useCardScale, useDebounce } from '@hooks';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { StoryEditorMoveable } from './_components/StoryEditorMoveable';
import { WidgetContextMenu } from './_components/WidgetContextMenu';

import './StoryEditorInner.scss';

const b = block('StoryEditorInner');

type StoryStateType = Story & {
  isOrderChanged?: boolean;
};
interface StoryEditorProps {
  story: Story;
  isLarge?: boolean;
  editorRef: RefObject<HTMLDivElement>;
  isAltPressed?: boolean;
  isShiftPressed?: boolean;
  isLayerMoving?: boolean;
  isHidden?: boolean;
  isShouldShowBorder?: boolean;
  isReadOnly?: boolean;
  onBoundsChange?: (bounds: BondsType) => void;
  onLayerMoving: (isMoving: boolean) => void;
}

const INNER_BORDER_RADIUS_LARGE = 115;
const INNER_BORDER_RADIUS_SMALL = 5;
export const LARGE_DEFAULT_WINDOW_HEIGHT = 3190;

const StoryEditorInner: React.FC<StoryEditorProps> = ({
  story,
  isLarge,
  editorRef,
  isAltPressed,
  isShiftPressed,
  isLayerMoving,
  isShouldShowBorder,
  isHidden,
  isReadOnly,
  onBoundsChange,
  onLayerMoving
}) => {
  const dispatch = useAppDispatch();

  const { type } = useParams<{
    type: GroupsType;
  }>();
  const currentStoriesSlice = useCurrentStoriesSlice(type);
  const currentStoriesType = useCurrentStoriesType(type);

  const selectedWidgetIds = useSelector(
    (state: RootState) => state[currentStoriesType].editor.selectedWidgetIds
  );
  const keepRatio = useSelector((state: RootState) => state[currentStoriesType].editor.keepRatio);
  const widgetsGroupPosition = useSelector(
    (state: RootState) => state[currentStoriesType].editor.group
  );
  const [hoveredWidgetId, setHoveredWidgetId] = useState<string | null>(null);
  const [storyState, setStoryState] = useState<StoryStateType>(story);
  const [groupState, setGroupState] = useState<GroupPositionType | null>(null);
  const [isChanged, setIsChanged] = useState(false);
  const [contexWidgetIds, setContextWidgetIds] = useState<string[]>([]);
  const [isBorderVisible, setIsBorderVisible] = useState(false);
  const [isVerticalGuidlineVisible, setIsVerticalGuidlineVisible] = useState(false);

  const contextMenuRef = useRef<any>(null);

  const handleLayerMove = (isMoving: boolean) => {
    onLayerMoving(isMoving);
  };

  const scale = useCardScale(isLarge ? LARGE_DEFAULT_WINDOW_HEIGHT : undefined);

  const handleWidgetChange = (payload: WidgetObjectType, isFirst?: boolean) => {
    if (!isChanged && !isFirst) {
      setIsChanged(true);
    }

    setStoryState((prevState) => ({
      ...prevState,
      widgets: prevState.widgets.map((widget) => {
        if (widget.id === payload.id) {
          return {
            ...widget,
            ...payload
          };
        }
        return widget;
      }),
      isOrderChanged: false
    }));
  };

  const handleGroupChange = (payload: GroupPositionType) => {
    setGroupState(payload);
  };

  const hoveredWidgets = storyState?.widgets.filter((widget) => widget.id === hoveredWidgetId);
  const hoveredWidget = hoveredWidgets?.length ? hoveredWidgets[0] : undefined;

  const contextWidgets = storyState?.widgets.filter((widget) =>
    contexWidgetIds.includes(widget.id)
  );

  const selectedWidgets = storyState?.widgets.filter((widget) =>
    selectedWidgetIds.includes(widget.id)
  );

  const storyChanged = useDebounce(storyState, 100);
  const groupChanged = useDebounce(groupState, 100);

  useEffect(() => {
    setStoryState(story);
  }, [story]);

  useEffect(() => {
    if (!storyChanged) {
      return;
    }

    if (isChanged && !storyChanged.isOrderChanged) {
      storyState.widgets.forEach((widget) => {
        const prevWidget = story.widgets.find((w) => w.id === widget.id);

        if (prevWidget && !_.isEqual(widget, prevWidget)) {
          dispatch(
            currentStoriesSlice.actions.updateStoryWidget({
              widgetId: widget.id,
              widget,
              needToSaveImage:
                WidgetsToImage.includes(widget.content.type) &&
                checkWidgetSizeChange(prevWidget, widget)
            })
          );
        }
      });
    } else if (storyChanged.isOrderChanged) {
      delete storyChanged.isOrderChanged;
      dispatch(currentStoriesSlice.actions.updateStory(storyChanged));
    }
  }, [storyChanged, isChanged]);

  useEffect(() => {
    dispatch(currentStoriesSlice.actions.setSelectedGroup(groupChanged));
  }, [groupChanged]);

  useEffect(() => {
    if (isShiftPressed !== undefined) {
      dispatch(currentStoriesSlice.actions.setKeepRatio(isShiftPressed));
    }
  }, [isShiftPressed]);

  // START SET GROUP POSITION
  useEffect(() => {
    const widgetsInGroup = storyState?.widgets.filter((widget) =>
      selectedWidgetIds.includes(widget.id)
    );

    if (!widgetsInGroup || widgetsInGroup.length < 2) {
      dispatch(currentStoriesSlice.actions.setSelectedGroup(null));
      return;
    }

    const groupPosition = {
      x1: widgetsInGroup[0].position.x,
      y1: widgetsInGroup[0].position.y,
      x2: widgetsInGroup[0].position.x + widgetsInGroup[0].position.realWidth,
      y2: widgetsInGroup[0].position.y + widgetsInGroup[0].position.realHeight,
      width: 0,
      height: 0,
      rotate: 0,
      center: {
        x: 0,
        y: 0
      }
    };
    widgetsInGroup.forEach((widget) => {
      const widgetPosition = widget.position;
      const widgetPositionWidth = widgetPosition.x + widgetPosition.realWidth;
      const widgetPositionHeight = widgetPosition.y + widgetPosition.realHeight;
      const groupPositionWidth = groupPosition.x1 + (groupPosition.x2 - groupPosition.x1);
      const groupPositionHeight = groupPosition.y1 + (groupPosition.y2 - groupPosition.y1);
      if (widgetPosition.x < groupPosition.x1) {
        groupPosition.x1 = widgetPosition.x;
      }
      if (widgetPosition.y < groupPosition.y1) {
        groupPosition.y1 = widgetPosition.y;
      }
      if (groupPositionWidth < widgetPositionWidth) {
        groupPosition.x2 = widgetPositionWidth;
      }
      if (groupPositionHeight < widgetPositionHeight) {
        groupPosition.y2 = widgetPositionHeight;
      }
    });
    groupPosition.width = groupPosition.x2 - groupPosition.x1;
    groupPosition.height = groupPosition.y2 - groupPosition.y1;

    setGroupState({
      x: groupPosition.x1,
      y: groupPosition.y1,
      width: groupPosition.width,
      height: groupPosition.height,
      rotate: groupPosition.rotate,
      lastAlign: widgetsGroupPosition?.lastAlign
    });
  }, [selectedWidgetIds, storyState?.widgets]);
  // END SET GROUP POSITION

  const handleMouseDown = (e: any) => {
    if (isHidden) {
      return;
    }

    const storyObject = getStoryObject(e.target);

    if (storyObject) {
      onLayerMoving(true);
      if (isShiftPressed) {
        dispatch(currentStoriesSlice.actions.addSelectedStoryWidgetId(storyObject.id));
      } else {
        dispatch(currentStoriesSlice.actions.setSelectedStoryWidgetIds([storyObject.id]));
      }
    } else if (e.target?.className.includes('moveable-area')) {
      onLayerMoving(true);
    } else {
      dispatch(currentStoriesSlice.actions.setSelectedStoryWidgetIds([]));
    }

    if (e.target !== contextMenuRef.current) {
      setContextWidgetIds([]);
    }
  };

  const handleOpenContextMenu = (e: any) => {
    e.preventDefault();
    const storyObject = getStoryObject(e.target);

    if (storyObject) {
      setContextWidgetIds([storyObject.id]);
    } else if (e.target?.className.includes('moveable-area')) {
      setContextWidgetIds(selectedWidgetIds);
    }
  };

  const handleMouseUp = (e: any) => {
    onLayerMoving(false);
  };

  const handleContextMenuRender = (menuElement: HTMLDivElement) => {
    contextMenuRef.current = menuElement;
  };

  const handleLayerDown = (widgetIds: string[]) => {
    const newWidgets = [...storyState!.widgets];

    storyState!.widgets.forEach((widget, index) => {
      if (widgetIds.includes(widget.id)) {
        const prevWidget = newWidgets[index - 1];
        const currentWidget = newWidgets[index];

        if (prevWidget && !widgetIds.includes(prevWidget.id)) {
          newWidgets.splice(index, 1);
          newWidgets.splice(index - 1, 0, currentWidget);
        }
      }
    });

    setStoryState((prevState) => ({
      ...prevState,
      widgets: newWidgets,
      isOrderChanged: true
    }));
  };

  const handleLayerUp = (widgetIds: string[]) => {
    const newWidgets = [...storyState!.widgets];

    storyState!.widgets.forEach((widget, index) => {
      if (widgetIds.includes(widget.id)) {
        const nextWidget = newWidgets[index + 1];
        const currentWidget = newWidgets[index];

        if (nextWidget && !widgetIds.includes(nextWidget.id)) {
          newWidgets.splice(index, 1);
          newWidgets.splice(index + 1, 0, currentWidget);
        }
      }
    });

    setStoryState((prevState) => ({
      ...prevState,
      widgets: newWidgets,
      isOrderChanged: true
    }));
  };

  const contextWidgetsIdsSorted = useMemo(() => sortByString([...contexWidgetIds]).join(','), [
    contexWidgetIds
  ]);
  const firstWidgetsIds = useMemo(
    () =>
      sortByString(
        storyState!.widgets.map((widget) => widget.id).slice(0, contexWidgetIds.length)
      ).join(','),
    [contexWidgetIds, storyState]
  );
  const lastWidgetsIds = useMemo(
    () =>
      sortByString(
        storyState!.widgets.map((widget) => widget.id).slice(-contexWidgetIds.length)
      ).join(','),
    [contexWidgetIds, storyState]
  );

  useEffect(() => {
    setIsBorderVisible(
      (!!isAltPressed && !isLayerMoving && selectedWidgetIds.length === 1) ||
      (isVerticalGuidlineVisible && !!isLayerMoving && !!story.background.isFilled)
    );
  }, [isAltPressed, isLayerMoving, selectedWidgetIds, isVerticalGuidlineVisible]);

  const handleSnap = (e: OnSnap) => {
    const isVertical = e.guidelines.some((guideline) => guideline.type === 'vertical');

    setIsVerticalGuidlineVisible(isVertical);
  };

  return (
    <>
      <div
        className={b({
          showBorders: isShouldShowBorder && isBorderVisible,
          large: isLarge
        })}
        ref={editorRef}
        style={{
          transform: `scale(${scale})`,
          borderRadius: isLarge ? INNER_BORDER_RADIUS_LARGE : INNER_BORDER_RADIUS_SMALL
        }}
        onContextMenu={!isReadOnly ? handleOpenContextMenu : undefined}
        onMouseDown={!isReadOnly ? handleMouseDown : undefined}
        onMouseUp={!isReadOnly ? handleMouseUp : undefined}
      >
        {storyState?.widgets.map((widget) => {
          const hasSelected = !!selectedWidgetIds.length;
          const isSelectedWidget =
            selectedWidgetIds.length === 1 && selectedWidgetIds[0] === widget.id;
          const isHovered = widget.id === hoveredWidgetId;
          const isGroupMode = selectedWidgetIds.length > 1;

          return (
            <StoryObjectComponent
              hasSelected={hasSelected}
              hoveredWidget={hoveredWidget}
              isAltPressed={isAltPressed && !isLayerMoving}
              isGroupMode={isGroupMode}
              isHovered={isHovered}
              isLargeStory={isLarge}
              isSelected={isSelectedWidget}
              key={widget.id}
              widget={widget}
              onChangeWidget={handleWidgetChange}
              onHover={setHoveredWidgetId}
            />
          );
        })}

        {!!selectedWidgets?.length && !isReadOnly && (
          <StoryEditorMoveable
            container={editorRef.current}
            groupPosition={widgetsGroupPosition}
            isAltPressed={isAltPressed}
            isLarge={isLarge}
            isShiftPressed={isShiftPressed}
            keepRatio={keepRatio}
            scaleIndex={scale}
            widgetIds={selectedWidgetIds}
            widgets={selectedWidgets}
            onBoundsChange={onBoundsChange}
            onChangeGroup={handleGroupChange}
            onChangeWidget={handleWidgetChange}
            onMove={handleLayerMove}
            onSnap={handleSnap}
          />
        )}
      </div>

      {!!contextWidgets?.length && !isReadOnly && (
        <WidgetContextMenu
          isFirstLayer={contextWidgetsIdsSorted === firstWidgetsIds}
          isLastLayer={contextWidgetsIdsSorted === lastWidgetsIds}
          scaleIndex={scale}
          selectedWidgets={contextWidgets}
          widgetGroupPosition={widgetsGroupPosition ?? undefined}
          onClose={() => setContextWidgetIds([])}
          onLayerDown={handleLayerDown}
          onLayerUp={handleLayerUp}
          onRender={handleContextMenuRender}
        />
      )}
    </>
  );
};

export default StoryEditorInner;
