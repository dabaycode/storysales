import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { fetchUpdateGroup, GroupsType, GroupTypeAlias } from '@features';
import { CarouselWidgetStyle } from '@features/appsManagerSlice/types/AppState';
import { RootState, useAppDispatch } from '@store';
import { GroupStyleSettings } from '@features/groups/types';
import { useGroup } from '@features/groups/hooks';
import { IconSaveFresh, FilterControlGroup } from '@components';
import { FreshButton, FreshSwitchControl } from '@components/_fresh';
import { useGetCurrentGroupType } from '@hooks';
import { MockupViewContainer } from '../../pages/AppSettingsRoute/components/StyleTab/_components';
import { CarouselViewContainer } from './_components';

import './WidgetStyleTab.scss';

type carouselViewType = CarouselWidgetStyle;

interface FormProps {
  ios: carouselViewType;
  android: carouselViewType;
  react: carouselViewType;
  web: carouselViewType;
}

const b = block('WidgetStyleTab');
const s = block('GroupSettingsTab');

const carouselViewData = [CarouselWidgetStyle.TITLE_TOP, CarouselWidgetStyle.TITLE_BOTTOM];

type PlatformType = keyof FormProps;

const initialFormData: FormProps = {
  ios: CarouselWidgetStyle.TITLE_TOP,
  android: CarouselWidgetStyle.TITLE_TOP,
  react: CarouselWidgetStyle.TITLE_TOP,
  web: CarouselWidgetStyle.TITLE_TOP
};

export const WidgetStyleTabCarousel: React.FC = () => {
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

  const storiesGroup = useGroup(parentGroupId ?? groupId ?? '', GroupsType.CAROUSEL);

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
        titlePosition: {
          ios: newGroupView.ios,
          android: newGroupView.android,
          react: newGroupView.react,
          web: newGroupView.web
        },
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
          ios:
            (savedStyle.titlePosition?.ios as CarouselWidgetStyle) || CarouselWidgetStyle.TITLE_TOP,
          android:
            (savedStyle.titlePosition?.android as CarouselWidgetStyle) ||
            CarouselWidgetStyle.TITLE_TOP,
          react:
            (savedStyle.titlePosition?.react as CarouselWidgetStyle) ||
            CarouselWidgetStyle.TITLE_TOP,
          web:
            (savedStyle.titlePosition?.web as CarouselWidgetStyle) || CarouselWidgetStyle.TITLE_TOP
        });
        setIsShowMockup(savedStyle.isShowMockup || false);
      } else {
        setFormData(initialFormData);
        setIsShowMockup(false);
      }
    }
  }, [storiesGroup]);

  if (!storiesGroup || currentGroupType !== GroupsType.CAROUSEL) {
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
        <div className={b('carouselViewContainer')}>
          {carouselViewData.map((item: CarouselWidgetStyle, index) => (
            <CarouselViewContainer
              handleSelect={() => handleChange({ fieldName: subTab, value: item })}
              isActive={formData[subTab] === item}
              key={`carousel-view-${item}-${index}`}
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
            </div>
          </div>
        </div>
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
    </>
  );
};
