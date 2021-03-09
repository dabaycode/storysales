import React, { useCallback } from 'react';
import cn from 'classnames';
import './SelectButton.scss';

type PropsType = {
  id: string;
  text: string;
  activeTab: string;
  onChangeTab: (params: any) => void;
};

const CLASS_NAME = 'SelectButton';

export const SelectButton = ({ id, text, activeTab, onChangeTab }: PropsType) => {
  const handleChange = useCallback(() => {
    onChangeTab({ id });
  }, [id, onChangeTab]);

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
