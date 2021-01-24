import React from 'react';
import classNames from 'classnames';
import Icon from 'components/icon/icon';

type PropsType = {
  className?: string;
  iconName: string;
  text?: string;
  href?: string;
  active?: boolean;
};

export const SidemenuLink = ({
  className = '',
  text = '',
  href = '',
  active = false,
  iconName
}: PropsType) => {
  const linkClasses = classNames(
    'sidemenu-link d-flex align-items-center justify-content-center h-3_625 w-100',
    className,
    {
      'text-white': !active,
      'text-primary bg-dark active': active
    }
  );

  const iconClasses = classNames(
    'sidemenu-link d-flex align-items-center justify-content-center',
    className,
    {
      active
    }
  );

  return (
    <a className={linkClasses} href={href} role="button" title={text}>
      <Icon className={iconClasses} name={iconName} variant="editor" />
      {text && <span className="sr-only">{text}</span>}
    </a>
  );
};
