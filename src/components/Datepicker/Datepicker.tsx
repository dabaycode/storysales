import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FormGroup } from 'reactstrap';
import Label from 'reactstrap/lib/Label';
import { Calendar, Input } from '@components';
import './Datepicker.scss';
import { useVisible } from '@hooks';

const CLASS_NAME = 'Datepicker';

type PropsType = {
  id: string;
  label: string;
  lang?: string;
  value: Date | null;
  withTime: boolean;
  onChange: (params: { date: Date }) => void;
  theme: 'dark' | 'light';
  className?: string;
};

export const Datepicker = ({
  id,
  label,
  value,
  onChange,
  lang = 'en',
  withTime,
  theme = 'dark',
  className = ''
}: PropsType) => {
  // const [isVisible, setIsVisible] = useState(false);
  const datepickerRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectRef = useRef<HTMLDivElement>(null);

  const { ref, isVisible, setIsVisible } = useVisible(false);

  const inputValue = useMemo(() => {
    let formatedValue;

    if (value) {
      const formatter = new Intl.DateTimeFormat(lang, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      formatedValue = formatter.format(value);
    } else {
      formatedValue = 'Without date';
    }

    return formatedValue;
  }, [lang, value]);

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
      setIsVisible(false);
    },
    [onChange, setIsVisible]
  );

  return (
    <div className={`${CLASS_NAME} ${className}`} ref={datepickerRef}>
      <FormGroup style={{ marginBottom: '0.25rem' }}>
        {label && <Label>{label}</Label>}
        <div className={`${CLASS_NAME}__input`} ref={inputRef}>
          <Input
            className="box-input"
            color={theme === 'dark' ? 'black' : 'white'}
            iconClassName={`${CLASS_NAME}__icon`}
            iconName="calendar"
            iconPosition="right"
            type="text"
            value={inputValue}
            onClick={handleOpenClick}
          />
        </div>
      </FormGroup>
      {isVisible && (
        <div className={`${CLASS_NAME}__dropdown`} ref={ref}>
          <Calendar id={id} value={value} withTime={withTime} onChange={handleSelect} />
        </div>
      )}
    </div>
  );
};
