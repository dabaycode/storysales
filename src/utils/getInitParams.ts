import { Story } from '@features';
import { DateTime } from 'luxon';

export const getInitStoryParams = (storiesLength: number): Story => ({
  id: 'id',
  type: 'new',
  widgets: [],
  createdAt: DateTime.now().toSQL(),
  position: storiesLength + 1,
  background: {
    type: 'color',
    value: '#ffffff',
    isFilled: true
  }
});
