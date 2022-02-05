import React, { useEffect, useCallback } from 'react';
import block from 'bem-cn';
import './MessagesContainer.scss';
import { useSelector } from 'react-redux';
import { informSlice } from '@features';
import { nanoid } from 'nanoid';
import { InformMessage } from '@features/inform/components/InformMessage/InformMessage';
import { RootState, useAppDispatch } from '../../../../store';

const contaner = block('MessagesContainer');

export const MessagesContainer: React.FunctionComponent = () => {
  const storeMessages = useSelector((store: RootState) => store.inform.messages);
  const dispatch = useAppDispatch();

  const closeMessage = useCallback(
    (id: string) => {
      dispatch(informSlice.actions.removeMessage(id));
    },
    [dispatch]
  );

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (storeMessages.length) {
      if (storeMessages.length > 5) {
        dispatch(
          informSlice.actions.removeAllButOne(storeMessages[storeMessages.length - 1].id as string)
        );
      } else {
        timeout = setTimeout(() => {
          closeMessage(storeMessages[storeMessages.length - 1].id as string);
        }, 3000);
      }
    }

    return () => clearTimeout(timeout);
  }, [storeMessages, closeMessage, dispatch]);

  if (!storeMessages.length) {
    return null;
  }

  return (
    <section className={contaner()}>
      {storeMessages.map((item) => (
        <InformMessage
          closeMessage={closeMessage}
          id={item.id || nanoid(6)}
          key={item.id}
          progress={item.progress}
          text={item.text}
          type={item.type}
        />
      ))}
    </section>
  );
};
