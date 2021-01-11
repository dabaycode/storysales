import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { ButtonToolbar } from 'reactstrap';
import { Button, SwitchButton } from 'components/button/index';

const StoriesActions = ({ className }) => {
  const actionsClasses = classNames('stories-actions d-grid gap-0_75 grid-cols-auto flex-nowrap', className)

  return (
    <ButtonToolbar className={actionsClasses}>
      <SwitchButton id="exampleCustomSwitch2" name="customSwitch" label="Active" color="white" size="xs" />
      <Button color="white" size="xs" text="Analytics" iconName="chart" uppercase />
      <Button color="white" size="xs" text="Settings" iconName="settings" uppercase tag="a" href="/settings" />
      <Button color="white" size="xs" text="Delete" iconName="delete" onlyIcon />
    </ButtonToolbar>
  );
};

StoriesActions.propTypes = {
  className: PropTypes.string,
};

StoriesActions.defaultProps = {
  className: '',
};

export default StoriesActions;
