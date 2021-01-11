import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import Icon from 'components/icon/icon';

const SidemenuLink = ({ className, text, iconName, href, active }) => {
  const linkClasses = classNames('sidemenu-link d-flex align-items-center justify-content-center h-3_625 w-100', className, {
    'text-white': !active,
    'text-primary bg-dark active': active,
  })

  const iconClasses = classNames('sidemenu-link d-flex align-items-center justify-content-center', className, {
    'active': active,
  })

  return (
    <a role="button" className={linkClasses} href={href} title={text}>
      <Icon className={iconClasses} name={iconName} variant="editor" />
      {text && (
        <span className="sr-only">{text}</span>
      )}
    </a>
  );
};

SidemenuLink.propTypes = {
  className: PropTypes.string,
  iconName: PropTypes.string.isRequired,
  text: PropTypes.string,
  href: PropTypes.string,
  active: PropTypes.bool,
};

SidemenuLink.defaultProps = {
  className: '',
  text: '',
  href: '',
  active: false,
};

export default SidemenuLink;
