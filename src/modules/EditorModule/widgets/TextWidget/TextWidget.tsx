import React, { memo } from 'react';
import cn from 'classnames';
import { ReadOnlyWidgetControl } from '@modules';
import { TextIcon } from '../_components';
import { TextWidgetIcon } from './_components';
import { TextWidgetEditorMode } from './_components/TextWidgetEditorMode';
import { TextWidgetParamsType } from './_types';

import './TextWidget.scss';

const CLASS_NAME = 'TextWidget';

type PropsType = {
  params?: TextWidgetParamsType;
  fontFamilies?: any;
  fontSizes?: any;
  opacities?: any;
  isEditor?: boolean;
  readOnlyTitle?: string;
  isReadOnly?: boolean;
  onChange?: (params: any) => void;
};

export const TextWidget = memo(
  ({
    params,
    opacities,
    fontFamilies,
    fontSizes,
    isEditor = false,
    isReadOnly = false,
    readOnlyTitle = '',
    onChange
  }: PropsType) => {
    if (isEditor && params && onChange) {
      return (
        <TextWidgetEditorMode
          fontFamilies={fontFamilies}
          fontSizes={fontSizes}
          opacities={opacities}
          params={params}
          onChange={onChange}
        />
      );
    }

    if (isReadOnly) {
      return <ReadOnlyWidgetControl icon={TextIcon} justifyStart text={readOnlyTitle} />;
    }

    return (
      <div className={cn(CLASS_NAME)}>
        <TextWidgetIcon className={cn(`${CLASS_NAME}__icon`)} />
      </div>
    );
  }
);
