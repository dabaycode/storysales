import React from 'react';
import block from 'bem-cn';
import './GroupSelector.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import { fetchGroupsList } from '@features';
import { Drop } from '@custom';
import { Icon } from '@components';

const b = block('GroupSelector');

interface Props {
  onChange(groupId: string): void;
}

export const GroupSelector: React.FC<Props> = ({ onChange }) => {
  const dispatch = useAppDispatch();
  const { groupId, appId } = useParams<{ groupId: string; appId: string }>();

  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);
  const groups = useSelector((store: RootState) => store.groupsList.groups);
  const currentGroup = groups.find((group) => group.id === groupId);

  React.useEffect(() => {
    if (currentLocale) {
      dispatch(fetchGroupsList({ appId }));
    }
  }, [appId, dispatch, groups.length, groupId, currentLocale]);

  const handleChange = (id: string) => () => onChange(id);

  const control = (
    <div className={b('btn')}>
      <span className={b('title')}>
        <img alt="" className={b('img', { current: true })} src={currentGroup?.image} />
        <span className={b('text')}>{currentGroup?.title}</span>
      </span>
      <Icon className={b('chevron').toString()} name="chevron-down-fresh" variant="icons" />
    </div>
  );

  return (
    <div className={b()}>
      <Drop control={control}>
        <div className={b('menu')}>
          {groups.map((group) => (
            <button className={b('group')} key={group.id} onClick={handleChange(group.id)}>
              <img
                alt=""
                className={b('img', { current: group.id === groupId })}
                src={group.image}
              />
              {group.title}
            </button>
          ))}
        </div>
      </Drop>
    </div>
  );
};
