import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { fetchUpdateGroup, GroupsType, GroupTypeAlias } from '@features';
import { RootState, useAppDispatch } from '@store';
import { GroupStyleSettings } from '@features/groups/types';
import { useGroup } from '@features/groups/hooks';
import { SettingsInput } from '@features/stories/editorSettings/components';
import { IconSaveFresh, Icon, IconThickness } from '@components';
import {
  FreshButton,
  FreshSwitchControl,
  FreshDrop,
  FreshDropInput,
  FreshInput
} from '@components/_fresh';
import { useGetCurrentGroupType } from '@hooks';
import { MockupViewContainer } from '../../pages/AppSettingsRoute/components/StyleTab/_components';

import './WidgetStyleTab.scss';

interface WidgetSettings {
  showTitle: boolean;
  title: string;
  position: string;
  size: string;
  showPlayButton: boolean;
  autoplay: boolean;
  allowDragDrop: boolean;
  radius: number;
  border: number;
}

const b = block('WidgetStyleTab');
const s = block('GroupSettingsTab');

const positionOptionsKeys = [
  { value: 'left-top', labelKey: 'editor.widgets.positions.leftTop' },
  { value: 'left-bottom', labelKey: 'editor.widgets.positions.leftBottom' },
  { value: 'right-top', labelKey: 'editor.widgets.positions.rightTop' },
  { value: 'right-bottom', labelKey: 'editor.widgets.positions.rightBottom' }
];

const sizeOptionsKeys = [
  { value: 'small', labelKey: 'editor.widgets.sizes.small' },
  { value: 'medium', labelKey: 'editor.widgets.sizes.medium' },
  { value: 'large', labelKey: 'editor.widgets.sizes.large' }
];

const initialWidgetSettings: WidgetSettings = {
  showTitle: false,
  title: '',
  position: 'left-bottom',
  size: 'small',
  showPlayButton: false,
  autoplay: false,
  allowDragDrop: false,
  radius: 16,
  border: 0
};

export const WidgetStyleTabPreviewWidget: React.FC = () => {
  const { groupId, groupType, parentGroupId } = useParams<{
    appId: string;
    groupId?: string;
    groupType: GroupTypeAlias;
    parentGroupId: string;
  }>();

  const appState = useSelector((state: RootState) => state);

  const currentGroupType = useGetCurrentGroupType({
    groupType,
    groupId,
    parentGroupId
  });

  const storiesGroup = useGroup(parentGroupId ?? groupId ?? '', GroupsType.PREVIEW_WIDGET);

  const app = appState.appManager;

  const [widgetSettings, setWidgetSettings] = useState<WidgetSettings>(initialWidgetSettings);
  const [isShowMockup, setIsShowMockup] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (storiesGroup && app.current) {
      const groupStyleSettings: GroupStyleSettings = {
        isShowMockup,
        showTitle: widgetSettings.showTitle,
        title: widgetSettings.title,
        position: widgetSettings.position,
        size: widgetSettings.size,
        showPlayButton: widgetSettings.showPlayButton,
        autoplay: widgetSettings.autoplay,
        allowDragDrop: widgetSettings.allowDragDrop,
        radius: widgetSettings.radius,
        border: widgetSettings.border
      };

      dispatch(
        fetchUpdateGroup({
          appId: app.current.id,
          groupId: storiesGroup.id,
          noNotification: true,
          style: groupStyleSettings
        } as any)
      );
    }
  };

  const handleWidgetSettingChange = ({ fieldName, value }: any) => {
    setWidgetSettings((prevState) => ({ ...prevState, [fieldName]: value }));
  };

  const getPositionLabel = (value: string) => {
    const option = positionOptionsKeys.find((opt) => opt.value === value);
    return option ? t(option.labelKey) : value;
  };

  const getSizeLabel = (value: string) => {
    const option = sizeOptionsKeys.find((opt) => opt.value === value);
    return option ? t(option.labelKey) : value;
  };

  useEffect(() => {
    if (storiesGroup) {
      const savedStyle = storiesGroup.settings?.style;

      if (savedStyle) {
        setIsShowMockup(savedStyle.isShowMockup || false);

        setWidgetSettings({
          showTitle: savedStyle.showTitle ?? true,
          title: savedStyle.title || '',
          position: savedStyle.position || 'left-bottom',
          size: savedStyle.size || 'small',
          showPlayButton: savedStyle.showPlayButton ?? false,
          autoplay: savedStyle.autoplay ?? false,
          allowDragDrop: savedStyle.allowDragDrop ?? false,
          radius: savedStyle.radius ?? 16,
          border: savedStyle.border ?? 0
        });
      } else {
        setWidgetSettings(initialWidgetSettings);
        setIsShowMockup(false);
      }
    }
  }, [storiesGroup]);

  if (!storiesGroup || currentGroupType !== GroupsType.PREVIEW_WIDGET) {
    return null;
  }

  return (
    <>
      <div className={s('formHeader')}>
        <h1 className={s('formHeaderTitle')}>{t('dashboard.widgets.styles.design')}</h1>

        <FreshButton
          leftIcon={<IconSaveFresh />}
          size="md"
          text={t('form.saveSettings')}
          type="button"
          onClick={handleSubmit}
        />
      </div>

      <div className={b('mainPreviewContainer')}>
        <div className={b('leftContainer')}>
          {/* Title Settings */}
          <div className={`${s('filedSet', { flex: 'between' })} ${b('filedSet')}`}>
            <p className={s('fieldLabel', { noMargin: true })}>{t('editor.widgets.showTitle')}</p>
            <FreshSwitchControl
              className={b('switch')}
              isChecked={widgetSettings.showTitle}
              size="sm"
              onToggle={() =>
                handleWidgetSettingChange({
                  fieldName: 'showTitle',
                  value: !widgetSettings.showTitle
                })
              }
            />
          </div>

          {widgetSettings.showTitle && (
            <div className={`${s('filedSet', { flex: 'between' })} ${b('filedSet')}`}>
              <FreshInput
                fieldName="title"
                placeholder={t('dashboard.widgets.titlePlaceholder')}
                type="text"
                value={widgetSettings.title}
                onChange={handleWidgetSettingChange}
              />
            </div>
          )}

          {/* Position Settings */}
          <div className={`${s('filedSet', { flex: 'column' })} ${b('filedSet')}`}>
            <p className={s('fieldLabel')}>{t('editor.widgets.position')}</p>
            <FreshDrop
              className={b('dropDownControl')}
              control={<FreshDropInput value={getPositionLabel(widgetSettings.position)} />}
            >
              <div className={b('dropdownMenu')}>
                {positionOptionsKeys.map((option) => (
                  <div
                    className={b('dropdownItem', {
                      active: widgetSettings.position === option.value
                    })}
                    key={option.value}
                    onClick={() =>
                      handleWidgetSettingChange({
                        fieldName: 'position',
                        value: option.value
                      })
                    }
                  >
                    {t(option.labelKey)}
                  </div>
                ))}
              </div>
            </FreshDrop>
          </div>

          {/* Size Settings */}
          <div className={`${s('filedSet', { flex: 'column' })} ${b('filedSet')}`}>
            <p className={s('fieldLabel')}>{t('editor.widgets.size')}</p>
            <FreshDrop
              className={b('dropDownControl')}
              control={<FreshDropInput value={getSizeLabel(widgetSettings.size)} />}
            >
              <div className={b('dropdownMenu')}>
                {sizeOptionsKeys.map((option) => (
                  <div
                    className={b('dropdownItem', { active: widgetSettings.size === option.value })}
                    key={option.value}
                    onClick={() =>
                      handleWidgetSettingChange({
                        fieldName: 'size',
                        value: option.value
                      })
                    }
                  >
                    {t(option.labelKey)}
                  </div>
                ))}
              </div>
            </FreshDrop>
          </div>

          {/* Add play button */}
          <div className={`${s('filedSet', { flex: 'between' })} ${b('filedSet')}`}>
            <p className={s('fieldLabel', { noMargin: true })}>
              {t('editor.widgets.addPlayButton')}
            </p>
            <FreshSwitchControl
              className={b('switch')}
              isChecked={widgetSettings.showPlayButton}
              onToggle={() =>
                handleWidgetSettingChange({
                  fieldName: 'showPlayButton',
                  value: !widgetSettings.showPlayButton
                })
              }
            />
          </div>

          {/* Autoplay */}
          <div className={`${s('filedSet', { flex: 'between' })} ${b('filedSet')}`}>
            <p className={s('fieldLabel', { noMargin: true })}>{t('editor.widgets.autoplay')}</p>
            <FreshSwitchControl
              className={b('switch')}
              isChecked={widgetSettings.autoplay}
              onToggle={() =>
                handleWidgetSettingChange({
                  fieldName: 'autoplay',
                  value: !widgetSettings.autoplay
                })
              }
            />
          </div>

          {/* Allow drag and drop widget */}
          <div className={`${s('filedSet', { flex: 'between' })} ${b('filedSet')}`}>
            <p className={s('fieldLabel', { noMargin: true })}>
              {t('editor.widgets.allowDragDrop')}
            </p>
            <FreshSwitchControl
              className={b('switch')}
              isChecked={widgetSettings.allowDragDrop}
              onToggle={() =>
                handleWidgetSettingChange({
                  fieldName: 'allowDragDrop',
                  value: !widgetSettings.allowDragDrop
                })
              }
            />
          </div>

          {/* Radius */}
          <div className={`${s('filedSet', { flex: 'column' })} ${b('filedSet')}`}>
            <p className={s('fieldLabel')}>{t('editor.widgets.radius')}</p>
            <SettingsInput
              className={b('settingsInput')}
              icon={<Icon name="border-radius" />}
              postfix="px"
              type="number"
              value={widgetSettings.radius}
              onChange={(value) => handleWidgetSettingChange({ fieldName: 'radius', value })}
            />
          </div>

          {/* Border */}
          <div className={`${s('filedSet', { flex: 'column' })} ${b('filedSet')}`}>
            <p className={s('fieldLabel')}>{t('editor.widgets.border')}</p>
            <SettingsInput
              className={b('settingsInput')}
              icon={<IconThickness />}
              postfix="px"
              type="number"
              value={widgetSettings.border}
              onChange={(value) => handleWidgetSettingChange({ fieldName: 'border', value })}
            />
          </div>

          <p className={s('subTitle')}>{t('dashboard.widgets.styles.previewSettings')}</p>
          <div className={s('filedSet', { noBorder: true })} style={{ marginBottom: 0 }}>
            <div className={s('fieldGroup')}>
              <div className={b('groupViewContainer', { mockup: true })}>
                <MockupViewContainer
                  handleSelect={() => setIsShowMockup(false)}
                  isActive={!isShowMockup}
                  isShowMockup={false}
                />
                <MockupViewContainer
                  handleSelect={() => setIsShowMockup(true)}
                  isActive={isShowMockup}
                  isShowMockup
                />
              </div>
              <p className={b('note')}>{t('dashboard.widgets.styles.mockupDesc')}</p>
            </div>
          </div>
        </div>

        <div className={b('rightContainer')}>
          <div className={b('previewPopContainer')}>
            <img
              alt="preview"
              className={b('previewPopImage', { position: widgetSettings.position })}
              src="/images/preview-widget-small-1.png"
            />
          </div>
        </div>
      </div>
    </>
  );
};
