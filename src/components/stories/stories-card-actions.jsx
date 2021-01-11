import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { ButtonToolbar } from 'reactstrap';
import { Button } from 'components/button/index';
import './stories-card-actions.scss'

const StoriesCardActions = ({ className }) => {
  const actionsClasses = classNames('stories-card-actions align-items-center justify-content-between', className)

  return (
    <ButtonToolbar className={actionsClasses}>
      <Button color="white" size="xs" text="1" uppercase />
      <Button color="white" size="xs" text="Analytics" iconName="chart" onlyIcon />
      <Button color="white" size="xs" text="Copy" iconName="copy-2" uppercase />
      <Button color="white" size="xs" text="Delete" iconName="delete" onlyIcon />
    </ButtonToolbar>
  );
};

StoriesCardActions.propTypes = {
  className: PropTypes.string,
};

StoriesCardActions.defaultProps = {
  className: '',
};

export default StoriesCardActions;
