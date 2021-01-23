import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { ButtonToolbar } from 'reactstrap'
import { Button, SwitchButton } from 'components/button'

const StoriesActions = ({ className }) => {
  const actionsClasses = classNames(
    'stories-actions d-grid gap-0_75 grid-cols-auto flex-nowrap',
    className
  )

  return (
    <ButtonToolbar className={actionsClasses}>
      <SwitchButton
        color="white"
        id="exampleCustomSwitch2"
        label="Active"
        name="customSwitch"
        size="xs"
      />
      <Button color="white" iconName="chart" size="xs" text="Analytics" uppercase />
      <Button
        color="white"
        href="/settings"
        iconName="settings"
        size="xs"
        tag="a"
        text="Settings"
        uppercase
      />
      <Button color="white" iconName="delete" onlyIcon size="xs" text="Delete" />
    </ButtonToolbar>
  )
}

StoriesActions.propTypes = {
  className: PropTypes.string
}

StoriesActions.defaultProps = {
  className: ''
}

export default StoriesActions
