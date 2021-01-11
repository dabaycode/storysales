import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { ButtonToolbar } from 'reactstrap';
import { Button } from 'components/button/index';
import './stories-editor-actions.scss'

const StoriesEditorActions = ({ className }) => {
  const containerClasses = classNames('stories-editor-actions-container align-items-center justify-content-between my-0_75', className)
  const actionsClasses = classNames('stories-editor-actions')

  return (
    <ButtonToolbar className={containerClasses}>
      <ButtonToolbar className={actionsClasses}>
        <Button color="white" size="xs" text="1" uppercase />
        <Button color="white" size="xs" text="#3E87F8" iconName="color" uppercase />
      </ButtonToolbar>
      <ButtonToolbar className={actionsClasses}>
        <Button color="white" size="xs" text="Copy" iconName="copy-2" uppercase />
        <Button color="white" size="xs" text="Delete" iconName="delete" onlyIcon />
      </ButtonToolbar>
    </ButtonToolbar>
  );
};

StoriesEditorActions.propTypes = {
  className: PropTypes.string,
};

StoriesEditorActions.defaultProps = {
  className: '',
};

export default StoriesEditorActions;
