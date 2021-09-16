import React from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import { Icon } from '@components';
import { Button } from '@custom';

import './AuthPageMessage.scss';

const b = block('AuthPageMessage');
const AUTH_LAYOUT_CLASSNAME = 'AuthLayout';
const AUTH_PAGE_MESSAGE_CLASSNAME = 'AuthPageMessage';

interface Props {
  email: string;
  onClick: () => void;
  submitting?: boolean;
}

export const AuthPageMessage: React.FunctionComponent<Props> = (props) => {
  const { onClick, email, submitting } = props;

  return (
    <section className={b()}>
      <Icon className={cn(`${AUTH_PAGE_MESSAGE_CLASSNAME}__icon`)} name="circle-success" />
      <h2 className={cn(`${AUTH_LAYOUT_CLASSNAME}__title`)}>Congratulations!</h2>
      <p className={cn(`${AUTH_LAYOUT_CLASSNAME}__title`)}>
        Confirm your email ({props.email}) and start using StorySDK
      </p>
      <Button
        block
        buttonClassName={cn(`${AUTH_PAGE_MESSAGE_CLASSNAME}__btn`)}
        text="Resent confirmation"
        // disabled={invalid || submitting || pristine}
        type="submit"
        onClick={onClick}
      />

      <p className={cn(`${AUTH_PAGE_MESSAGE_CLASSNAME}__timer-text`)}>
        You can resend confirmation via 01:00
      </p>
    </section>
  );
};
