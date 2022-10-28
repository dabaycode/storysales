import { getScalableValue } from '@features';
import block from 'bem-cn';
import React from 'react';
import './StoryEditorLines.scss';

const b = block('StoryEditorLines');

interface StoryEditorLinesProps {
  showVertical: boolean;
  showHorizontal: boolean;
}

export const StoryEditorLines: React.FC<StoryEditorLinesProps> = ({
  showVertical,
  showHorizontal
}) => (
  <>
    {showHorizontal && (
      <div
        className={b('line', { horizontal: true })}
        style={{
          height: getScalableValue(1)
        }}
      />
    )}
    {showVertical && (
      <div
        className={b('line', { vertical: true })}
        style={{
          width: getScalableValue(1)
        }}
      />
    )}
  </>
);
