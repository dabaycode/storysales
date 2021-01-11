import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Nav, NavItem, NavLink, TabPane, TabContent } from 'reactstrap'
import './tab-container.scss'

export const colors = {
  BLACK: 'black',
  BLUE: 'blue',
  WHITE: 'white',
  TRANSPARENT: 'transparent',
}

export const variants = {
  WIDE: 'wide',
  DEFAULT: 'default',
}

const TabContainer = ({ className, tabs, noBody,  paneColor, variant, navColor, navClassName, ...props }) => {
  const isWide = variant === variants.WIDE;

  const containerClasses = classNames('tab-container position-relative', className, {
    'tab-container-wide': isWide,
  });

  const navContainerClasses = classNames('overflow-hidden max-w-100 tab-nav-container position-relative', navClassName, {
    'h-2_5': !isWide,
    'pt-2_5 h-5 bg-dark': isWide,
    'mx-n1_875': [variants.WIDE].includes(variant),
    'bg-black': [colors.BLACK].includes(navColor),
    'bg-blue': [colors.BLUE].includes(navColor),
    'bg-white': [colors.WHITE].includes(navColor),
    'bg-transparent': [colors.TRANSPARENT].includes(navColor),
  });

  const navWrapperClasses = classNames('flex-nowrap pb-2 overflow-x-auto whitespace-nowrap scrolling-touch w-100', {
    'px-1_875': [variants.WIDE].includes(variant),
  });

  const tabClasses = 'd-flex align-items-center px-0_625 py-0 h-2_5 w-10';

  const tabPaneClasses = classNames('', {
    'border border-primary bg-black': [colors.BLACK].includes(paneColor),
    'bg-blue': [colors.BLUE].includes(paneColor),
    'bg-white': [colors.WHITE].includes(paneColor),
    'bg-transparent': [colors.TRANSPARENT].includes(paneColor),
    'p-0_9375 rounded-bottom': !noBody,
  });

  const [activeTab, setActiveTab] = useState('1');

  const toggleTab = tab => {
    if(activeTab !== tab) setActiveTab(tab);
  }

  const navItems = (
    <>
      {
        tabs.map(({ id, text }) => (
          <NavItem key={id}>
            <NavLink
              role="tab"
              className={classNames(tabClasses, {active: activeTab === id})}
              onClick={() => {
                toggleTab(id);
              }}
            >
              {text}
            </NavLink>
          </NavItem>
        ))
      }
    </>
  )

  return (
    <div className={containerClasses} {...props}>
      <div className={navContainerClasses}>
        <Nav tabs className={navWrapperClasses} role="tablist">
          {navItems}
        </Nav>
      </div>
      <TabContent activeTab={activeTab}>
        {
          tabs.map(({ id, component }) => {
            const Component = component;

            return(
              <TabPane key={id} className={tabPaneClasses} tabId={id}>
                {Component && <Component />}
              </TabPane>
            )
          })
        }
      </TabContent>
    </div>
  );
};

TabContainer.propTypes = {
  tabs: PropTypes.arrayOf({
    id: PropTypes.string,
    text: PropTypes.text,
    component: PropTypes.oneOfType([
      PropTypes.arrayOf(PropTypes.node),
      PropTypes.node
    ]),
  }).isRequired,
  noBody: PropTypes.bool,
  paneColor: PropTypes.string,
  navColor: PropTypes.string,
  className: PropTypes.string,
  navClassName: PropTypes.string,
  variant: PropTypes.string,
};

TabContainer.defaultProps = {
  className: '',
  navClassName: '',
  paneColor: colors.TRANSPARENT, // black blue white transparent
  navColor: colors.TRANSPARENT, // black gray blue white transparent
  noBody: false,
  variant: variants.DEFAULT, // default wide modal
};

export default TabContainer;
