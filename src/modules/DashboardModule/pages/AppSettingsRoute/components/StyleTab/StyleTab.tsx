import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { IconSaveFresh, FilterControlGroup } from '@components';
import { FreshButton } from '@components/fresh';
import { RootState, useAppDispatch } from '../../../../../../store';
import { fetchUpdateApp } from '../../../../../../features/appsManagerSlice/appsManagerSlice';
import { GroupViewContainer } from './_components';

import './StyleTab.scss';

type groupViewType = 'circle' | 'square' | 'bigSquare' | 'rectangle' | string;
type platformType = 'ios' | 'android' | 'react' | 'web';

interface FormProps {
  ios: groupViewType;
  android: groupViewType;
  react: groupViewType;
  web: groupViewType;
}

const b = block('StyleTab');
const s = block('SettingsTab');

const groupViewData = ['circle', 'square', 'bigSquare', 'rectangle'];

export const StyleTab = () => {
  const initialFormData = {
    ios: 'circle',
    android: 'circle',
    react: 'circle',
    web: 'circle'
  };

  const appState = useSelector((state: RootState) => state);
  const app = appState.appManager;

  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (app) {
      dispatch(
        fetchUpdateApp({
          id: app.current as string,
          settings: {
            ...app.settings,
            groupView: formData
          }
        })
      );
    }
  };

  const handleChange = ({ fieldName, value }: any) => {
    setFormData((prevState) => ({ ...prevState, [fieldName]: value }));
  };

  const [formData, setFormData] = useState<FormProps>(initialFormData);
  const [subTab, setSubTab] = useState<platformType | string>('ios');

  useEffect(() => {
    // @ts-ignore
    setFormData((prevState) => ({ ...prevState, ...app.settings?.groupView }));
  }, [app]);

  return (
    <>
      <div className={s('formHeader')}>
        <h1 className={s('formHeaderTitle')}>{t('dashboard.apps.styles.title')}</h1>

        <FreshButton
          leftIcon={IconSaveFresh}
          size="md"
          text={t('form.saveSettings')}
          type="button"
          onClick={handleSubmit}
        />
      </div>

      <FilterControlGroup
        className={b('subtabs')}
        current={subTab}
        items={[
          {
            id: 'ios',
            title: 'iOS'
          },
          {
            id: 'android',
            title: 'Android'
          },
          // {
          //   id: 'react',
          //   title: 'React Native SDK'
          // },
          {
            id: 'web',
            title: 'Web'
          }
        ]}
        onChange={setSubTab}
      />

      <div className={s('filedSet', { noBorder: true })} style={{ marginBottom: 0 }}>
        <div className={s('fieldGroup')}>
          <div className={b('groupViewContainer')}>
            {groupViewData.map((item: string) => (
              <GroupViewContainer
                handleSelect={() => handleChange({ fieldName: subTab, value: item })}
                // @ts-ignore
                isActive={formData[subTab] === item}
                type={item}
              />
            ))}
          </div>
        </div>
      </div>

      <p className={b('note')}>{t('dashboard.apps.styles.desc')}</p>
    </>
  );
};
