import { LayerData, Story } from '@features';
import { BackgroundType } from '@modules';
import { DateTime } from 'luxon';
import { nanoid } from 'nanoid';

export const getInitStoryParams = (
  position: number = 1,
  layerData?: LayerData,
  isGreyBackground?: boolean
): Story => ({
  id: nanoid(),
  type: 'new',
  widgets: [],
  createdAt: DateTime.now().toISO() ?? '',
  position,
  background: {
    type: isGreyBackground ? 'color' : 'gradient',
    value: isGreyBackground ? '#ebebebff' : ['#CE9FFCFF', '#7367F0FF'],
    isFilled: true
  } as BackgroundType,
  layerData: layerData ?? {
    layersGroupId: nanoid(),
    positionInGroup: 1,
    score: {
      letter: 'A',
      points: 0
    },
    isDefaultLayer: true,
    isWidgetsSizeSyncActive: true
  }
});
