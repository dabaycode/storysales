import { Calendar } from 'components/calendar';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
// import { Input } from 'components/input/index';
import { FormGroup } from 'reactstrap';
import Label from 'reactstrap/lib/Label';
import { Input } from 'components/input/index';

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
    <div>
      <div>
        <FormGroup>
          <Label>{label}</Label>
          <div ref={inputRef}>
            {/* <Input
              className="box-input"
              color="black"
              iconClassName="text-primary"
              iconName="calendar"
              iconPosition="right"
              onClick={handleOpenClick}
              type="text"
              value={inputValue}
              // color="black"
              // iconClassName="text"
              // iconName="calendar"
              // iconPosition="right"
            /> */}
            <Input
              className="box-input"
              color="black"
              iconClassName="text-primary"
              iconName="calendar"
              iconPosition="right"
              type="text"
              value="OCT 7, 2019 15:39"
            />
          </div>
        </FormGroup>
      </div>
      {isVisible && (
        <div>
          <Calendar id={id} onChange={handleSelect} value={value} withTime={withTime} />
        </div>
      )}
    </div>
  );
};
