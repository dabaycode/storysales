import React from 'react';
import { storiesOf } from '@storybook/react';
import { boolean, text } from '@storybook/addon-knobs';
import { TextWidget } from 'pages/EditorPage/_components/widgets';

const TextWidgetStoryContainer = ({ children }: any) =>
  // const [value, setValue] = useState(55);
  // const [text, setText] = useState('');

  // const handleChange = (params: any) => {
  //   setValue(params);
  // };

  // const handleChangeText = (params: any) => {
  //   setText(params);
  // };

  children({
    // onChange: handleChange,
    // onChangeText: handleChangeText,
    // text,
    // value
  });

storiesOf('Widgets', module)
  .addParameters({
    component: TextWidget,
    componentSubtitle: ''
  })
  .add('TextWidget', () => (
    <TextWidgetStoryContainer>
      {() => (
        <div style={{ padding: '20px 40px' }}>
          {/* <TextWidget
            isEditor={boolean('isEditor', false)}
            // value={text('text', 'defaut')}
            // color={select('Colors', options, options[0])}
            // text={text}
            // value={value}
            // onChange={onChange}
            // onChangeText={onChangeText}
          /> */}
        </div>
      )}
    </TextWidgetStoryContainer>
  ));
