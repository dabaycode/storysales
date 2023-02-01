/* eslint-disable no-shadow */
import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { Emoji, EmojiData } from 'emoji-mart';
import { EmojiWidget } from '@modules';
import { Icon } from '@components';
import { Drop } from '@custom';
import './SettingsAnswers.scss';
import { FreshDropArea } from '@components/_fresh';

const b = block('SettingsAnswers');

export enum SettingsAnswersLeftChild {
  EMOJI = 'emoji',
  ID = 'id',
  IMAGE = 'image'
}

interface SettingsAnswersPropsType {
  answers: any[];
  isInputDisabled: boolean;
  leftChildType: SettingsAnswersLeftChild;
  handleDropChangeOpen?: (isOpen: boolean) => void;
  handleChangeAnswer?: (id: string) => (event: any) => void;
  handleChangeEmoji?: (index: number) => (emoji: EmojiData) => void;
  handleRemoveAnswer: (id: any) => () => void;
  handleAddAnswer?: () => void;
  handleImageChange?: (answerId: string, files: File[]) => void;
}

export const SettingsAnswers: React.FC<SettingsAnswersPropsType> = ({
  answers,
  isInputDisabled,
  leftChildType,
  handleChangeAnswer,
  handleRemoveAnswer,
  handleAddAnswer,
  handleChangeEmoji,
  handleDropChangeOpen,
  handleImageChange
}) => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      {answers.map((answer, index) => (
        <div className={b('answerItem')} key={`answer-${answer.id}`}>
          <div className={b('leftAnswerChild')}>
            {leftChildType === SettingsAnswersLeftChild.EMOJI && (
              <>
                {answer.emoji && handleChangeEmoji && (
                  <Drop
                    control={<Emoji emoji={answer.emoji.name} set="apple" size={18} />}
                    handleOpen={handleDropChangeOpen}
                  >
                    <EmojiWidget onChange={handleChangeEmoji(index)} />
                  </Drop>
                )}
              </>
            )}

            {leftChildType === SettingsAnswersLeftChild.IMAGE && handleImageChange && (
              <FreshDropArea
                className={`${b('dropArea')}`}
                currentImage={answer.image?.url}
                handleFileChange={(files) => handleImageChange(answer.id, files)}
                isNoDefultImage
                isNoHover
              />
            )}
          </div>
          <input
            className={b('answerInput')}
            disabled={isInputDisabled}
            type="text"
            value={answer.title}
            onChange={handleChangeAnswer && handleChangeAnswer(answer.id)}
          />
          {answers.length > 1 && (
            <button className={b('removeBtn')} onClick={handleRemoveAnswer(answer.id)}>
              <Icon className={b('removeIcon').toString()} color="#AFAFAF" name="delete" />
            </button>
          )}
        </div>
      ))}
      <button
        className={b('answerItem', { center: true, marginBottomExpand: true })}
        onClick={handleAddAnswer}
      >
        <div className={b('btn')}>
          <Icon className={b('icon').toString()} name="add" variant="editor" />
        </div>
        <span className={b('addText')}>{t('editor.add')}</span>
      </button>
    </div>
  );
};
