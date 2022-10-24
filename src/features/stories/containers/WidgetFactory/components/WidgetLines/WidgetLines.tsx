import React, { useEffect, useState } from 'react';
import { getScalableValue, STORY_HEIGHT, STORY_WIDTH, WidgetPositionType } from '@features';
import block from 'bem-cn';
import { WidgetLine } from './WidgetLine';
import './WidgetLines.scss';

const b = block('WidgetLines');

interface WidgetLinesProps {
  selectedPosition: WidgetPositionType;
  hoveredPosition?: WidgetPositionType;
}

export const WidgetLines: React.FC<WidgetLinesProps> = ({ selectedPosition, hoveredPosition }) => {
  const lineWidth = getScalableValue(1);

  const defaultState = {
    top: {
      top: selectedPosition.origin?.y ? -selectedPosition.origin?.y : -selectedPosition.y,
      height: selectedPosition.origin?.y ?? selectedPosition.y
    },
    right: {
      left: selectedPosition.origin?.width ?? selectedPosition.realWidth,
      width: selectedPosition.origin?.x
        ? STORY_WIDTH - (selectedPosition.origin.x + selectedPosition.origin.width)
        : STORY_WIDTH - (selectedPosition.x + (selectedPosition.realWidth ?? 0))
    },
    bottom: {
      top: selectedPosition.origin
        ? selectedPosition.origin?.height
        : selectedPosition.realHeight ?? 0,
      height: selectedPosition.origin?.y
        ? STORY_HEIGHT - selectedPosition.origin?.y - selectedPosition.origin?.height
        : STORY_HEIGHT - selectedPosition.y - (selectedPosition.realHeight ?? 0)
    },
    left: {
      left: selectedPosition.origin?.x ? -selectedPosition.origin?.x : -selectedPosition.x,
      width: selectedPosition.origin?.x ?? selectedPosition.x
    }
  };

  const [state, setState] = useState(defaultState);

  useEffect(() => {
    console.log(hoveredPosition);

    if (selectedPosition && !hoveredPosition) {
      setState({
        top: {
          top: selectedPosition.origin?.y ? -selectedPosition.origin?.y : -selectedPosition.y,
          height: selectedPosition.origin?.y ?? selectedPosition.y
        },
        right: {
          left: selectedPosition.origin?.width ?? selectedPosition.realWidth,
          width: selectedPosition.origin?.x
            ? STORY_WIDTH - (selectedPosition.origin.x + selectedPosition.origin.width)
            : STORY_WIDTH - (selectedPosition.x + (selectedPosition.realWidth ?? 0))
        },
        bottom: {
          top: selectedPosition.origin
            ? selectedPosition.origin?.height
            : selectedPosition.realHeight ?? 0,
          height: selectedPosition.origin?.y
            ? STORY_HEIGHT - selectedPosition.origin?.y - selectedPosition.origin?.height
            : STORY_HEIGHT - selectedPosition.y - (selectedPosition.realHeight ?? 0)
        },
        left: {
          left: selectedPosition.origin?.x ? -selectedPosition.origin?.x : -selectedPosition.x,
          width: selectedPosition.origin?.x ?? selectedPosition.x
        }
      });
    }
  }, [selectedPosition, hoveredPosition]);

  return (
    <div
      className={b()}
      style={{
        borderWidth: lineWidth
      }}
    >
      <div
        className={b('outline')}
        style={{
          width: selectedPosition.origin?.width,
          height: selectedPosition.origin?.height,
          top: selectedPosition.origin?.y ? selectedPosition.origin?.y - selectedPosition.y : 0,
          left: selectedPosition.origin?.x ? selectedPosition.origin?.x - selectedPosition.x : 0,
          borderWidth: selectedPosition.rotate !== 0 ? lineWidth : undefined,
          transform: `rotate(${-selectedPosition.rotate}deg)`
        }}
      >
        {/* top */}
        <WidgetLine
          height={state.top.height}
          left="50%"
          top={state.top.top}
          transform="translateX(-50%)"
          value={state.top.height}
        />
        {/* right */}
        <WidgetLine
          left={state.right.left}
          top="50%"
          transform="translateY(-50%)"
          value={state.right.width}
          width={state.right.width}
        />
        {/* bottom */}
        <WidgetLine
          height={state.bottom.height}
          left="50%"
          top={state.bottom.top}
          transform="translateX(-50%)"
          value={state.bottom.height}
        />
        {/* left */}
        <WidgetLine
          left={state.left.left}
          top="50%"
          transform="translateY(-50%)"
          value={state.left.width}
          width={state.left.width}
        />
      </div>
    </div>
  );
};
