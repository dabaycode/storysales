import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import './GroupsLine.scss';
import { useSelector } from 'react-redux';
import { Icon, TabContainer, TabPane, GroupAvatar } from '@components';
import { RootState, useAppDispatch } from '../../../../store';
import { CreateGroupModal } from '../CreateGroupModal/CreateGroupModal';
import editorSlice from '../../../editorFeature/editorSlice';
import { groupsListSlice, fetchGroupsList } from '../../groupsListSlice';
import { fetchStoriesGroup } from '../../../storiesGroupFeature/storiesGroupSlice';

const b = block('GroupsLine');

export const GroupsLine: React.FunctionComponent = (props) => {
  const dispatch = useAppDispatch();
  const appsState = useSelector((store: RootState) => store.appManager);
  const groupsList = useSelector((store: RootState) => store.groupsList);
  const storiesGroup = useSelector((store: RootState) => store.storiesGroup);
  const [isOpen, setOpen] = React.useState(false);
  const { appId } = useParams<{ appId: string }>();

  React.useEffect(() => {
    dispatch(fetchGroupsList({ appId }));
  }, [appId, dispatch, groupsList.groups.length]);

  const isShowed = appsState.current !== null;

  const handleOpenModal = () => setOpen(true);

  const handleCloseModal = () => setOpen(false);

  const handleSelectGroup = (id: string) => () => {
    dispatch(groupsListSlice.actions.select(id));
    dispatch(fetchStoriesGroup({ appId, groupId: id }));
  };

  return (
    <>
      <div className={b({ showed: isShowed })}>
        <div className={b('groupsList')}>
          <button className={b('groupItem')} onClick={handleOpenModal}>
            <span className={b('addGroup')}>
              <Icon className={b('addGroupIcon').toString()} name="add" variant="editor" />
            </span>
            Add group
          </button>
          {groupsList.groups.map((group) => (
            <button className={b('groupItem')} key={group.id} onClick={handleSelectGroup(group.id)}>
              <GroupAvatar current={groupsList.current === group.id} size="lg" src={group.image} />
              {group.name}
            </button>
          ))}
        </div>
      </div>
      <CreateGroupModal isOpen={isOpen} onClose={handleCloseModal} />
    </>
  );
};
