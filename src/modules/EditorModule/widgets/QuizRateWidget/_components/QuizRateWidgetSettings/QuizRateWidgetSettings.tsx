import React from 'react';
import { LinkAndActionSelect, QuizRateWidgetParamsType, SettingsBox } from '@modules';
import {
  SettingsTextarea,
  ControlGroup,
  SettingsInput,
  SettingAlignOnChangeType,
  SettingsAlign,
  WidgetPositionType,
  WidgetPositionLimitsType,
  getAlignHorizontalPosition,
  getAlignVerticalPosition,
  STORY_POSITION,
  SettingsInputText
} from '@features';
import { useTranslation } from 'react-i18next';
import { Icon, SwitchGroup } from '@components';

interface QuizRateWidgetSettingsProps {
  id: string;
  params: QuizRateWidgetParamsType;
  position: WidgetPositionType;
  onChangePosition(params: WidgetPositionType): void;
  onChange(params: QuizRateWidgetParamsType): void;
  positionLimits: WidgetPositionLimitsType;
}

export const QuizRateWidgetSettings: React.FC<QuizRateWidgetSettingsProps> = (props) => {
  const { params, position, positionLimits, onChange, onChangePosition } = props;

  const { t } = useTranslation();

  const handleChangeText = (value: string) => {
    onChange({
      ...params,
      title: value
    });
  };

  const handleChangeTitleHide = () => {
    onChange({
      ...params,
      isTitleHidden: !params.isTitleHidden
    });
  };

  const handleChangePosition = (field: string) => (value: any) => {
    if (positionLimits.keepRatio && positionLimits.ratioIndex) {
      if (field === 'width') {
        onChangePosition({
          ...position,
          width: value,
          realWidth: value,
          height: Math.round(value / positionLimits.ratioIndex),
          realHeight: Math.round(value / positionLimits.ratioIndex)
        });
      } else if (field === 'height') {
        onChangePosition({
          ...position,
          width: Math.round(value * positionLimits.ratioIndex),
          height: value,
          realHeight: value,
          realWidth: Math.round(value * positionLimits.ratioIndex)
        });
      }
    } else {
      onChangePosition({
        ...position,
        [field]: value
      });
    }
  };

  const handleAlignChange = (alignParams: SettingAlignOnChangeType) => {
    if (alignParams.horizontal) {
      onChangePosition(
        getAlignHorizontalPosition(alignParams.horizontal, position, STORY_POSITION)
      );
    } else if (alignParams.vertical) {
      onChangePosition(getAlignVerticalPosition(alignParams.vertical, position, STORY_POSITION));
    }
  };

  const handleChangeStoryId = (id: string) => {
    onChange({
      ...params,
      storyId: id
    });
  };

  const handleChangeLink = (field: string) => (value: any) => {
    onChange({
      ...params,
      storeLinks: {
        [field]: value
      }
    });
  };

  return (
    <>
      <SettingsBox.Group>
        <SettingsBox.Field>
          <SettingsAlign onChange={handleAlignChange} />
        </SettingsBox.Field>
      </SettingsBox.Group>
      <SettingsBox.Group title={t('editor.position')}>
        <SettingsBox.Field>
          <ControlGroup>
            <SettingsInput
              postfix="px"
              prefix="X"
              type="number"
              value={Math.round(position.x)}
              onChange={handleChangePosition('x')}
            />
            <SettingsInput
              postfix="px"
              prefix="Y"
              type="number"
              value={Math.round(position.y)}
              onChange={handleChangePosition('y')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <ControlGroup isLocked>
            <SettingsInput
              max={positionLimits.maxWidth}
              min={positionLimits.minWidth}
              postfix="px"
              prefix="W"
              type="number"
              value={position.width}
              onChange={handleChangePosition('width')}
            />
            <SettingsInput
              disabled
              postfix="px"
              prefix="H"
              type="number"
              value={position.realHeight}
              onChange={handleChangePosition('height')}
            />
          </ControlGroup>
        </SettingsBox.Field>
        <SettingsBox.Field separate>
          <SettingsInput
            icon={<Icon name="angle" />}
            type="text"
            value={position.rotate ? Math.round(position.rotate) : 0}
            valuePostfix="°"
            onChange={handleChangePosition('rotate')}
          />
        </SettingsBox.Field>
      </SettingsBox.Group>
      <SettingsBox.Group title={t('editor.title')}>
        <SettingsTextarea isMarginBottom value={params.title} onChange={handleChangeText} />

        <SwitchGroup
          isChecked={params.isTitleHidden}
          label={t('editor.hideTitle')}
          onToggle={handleChangeTitleHide}
        />
      </SettingsBox.Group>

      <SettingsBox.Group isGap title={t('editor.storeLinks.title')}>
        <SettingsInputText
          name="ios"
          placeholder={t('editor.storeLinks.ios')}
          value={params.storeLinks.ios}
          onChange={(fieldName, value) => handleChangeLink(fieldName)(value)}
        />
        <SettingsInputText
          name="android"
          placeholder={t('editor.storeLinks.android')}
          value={params.storeLinks.android}
          onChange={(fieldName, value) => handleChangeLink(fieldName)(value)}
        />
        <SettingsInputText
          name="web"
          placeholder={t('editor.storeLinks.web')}
          value={params.storeLinks.web}
          onChange={(fieldName, value) => handleChangeLink(fieldName)(value)}
        />
        <SettingsInputText
          name="reactNative"
          placeholder={t('editor.storeLinks.reactNative')}
          value={params.storeLinks.reactNative}
          onChange={(fieldName, value) => handleChangeLink(fieldName)(value)}
        />
      </SettingsBox.Group>

      <SettingsBox.Group title={t('editor.storyAfterAnswer')}>
        <LinkAndActionSelect isOnlyAction params={params} onChangeStoryId={handleChangeStoryId} />
      </SettingsBox.Group>
    </>
  );
};
