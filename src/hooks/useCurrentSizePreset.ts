import { SIZE_PRESETS, SizePresetKeys } from '@features';
import { useMemo } from 'react';

export const useCurrentSizePreset = (currentGroup: any) => {
  const defaultPreset = useMemo(
    () =>
      Object.values(SIZE_PRESETS).find((preset) => preset.isDefault) ?? {
        title: SizePresetKeys.IphoneSmall,
        width: 360,
        height: 640
      },
    []
  );

  const currentSizePreset = useMemo(() => {
    if (!currentGroup?.settings?.sizePreset) {
      return defaultPreset;
    }

    return SIZE_PRESETS[currentGroup.settings.sizePreset];
  }, [currentGroup?.settings?.sizePreset, defaultPreset]);

  return currentSizePreset;
};
