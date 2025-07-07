import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { fetchUpdateGroup, GroupsType, GroupTypeAlias } from '@features';
import { AppGroupStyle } from '@features/appsManagerSlice/types/AppState';
import { RootState, useAppDispatch } from '@store';
import { GroupStyleSettings } from '@features/groups/types';
import { useGroup } from '@features/groups/hooks';
import { IconSaveFresh, FilterControlGroup } from '@components';
import { FreshButton, FreshSwitchControl } from '@components/_fresh';
import { useGetCurrentGroupType } from '@hooks';
import {
  GroupViewContainer,
  MockupViewContainer
} from '../../pages/AppSettingsRoute/components/StyleTab/_components';

import './WidgetStyleTab.scss';

type groupViewType = AppGroupStyle | string;

interface FormProps {
  ios: groupViewType;
  android: groupViewType;
  react: groupViewType;
  web: groupViewType;
}

const b = block('WidgetStyleTab');
const s = block('GroupSettingsTab');

const groupViewData = [
  AppGroupStyle.CIRCLE,
  AppGroupStyle.SQUARE,
  AppGroupStyle.BIG_SQUARE,
  AppGroupStyle.RECTANGLE
];

type PlatformType = keyof FormProps;

const initialFormData: FormProps = {
  ios: AppGroupStyle.CIRCLE,
  android: AppGroupStyle.CIRCLE,
  react: AppGroupStyle.CIRCLE,
  web: AppGroupStyle.CIRCLE
};

export const WidgetStyleTab: React.FC = () => {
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

  const storiesGroup = useGroup(
    parentGroupId ?? groupId ?? '',
    currentGroupType || GroupsType.PARENT_GROUP
  );

  const app = appState.appManager;

  const [isApplyForAll, setIsApplyForAll] = useState<boolean>(true);
  const [formData, setFormData] = useState<FormProps>(initialFormData);
  const [isShowMockup, setIsShowMockup] = useState<boolean>(false);

  const [subTab, setSubTab] = useState<PlatformType>('web');

  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (storiesGroup && app.current) {
      const newGroupView = {
        ...formData
      };

      if (isApplyForAll) {
        const currentValue = formData[subTab];

        Object.keys(newGroupView).forEach((key) => {
          newGroupView[key as PlatformType] = currentValue;
        });
      }

      const styleSettings: GroupStyleSettings = {
        ...newGroupView,
        isShowMockup
      };

      dispatch(
        fetchUpdateGroup({
          appId: app.current.id,
          groupId: storiesGroup.id,
          noNotification: true,
          style: styleSettings
        } as any)
      );
    }
  };

  const handleChange = ({ fieldName, value }: any) => {
    setFormData((prevState) => ({ ...prevState, [fieldName]: value }));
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
      } else {
        setFormData(initialFormData);
        setIsShowMockup(false);
      }
    }
  }, [storiesGroup]);

  if (!storiesGroup) {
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

      <FilterControlGroup
        className={b('subtabs')}
        current={subTab}
        items={
          [
            {
              id: 'web',
              title: 'Web SDK'
            },
            {
              id: 'ios',
              title: 'iOS SDK'
            },
            {
              id: 'android',
              title: 'Android SDK'
            },
            {
              id: 'react',
              title: 'React Native SDK'
            }
          ] as {
            id: PlatformType;
            title: string;
          }[]
        }
        onChange={(id: PlatformType) => setSubTab(id)}
      />

      <div className={s('fieldGroup')}>
        <div className={b('groupViewContainer')}>
          {groupViewData.map((item: string, index) => (
            <GroupViewContainer
              handleSelect={() => handleChange({ fieldName: subTab, value: item })}
              // @ts-ignore
              isActive={formData[subTab] === item}
              key={`group-view-${item}-${index}`}
              type={item}
            />
          ))}
        </div>
        <div className={s('formColumn')}>
          <div className={s('filedSet')}>
            <div className={s('fieldGroup')}>
              <div className={b('fieldFlex')}>
                <p className={s('fieldLabel', { noMargin: true })}>
                  {t('dashboard.groups.applyForAllSdk')}
                </p>

                <FreshSwitchControl
                  className={b('switch')}
                  isChecked={isApplyForAll}
                  onToggle={() => setIsApplyForAll(!isApplyForAll)}
                />
              </div>
              <p className={b('note')}>{t('editor.widgets.styles.desc')}</p>
            </div>
          </div>
        </div>
      </div>

      <p className={s('subTitle')}>{t('editor.widgets.styles.previewSettings')}</p>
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
          <p className={b('note')}>{t('editor.widgets.styles.mockupDesc')}</p>
        </div>
      </div>
    </>
  );
};
