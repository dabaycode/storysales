import {
  GroupsType,
  SIZE_PRESETS,
  STORY_HEIGHT,
  STORY_WIDTH,
  SizePresetKeys,
  StoriesGroup,
  Templates
} from '@features';
import { useMemo } from 'react';

export const useCurrentSizePreset = (currentGroup?: StoriesGroup) => {
  const defaultPreset = useMemo(
    () =>
      Object.values(SIZE_PRESETS).find((preset) => preset.isDefault) ?? {
        title: SizePresetKeys.IphoneSmall,
        width: STORY_WIDTH,
        height: STORY_HEIGHT
      },
    []
  );

  const currentSizePreset = useMemo(() => {
    if (
      currentGroup?.type === GroupsType.ONBOARDING ||
      (currentGroup?.type === GroupsType.TEMPLATE &&
        currentGroup?.category === Templates.Category.ONBOARDING)
    ) {
      return SIZE_PRESETS[SizePresetKeys.IphoneLarge];
    }

    if (!currentGroup?.settings?.sizePreset) {
      return defaultPreset;
    }

    return SIZE_PRESETS[currentGroup?.settings.sizePreset];
  }, [
    currentGroup?.category,
    currentGroup?.settings?.sizePreset,
    currentGroup?.type,
    defaultPreset
  ]);

  return currentSizePreset;
};
