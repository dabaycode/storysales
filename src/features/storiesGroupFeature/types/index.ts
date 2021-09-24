import { Story } from '../../editorFeature/editorSlice';

export interface StoriesGroupBase {
  id: string;
  title: string;
  image: string;
  // storageId: string;
}

export interface StoriesGroup extends StoriesGroupBase {
  stories: Story[];
  startDate: number;
  endDate: number;
  active: boolean;
}

export interface StoriesGroupState {
  data: StoriesGroup | null;
  status: string;
}

export interface CropProps {
  dataUrl: string | null;
  blob: Blob | null;
}
