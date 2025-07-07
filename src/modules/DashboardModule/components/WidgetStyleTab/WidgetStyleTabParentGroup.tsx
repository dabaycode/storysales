import React, { useState, useEffect, useMemo } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { fetchUpdateGroup, GroupsType, GroupTypeAlias } from '@features';
import { AppGroupStyle } from '@features/appsManagerSlice/types/AppState';
import { RootState, useAppDispatch } from '@store';
import { GroupStyleSettings } from '@features/groups/types';
import { useGroup } from '@features/groups/hooks';
import { ColorPicker, BackgroundType } from '@modules/EditorModule/widgets/_components/ColorPicker';
import { SettingsInput, SettingsSlider } from '@features/stories/editorSettings/components';
import { BackgroundColorType } from '@storysdk/types';
import { IconApp, IconSaveFresh, IconSelectArrowFresh } from '@components';
import { FreshButton } from '@components/_fresh';
import { useGetCurrentGroupType } from '@hooks';
import { GroupViewContainer } from '../../pages/AppSettingsRoute/components/StyleTab/_components';

import './WidgetStyleTab.scss';

type groupViewType = AppGroupStyle | string;

interface FormProps {
  ios: groupViewType;
  android: groupViewType;
  react: groupViewType;
  web: groupViewType;
}

interface StyleSettings {
  strokeThickness: number;
  activeColor: string;
  inactiveColor: string;
  width: number;
  height: number;
}

const b = block('WidgetStyleTab');
const s = block('GroupSettingsTab');

const parentGroupViewData = [
  AppGroupStyle.CIRCLE,
  AppGroupStyle.SQUARE,
  AppGroupStyle.BIG_SQUARE,
  AppGroupStyle.RECTANGLE
];

// Выносим константы за пределы компонента для предотвращения пересоздания
const COLOR_PICKER_AVAILABLE_TYPES = [BackgroundColorType.COLOR, BackgroundColorType.GRADIENT];
const COLOR_PICKER_CLASS_NAME = block('WidgetStyleTab')('colorPicker').toString();

type PlatformType = keyof FormProps;

const initialFormData: FormProps = {
  ios: AppGroupStyle.CIRCLE,
  android: AppGroupStyle.CIRCLE,
  react: AppGroupStyle.CIRCLE,
  web: AppGroupStyle.CIRCLE
};

const initialStyleSettings: StyleSettings = {
  strokeThickness: 4,
  activeColor: '#FD19CC',
  inactiveColor: '#E9E6E9',
  width: 100,
  height: 100
};

export const WidgetStyleTabParentGroup: React.FC = () => {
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

  const storiesGroup = useGroup(parentGroupId ?? groupId ?? '', GroupsType.PARENT_GROUP);

  const app = appState.appManager;

  const [formData, setFormData] = useState<FormProps>(initialFormData);
  const [styleSettings, setStyleSettings] = useState<StyleSettings>(initialStyleSettings);
  const [isShowMockup, setIsShowMockup] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const activeColorValue = useMemo(
    (): BackgroundType => ({
      type: BackgroundColorType.COLOR,
      value: styleSettings.activeColor
    }),
    []
  );

  const inactiveColorValue = useMemo(
    (): BackgroundType => ({
      type: BackgroundColorType.COLOR,
      value: styleSettings.inactiveColor
    }),
    []
  );

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (storiesGroup && app.current) {
      const newGroupView = {
        ...formData
      };

      const currentValue = formData.web;

      Object.keys(newGroupView).forEach((key) => {
        newGroupView[key as PlatformType] = currentValue;
      });

      const groupStyleSettings: GroupStyleSettings = {
        itemStyle: {
          ios: newGroupView.ios,
          android: newGroupView.android,
          react: newGroupView.react,
          web: newGroupView.web
        },
        isShowMockup,
        strokeThickness: styleSettings.strokeThickness,
        activeColor: styleSettings.activeColor,
        inactiveColor: styleSettings.inactiveColor,
        width: styleSettings.width,
        height: styleSettings.height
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

  const handleChange = ({ fieldName, value }: any) => {
    setFormData((prevState) => ({ ...prevState, [fieldName]: value }));
  };

  const handleStyleChange = (field: keyof StyleSettings, value: any) => {
    setStyleSettings((prevState) => ({ ...prevState, [field]: value }));
  };

  const backgroundTypeToString = (bg: BackgroundType): string => {
    if (bg.type === BackgroundColorType.COLOR) {
      return bg.value as string;
    }
    return '#E41ABA'; // fallback color
  };

  const handleColorChange = (
    field: 'activeColor' | 'inactiveColor',
    value: BackgroundType | any
  ) => {
    const colorString = backgroundTypeToString(value as BackgroundType);
    handleStyleChange(field, colorString);
  };

  useEffect(() => {
    if (storiesGroup) {
      const savedStyle = storiesGroup.settings?.style;

      if (savedStyle) {
        setFormData({
          ios: savedStyle.itemStyle?.ios || AppGroupStyle.CIRCLE,
          android: savedStyle.itemStyle?.android || AppGroupStyle.CIRCLE,
          react: savedStyle.itemStyle?.react || AppGroupStyle.CIRCLE,
          web: savedStyle.itemStyle?.web || AppGroupStyle.CIRCLE
        });
        setIsShowMockup(savedStyle.isShowMockup || false);
        setStyleSettings({
          strokeThickness: savedStyle.strokeThickness || 4,
          activeColor: savedStyle.activeColor || '#E41ABA',
          inactiveColor: savedStyle.inactiveColor || '#E9E6E9',
          width: savedStyle.width || 100,
          height: savedStyle.height || 100
        });
      } else {
        setFormData(initialFormData);
        setIsShowMockup(false);
        setStyleSettings(initialStyleSettings);
      }
    }
  }, [storiesGroup]);

  if (!storiesGroup || currentGroupType !== GroupsType.PARENT_GROUP) {
    return null;
  }

  return (
    <>
      <div className={s('formHeader')}>
        <h1 className={s('formHeaderTitle')}>{t('dashboard.widgets.styles.title')}</h1>

        <FreshButton
          leftIcon={<IconSaveFresh />}
          size="md"
          text={t('form.saveSettings')}
          type="button"
          onClick={handleSubmit}
        />
      </div>

      <div className={b('mainContainer')}>
        <div className={b('leftPanel')}>
          <div className={b('styleSection')}>
            <div className={b('groupViewContainer')}>
              {parentGroupViewData.map((item: string, index) => (
                <GroupViewContainer
                  handleSelect={() => handleChange({ fieldName: 'web', value: item })}
                  // @ts-ignore
                  isActive={formData.web === item}
                  key={`group-view-${item}-${index}`}
                  type={item}
                />
              ))}
            </div>

            <div className={b('settingsContainer')}>
              <div className={b('settingsItem')}>
                <h3 className={b('settingsItemTitle')}>
                  {t('dashboard.widgets.styles.changeSize')}
                </h3>
                <div className={b('sizeInputs')}>
                  <SettingsInput
                    className={b('sizeInput').toString()}
                    inputClassName={b('sizeInputInner').toString()}
                    light
                    postfix="px"
                    prefix="W"
                    type="number"
                    value={styleSettings.width}
                    onChange={(value) => handleStyleChange('width', value)}
                  />
                  <SettingsInput
                    className={b('sizeInput').toString()}
                    inputClassName={b('sizeInputInner').toString()}
                    light
                    postfix="px"
                    prefix="H"
                    type="number"
                    value={styleSettings.height}
                    onChange={(value) => handleStyleChange('height', value)}
                  />
                </div>
              </div>

              <div className={b('settingsItem')}>
                <h3 className={b('settingsItemTitle')}>
                  {t('dashboard.widgets.styles.strokeThickness')}
                </h3>

                <div className={b('sliderContainer')}>
                  <SettingsSlider
                    className={b('slider').toString()}
                    title=""
                    value={styleSettings.strokeThickness}
                    valuePostfix="px"
                    onChange={(value) => handleStyleChange('strokeThickness', value)}
                  />
                </div>
              </div>

              <div className={b('settingsItem')}>
                <h3 className={b('settingsItemTitle')}>
                  {t('dashboard.widgets.styles.activeColor')}
                </h3>
                <div className={b('colorField')}>
                  <div className={b('colorInput')}>
                    <ColorPicker
                      availableTypes={COLOR_PICKER_AVAILABLE_TYPES}
                      className={COLOR_PICKER_CLASS_NAME}
                      light
                      position="dashboard"
                      value={activeColorValue}
                      onChange={(value) => handleColorChange('activeColor', value)}
                    />
                  </div>
                </div>
              </div>

              <div className={b('settingsItem')}>
                <h3 className={b('settingsItemTitle')}>
                  {t('dashboard.widgets.styles.inactiveColor')}
                </h3>
                <div className={b('colorField')}>
                  <div className={b('colorInput')}>
                    <ColorPicker
                      availableTypes={COLOR_PICKER_AVAILABLE_TYPES}
                      className={COLOR_PICKER_CLASS_NAME}
                      light
                      position="dashboard"
                      value={inactiveColorValue}
                      onChange={(value) => handleColorChange('inactiveColor', value)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={b('rightPanel')}>
          <div className={b('previewContainer')}>
            <div className={b('previewHeader')}>
              <IconApp />
              <h3 className={b('previewTitle')}>{appState.appManager.current?.title}</h3>
              <IconSelectArrowFresh className={b('selectBtnArrow').toString()} />
            </div>

            <div className={b('previewGroups')}>
              <GroupViewContainer
                className={b('groupPreview').toString()}
                handleSelect={() => { }}
                items={[
                  {
                    image: '/images/group1.jpg',
                    title: 'New York'
                  },
                  {
                    image: '/images/group2.jpg',
                    title: 'Paris '
                  },
                  {
                    image: '/images/group3.jpg',
                    title: 'Alpine'
                  }
                ]}
                type={formData.web}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
