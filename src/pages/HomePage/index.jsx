import React, { memo, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from 'components/layout';
import { TextWidget } from 'pages/EditorPage/_components/widgets';
import { getArrayOfNumbers } from 'utils';
import { pages } from './_constants';

const fontFamilies = ['Roboto', 'Arial', 'Calibry', 'Imact', 'Lobster'];
const fontSizes = [8, 10, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72];
const opacities = getArrayOfNumbers({
  length: 101,
  isStrings: true,
  postfix: '%'
});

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

export const HomePage = memo(() => (
  <Layout center>
    <nav>
      <ul>
        {pages.map((item) => (
          <li>
            <Link key={item.name} target="_blank" to={item.href}>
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
    <TextWidgetWrapper />
  </Layout>
));
