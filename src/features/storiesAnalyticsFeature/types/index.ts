import { Story } from '@features';

export interface StoriesGroupBase {
  id: string;
  title: string;
  image: string;
}

export interface StoriesGroup extends StoriesGroupBase {
  stories: Story[];
  startDate: string;
  endDate: string;
  active: boolean;
}

export interface RangeType {
  from: number | null;
  to: number | null;
}

export interface StoriesGroupState {
  data: StoriesGroup | null;
  currentStory: Story | null;
  status: string;
  storyStatus: string;
  range: RangeType;
}

export interface CropProps {
  dataUrl: string | null;
  blob: Blob | null;
}
