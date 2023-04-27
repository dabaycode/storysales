import { WidgetsTypes } from '@storysdk/react';
import { getPercent } from './getPercent';

export const getAnswerVariantsData = (type: WidgetsTypes, data: any, params?: any) => {
  const input = [];
  let totalCount = 0;

  for (const key in data) {
    if (data[key] || data[key] === 0) {
      input.push({
        answer: { title: key },
        count: data[key]
      });
    }
  }

  if (!input.length) {
    input.push({
      answer: { title: 'No data' },
      count: 0
    });

    return input;
  }

  input.sort((a: any, b: any) => b.count - a.count);

  if (type === WidgetsTypes.SLIDER) {
    let left = 0;
    let right = 0;

    totalCount = input.length;

    input.forEach((item) => {
      if (+item.answer.title <= 50) {
        left += 1;
      } else {
        right += 1;
      }
    });

    return [
      { answer: { title: 'Left' }, count: left, percent: getPercent(+left, input.length) },
      { answer: { title: 'Right' }, count: right, percent: getPercent(+right, input.length) }
    ];
  }

  if (
    type === WidgetsTypes.SWIPE_UP ||
    type === WidgetsTypes.CLICK_ME ||
    type === WidgetsTypes.CHOOSE_ANSWER ||
    type === WidgetsTypes.QUESTION ||
    type === WidgetsTypes.QUIZ_MULTIPLE_ANSWERS ||
    type === WidgetsTypes.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE ||
    type === WidgetsTypes.QUIZ_ONE_ANSWER
  ) {
    input.forEach((item) => {
      totalCount += item.count;
    });

    return input.map((item: any) => {
      const currentAnswer = params?.answers?.find((answer: any) => answer.id === item.answer.title);
      const answerTitle = currentAnswer?.title || currentAnswer?.text;

      return {
        ...item,
        answer: { title: answerTitle ?? item.answer.title, emoji: currentAnswer?.emoji?.unicode },
        percent: getPercent(+item.count, +totalCount)
      };
    });
  }

  if (type === WidgetsTypes.EMOJI_REACTION) {
    input.forEach((item) => {
      totalCount += item.count;
    });

    return input.map((item: any) => ({
      ...item,
      answer: {
        title: params.emoji.find((emoji: any) => emoji.unicode === item.answer.title).name,
        emoji: item.answer.title
      },
      percent: getPercent(+item.count, +totalCount)
    }));
  }

  return input;
};
