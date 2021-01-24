import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { Button } from 'components/button'
import SidemenuLink from './sidemenu-link'
import './sidemenu.scss'

const Sidemenu = ({ className, ...props }) => {
  const sidemenuContainerClasses = classNames(
    'sidemenu-container bg-black d-flex flex-column align-items-center position-fixed',
    className
  )
  const sidemenuClasses = 'sidemenu d-flex flex-column w-100'

  const submenuContainerClasses = classNames(
    'sidemenu-submenu-container bg-dark d-flex flex-column align-items-center w-13_75 position-fixed',
    className
  )
  const submenuClasses = 'sidemenu-submenu flex-column w-100 d-grid gap-0_75 p-0_75'
  const submenuButtonClasses = 'sidemenu-submenu-button'

  const items = [
    { iconName: 'text-1', text: 'Text', id: '1', active: true },
    { iconName: 'lightning', text: 'Widget', id: '2' },
    { iconName: 'sticker', text: 'Sticker', id: '3' }
  ]

  return (
    <>
      <nav className={sidemenuContainerClasses}>
        <div className={sidemenuClasses}>
          {items &&
            items.map(({ iconName, text, id, active }) => (
              <SidemenuLink key={id} active={active} iconName={iconName} text={text} />
            ))}
        </div>
      </nav>
      <div className={submenuContainerClasses}>
        <div className={submenuClasses}>
          <Button
            className={submenuButtonClasses}
            color="black"
            iconName="text-2"
            iconVariant="editor"
            size="lg"
            text="Text"
          />
          <Button
            className={submenuButtonClasses}
            color="black"
            iconName="rectangle"
            iconVariant="editor"
            size="lg"
            text="Rectangle"
          />
          <Button
            className={submenuButtonClasses}
            color="black"
            iconName="ellipse"
            iconVariant="editor"
            size="lg"
            text="Ellipse"
          />
        </div>
      </div>
    </>
  )
}

Sidemenu.propTypes = {
  className: PropTypes.string
}

Sidemenu.defaultProps = {
  className: ''
}

export default Sidemenu
