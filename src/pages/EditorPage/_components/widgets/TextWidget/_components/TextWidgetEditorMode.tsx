import React, { memo, useMemo } from 'react';
import { Drop } from '@custom';
import { TextWidgetParamsType } from '../_types';
import { TextWidgetControl } from './TextWidgetControl';
import { TextWidgetDropdown } from './TextWidgetDropdown';

// const CLASS_NAME = 'TextWidgetEditorMode';

type PropsType = {
  params: TextWidgetParamsType;
  fontFamilies: any;
  fontSizes: any;
  opacities: any;
  onChange: (params: any) => void;
};

export const TextWidgetEditorMode = memo(
  ({ fontFamilies, opacities, fontSizes, params, onChange }: PropsType) => {
    const control = useMemo(() => <TextWidgetControl params={params} />, [params]);

    const dropdown = useMemo(
      () => (
        <TextWidgetDropdown
          fontFamilies={fontFamilies}
          fontSizes={fontSizes}
          opacities={opacities}
          params={params}
          onChange={onChange}
        />
      ),
      [fontFamilies, opacities, fontSizes, params, onChange]
    );

    return <Drop control={control} dropdown={dropdown} />;
  }
);
