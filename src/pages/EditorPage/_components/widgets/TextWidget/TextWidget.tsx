import React, { memo } from 'react';
import cn from 'classnames';
import { TextWidgetIcon } from './_components';
import './TextWidget.scss';
// import 'assets/scss/app.scss';
import { TextWidgetEditorMode } from './_components/TextWidgetEditorMode';
import { ReadOnlyWidgetControl } from '@pages';

const CLASS_NAME = 'TextWidget';

type PropsType = {
  params: any;
  fontFamilies: any;
  fontSizes: any;
  opacities: any;
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange: (params: any) => void;
};

export const TextWidget = memo(
  ({
    params,
    opacities,
    fontFamilies,
    fontSizes,
    isEditor = false,
    isReadOnly = false,
    onChange
  }: PropsType) => {
    if (isEditor) {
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
      return <ReadOnlyWidgetControl icon={TextWidgetIcon} iconType="swipe-up" text={params.text} />;
    }

    return (
      <div className={cn(CLASS_NAME)}>
        <TextWidgetIcon className={cn(`${CLASS_NAME}__icon`)} />
      </div>
    );
  }
);
