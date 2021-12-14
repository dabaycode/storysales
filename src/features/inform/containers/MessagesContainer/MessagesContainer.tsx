import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import './MessagesContainer.scss';
import { useSelector } from 'react-redux';
import { informSlice } from '@features';
import { InformMessage } from '@features/inform/components/InformMessage/InformMessage';
import { RootState, useAppDispatch } from '../../../../store';

const contaner = block('MessagesContainer');

export const MessagesContainer: React.FunctionComponent = () => {
  const storeMessages = useSelector((store: RootState) => store.inform.messages);

  const [messages, setMessages] = useState(storeMessages);
  const dispatch = useAppDispatch();

  const closeMessage = (id: number) => {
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
        <InformMessage closeMessage={closeMessage} id={index} text={item.text} type={item.type} />
      ))}
    </section>
  );
};
