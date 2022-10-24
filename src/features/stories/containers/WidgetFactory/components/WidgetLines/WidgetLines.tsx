import React, { useEffect, useState } from 'react';
import { STORY_HEIGHT, STORY_WIDTH, WidgetPositionType } from '@features';
import { WidgetLine } from './WidgetLine';
import { WidgetOutline } from './WidgetOutline';

interface WidgetLinesProps {
  selectedPosition: WidgetPositionType;
  hoveredPosition?: WidgetPositionType;
}

const getX = (position: WidgetPositionType) => position.origin?.x ?? position.x;
const getY = (position: WidgetPositionType) => position.origin?.y ?? position.y;
const getWidth = (position: WidgetPositionType) =>
  position.origin?.width ?? position.realWidth ?? 0;
const getHeight = (position: WidgetPositionType) =>
  position.origin?.height ?? position.realHeight ?? 0;

export const WidgetLines: React.FC<WidgetLinesProps> = ({ selectedPosition, hoveredPosition }) => {
  const defaultState = {
    top: {
      top: 0,
      height: 0
    },
    right: {
      left: 0,
      width: 0
    },
    bottom: {
      top: 0,
      height: 0
    },
    left: {
      left: 0,
      width: 0
    }
  };

  const [state, setState] = useState(defaultState);

  useEffect(() => {
    const commonDistances = {
      top: {
        top: -getY(selectedPosition),
        height: getY(selectedPosition)
      },
      right: {
        left: getWidth(selectedPosition),
        width: STORY_WIDTH - (getX(selectedPosition) + getWidth(selectedPosition))
      },
      bottom: {
        top: getHeight(selectedPosition),
        height: STORY_HEIGHT - getY(selectedPosition) - getHeight(selectedPosition)
      },
      left: {
        left: -getX(selectedPosition),
        width: getX(selectedPosition)
      }
    };
    // above selected
    if (hoveredPosition && hoveredPosition.y < selectedPosition.y) {
      const topHeight =
        getY(selectedPosition) - (getY(hoveredPosition) + getHeight(hoveredPosition));

      setState({
        ...commonDistances,
        top: {
          top: -topHeight,
          height: topHeight
        }
      });

      console.log('hovered', hoveredPosition);
      console.log('selected', selectedPosition);

      // in selected
      // } else if (
      //   hoveredPosition.y > selectedPosition.y &&
      //   hoveredPosition.y < selectedPosition.y + selectedPosition.height
      // ) {

      // // below selected
      // } else if (hoveredPosition.y > selectedPosition.y + selectedPosition.height) {
      // }
    } else {
      setState(commonDistances);
    }
  }, [selectedPosition, hoveredPosition]);

  return (
    <WidgetOutline position={selectedPosition}>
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
    </WidgetOutline>
  );
};
