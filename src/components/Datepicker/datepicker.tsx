import { Calendar } from '@components/Calendar';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FormGroup } from 'reactstrap';
import Label from 'reactstrap/lib/Label';
import { Input } from '@components/input/index';
import './Datepicker.scss';

const CLASS_NAME = 'Datepicker';

type PropsType = {
  id: string;
  label: string;
  lang: string;
  value: Date;
  withTime: boolean;
  onChange: (params: { date: Date }) => void;
};

export const Datepicker = ({ id, label, value, onChange, lang = 'en', withTime }: PropsType) => {
  const [isVisible, setIsVisible] = useState(false);
  const datepickerRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectRef = useRef<HTMLDivElement>(null);

  const inputValue = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(lang);
    return formatter.format(value);
  }, [lang, value]);

  useEffect(() => {
    document.addEventListener('click', handleOutsideClick);

    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  });

  const handleOutsideClick = useCallback(({ target }: any) => {
    if (selectRef.current && !selectRef.current.contains(target)) {
      setIsVisible(false);
    }
  }, []);

  const handleOpenClick = useCallback(() => {
    setIsVisible(!isVisible);
  }, [isVisible]);

  const handleSelect = useCallback(
    (date) => {
      onChange(date);
      setIsVisible(false);
    },
    [onChange]
  );

  return (
    <div className={CLASS_NAME} ref={datepickerRef}>
      <FormGroup style={{ marginBottom: '0.25rem' }}>
        <Label>{label}</Label>
        <div className={`${CLASS_NAME}__input`} ref={inputRef}>
          <Input
            className="box-input"
            color="black"
            iconClassName="text-primary"
            iconName="calendar"
            iconPosition="right"
            type="text"
            value={inputValue}
            onClick={handleOpenClick}
          />
        </div>
      </FormGroup>
      {isVisible && (
        <div className={`${CLASS_NAME}__dropdown`}>
          <Calendar id={id} value={value} withTime={withTime} onChange={handleSelect} />
        </div>
      )}
    </div>
  );
};
