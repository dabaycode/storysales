import { SizePresetKeys } from '@features/consts';
import { StorySize, ScoreType } from '@features/stories';

export interface StoriesGroupAnalytic {
  click: number;
  completionRate: number;
  duration: number;
  finish: number;
  impression: number;
  open: number;
  start: number;
  timeOfCompletion: number;
}

export interface StoriesGroupBase {
  id: string;
  title: string;
  image: string;
  fileId?: string;
  startDate?: string;
  endDate?: string;
  statistic?: StoriesGroupAnalytic;
  groupData?: {
    [key: string]: any;
  };
  type: GroupsType;
}

export interface StoriesGroupSettings {
  storiesSize?: StorySize;
  isProgressHidden?: boolean;
  isProhibitToClose?: boolean;
  addToStories?: boolean;
  scoreType?: ScoreType;
  scoreResultLayersGroupId?: string;
  lastStoryPosition?: number;
  shortDataId?: string;
  sizePreset?: SizePresetKeys;
}

export interface StoriesGroup extends StoriesGroupBase {
  startDate: string;
  endDate: string;
  active: boolean;
  settings?: StoriesGroupSettings;
}

export interface StoriesGroupState {
  data: StoriesGroup | null;
  status: string;
}

export interface CropProps {
  dataUrl: string | null;
  blob: Blob | null;
}

export enum GroupsType {
  GROUP = 'group',
  ONBOARDING = 'onboarding',
  TEMPLATE = 'template'
}

// export enum SizePresetKeys {
//   AndroidSmall = 'AndroidSmall',
//   Large = 'Large',
//   AndroidLarge = 'AndroidLarge',
//   iPhone14 = 'iPhone14',
//   iPhone14Pro = 'iPhone14Pro',
//   iPhone14Plus = 'iPhone14Plus',
//   iPhone14ProMax = 'iPhone14ProMax',
//   iPhone13ProMax = 'iPhone13ProMax',
//   iPhone13and13Pro = 'iPhone13/13Pro',
//   iPhone13Mini = 'iPhone13Mini',
//   iPhoneSE = 'iPhoneSE',
//   iPhone8Plus = 'iPhone8Plus',
//   iPhone8 = 'iPhone8'
// }

export type SizePreset = {
  title: string;
  width: number;
  height: number;
  isDefault?: boolean;
};

export type SizePresets = {
  [key: string]: SizePreset;
};
