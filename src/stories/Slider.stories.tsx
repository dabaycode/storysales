import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Slider } from 'pages/EditorPage/_components/widgets/SliderWidget/_components';

const Slider2StoryContainer = ({ children }: any) => {
  const [value, setValue] = useState(55);

  const handleChange = (params: any) => {
    setValue(params);
  };

  return children({
    onChange: handleChange,
    value
  });
};

storiesOf('Slider', module)
  .addParameters({
    component: Slider,
    componentSubtitle: ''
  })
  .add('Slider simple', () => (
    <Slider2StoryContainer>
      {({ value, onChange }: any) => (
        <div style={{ padding: '20px 40px' }}>
          <Slider onChange={onChange} value={value} />
        </div>
      )}
    </Slider2StoryContainer>
  ));
