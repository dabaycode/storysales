import React from 'react';
import block from 'bem-cn';
import './LanguageSelector.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import { fetchGroupsList } from '@features';
import { Drop } from '@custom';
import { Icon } from '@components';

const b = block('LanguageSelector');

export const LanguageSelector: React.FC = () => {
  const currentLocale = useSelector((store: RootState) => store.user.user.locale);

  // const handleChange = (id: string) => () => onChange(id);

  const control = (
    <div className={b('btn')}>
      <span className={b('title')}>
        <span className={b('text')}>{currentLocale}</span>
      </span>
      <Icon className={b('chevron').toString()} name="chevron-down-fresh" variant="icons" />
    </div>
  );

  return (
    <div className={b()}>
      <Drop control={control}>
        <div className={b('menu')}>
          {/* {groups.map((group) => (
            <button className={b('group')} key={group.id} onClick={handleChange(group.id)}>
              <img
                alt=""
                className={b('img', { current: group.id === groupId })}
                src={group.image}
              />
              {group.title}
            </button>
          ))} */}
        </div>
      </Drop>
    </div>
  );
};
