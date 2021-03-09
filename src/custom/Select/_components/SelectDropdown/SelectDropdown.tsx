import React, { useCallback } from 'react';
import cn from 'classnames';
import './SelectDropdown.scss';

type PropsType = {
  id?: string;
  text?: string;
  activeTab?: string;
  onChange: (params: any) => void;
};

const CLASS_NAME = 'SelectDropdown';

export const SelectDropdown = ({ id, text, activeTab, onChange }: PropsType) => {
  const handleChange = useCallback(() => {
    onChange({ id });
  }, [id, onChange]);

  return (
    <button
      className={cn(CLASS_NAME, { [`${CLASS_NAME}--active`]: activeTab === id })}
      type="button"
      onClick={handleChange}
    >
      {text}
    </button>
  );
};
