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
  IconChevronRight,
  IconChart,
  IconSettings,
  IconCaret,
  IconTool,
  IconSave,
  IconFlagRu,
  IconText1,
  IconText2,
  IconLightning,
  IconSticker,
  IconRectangle,
  IconEllipse,
  IconChevronCircleUp,
  IconBlank,
  IconUnsplash,
  IconYoutube,
  IconGrid,
  IconCheckCircle,
  IconACircle,
  IconBCircle,
  IconAlignLeft,
  IconAlignCenter,
  IconAlignRight
} from './icons/index';

const icons = {
  google: IconGoogle,
  view: IconView,
  token: IconToken,
  url: IconUrl,
  copy: IconCopy,
  'copy-2': IconCopy2,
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
  image: IconImg,
  calendar: IconCalendar,
  'chevron-left': IconChevronLeft,
  'chevron-right': IconChevronRight,
  chart: IconChart,
  settings: IconSettings,
  caret: IconCaret,
  tool: IconTool,
  save: IconSave,
  check: IconCheckCircle
};

const flagIcons = {
  ru: IconFlagRu
};

const editorIcons = {
  'text-1': IconText1,
  'text-2': IconText2,
  lightning: IconLightning,
  sticker: IconSticker,
  rectangle: IconRectangle,
  ellipse: IconEllipse,
  'swipe-up': IconChevronCircleUp,
  'chevron-circle-up': IconChevronCircleUp,
  blank: IconBlank,
  a: IconACircle,
  b: IconBCircle,
  image: IconImg,
  unsplash: IconUnsplash,
  video: IconYoutube,
  template: IconGrid,
  check: IconCheckCircle,
  add: IconPlusBold,
  'align-left': IconAlignLeft,
  'align-center': IconAlignCenter,
  'align-right': IconAlignRight
  // sentiment-dissatisfied
  // sentiment-neutral
  // sentiment-satisfied
  // sentiment-very-dissatisfied
  // sentiment-very-satisfied
  // thumb-up
  // whatshot
  // share
  // thumb-down
};

const variants = {
  DEFAULT: 'default',
  FLAG: 'flag',
  EDITOR: 'editor'
};

const fillIcons = [
  'url',
  'copy',
  'chart',
  'question',
  'plus',
  'plus-bold',
  'more',
  'apple',
  'android',
  'caret',
  'text-1',
  'text-2',
  'sticker',
  'rectangle',
  'unsplash',
  'add'
];
const strokeIcons = [
  'view',
  'token',
  'unlock',
  'copy-2',
  'delete',
  'refresh',
  'send',
  'img',
  'image',
  'calendar',
  'chevron-right',
  'chevron-left',
  'settings',
  'tool',
  'save',
  'lightning',
  'ellipse',
  'chevron-circle-up',
  'swipe-up',
  'blank',
  'video',
  'template',
  'align-left',
  'align-center',
  'align-right'
];

const Icon = ({ name, variant, className }) => {
  const nameClassName = !!name && `icon-${name}`;
  const strokeClassName = strokeIcons.includes(name) && 'stroke-current';
  const fillClassName = fillIcons.includes(name) && 'fill-current';

  let IconSVG;
  switch (variant) {
    case variants.EDITOR:
      IconSVG = editorIcons[name];
      break;
    case variants.FLAG:
      IconSVG = flagIcons[name];
      break;
    default:
      IconSVG = icons[name];
  }

  const iconClasses = classNames(
    'icon flex-shrink-0',
    className,
    nameClassName,
    fillClassName,
    strokeClassName
  );

  return <>{IconSVG && <IconSVG className={iconClasses} />}</>;
};

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
  variant: PropTypes.string
};

Icon.defaultProps = {
  className: '',
  variant: variants.DEFAULT
};

export default Icon;
