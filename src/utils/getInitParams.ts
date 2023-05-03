import { LayerData, Story } from '@features';
import { DateTime } from 'luxon';
import { nanoid } from 'nanoid';

export const getInitStoryParams = (position: number = 1, layerData?: LayerData): Story => ({
  id: 'id',
  type: 'new',
  widgets: [],
  createdAt: DateTime.now().toISO(),
  position,
  background: {
    type: 'gradient',
    value: ['#CE9FFCFF', '#7367F0FF'],
    isFilled: true
  },
  layerData: layerData ?? {
    layersGroupId: nanoid(),
    positionInGroup: 1,
    score: {
      letter: 'A',
      points: 0
    },
    isDefaultLayer: true
  }
});
