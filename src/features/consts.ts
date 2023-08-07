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
// export const STORY_WIDTH = 1080;
// export const STORY_HEIGHT = 1920;
// export const STORY_HEIGHT_LARGE = 2338;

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

export const COPY_WIDGET_DEVIATION = 50;
export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const MOCK_STORY_STYLE = {
  width: 234,
  height: 416,
  borderRadius: 12
};
