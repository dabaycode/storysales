import React, { useState } from 'react';
import { storiesOf } from '@storybook/react';
import { Slider2 } from './Slider2';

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

storiesOf('Slider2', module)
  .addParameters({
    component: Slider2,
    componentSubtitle: ''
  })
  .add('Drop simple', () => (
    <Slider2StoryContainer>
      {({ value, onChange }: any) => (
        <div style={{ padding: '20px 40px' }}>
          <Slider2 onChange={onChange} value={value} />
        </div>
      )}
    </Slider2StoryContainer>
  ));
