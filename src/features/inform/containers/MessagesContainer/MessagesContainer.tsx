import React, { useEffect, useState } from 'react';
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

  const [messages, setMessages] = useState(storeMessages);
  const dispatch = useAppDispatch();

  const closeMessage = (id: string) => {
    dispatch(informSlice.actions.removeMessage(id));
  };

  useEffect(() => {
    setMessages(storeMessages);
  }, [storeMessages]);

  if (!messages.length) {
    return null;
  }

  return (
    <section className={contaner()}>
      {messages.map((item, index) => (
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
