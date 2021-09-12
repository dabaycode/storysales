import React from 'react';
import block from 'bem-cn';
import { Gif } from '@giphy/react-components';
import './GiphyWidgetControl.scss';
import { GiphyWidgetParamsType } from '../../_types';

const b = block('GiphyWidgetControl');

interface Props {
  params: GiphyWidgetParamsType;
  width: number;
}

export const GiphyWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params, width } = props;

  return (
    <div className={b()}>
      <Gif className={b('gif')} gif={params.gif} hideAttribution noLink width={width} />
    </div>
  );
};
