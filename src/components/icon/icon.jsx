import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {
  IconGoogle,
  IconView,
  IconToken,
  IconUrl,
  IconCopy,
  IconQuestion,
  IconStorySdk,
  IconUnlock,
  IconPlus,
  IconMore,
  IconDelete,
  IconRefresh,
} from './icons';

const icons = {
  google: IconGoogle,
  view: IconView,
  token: IconToken,
  url: IconUrl,
  copy: IconCopy,
  question: IconQuestion,
  'story-sdk': IconStorySdk,
  unlock: IconUnlock,
  plus: IconPlus,
  more: IconMore,
  delete: IconDelete,
  refresh: IconRefresh,
};

const strokeIcons = ['view', 'token', 'unlock', 'delete', 'refresh'];
const fillIcons = ['url', 'copy', 'question', 'plus', 'more'];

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
