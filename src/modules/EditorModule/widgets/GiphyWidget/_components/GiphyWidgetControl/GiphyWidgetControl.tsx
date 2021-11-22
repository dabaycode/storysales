import React from 'react';
import block from 'bem-cn';
import { Gif } from '@giphy/react-components';
import './GiphyWidgetControl.scss';
import { GiphyWidgetParamsType } from '../../_types';

const b = block('GiphyWidgetControl');

interface Props {
  params: GiphyWidgetParamsType;
}

export const GiphyWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params } = props;

  return (
    <div
      className={b()}
      style={{ opacity: params.widgetOpacity / 100, borderRadius: params.borderRadius }}
    >
      <img alt="" className={b('img')} src={params.gif} />
    </div>
  );
};
