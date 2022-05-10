import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { FormGroup } from 'reactstrap';
import { DateTime } from 'luxon';
import { useTranslation } from 'react-i18next';
import { IconCalendarFresh } from '@components';
import { FreshInput, FreshCalendar } from '@components/fresh';
import './FreshDatepicker.scss';
import { useVisible } from '@hooks';

const CLASS_NAME = 'FreshDatepicker';

type RangeType = {
  from: number;
  to: number;
};

type PropsType = {
  id: string;
  label: string;
  lang?: string;
  value: number | RangeType | null;
  withTime?: boolean;
  onChange: (params: { date: any }) => void;
  theme: 'dark' | 'light';
  className?: string;
  dropdownPosition?: 'left' | 'right';
  type?: 'single' | 'range';
  handleOpen?: (isOpen: boolean) => void;
  canBeEmpty?: boolean;
};

export const FreshDatepicker = ({
  id,
  label,
  value,
  onChange,
  lang = 'en',
  withTime,
  theme = 'dark',
  className = '',
  dropdownPosition = 'right',
  type = 'single',
  canBeEmpty,
  handleOpen
}: PropsType) => {
  const datepickerRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectRef = useRef<HTMLDivElement>(null);

  const { ref, isVisible, setIsVisible } = useVisible(false);

  const { t } = useTranslation();

  useEffect(() => {
    if (handleOpen) {
      handleOpen(isVisible);
    }
  }, [isVisible, handleOpen]);

  const inputValue = useMemo(() => {
    let formatedValue;

    if (value) {
      if (type === 'single' && value) {
        formatedValue = DateTime.fromSeconds(value as number).toLocaleString({
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        });
      } else if (type === 'range') {
        const rangeVal = value as RangeType;

        formatedValue = `${DateTime.fromSeconds(rangeVal.from).toFormat(
          'dd MMM'
        )} - ${DateTime.fromSeconds(rangeVal.to).toFormat('dd MMM y')}`;
      }
    } else {
      formatedValue = t('form.withoutDate');
    }

    return formatedValue;
  }, [value, type, t]);

  useEffect(() => {
    document.addEventListener('click', handleOutsideClick);

    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  });

  const handleOutsideClick = useCallback(
    ({ target }: any) => {
      if (selectRef.current && !selectRef.current.contains(target)) {
        setIsVisible(false);
      }
    },
    [setIsVisible]
  );

  const handleOpenClick = useCallback(() => {
    setIsVisible(!isVisible);
  }, [isVisible, setIsVisible]);

  const handleSelect = useCallback(
    (date) => {
      onChange(date);
    },
    [onChange]
  );

  return (
    <div className={`${CLASS_NAME} ${className}`} ref={datepickerRef}>
      <FormGroup style={{ marginBottom: '0' }}>
        {label && <p className={`${CLASS_NAME}__label`}>{label}</p>}

        <div className={`${CLASS_NAME}__input ${CLASS_NAME}__input_${type}`} ref={inputRef}>
          <FreshInput
            iconClassName={`${CLASS_NAME}__icon ${
              inputValue !== t('form.withoutDate') ? `${CLASS_NAME}__icon_pink` : ''
            }`}
            rightIcon={IconCalendarFresh}
            type="text"
            value={inputValue}
            onClick={handleOpenClick}
          />
        </div>
      </FormGroup>
      {isVisible && (
        <div
          className={`${CLASS_NAME}__dropdown ${CLASS_NAME}__dropdown_${dropdownPosition}`}
          ref={ref}
        >
          <FreshCalendar
            canBeEmpty={canBeEmpty}
            id={id}
            type={type}
            value={value}
            withTime={withTime}
            onChange={handleSelect}
          />
        </div>
      )}
    </div>
  );
};
