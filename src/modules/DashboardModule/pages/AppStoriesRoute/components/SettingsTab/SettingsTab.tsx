import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import './SettingsTab.scss';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { CropGroupImageModal } from '@features/groupsListFeature/containers/CropGroupImageModal/CropGroupImageModal';
import { DeleteGroupModal } from '@features/groupsListFeature/containers/DeleteGroupModal/DeleteGroupModal';
import { CropProps } from '@features/storiesGroupFeature/types';
import { DateTime } from 'luxon';
import { fetchUpdateGroup, fetchDeleteGroup } from '@features/groupsListFeature/groupsListSlice';
import { RootState, useAppDispatch } from '@store';
import { useTranslation } from 'react-i18next';
import {
  FreshButton,
  FreshDropArea,
  FreshInput,
  FreshDatepicker,
  FreshSwitchControl
} from '@components/fresh';
import { IconSaveFresh } from '@components/Icon/icons';

interface FormProps {
  name: string | null;
  startDate: number | null;
  endDate: number | null;
  isActive: boolean;
  image: string | null;
}

const b = block('SettingsTab');

export const SettingsTab: React.FunctionComponent = () => {
  const initialCroppedState = {
    dataUrl: null,
    blob: null
  };

  const initialFormData = {
    name: null,
    startDate: null,
    endDate: null,
    isActive: false,
    image: null
  };

  const dispatch = useAppDispatch();
  const history = useHistory();

  const [isCropOpen, setCropOpen] = useState<boolean>(false);
  const [isDeleteOpen, setDeleteOpen] = useState<boolean>(false);
  const [originalImage, setOriginalImage] = useState<string | ArrayBuffer | null>(null);
  const [croppedImage, setCroppedImage] = useState<CropProps>(initialCroppedState);
  const [formData, setFormData] = useState<FormProps>(initialFormData);

  const imageFiles = React.useRef<File[] | null>(null);

  const appState = useSelector((state: RootState) => state);
  const storiesGroup = appState.storiesGroup.data;
  const app = appState.appManager;

  const { t } = useTranslation();

  useEffect(() => {
    if (storiesGroup) {
      setCroppedImage({
        dataUrl: null,
        blob: null
      });
      setFormData({
        image: storiesGroup.image,
        name: storiesGroup.title,
        startDate: +storiesGroup.startDate || DateTime.now().toMillis(),
        endDate: +storiesGroup.endDate || null,
        isActive: storiesGroup.active
      });
    }
  }, [storiesGroup]);

  if (!appState.storiesGroup.data) {
    return null;
  }

  const onCrop = (params: CropProps) => {
    setCroppedImage({
      dataUrl: params.dataUrl,
      blob: params.blob
    });
    setCropOpen(false);
  };

  const handleChangeName = ({ value }: { value: string }) => {
    setFormData((prevState) => ({ ...prevState, name: value }));
  };

  const handleFileChange = (files: File[]) => {
    imageFiles.current = files;

    const reader = new FileReader();

    reader.readAsDataURL(files[0]);

    reader.onload = () => {
      setOriginalImage(reader.result);
      setCropOpen(true);
    };
  };

  const handleActiveToggle = () => {
    setFormData((prevState) => ({ ...prevState, isActive: !prevState.isActive }));
  };

  const handleChangeDate = ({ value }: any, type: string) => {
    const time = value ? DateTime.fromSeconds(value).toMillis() : null;

    switch (type) {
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

    if (app && storiesGroup) {
      dispatch(
        fetchUpdateGroup({
          appId: app.current as string,
          groupId: storiesGroup.id,
          image: croppedImage.blob || null,
          active: formData.isActive,
          title: formData.name,
          startTime: formData.startDate,
          endTime: formData.endDate
        })
      );
    }
  };

  const handleDeleteGroup = () => {
    if (app && storiesGroup) {
      dispatch(
        fetchDeleteGroup({
          appId: app.current as string,
          groupId: storiesGroup.id
        })
      ).then((res) => {
        setDeleteOpen(false);
        history.push(`/dashboard/${app.current}/stories`);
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
          <div className={b('filedSet', { col: 2 })}>
            <FreshDropArea
              className={`${b('dropArea')}`}
              currentImage={croppedImage.dataUrl || formData.image}
              handleFileChange={handleFileChange}
            />
            <div className={b('fieldGroup')}>
              <p className={b('fieldLabel')}>{t('dashboard.groups.groupName')}</p>

              <FreshInput
                fieldName="name"
                invalid={!formData.name}
                placeholder={t('dashboard.groups.groupName')}
                type="text"
                value={formData.name as string}
                onChange={handleChangeName}
              />
            </div>
          </div>

          <h2 className={b('subTitle')}>{t('dashboard.groups.displayPeriod')}</h2>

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
              {t('dashboard.groups.publishedGroup')}
            </p>

            <FreshSwitchControl
              className={b('switch')}
              isChecked={formData.isActive}
              onToggle={handleActiveToggle}
            />
          </div>

          <a
            className={b('link')}
            role="button"
            tabIndex={0}
            onClick={() => setDeleteOpen(true)}
            onKeyDown={() => setDeleteOpen(true)}
          >
            {t('dashboard.groups.deleteGroup')}
          </a>
        </div>
      </form>

      <CropGroupImageModal
        image={originalImage}
        isOpen={isCropOpen}
        onClose={() => setCropOpen(false)}
        onCrop={onCrop}
      />

      <DeleteGroupModal
        handleDeleteGroup={handleDeleteGroup}
        image={(croppedImage.dataUrl as string) || (formData.image as string)}
        isOpen={isDeleteOpen}
        title={formData.name as string}
        onClose={() => setDeleteOpen(false)}
      />
    </>
  );
};
