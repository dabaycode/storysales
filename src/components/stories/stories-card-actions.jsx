import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { ButtonToolbar } from 'reactstrap'
import { Button } from 'components/button'
import './stories-card-actions.scss'

const StoriesCardActions = ({ className }) => {
  const actionsClasses = classNames(
    'stories-card-actions align-items-center justify-content-between',
    className
  )

  return (
    <ButtonToolbar className={actionsClasses}>
      <Button color="white" size="xs" text="1" uppercase />
      <Button color="white" iconName="chart" onlyIcon size="xs" text="Analytics" />
      <Button color="white" iconName="copy-2" size="xs" text="Copy" uppercase />
      <Button color="white" iconName="delete" onlyIcon size="xs" text="Delete" />
    </ButtonToolbar>
  )
}

StoriesCardActions.propTypes = {
  className: PropTypes.string
}

StoriesCardActions.defaultProps = {
  className: ''
}

export default StoriesCardActions
