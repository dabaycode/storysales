import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CreateGroupForm, GroupsType } from '@features';
import block from 'bem-cn';
import { FreshButton, FreshModal, FreshModalTitle } from '@components/_fresh';
import './CreateWidgetModal.scss';

const b = block('CreateWidgetModal');

interface CreateWidgetModalProps {
  isOpen: boolean;
  onCreate(groupType: GroupsType): void;
  onClose?(): void;
}

export const CreateWidgetModal: React.FC<CreateWidgetModalProps> = (props) => {
  const { isOpen, onClose, onCreate } = props;
  const [groupType, setGroupType] = useState<GroupsType>(GroupsType.PARENT_GROUP);

  const { t } = useTranslation();

  return (
    <FreshModal isOpen={isOpen} onClose={() => onClose?.()}>
      <FreshModalTitle>{t('dashboard.modals.addWidget.title')}</FreshModalTitle>
      <div className={b('form')}>
        <CreateGroupForm onGroupChange={setGroupType} />
      </div>

      <FreshButton
        text={t('dashboard.modals.addWidget.continue')}
        onClick={() => onCreate(groupType)}
      />
    </FreshModal>
  );
};
