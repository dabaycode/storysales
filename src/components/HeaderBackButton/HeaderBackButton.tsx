import { useHistory } from 'react-router-dom';
import React, { useCallback } from 'react';
import block from 'bem-cn';
import { Icon } from '@components';
import './HeaderBackButton.scss';

const b = block('HeaderBackButton');

export const HeaderBackButton: React.FC = () => {
  const history = useHistory();

  const handleGoBack = useCallback(() => {
    history.goBack();
  }, []);

  return (
    <button className={b()} onClick={handleGoBack}>
      <Icon className={b('icon').toString()} name="back-fresh" variant="editor" />
    </button>
  );

  // <HeaderButton
  //   color="transparent"
  //   icon="back-fresh"
  //   iconVariant="editor"
  //   onClick={handleGoBack}
  // />
};
