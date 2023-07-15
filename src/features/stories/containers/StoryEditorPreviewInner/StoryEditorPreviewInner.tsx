import React, { RefObject, memo } from 'react';
import block from 'bem-cn';
import { WidgetObjectType } from '@storysdk/react';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';

import './StoryEditorPreviewInner.scss';

const b = block('StoryEditorPreviewInner');

interface StoryEditorPreviewProps {
  widgets: WidgetObjectType[];
  selectedWidgetIds?: string[];
  scale: number;
  isLarge?: boolean;
  hoveredWidget?: WidgetObjectType;
  editorRef: RefObject<HTMLDivElement>;
  isAltPressed?: boolean;
  isBorderVisible?: boolean;
  handleWidgetChange?(payload: WidgetObjectType, isFirst?: boolean): void;
  handleOpenContextMenu?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleMouseDown?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleMouseUp?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleHover?(id: string | null): void;
}

const INNER_BORDER_RADIUS_LARGE = 115;
const INNER_BORDER_RADIUS_SMALL = 5;

export const StoryEditorPreviewInner: React.FC<StoryEditorPreviewProps> = memo(
  ({
    widgets,
    selectedWidgetIds,
    editorRef,
    isLarge,
    scale,
    isAltPressed,
    hoveredWidget,
    children,
    isBorderVisible,
    handleWidgetChange,
    handleHover,
    handleOpenContextMenu,
    handleMouseDown,
    handleMouseUp
  }) => {
    const borderRadius = isLarge ? INNER_BORDER_RADIUS_LARGE : INNER_BORDER_RADIUS_SMALL;

    return (
      <div
        className={b({
          large: isLarge,
          showBorders: isBorderVisible
        })}
        ref={editorRef}
        style={{
          transform: `scale(${scale})`,
          borderRadius
        }}
        onContextMenu={handleOpenContextMenu}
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
            <>
              <StoryObjectComponent
                hasSelected={hasSelected}
                hoveredWidget={hoveredWidget}
                isAltPressed={isAltPressed}
                isGroupMode={isGroupMode}
                isHovered={isHovered}
                isLargeStory={isLarge}
                isSelected={isSelectedWidget}
                key={widget.id}
                widget={widget}
                onChangeWidget={handleWidgetChange}
                onHover={handleHover}
              />
            </>
          );
        })}

        {children}
      </div>
    );
  }
);
