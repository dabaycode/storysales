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
  const groups = useSelector((store: RootState) => store.groupsList.groups);
  const currentGroup = groups.find((group) => group.id === groupId);

  React.useEffect(() => {
    if (groups.length === 0) {
      dispatch(fetchGroupsList({ appId }));
    }
  }, [appId, dispatch, groups.length, groupId]);

  const handleChange = (id: string) => () => onChange(id);

  const control = (
    <div className={b('btn')}>
      <span className={b('title')}>
        <img alt="" className={b('img', { current: true })} src={currentGroup?.image} />
        <span className={b('text')}>{currentGroup?.title}</span>
      </span>
      <Icon
        className={b('chevron').toString()}
        color="white"
        name="chevron-down"
        variant="editor"
      />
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
