import { SizePresetKeys } from '@features/consts';
import { ScoreType } from '@features/stories';
import { Templates } from '@features/storyTemplates';
import { ColorValue } from '@storysdk/types';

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
  description?: string;
  category?: Templates.Category;
  parentGroupId?: string;
  groupData?: {
    [key: string]: any;
  };
  type: GroupsType;
}

export type PlatformStyleSettings = {
  ios?: string;
  android?: string;
  react?: string;
  web?: string;
};

export interface GroupStyleSettings {
  itemStyle?: PlatformStyleSettings;
  titlePosition?: PlatformStyleSettings;
  isShowMockup?: boolean;
  strokeThickness?: number;
  activeColor?: string;
  inactiveColor?: string;
  width?: number;
  height?: number;
  // Widget-specific settings
  showTitle?: boolean;
  title?: string;
  position?: string;
  size?: string;
  showPlayButton?: boolean;
  autoplay?: boolean;
  allowDragDrop?: boolean;
  radius?: number;
  border?: number;
}

export interface StoriesGroupSettings {
  isProgressHidden?: boolean;
  isProhibitToClose?: boolean;
  addToStories?: boolean;
  autoplayVideos?: boolean;
  scoreType?: ScoreType;
  scoreResultLayersGroupId?: string;
  lastStoryPosition?: number;
  shortDataId?: string;
  sizePreset?: SizePresetKeys;
  position?: number;
  background?: ColorValue;
  style?: GroupStyleSettings;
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
  TEMPLATE = 'template',
  PARENT_GROUP = 'parent-group',
  PREVIEW_WIDGET = 'preview-widget',
  CAROUSEL = 'carousel'
}

export enum GroupTypeAlias {
  HIGHLIGHTS = 'highlights',
  CAROUSEL = 'carousel',
  POPVIDEO = 'popvideo'
}

export type SizePreset = {
  title: SizePresetKeys;
  width: number;
  height: number;
  isDefault?: boolean;
};

export type SizePresets = {
  [key: string]: SizePreset;
};
