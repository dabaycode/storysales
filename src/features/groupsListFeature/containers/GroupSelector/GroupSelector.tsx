import React from 'react';
import block from 'bem-cn';
import './GroupSelector.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import { fetchGroupsList } from '@features';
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

  return (
    <div className={b()}>
      <button className={b('btn')}>
        <span className={b('title')}>
          <img alt="" className={b('img')} src={currentGroup?.image} />
          <span className={b('text')}>{currentGroup?.title}</span>
        </span>
        <Icon
          className={b('chevron').toString()}
          color="white"
          name="chevron-down"
          variant="editor"
        />
      </button>
      <div className={b('drop')}>
        {groups
          .filter((group) => group.id !== groupId)
          .map((group) => (
            <button className={b('group')} onClick={handleChange(group.id)}>
              {group.title}
            </button>
          ))}
      </div>
    </div>
  );
};
