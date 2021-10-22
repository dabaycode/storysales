import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import './SettingsTab.scss';
import { useSelector } from 'react-redux';
import { Field, reduxForm } from 'redux-form';
import { useHistory, useParams } from 'react-router-dom';
import { informSlice } from '@features';
import { Button } from '@custom';
import { Typography, DropArea, Datepicker, SwitchGroup, Input } from '@components';
import { renderField, renderLightField, validators } from '@utils';
import { RootState, useAppDispatch } from '../../../../../../store';
import { IconSave } from '../../../../../../components/Icon/icons';
import { CropGroupImageModal } from '../../../../../../features/groupsListFeature/containers/CropGroupImageModal/CropGroupImageModal';
import { DeleteGroupModal } from '../../../../../../features/groupsListFeature/containers/DeleteGroupModal/DeleteGroupModal';
import { CropProps } from '../../../../../../features/storiesGroupFeature/types';
import {
  fetchUpdateGroup,
  fetchDeleteGroup
} from '../../../../../../features/groupsListFeature/groupsListSlice';

interface FormProps {
  name: string | null;
  startDate: number | Date | null;
  endDate: number | Date | null;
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

  useEffect(() => {
    if (storiesGroup) {
      setCroppedImage({
        dataUrl: null,
        blob: null
      });
      setFormData({
        image: storiesGroup.image,
        name: storiesGroup.title,
        startDate: +storiesGroup.startDate || new Date().getTime(),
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
    const time = value.getTime();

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
      ).then((res) => {
        dispatch(
          informSlice.actions.addMessage({
            type: 'success',
            text: 'Update successful'
          })
        );
      });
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
        <div className={b('formColumn')}>
          <Typography styling="h5" tag="h5">
            Name and date
          </Typography>
          <div className={b('filedSet', { col: 2 })}>
            <DropArea
              className={`${b('dropArea')}`}
              currentImage={croppedImage.dataUrl || formData.image}
              handleFileChange={handleFileChange}
              theme="light"
            />
            <div className={b('fieldGroup')}>
              <p className={b('fieldLabel', { pink: !formData.name })}>
                {!formData.name && <span className="mr-0_5">↪ </span>}Group Name*
              </p>
              <Input
                color="white"
                fieldName="name"
                invalid={!formData.name}
                placeholder="Group Name"
                type="text"
                value={formData.name as string}
                onChange={handleChangeName}
              />
            </div>
          </div>
          <div className={b('filedSet', { col: 'twoEqual', marginBottom: 5 })}>
            <Datepicker
              className={b('datepicker')}
              id="StartDatePicker"
              label="Start date"
              theme="light"
              value={formData.startDate ? new Date(formData.startDate) : new Date()}
              withTime
              onChange={(date) => handleChangeDate(date, 'startDate')}
            />

            <Datepicker
              className={b('datepicker')}
              id="EndDatePicker"
              label="End date"
              theme="light"
              value={formData.endDate ? new Date(formData.endDate) : null}
              withTime
              onChange={(date) => handleChangeDate(date, 'endDate')}
            />
          </div>

          <p className={b('filedSetDesc')}>
            Your story group will be live starting from the Start Date. If you wish to give a due
            date for your group, you can give an End Date.
          </p>

          <div className={b('filedSet', { flex: 'start' })}>
            <SwitchGroup
              className={b('switch')}
              isChecked={formData.isActive}
              label="Active group"
              onToggle={handleActiveToggle}
            />
            <a
              className={b('link')}
              role="button"
              tabIndex={0}
              onClick={() => setDeleteOpen(true)}
              onKeyDown={() => setDeleteOpen(true)}
            >
              Delete group
            </a>
          </div>
        </div>

        <div className={b('controls')}>
          <Button
            color="pink"
            disabled={!formData.name}
            leftIcon={IconSave}
            text="Save settings"
            type="submit"
          />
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
