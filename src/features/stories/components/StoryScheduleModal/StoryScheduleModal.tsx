import React, { useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { DateTime } from 'luxon';
import { ScheduleTimeType, Story } from '@features';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { FreshModal, FreshModalTitle, FreshButton, FreshDatepicker } from '@components/_fresh';
import './StoryScheduleModal.scss';

interface StoryScheduleModalProps {
  isOpen: boolean;
  story: Story;
  onClose(): void;
  handleSaveSchedule(storyId: string, time: ScheduleTimeType): void;
}

const b = block('StoryScheduleModal');

export const StoryScheduleModal: React.FC<StoryScheduleModalProps> = (props) => {
  const { isOpen, story, onClose, handleSaveSchedule } = props;

  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale) ?? 'en';

  const [time, setTime] = useState({
    startTime: story.storyData[currentLocale].start_time ?? DateTime.now().toISO(),
    endTime: story.storyData[currentLocale].end_time ?? null
  });

  const { t } = useTranslation();

  const handleChangeDate = (date: number | null, type: string) => {
    setTime({ ...time, [type]: date ? DateTime.fromSeconds(date).toISO() : null });
  };

  const handleSave = () => {
    handleSaveSchedule(story.layerData.layersGroupId, time);
  };

  return (
    <FreshModal isOpen={isOpen} size="md" onClose={onClose}>
      <div className={b()}>
        <FreshModalTitle centered>{t('dashboard.modals.schedule.title')}</FreshModalTitle>

        <div className={b('timeContainer')}>
          <FreshDatepicker
            className={b('datepicker')}
            id="StartDatePicker"
            label={t('dashboard.groups.startDate')}
            theme="light"
            value={DateTime.fromISO(time.startTime).toSeconds()}
            withTime
            onChange={(date) => handleChangeDate(date.value, 'startTime')}
          />

          <FreshDatepicker
            canBeEmpty
            className={b('datepicker')}
            id="EndDatePicker"
            label={t('dashboard.groups.endDate')}
            theme="light"
            value={time.endTime ? DateTime.fromISO(time.endTime).toSeconds() : null}
            withTime
            onChange={(date) => handleChangeDate(date.value, 'endTime')}
          />
        </div>

        <p className={b('desc')}>{t('dashboard.groups.dateDesc')}</p>

        <section className={b('btnContaier')}>
          <FreshButton
            color="pink"
            text={t('dashboard.modals.schedule.saveBtn')}
            onClick={handleSave}
          />
        </section>
      </div>
    </FreshModal>
  );
};
