import React, { memo, useEffect } from 'react';
import block from 'bem-cn';
import './GroupSelector.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import { fetchGroups, fetchOnboardings, GroupsType } from '@features';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { Drop } from '@custom';
import { Icon } from '@components';

const b = block('GroupSelector');

interface Props {
  onChange(groupId: string): void;
}

export const GroupSelector: React.FC<Props> = memo(({ onChange }) => {
  const dispatch = useAppDispatch();
  const { groupId, appId, type } = useParams<{
    groupId: string;
    appId: string;
    type: GroupsType;
  }>();

  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);
  const groups = useSelector((store: RootState) => store.groups.groups);
  const onboardings = useSelector((store: RootState) => store.onboardings.onboardings);
  const groupList = type === GroupsType.GROUP ? groups : onboardings;
  const currentGroup = groupList.find((group) => group.id === groupId);

  useEffect(() => {
    if (currentLocale && !groupList.length) {
      dispatch(type === GroupsType.GROUP ? fetchGroups({ appId }) : fetchOnboardings({ appId }));
    }
  }, [appId, dispatch, groupList.length, groupId, currentLocale]);

  const handleChange = (id: string) => () => onChange(id);

  const control = (
    <div className={b('btn')}>
      <span className={b('title')}>
        {currentGroup ? (
          <>
            <img alt="" className={b('img', { current: true })} src={currentGroup?.image} />
            <span className={b('text')}>{currentGroup?.title}</span>
          </>
        ) : (
          <SkeletonTheme baseColor="#18182E" highlightColor="#0e0e2a">
            <Skeleton height={20} style={{ marginRight: 8, borderRadius: '50%' }} width={20} />
            <Skeleton height={20} style={{ borderRadius: 5 }} width={140} />
          </SkeletonTheme>
        )}
      </span>
      {groupList.length > 1 && (
        <Icon className={b('chevron').toString()} name="chevron-down-fresh" variant="icons" />
      )}
    </div>
  );

  return (
    <div className={b()}>
      <Drop control={control}>
        <div className={b('menu')}>
          {groupList.map((group) => (
            <button
              className={b('group', { current: group.id === groupId })}
              key={group.id}
              onClick={handleChange(group.id)}
            >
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
});
