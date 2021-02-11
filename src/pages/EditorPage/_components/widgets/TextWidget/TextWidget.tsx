import React, { memo, useMemo } from 'react';
import cn from 'classnames';
import { Drop } from '../_components/Drop';
import { TextWidgetControl, TextWidgetIcon } from './_components';
import { TextWidgetDropdown } from './_components/TextWidgetDropdown/TextWidgetDropdown';
import './TextWidget.scss';
import 'assets/scss/app.scss';

const CLASS_NAME = 'TextWidget';

type PropsType = {
  params: any;
  fontFamilies: any;
  fontSizes: any;
  isEditor?: boolean;
  onChange: (params: any) => void;
};

const TextWidgetEditorMode = memo(({ fontFamilies, fontSizes, params, onChange }: any) => {
  const control = useMemo(() => <TextWidgetControl params={params} />, [params]);

  const dropdown = useMemo(
    () => (
      <TextWidgetDropdown
        fontFamilies={fontFamilies}
        fontSizes={fontSizes}
        params={params}
        onChange={onChange}
      />
    ),
    [fontFamilies, fontSizes, params, onChange]
  );

  return <Drop control={control} dropdown={dropdown} />;
});

export const TextWidget = memo(
  ({ params, fontFamilies, fontSizes, isEditor = false, onChange }: PropsType) => {
    if (isEditor) {
      return (
        <TextWidgetEditorMode
          fontFamilies={fontFamilies}
          fontSizes={fontSizes}
          params={params}
          onChange={onChange}
        />
      );
    }

    return (
      <div className={cn(CLASS_NAME)}>
        <TextWidgetIcon className={cn(`${CLASS_NAME}__icon`)} />
      </div>
    );
  }
);
