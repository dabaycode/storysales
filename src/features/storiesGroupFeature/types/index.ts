import { Story } from '../../editorFeature/editorSlice';

export interface StoriesGroupBase {
  id: number;
  name: string;
  image: string;
}

export interface StoriesGroup extends StoriesGroupBase {
  stories: Story[];
  startDate: number;
  endDate: number;
}

export interface StoriesGroupState {
  data: StoriesGroup | null;
}
