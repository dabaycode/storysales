import { LayerData, Story } from '@features';
import { DateTime } from 'luxon';
import { nanoid } from 'nanoid';

export const getInitStoryParams = (storiesLength: number, layerData?: LayerData): Story => ({
  id: 'id',
  type: 'new',
  widgets: [],
  createdAt: DateTime.now().toSQL(),
  position: storiesLength + 1,
  background: {
    type: 'gradient',
    value: ['#CE9FFCFF', '#7367F0FF'],
    isFilled: true
  },
  layerData: layerData ?? {
    layersGroupId: nanoid(),
    score: {
      letter: 'A',
      points: 0
    }
  }
});
