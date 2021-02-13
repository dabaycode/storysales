import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { select } from '@storybook/addon-knobs';
import { SliderWidget } from 'pages/EditorPage/_components/widgets';

const options = {
  purple: 'purple',
  blue: 'blue',
  darkBlue: 'darkBlue',
  white: 'white',
  green: 'green',
  orange: 'orange',
  orangeRed: 'orangeRed',
  yellow: 'yellow',
  black: 'black'
};

const Slider2StoryContainer = ({ children }: any) => {
  const [value, setValue] = useState(55);
  const [text, setText] = useState('');

  const handleChange = (params: any) => {
    setValue(params);
  };

  const handleChangeText = (params: any) => {
    setText(params);
  };

  return children({
    onChange: handleChange,
    onChangeText: handleChangeText,
    text,
    value
  });
};

storiesOf('Widgets', module)
  .addParameters({
    component: SliderWidget,
    componentSubtitle: ''
  })
  .add('SliderWidget', () => (
    <Slider2StoryContainer>
      {({ value, text, onChange, onChangeText }: any) => (
        <div style={{ padding: '20px 40px' }}>
          {/* <SliderWidget
            color={select('Color', options, options[0])}
            text={text}
            value={value}
            onChange={onChange}
            onChangeText={onChangeText}
          /> */}
        </div>
      )}
    </Slider2StoryContainer>
  ));
