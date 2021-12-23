import { Story } from '@features';

export interface StoriesGroupBase {
  id: string;
  title: string;
  image: string;
  fileId?: string;
  startDate?: string;
  endDate?: string;
  // storageId: string;
}

export interface StoriesGroup extends StoriesGroupBase {
  stories: Story[];
  startDate: string;
  endDate: string;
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
