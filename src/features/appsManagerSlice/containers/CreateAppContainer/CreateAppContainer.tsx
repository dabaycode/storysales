import React from 'react';
import block from 'bem-cn';
import './CreateAppContainer.scss';
import { useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { FormGroup, Input, FormLabel, Accordion } from '@components';
import {
  FreshModal,
  FreshModalTitle,
  FreshInput,
  FreshAccordion,
  FreshButton
} from '@components/fresh';
import { Button } from '@custom';
import { RootState, useAppDispatch } from '../../../../store';
import { fetchCreateApp } from '../../appsManagerSlice';
import { FormState } from '../../types';

const b = block('CreateAppContainer');

interface Props {
  isOpen: boolean;
  onClose(): void;
}

type Platform = 'ios' | 'android';
type InputEvent = { value: string; fieldName: string };

const initFormState: FormState = {
  name: '',
  android: null,
  ios: null,
  sdkToken: uuidv4()
};

export const CreateAppContainer: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose } = props;
  const [formState, setFormState] = React.useState<FormState>(initFormState);
  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [step, setStep] = React.useState(0);
  const [isOpenModal, setOpenModal] = React.useState(isOpen);

  React.useEffect(() => {
    setOpenModal(isOpen);
    setFormState((prevState) => ({ ...prevState, sdkToken: uuidv4() }));
  }, [isOpen]);

  React.useEffect(() => {
    if (String(formState.name).trim().length !== 0) {
      if (
        (formState.ios && String(formState.ios).trim().length !== 0) ||
        (formState.android && String(formState.android).trim().length !== 0)
      ) {
        setButtonDisabled(false);
      } else {
        setButtonDisabled(true);
      }
    } else {
      setButtonDisabled(true);
    }
  }, [formState]);

  const dispatch = useAppDispatch();
  const appsState = useSelector((store: RootState) => store.appManager);

  const handleTogglePlatform = (platform: Platform) => (isShowed: boolean) =>
    isShowed && setFormState({ ...formState, [platform]: null });

  const handleChange = ({ value, fieldName }: InputEvent) =>
    setFormState({ ...formState, [fieldName]: value });

  const handleGoNextStep = (nextStep: number) => () => setStep(nextStep);

  const handleCreate = () => {
    dispatch(fetchCreateApp(formState));
    setOpenModal(false);
    setStep(0);
    setFormState(initFormState);
    setButtonDisabled(true);
  };

  return (
    <FreshModal isOpen={isOpenModal} size={step === 0 ? 'sm' : 'lg'} onClose={onClose}>
      <>
        <FreshModalTitle>Add your app</FreshModalTitle>
        <div className={b()}>
          <FormGroup>
            <FormLabel>App Name</FormLabel>
            <FreshInput
              fieldName="name"
              placeholder="Enter app name"
              type="text"
              value={formState.name}
              onChange={handleChange}
            />
          </FormGroup>
          <FormGroup>
            <FreshAccordion
              icon="ios"
              title="The app is available on iOS"
              toggleSwitch
              onChange={handleTogglePlatform('ios')}
            >
              <FormLabel>Bundle ID</FormLabel>
              <FreshInput
                fieldName="ios"
                placeholder="com.company.app"
                type="text"
                value={formState.ios}
                onChange={handleChange}
              />
            </FreshAccordion>
          </FormGroup>
          <FormGroup>
            <FreshAccordion
              icon="android-fresh"
              title="The app is available on Android"
              toggleSwitch
              onChange={handleTogglePlatform('android')}
            >
              <FormLabel>Google Play package name</FormLabel>
              <FreshInput
                fieldName="android"
                placeholder="com.company.app"
                type="text"
                value={formState.android}
                onChange={handleChange}
              />
            </FreshAccordion>
          </FormGroup>
        </div>
        <FreshButton
          className={b('btn')}
          disabled={buttonDisabled}
          text="Add app"
          onClick={handleCreate}
        />
      </>
    </FreshModal>
  );
};
