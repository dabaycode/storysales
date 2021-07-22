import React, { ChangeEvent } from 'react';
import block from 'bem-cn';
import {
  Gif,
  Grid,
  SearchBar,
  SearchContextManager,
  SuggestionBar,
  SearchContext
} from '@giphy/react-components';
import { GiphyFetch } from '@giphy/js-fetch-api';
import { IGif } from '@giphy/js-types';
import './GiphyWidgetList.scss';
import { useAppDispatch } from '../../../../../../../redux/store';
import editorSlice, {
  StoryObjectType
} from '../../../../../../../redux/features/editorFeature/editorSlice';

const giphyFetch = new GiphyFetch('Oy86PFXScJZ4XlmDyfUBFuhITBlXZdJN');

const b = block('GiphyWidgetList');

interface Props {}

const GiphyWidgetListComponent: React.FunctionComponent<Props> = (props) => {
  const dispatch = useAppDispatch();
  const { fetchGifs, searchKey } = React.useContext(SearchContext);

  const handleGifClick = (gif: IGif) => {
    dispatch(
      editorSlice.actions.pushObject({
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          rotate: 0
        },
        content: {
          type: StoryObjectType.GIPHY,
          style: {
            gif
          }
        }
      })
    );
  };

  return (
    <div className={b()}>
      <SearchBar className={b('search')} placeholder="Search GIPHY" />
      <div className={b('grid')}>
        <Grid
          columns={2}
          fetchGifs={fetchGifs}
          gutter={8}
          key={searchKey}
          noLink
          width={200}
          onGifClick={handleGifClick}
        />
      </div>
    </div>
  );
};

export const GiphyWidgetList = () => (
  <SearchContextManager apiKey="Oy86PFXScJZ4XlmDyfUBFuhITBlXZdJN">
    <GiphyWidgetListComponent />
  </SearchContextManager>
);
