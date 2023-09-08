import { SizePresets } from './groups';

export const KB_IN_MB = 1024;
export const MAX_FILE_SIZE_MB = 15;
export const MAX_VIDEO_DURATION_SEC = 15;
export const MAX_GROUP_AVATAR_SIZE_MB = 5;
export const MAX_GROUP_AVATAR_SIZE_KB = MAX_GROUP_AVATAR_SIZE_MB * KB_IN_MB;
export const MAX_ANSWER_IMAGE_SIZE_MB = 2;
export const MAX_ANSWER_IMAGE_SIZE_KB = MAX_ANSWER_IMAGE_SIZE_MB * KB_IN_MB;
export const MAX_FILE_SIZE_KB = MAX_FILE_SIZE_MB * KB_IN_MB;
export const SCALE_INDEX = 1;
export const REDUCE_INDEX = 3;
export const STORY_WIDTH = 360;
export const STORY_HEIGHT = 640;
export const STORY_HEIGHT_LARGE = 780;

// export const SCALE_INDEX = 2.76;
export const STORY_WIDTH_HD = 1080;
export const STORY_HEIGHT_HD = 1920;
export const STORY_HEIGHT_LARGE_HD = 2338;

export const STORY_CENTER = {
  x: STORY_WIDTH / 2,
  y: STORY_HEIGHT / 2
};
export const STORY_CENTER_LARGE = {
  x: STORY_WIDTH / 2,
  y: STORY_HEIGHT_LARGE / 2
};
export const DEFAULT_WIDGET_PARAMS = {
  width: 100,
  height: 100,
  x: 100,
  y: 100
};
export const STORY_POSITION = {
  x: 0,
  y: 0,
  rotate: 0,
  width: STORY_WIDTH,
  height: STORY_HEIGHT,
  center: STORY_CENTER
};

export const STORY_POSITION_LARGE = {
  x: 0,
  y: 0,
  rotate: 0,
  width: STORY_WIDTH,
  height: STORY_HEIGHT_LARGE,
  center: STORY_CENTER_LARGE
};

export const COPY_WIDGET_DEVIATION = 20;
export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const MOCK_STORY_STYLE = {
  width: 234,
  height: 416,
  borderRadius: 12
};

export enum SizePresetKeys {
  AndroidSmall = 'AndroidSmall',
  Large = 'Large',
  AndroidLarge = 'AndroidLarge',
  iPhone14 = 'iPhone14',
  iPhone14Pro = 'iPhone14Pro',
  iPhone14Plus = 'iPhone14Plus',
  iPhone14ProMax = 'iPhone14ProMax',
  iPhone13ProMax = 'iPhone13ProMax',
  iPhone13and13Pro = 'iPhone13/13Pro',
  iPhone13Mini = 'iPhone13Mini',
  iPhoneSE = 'iPhoneSE',
  iPhone8Plus = 'iPhone8Plus',
  iPhone8 = 'iPhone8'
}

export const SIZE_PRESETS: SizePresets = {
  // [SizePresetKeys.Large]: {
  //   title: 'Large',
  //   width: 360,
  //   height: 780
  // },
  [SizePresetKeys.AndroidSmall]: {
    title: 'Android Small',
    width: 360,
    height: 640,
    isDefault: true
  },
  [SizePresetKeys.AndroidLarge]: {
    title: 'Android Large',
    width: 360,
    height: 800
  },
  [SizePresetKeys.iPhone14]: {
    title: 'iPhone 14',
    width: 390,
    height: 844
  },
  [SizePresetKeys.iPhone14Pro]: {
    title: 'iPhone 14 Pro',
    width: 393,
    height: 852
  },
  [SizePresetKeys.iPhone14Plus]: {
    title: 'iPhone 14 Plus',
    width: 428,
    height: 926
  },
  [SizePresetKeys.iPhone14ProMax]: {
    title: 'iPhone 14 Pro Max',
    width: 430,
    height: 932
  },
  [SizePresetKeys.iPhone13ProMax]: {
    title: 'iPhone 13 Pro Max',
    width: 428,
    height: 926
  },
  [SizePresetKeys.iPhone13and13Pro]: {
    title: 'iPhone 13 / 13 Pro',
    width: 390,
    height: 844
  },
  [SizePresetKeys.iPhone13Mini]: {
    title: 'iPhone 13 Mini',
    width: 375,
    height: 812
  },
  [SizePresetKeys.iPhoneSE]: {
    title: 'iPhone SE',
    width: 320,
    height: 568
  },
  [SizePresetKeys.iPhone8Plus]: {
    title: 'iPhone 8 Plus',
    width: 414,
    height: 736
  },
  [SizePresetKeys.iPhone8]: {
    title: 'iPhone 8',
    width: 375,
    height: 667
  }
};
