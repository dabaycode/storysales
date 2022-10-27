import React, { useEffect, useState } from 'react';
import { STORY_HEIGHT, STORY_WIDTH, WidgetPositionType } from '@features';
import { WidgetLine } from './WidgetLine';
import { WidgetOutline } from './WidgetOutline';
import { WidgetLineDotted } from './WidgetLineDotted';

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

  const defaultDottedState = {
    horizontal: {
      top: 0,
      left: 0,
      width: 0
    },
    vertical: {
      top: 0,
      left: 0,
      height: 0
    }
  };

  const [dottedState, setDottedState] = useState(defaultDottedState);

  const relativePositionState = {
    isAboveSelected: false,
    isBelowSelected: false,
    isLeftSelected: false,
    isRightSelected: false,
    isIntersectedTop: false,
    isIntersectedBottom: false,
    isIntersectedLeft: false,
    isIntersectedRight: false
  };
  const [relativePosition, setRelativePosition] = useState(relativePositionState);

  const [showDotted, setShowDotted] = useState(false);

  useEffect(() => {
    const commonPositions = {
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

    const isAboveSelected =
      hoveredPosition &&
      getY(hoveredPosition) + getHeight(hoveredPosition) <= getY(selectedPosition);

    const isBelowSelected =
      hoveredPosition &&
      getY(hoveredPosition) >= getY(selectedPosition) + getHeight(selectedPosition);

    const isLeftSelected =
      hoveredPosition &&
      getX(hoveredPosition) + getWidth(hoveredPosition) <= getX(selectedPosition);

    const isRightSelected =
      hoveredPosition &&
      getX(selectedPosition) + getWidth(selectedPosition) <= getX(hoveredPosition);

    const isIntersectedTop =
      hoveredPosition &&
      getY(hoveredPosition) + getHeight(hoveredPosition) >= getY(selectedPosition) &&
      getY(hoveredPosition) + getHeight(hoveredPosition) <=
      getY(selectedPosition) + getHeight(selectedPosition) / 2;

    const isIntersectedBottom =
      hoveredPosition &&
      getY(hoveredPosition) >= getY(selectedPosition) + getHeight(selectedPosition) / 2 &&
      getY(hoveredPosition) <= getY(selectedPosition) + getHeight(selectedPosition);

    const isIntersectedLeft =
      hoveredPosition &&
      getX(hoveredPosition) + getWidth(hoveredPosition) >= getX(selectedPosition) &&
      getX(hoveredPosition) + getWidth(hoveredPosition) <=
      getX(selectedPosition) + getWidth(selectedPosition) / 2;

    const isIntersectedRight =
      hoveredPosition &&
      getX(hoveredPosition) >= getX(selectedPosition) + getWidth(selectedPosition) / 2 &&
      getX(hoveredPosition) <= getX(selectedPosition) + getWidth(selectedPosition);

    setRelativePosition({
      isAboveSelected: !!isAboveSelected,
      isBelowSelected: !!isBelowSelected,
      isLeftSelected: !!isLeftSelected,
      isRightSelected: !!isRightSelected,
      isIntersectedTop: !!isIntersectedTop,
      isIntersectedLeft: !!isIntersectedLeft,
      isIntersectedBottom: !!isIntersectedBottom,
      isIntersectedRight: !!isIntersectedRight
    });

    let newPositions = { ...commonPositions };

    if (hoveredPosition && isAboveSelected) {
      const topHeight =
        getY(selectedPosition) - (getY(hoveredPosition) + getHeight(hoveredPosition));

      newPositions = {
        ...newPositions,
        top: { top: -topHeight, height: topHeight }
      };
    }

    if (hoveredPosition && isBelowSelected) {
      const bottomHeight =
        getY(hoveredPosition) - (getY(selectedPosition) + getHeight(selectedPosition));

      newPositions = {
        ...newPositions,
        bottom: {
          top: getHeight(selectedPosition),
          height: bottomHeight
        }
      };
    }

    if (hoveredPosition && isRightSelected) {
      const rightWidth =
        getX(hoveredPosition) - (getX(selectedPosition) + getWidth(selectedPosition));

      newPositions = {
        ...newPositions,
        right: {
          left: getWidth(selectedPosition),
          width: rightWidth
        }
      };
    }

    if (hoveredPosition && isLeftSelected) {
      const leftWidth =
        getX(selectedPosition) - (getX(hoveredPosition) + getWidth(hoveredPosition));

      newPositions = {
        ...newPositions,
        left: {
          left: -leftWidth,
          width: leftWidth
        }
      };
    }

    setState(newPositions);
  }, [selectedPosition, hoveredPosition]);

  useEffect(() => {
    const isTwoDirectionSelected =
      [
        relativePosition.isAboveSelected,
        relativePosition.isBelowSelected,
        relativePosition.isLeftSelected,
        relativePosition.isRightSelected
      ].filter((item) => item).length === 2;

    const isIntersected = [
      relativePosition.isIntersectedLeft,
      relativePosition.isIntersectedBottom,
      relativePosition.isIntersectedRight,
      relativePosition.isIntersectedTop
    ].filter((item) => item).length;

    if (isTwoDirectionSelected || isIntersected) {
      setShowDotted(true);
    } else {
      setShowDotted(false);
    }

    const halfSelectedWidth = getWidth(selectedPosition) / 2;
    const halfSelectedHeight = getHeight(selectedPosition) / 2;

    if (relativePosition.isAboveSelected && relativePosition.isLeftSelected) {
      setDottedState({
        horizontal: {
          top: -state.top.height,
          left: -state.left.width,
          width: state.left.width + halfSelectedWidth
        },
        vertical: {
          top: -state.top.height,
          left: -state.left.width,
          height: state.top.height + halfSelectedHeight
        }
      });
    } else if (relativePosition.isAboveSelected && relativePosition.isRightSelected) {
      setDottedState({
        horizontal: {
          top: -state.top.height,
          left: halfSelectedWidth,
          width: state.right.width + halfSelectedWidth
        },
        vertical: {
          top: -state.top.height,
          left: state.right.width + getWidth(selectedPosition),
          height: state.top.height + halfSelectedHeight
        }
      });
    } else if (relativePosition.isBelowSelected && relativePosition.isRightSelected) {
      setDottedState({
        horizontal: {
          top: state.bottom.height + getHeight(selectedPosition),
          left: halfSelectedWidth,
          width: state.right.width + halfSelectedWidth
        },
        vertical: {
          top: halfSelectedHeight,
          left: state.right.width + getWidth(selectedPosition),
          height: state.bottom.height + halfSelectedHeight
        }
      });
    } else if (relativePosition.isBelowSelected && relativePosition.isLeftSelected) {
      setDottedState({
        horizontal: {
          top: state.bottom.height + getHeight(selectedPosition),
          left: -state.left.width,
          width: state.left.width + halfSelectedWidth
        },
        vertical: {
          top: halfSelectedHeight,
          left: -state.left.width,
          height: state.bottom.height + halfSelectedHeight
        }
      });
    } else if (
      relativePosition.isAboveSelected &&
      relativePosition.isIntersectedLeft &&
      hoveredPosition
    ) {
      setDottedState({
        ...defaultDottedState,
        horizontal: {
          top: -state.top.height,
          left: getX(hoveredPosition) + getWidth(hoveredPosition) - getX(selectedPosition),
          width:
            getX(selectedPosition) +
            halfSelectedWidth -
            (getX(hoveredPosition) + getWidth(hoveredPosition))
        }
      });
    } else if (
      relativePosition.isAboveSelected &&
      relativePosition.isIntersectedRight &&
      hoveredPosition
    ) {
      setDottedState({
        ...defaultDottedState,
        horizontal: {
          top: -state.top.height,
          left: halfSelectedWidth,
          width: getX(hoveredPosition) - (getX(selectedPosition) + halfSelectedWidth)
        }
      });
    } else if (
      relativePosition.isRightSelected &&
      relativePosition.isIntersectedTop &&
      hoveredPosition
    ) {
      setDottedState({
        ...defaultDottedState,
        vertical: {
          top: getY(hoveredPosition) + getHeight(hoveredPosition) - getY(selectedPosition),
          left: getWidth(selectedPosition) + state.right.width,
          height:
            getY(selectedPosition) +
            halfSelectedHeight -
            (getY(hoveredPosition) + getHeight(hoveredPosition))
        }
      });
    } else if (
      relativePosition.isRightSelected &&
      relativePosition.isIntersectedBottom &&
      hoveredPosition
    ) {
      setDottedState({
        ...defaultDottedState,
        vertical: {
          top: halfSelectedHeight,
          left: getWidth(selectedPosition) + state.right.width,
          height: getY(hoveredPosition) - (getY(selectedPosition) + halfSelectedHeight)
        }
      });
    } else if (
      relativePosition.isBelowSelected &&
      relativePosition.isIntersectedRight &&
      hoveredPosition
    ) {
      setDottedState({
        ...defaultDottedState,
        horizontal: {
          top: getHeight(selectedPosition) + state.bottom.height,
          left: halfSelectedWidth,
          width: getX(hoveredPosition) - (getX(selectedPosition) + halfSelectedWidth)
        }
      });
    } else if (
      relativePosition.isBelowSelected &&
      relativePosition.isIntersectedLeft &&
      hoveredPosition
    ) {
      setDottedState({
        ...defaultDottedState,
        horizontal: {
          top: getHeight(selectedPosition) + state.bottom.height,
          left: getX(hoveredPosition) + getWidth(hoveredPosition) - getX(selectedPosition),
          width:
            getX(selectedPosition) +
            halfSelectedWidth -
            (getX(hoveredPosition) + getWidth(hoveredPosition))
        }
      });
    } else if (
      relativePosition.isLeftSelected &&
      relativePosition.isIntersectedBottom &&
      hoveredPosition
    ) {
      setDottedState({
        ...defaultDottedState,
        vertical: {
          top: halfSelectedHeight,
          left: -state.left.width,
          height: getY(hoveredPosition) - (getY(selectedPosition) + halfSelectedHeight)
        }
      });
    } else if (
      relativePosition.isLeftSelected &&
      relativePosition.isIntersectedTop &&
      hoveredPosition
    ) {
      setDottedState({
        ...defaultDottedState,
        vertical: {
          top: getY(hoveredPosition) + getHeight(hoveredPosition) - getY(selectedPosition),
          left: -state.left.width,
          height:
            getY(selectedPosition) +
            halfSelectedHeight -
            (getY(hoveredPosition) + getHeight(hoveredPosition))
        }
      });
    } else {
      setDottedState(defaultDottedState);
    }
  }, [state, hoveredPosition, selectedPosition, relativePosition]);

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

      {showDotted && (
        <>
          <WidgetLineDotted
            left={dottedState.horizontal.left}
            top={dottedState.horizontal.top}
            width={dottedState.horizontal.width}
          />
          <WidgetLineDotted
            height={dottedState.vertical.height}
            isVertical
            left={dottedState.vertical.left}
            top={dottedState.vertical.top}
          />
        </>
      )}
    </WidgetOutline>
  );
};
