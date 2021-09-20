import { Story } from '../../editorFeature/editorSlice';

export interface StoriesGroupBase {
  id: string;
  name: string;
  image: string;
  // storageId: string;
}

export interface StoriesGroup extends StoriesGroupBase {
  stories: Story[];
  startDate: number;
  endDate: number;
}

export interface StoriesGroupState {
  data: StoriesGroup | null;
  status: string;
}
