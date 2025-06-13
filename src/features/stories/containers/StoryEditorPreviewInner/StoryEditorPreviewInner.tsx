import React, { RefObject, memo, useState, useEffect } from 'react';
import block from 'bem-cn';
import { WidgetObjectType } from '@storysdk/types';
import { GroupsType, StoriesGroup } from '@features/groups';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { StoryControls } from '../StoryEditorInner/_components/StoryControls';
import './StoryEditorPreviewInner.scss';

const b = block('StoryEditorPreviewInner');

interface StoryEditorPreviewProps {
  widgets: WidgetObjectType[];
  selectedWidgetIds?: string[];
  scale: number;
  presetHeight: number;
  presetWidth: number;
  hoveredWidget?: WidgetObjectType;
  editorRef: RefObject<HTMLDivElement>;
  isAltPressed?: boolean;
  isAutoplayVideo?: boolean;
  isBorderVisible?: boolean;
  isEditWidgetMode?: boolean;
  group?: StoriesGroup;
  isLayerMoving?: boolean;
  handleWidgetChange?(payload: WidgetObjectType, isFirst?: boolean): void;
  handleOpenContextMenu?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleMouseDown?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleMouseUp?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleHover?(id: string | null): void;
  handleDoubleClick?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
}

export const StoryEditorPreviewInner: React.FC<StoryEditorPreviewProps> = memo(
  ({
    widgets,
    selectedWidgetIds,
    editorRef,
    scale,
    isAltPressed,
    hoveredWidget,
    children,
    isBorderVisible,
    presetHeight,
    presetWidth,
    isEditWidgetMode,
    isAutoplayVideo,
    group,
    handleWidgetChange,
    handleHover,
    handleOpenContextMenu,
    handleMouseDown,
    handleMouseUp,
    handleDoubleClick,
    isLayerMoving
  }) => {
    const [showControls, setShowControls] = useState(false);
    const [controlsVisible, setControlsVisible] = useState(false);

    useEffect(() => {
      let timer: NodeJS.Timeout | null = null;

      if (group?.type === GroupsType.GROUP && isLayerMoving) {
        timer = setTimeout(() => {
          setShowControls(true);
          setTimeout(() => {
            setControlsVisible(true);
          }, 10);
        }, 200);
      } else {
        setControlsVisible(false);
        timer = setTimeout(() => {
          setShowControls(false);
        }, 300);
      }

      return () => {
        if (timer) clearTimeout(timer);
      };
    }, [group?.type, isLayerMoving]);

    return (
      <div
        className={b({
          showBorders: isBorderVisible
        })}
        ref={editorRef}
        style={{
          transform: `scale(${scale})`,
          height: presetHeight,
          width: presetWidth
        }}
        onContextMenu={handleOpenContextMenu}
        onDoubleClick={handleDoubleClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        {widgets.map((widget) => {
          const hasSelected = !!selectedWidgetIds?.length;
          const isSelectedWidget =
            selectedWidgetIds?.length === 1 && selectedWidgetIds[0] === widget.id;
          const isHovered = widget.id === hoveredWidget?.id;
          const isGroupMode = selectedWidgetIds && selectedWidgetIds.length > 1;

          return (
            <StoryObjectComponent
              hasSelected={hasSelected}
              hoveredWidget={hoveredWidget}
              isAltPressed={isAltPressed}
              isAutoplayVideo={isAutoplayVideo}
              isEditWidgetMode={isEditWidgetMode}
              isGroupMode={isGroupMode}
              isHovered={isHovered}
              isSelected={isSelectedWidget}
              key={widget.id}
              presetHeight={presetHeight}
              presetWidth={presetWidth}
              scale={scale}
              widget={widget}
              onChangeWidget={handleWidgetChange}
              onHover={handleHover}
            />
          );
        })}

        {children}

        {showControls && (
          <div className={b('controls-wrapper', { visible: controlsVisible })}>
            {group && <StoryControls group={group} />}
          </div>
        )}
      </div>
    );
  }
);
