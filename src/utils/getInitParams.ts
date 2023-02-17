import { Story } from '@features';
import { DateTime } from 'luxon';

export const getInitStoryParams = (storiesLength: number): Story => ({
  id: 'id',
  type: 'new',
  widgets: [],
  createdAt: DateTime.now().toSQL(),
  position: storiesLength + 1,
  background: {
    type: 'gradient',
    value: ['#CE9FFCFF', '#7367F0FF'],
    isFilled: true
  }
});
