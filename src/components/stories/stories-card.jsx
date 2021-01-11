import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import Icon from 'components/icon/icon';
import { Button } from 'components/button/index'
import StoriesCardActions from './stories-card-actions';
import StoriesEditorActions from './stories-editor-actions';
import './stories-card.scss';

const variants = {
  ADD: 'add',
  TEXT: 'text',
  DEFAULT: 'default',
}

const StoriesCard = ({ variant, editor, className }) => {
  const isAdd = variant === variants.ADD;
  const isText = variant === variants.TEXT;
  const isDefault = variant === variants.DEFAULT;

  const cardContainerClasses = classNames('d-block position-relative flex-shrink-0', {
    'hoverable': isDefault,
  });

  const cardClasses = classNames('stories-card d-flex flex-shrink-0 bg-white rounded position-relative', className, {
    'stories-card-editor': editor,
  });

  const cardOverlayClasses = 'stories-card-overlay position-absolute d-flex flex-column align-items-center justify-content-end p-0_625 rounded bg-black bg-opacity-50';

  const cardAddClasses = classNames('stories-card d-flex flex-shrink-0 shadow bg-blue rounded position-relative', className, {
    'stories-card-editor': editor,
  });

  const cardAddOverlayClasses = 'stories-card-overlay position-absolute d-flex flex-column align-items-center justify-content-center p-0_625 rounded bg-white bg-opacity-40';
  const cardAddIconClasses = 'w-2_75 h-2_75 rounded-circle object-cover bg-white d-flex align-items-center justify-content-center text-black';

  const cardTextClasses = classNames('stories-card d-flex flex-shrink-0 shadow bg-blue rounded position-relative', className, {
    'stories-card-editor': editor,
  });

  const cardTextOverlayClasses = 'stories-card-overlay position-absolute d-grid gap-0_75 flex-column align-items-center justify-content-center p-2_5 rounded bg-dark';

  const actionsClasses = 'stories-card-overlay-actions flex-column w-100 d-grid gap-0_75';
  const buttonClasses = 'stories-card-button';


  if (editor && isAdd) {
    return (
      <span className={cardContainerClasses}>
        <span className={cardAddClasses} role="button" aria-label="Add" />
        <span className={cardAddOverlayClasses}>
          <span className={cardAddIconClasses}>
            <Icon name="plus-bold" />
          </span>
        </span>
      </span>
    )
  }

  if (editor && isText) {
    return (
      <div className={cardContainerClasses}>
        <div className={cardTextClasses} />
        <div className={cardTextOverlayClasses}>
          <div className={actionsClasses}>
            <Button className={buttonClasses} color="black" iconName="blank" iconVariant="editor" text="Blank Story" size="lg" />
            <Button className={buttonClasses} color="black" iconName="image" iconVariant="editor" text="Upload image" size="lg" />
            <Button className={buttonClasses} color="black" iconName="unsplash" iconVariant="editor" text="Unsplash" size="lg" />
            <Button className={buttonClasses} color="black" iconName="video" iconVariant="editor" text="Upload video" size="lg" />
            <Button className={buttonClasses} color="black" iconName="template" iconVariant="editor" text="Choose from template" size="lg" />
          </div>
        </div>
      </div>
    )
  }

  if (editor) {
    return (
      <div className={cardContainerClasses}>
        <div className={cardClasses} />
        <StoriesEditorActions />
      </div>
    )
  }

  if (!editor && isAdd) {
    return (
      <span className={cardContainerClasses}>
        <span className={cardAddClasses} role="button" aria-label="Add" />
        <span className={cardAddOverlayClasses}>
          <span className={cardAddIconClasses}>
            <Icon name="plus-bold" />
          </span>
        </span>
      </span>
    )
  }

  return (
    <div className={cardContainerClasses}>
      <div className={cardClasses} />
      <div className={cardOverlayClasses}>
        <StoriesCardActions />
      </div>
    </div>
  )
};

StoriesCard.propTypes = {
  variant: PropTypes.string,
  editor: PropTypes.bool,
  className: PropTypes.string,
};

StoriesCard.defaultProps = {
  variant: variants.DEFAULT,
  editor: false,
  className: '',
};

export default StoriesCard;
