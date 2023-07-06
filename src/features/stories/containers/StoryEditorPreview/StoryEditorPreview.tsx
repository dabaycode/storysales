import React, { RefObject } from 'react';
import block from 'bem-cn';
import { WidgetObjectType } from '@storysdk/react';
import { useCardScale } from '@hooks';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { LARGE_DEFAULT_WINDOW_HEIGHT } from '../StoryEditorInner/StoryEditorInner';

import './StoryEditorPreview.scss';

const b = block('StoryEditorPreview');

interface StoryEditorPreviewProps {
  widgets: WidgetObjectType[];
  selectedWidgetIds?: string[];
  isBorderVisible?: boolean;
  isLarge?: boolean;
  hoveredWidget?: WidgetObjectType;
  editorRef: RefObject<HTMLDivElement>;
  isAltPressed?: boolean;
  handleWidgetChange?(payload: WidgetObjectType, isFirst?: boolean): void;
  handleOpenContextMenu?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleMouseDown?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleMouseUp?(e: React.MouseEvent<HTMLDivElement, MouseEvent>): void;
  handleHover?(id: string | null): void;
}

const INNER_BORDER_RADIUS_LARGE = 115;
const INNER_BORDER_RADIUS_SMALL = 5;

export const StoryEditorPreview: React.FC<StoryEditorPreviewProps> = ({
  widgets,
  selectedWidgetIds,
  editorRef,
  isBorderVisible,
  isLarge,
  isAltPressed,
  hoveredWidget,
  children,
  handleWidgetChange,
  handleHover,
  handleOpenContextMenu,
  handleMouseDown,
  handleMouseUp
}) => {
  const borderRadius = isLarge ? INNER_BORDER_RADIUS_LARGE : INNER_BORDER_RADIUS_SMALL;
  const scale = useCardScale(isLarge ? LARGE_DEFAULT_WINDOW_HEIGHT : undefined);

  return (
    <div
      className={b({
        showBorders: isBorderVisible,
        large: isLarge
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
            {children}
          </>
        );
      })}
    </div>
  );
};
