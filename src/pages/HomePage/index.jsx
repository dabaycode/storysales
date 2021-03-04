import React, { memo, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@components/layout';
import {
  SwipeUpWidget,
  TextWidget,
  SliderWidget,
  MATERIAL_ICONS
} from '@/pages/EditorPage/_components/widgets';
import { getArrayOfNumbers } from 'utils';
import { pages } from './_constants';
import { WidgetThemes } from '../EditorPage/_components/widgets/_components/WidgetThemes';

const fontFamilies = ['Roboto', 'Arial', 'Calibry', 'Imact', 'Lobster'];
const fontSizes = [8, 10, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72];
const opacities = getArrayOfNumbers({
  length: 101,
  isStrings: true,
  postfix: '%'
});

const SwipeUpWrapper = () => {
  const [params, setParams] = useState({
    text: 'default text',
    fontFamily: 'Roboto',
    fontSize: 16,
    color: '#000000',
    url: '',
    icon: {
      name: 'IconChevronCircleUp',
      MaterialIcon: MATERIAL_ICONS.IconChevronCircleUp
    }
  });

  const handleChange = useCallback((newParams) => setParams(newParams), []);

  return (
    <>
      <SwipeUpWidget params={params} onChangeParams={handleChange} />
      <br />
      <SwipeUpWidget
        fontFamilies={fontFamilies}
        fontSizes={fontSizes}
        isEditor
        params={params}
        onChangeParams={handleChange}
      />
    </>
  );
};

const TextWidgetWrapper = () => {
  const [params, setParams] = useState({
    text: 'default text',
    fontFamily: 'Roboto',
    fontSize: 16,
    align: 'center',
    color: '#000000',
    withFill: false,
    opacity: opacities[0]
  });

  const handleChange = useCallback((newParams) => setParams(newParams), []);

  return (
    <TextWidget
      fontFamilies={fontFamilies}
      fontSizes={fontSizes}
      isEditor
      opacities={opacities}
      params={params}
      onChange={handleChange}
    />
  );
};

const SliderWidgetWrapper = () => {
  const [value, setValue] = useState(50);
  const [params, setParams] = useState({
    color: 'white',
    emoji: {
      colons: ':slightly_smiling_face:',
      emoticons: (3)[(':)', '(:', ':-)')],
      id: 'slightly_smiling_face',
      name: 'Slightly Smiling Face',
      native: '🙂',
      short_names: ['slightly_smiling_face'],
      skin: null,
      unified: '1f642'
    },
    text: 'default text'
  });

  const handleChange = useCallback((newValue) => setValue(newValue), []);
  const handleChangeParams = useCallback((newParams) => setParams(newParams), []);

  return (
    <SliderWidget
      isEditor
      params={params}
      value={value}
      onChange={handleChange}
      onChangeParams={handleChangeParams}
    />
  );
};

const WidgetThemesWrapper = () => {
  const [value, setValue] = useState('white');

  const handleChange = useCallback((newValue) => setValue(newValue), []);

  return <WidgetThemes selectedColor={value} onChange={handleChange} />;
};

export const HomePage = memo(() => (
  <Layout center>
    <nav>
      <ul>
        {pages.map((item) => (
          <li key={item.name}>
            <Link target="_blank" to={item.href}>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
    <br />
    <br />
    <br />
    <br />
    <br />
    <SwipeUpWrapper />
    <br />
    <br />
    <br />
    <br />
    <br />
    <TextWidgetWrapper />

    <br />
    <br />
    <br />
    <br />
    <br />
    <SliderWidgetWrapper />

    <WidgetThemesWrapper />
  </Layout>
));
