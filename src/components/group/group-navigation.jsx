import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import Icon from 'components/icon/icon'
import { AddGroupModal } from 'components/modals/index'

export const colors = {
  DARK: 'dark',
}

export const variants = {
  WIDE: 'wide',
}

const GroupNavigation = ({ className, variant, navColor, navClassName, items, ...props }) => {
  const [addGroupModal, setAddGroupModal] = useState(false);
  const toggleAddGroupAppModal = () => setAddGroupModal(!addGroupModal);

  const containerClasses = classNames('group-container sticky-top', className)

  const navContainerClasses = classNames('overflow-hidden max-w-100 h-8', navClassName, {
    '': [variants.WIDE].includes(variant),
    'bg-dark': [colors.DARK].includes(navColor),
  });

  const navWrapperClasses = classNames('d-flex flex-nowrap pb-2 overflow-x-auto whitespace-nowrap scrolling-touch w-100', {
    'px-1_25': [variants.WIDE].includes(variant),
  });

  const itemClasses = 'd-flex flex-column align-items-center justify-content-end px-0_625 pb-1_25 h-8 w-5_625 flex-shrink-0';
  const itemAddClasses = 'w-4 h-4 rounded-circle object-cover bg-white d-flex align-items-center justify-content-center text-black';
  const itemImageClasses = 'w-4 h-4 rounded-circle object-cover';
  const itemNameClasses = 'text-sm font-weight-bold text-truncate text-white mt-0_5';

  return (
    <>
      <div className={containerClasses} {...props}>
        <div className={navContainerClasses}>
          <nav className={navWrapperClasses}>
            <span
              className={classNames(itemClasses)}
              role="button"
              aria-label="Add group"
              onClick={toggleAddGroupAppModal}
              onKeyDown={toggleAddGroupAppModal}
              tabIndex={0}
            >
              <span className={itemAddClasses}>
                <Icon name="plus-bold" />
              </span>
              <span className={itemNameClasses}>Add group</span>
            </span>
            {
              items && items.map(({ name, image }) => (
                <span
                  className={classNames(itemClasses)}
                  role="button"
                >
                  <img className={itemImageClasses} src={image} alt="" />
                  <span className={itemNameClasses}>{name}</span>
                </span>
              ))
            }
          </nav>
        </div>
      </div>
      <AddGroupModal isOpen={addGroupModal} toggle={toggleAddGroupAppModal} />
    </>
  );
};

GroupNavigation.propTypes = {
  items: PropTypes.arrayOf({
    name: PropTypes.string,
    image: PropTypes.text,
  }),
  className: PropTypes.string,
  navColor: PropTypes.string,
  navClassName: PropTypes.string,
  variant: PropTypes.string,
};

GroupNavigation.defaultProps = {
  items: null,
  className: '',
  navColor: colors.DARK, // dark
  navClassName: '',
  variant: variants.WIDE, // wide
};

export default GroupNavigation;
