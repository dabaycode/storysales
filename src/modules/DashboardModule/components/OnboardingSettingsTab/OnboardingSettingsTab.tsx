import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { DeleteGroupModal } from '@features/groups/components/DeleteGroupModal/DeleteGroupModal';
import { GroupsType, fetchDeleteOnboarding, fetchUpdateOnboarding } from '@features';
import { DateTime } from 'luxon';
import { RootState, useAppDispatch } from '@store';
import { useTranslation } from 'react-i18next';
import { useGroup } from '@features/groups/hooks';
import {
  FreshButton,
  FreshInput,
  FreshDatepicker,
  FreshSwitchControl,
  FreshOutput
} from '@components/_fresh';
import { IconSaveFresh } from '@components/Icon/icons';

interface FormProps {
  name: string | null;
  startDate: number | null;
  endDate: number | null;
  isProgressHidden: boolean;
  isProhibitToClose: boolean;
  addToStories: boolean;
}

const b = block('GroupSettingsTab');

export const OnboardingSettingsTab: React.FC = () => {
  const initialFormData = {
    name: null,
    startDate: null,
    endDate: null,
    isProgressHidden: false,
    isProhibitToClose: false,
    addToStories: false
  };

  const dispatch = useAppDispatch();
  const history = useHistory();

  const [isDeleteOpen, setDeleteOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormProps>(initialFormData);
  const appState = useSelector((state: RootState) => state);
  const { groupId } = useParams<{ groupId: string }>();
  const storiesGroup = useGroup(groupId, GroupsType.ONBOARDING);
  const app = appState.appManager;
  const { t } = useTranslation();

  useEffect(() => {
    if (storiesGroup) {
      setFormData({
        name: storiesGroup.title,
        startDate: +storiesGroup.startDate || DateTime.now().toMillis(),
        endDate: +storiesGroup.endDate || null,
        isProgressHidden: storiesGroup.settings?.isProgressHidden ?? false,
        isProhibitToClose: storiesGroup.settings?.isProhibitToClose ?? false,
        addToStories: storiesGroup.settings?.addToStories ?? false
      });
    }
  }, [storiesGroup]);

  if (!storiesGroup) {
    return null;
  }

  const handleChangeName = ({ value }: { value: string }) => {
    setFormData((prevState) => ({ ...prevState, name: value }));
  };

  const handleIsProgressHidden = () => {
    setFormData((prevState) => ({ ...prevState, isProgressHidden: !prevState.isProgressHidden }));
  };

  const handleIsAvailableToClose = () => {
    setFormData((prevState) => ({
      ...prevState,
      isProhibitToClose: !prevState.isProhibitToClose
    }));
  };

  const handleAddToStories = () => {
    setFormData((prevState) => ({
      ...prevState,
      addToStories: !prevState.addToStories
    }));
  };

  const handleChangeDate = ({ value }: any, dateType: string) => {
    const time = value ? DateTime.fromSeconds(value).toMillis() : null;

    switch (dateType) {
      case 'startDate':
        setFormData((prevState) => ({ ...prevState, startDate: time }));
        break;

      case 'endDate':
        setFormData((prevState) => ({ ...prevState, endDate: time }));
        break;
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (app.current && storiesGroup) {
      dispatch(
        fetchUpdateOnboarding({
          appId: app.current as string,
          groupId: storiesGroup.id,
          active: true,
          title: formData.name,
          startTime: formData.startDate,
          endTime: formData.endDate,
          settings: {
            ...storiesGroup.settings,
            isProhibitToClose: formData.isProhibitToClose,
            isProgressHidden: formData.isProgressHidden,
            addToStories: formData.addToStories
          }
        })
      );
    }
  };

  const handleDeleteGroup = () => {
    if (app && storiesGroup) {
      dispatch(
        fetchDeleteOnboarding({
          appId: app.current as string,
          groupId: storiesGroup.id
        })
      ).then((res) => {
        setDeleteOpen(false);
        history.push(`/dashboard/${app.current}/onboarding`);
      });
    }
  };

  return (
    <>
      <form className={b()} onSubmit={handleSubmit}>
        <div className={b('formHeader')}>
          <h1 className={b('formHeaderTitle')}>{formData.name}</h1>

          <FreshButton
            disabled={!formData.name}
            leftIcon={IconSaveFresh}
            size="md"
            text={t('form.saveSettings')}
            type="submit"
          />
        </div>

        <div className={b('formColumn')}>
          <div className={b('filedSet', { noBorder: true })}>
            <div className={b('fieldGroup')}>
              <p className={b('fieldLabel')}>{t('dashboard.onboardings.groupName')}</p>

              <FreshInput
                fieldName="name"
                invalid={!formData.name}
                placeholder={t(`dashboard.onboardings.groupName`)}
                type="text"
                value={formData.name ?? undefined}
                onChange={handleChangeName}
              />
            </div>
          </div>
          <div className={b('filedSet')}>
            <div className={b('fieldGroup')}>
              <p className={b('fieldLabel')}>{t('dashboard.onboardings.identificator')}</p>

              <FreshOutput className={`${b('descGroup')}`} isCopy value={groupId} />

              <p className={b('desc')}>{t('dashboard.onboardings.identificatorDesc')}</p>
            </div>
          </div>

          <h2 className={b('subTitle')}>{t('dashboard.onboardings.displayPeriod')}</h2>

          <div className={b('filedSet', { col: 'twoEqualDesc' })}>
            <FreshDatepicker
              className={b('datepicker')}
              id="StartDatePicker"
              label={t('dashboard.groups.startDate')}
              theme="light"
              value={
                formData.startDate
                  ? DateTime.fromMillis(formData.startDate).toSeconds()
                  : DateTime.now().toSeconds()
              }
              withTime
              onChange={(date) => handleChangeDate(date, 'startDate')}
            />

            <FreshDatepicker
              canBeEmpty
              className={b('datepicker')}
              id="EndDatePicker"
              label={t('dashboard.groups.endDate')}
              theme="light"
              value={formData.endDate ? DateTime.fromMillis(formData.endDate).toSeconds() : null}
              withTime
              onChange={(date) => handleChangeDate(date, 'endDate')}
            />

            <p className={b('filedSetDesc')}>{t('dashboard.groups.dateDesc')}</p>
          </div>

          <div className={b('filedSet', { flex: 'between' })}>
            <p className={b('fieldLabel', { noMargin: true })}>
              {t('dashboard.onboardings.addToStories')}
            </p>

            <FreshSwitchControl
              className={b('switch')}
              isChecked={formData.addToStories}
              onToggle={handleAddToStories}
            />
          </div>

          <div className={b('filedSet', { flex: 'between' })}>
            <p className={b('fieldLabel', { noMargin: true })}>
              {t('dashboard.onboardings.hideProgressBar')}
            </p>

            <FreshSwitchControl
              className={b('switch')}
              isChecked={formData.isProgressHidden}
              onToggle={handleIsProgressHidden}
            />
          </div>

          <div className={b('filedSet', { flex: 'between' })}>
            <p className={b('fieldLabel', { noMargin: true })}>
              {t('dashboard.onboardings.prohibitClose')}
            </p>

            <FreshSwitchControl
              className={b('switch')}
              isChecked={formData.isProhibitToClose}
              onToggle={handleIsAvailableToClose}
            />
          </div>

          <a
            className={b('link')}
            role="button"
            tabIndex={0}
            onClick={() => setDeleteOpen(true)}
            onKeyDown={() => setDeleteOpen(true)}
          >
            {t('dashboard.onboardings.deleteGroup')}
          </a>
        </div>
      </form>

      <DeleteGroupModal
        handleDeleteGroup={handleDeleteGroup}
        image={`${process.env.REACT_APP_SITE_URL}/images/onboarding-active.svg`}
        isOnboarding
        isOpen={isDeleteOpen}
        title={formData.name as string}
        onClose={() => setDeleteOpen(false)}
      />
    </>
  );
};
