import { nanoid } from 'nanoid';
import { Story } from '../types';
import { storyStatisticDataAdapter } from './storyStatisticDataAdapter';

export const convertStoryFromRaw = (
  raw: any,
  currentLocale: string,
  type: Story['type']
): Story => ({
  id: raw.id,
  createdAt: raw.created_at,
  statistic: storyStatisticDataAdapter(raw.statistic),
  widgets: raw.story_data[currentLocale]?.widgets
    ? [...raw.story_data[currentLocale].widgets].map((widget) => ({
        ...widget,
        id: widget.id ?? `W${nanoid()}`
      }))
    : [],
  background: raw.story_data[currentLocale]?.background || {
    type: 'color',
    value: '#ffffff'
  },
  type,
  position: raw.position,
  storyData: raw.story_data,
  layerData: raw.layer_data
});
