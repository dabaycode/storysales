import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {
  IconGoogle,
  IconView,
  IconToken,
  IconUrl,
  IconCopy,
  IconCopy2,
  IconQuestion,
  IconStorySdk,
  IconUnlock,
  IconPlus,
  IconPlusBold,
  IconMore,
  IconDelete,
  IconRefresh,
  IconApple,
  IconAndroid,
  IconSend,
  IconImg,
  IconCalendar,
  IconChevronLeft,
  IconChart,
  IconSettings,
} from './icons/index';

const icons = {
  google: IconGoogle,
  view: IconView,
  token: IconToken,
  url: IconUrl,
  copy: IconCopy,
  copy2: IconCopy2,
  question: IconQuestion,
  'story-sdk': IconStorySdk,
  unlock: IconUnlock,
  plus: IconPlus,
  'plus-bold': IconPlusBold,
  more: IconMore,
  delete: IconDelete,
  refresh: IconRefresh,
  apple: IconApple,
  android: IconAndroid,
  send: IconSend,
  img: IconImg,
  calendar: IconCalendar,
  'chevron-left': IconChevronLeft,
  chart: IconChart,
  settings: IconSettings,
};

const strokeIcons = ['view', 'token', 'unlock', 'copy-2', 'delete', 'refresh', 'send', 'img', 'calendar', 'chevron-left', 'settings'];
const fillIcons = ['url', 'copy', 'chart', 'question', 'plus', 'plus-bold', 'more', 'apple', 'android'];

const Icon = ({ name, className }) => {
  const nameClassName = !!name && `icon-${name}`;
  const strokeClassName = strokeIcons.includes(name) && 'stroke-current';
  const fillClassName = fillIcons.includes(name) && 'fill-current';
  const IconSVG = icons[name];
  const iconClasses = classNames('icon flex-shrink-0',
    className,
    nameClassName,
    fillClassName,
    strokeClassName,
  )

  return (
    <>
      {IconSVG && <IconSVG className={iconClasses} />}
    </>
  );
};

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
};

Icon.defaultProps = {
  className: '',
};

export default Icon;
