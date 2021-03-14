import React, { memo, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '@layouts';
import { SwipeUpWidget, TextWidget, SliderWidget, QuestionWidget, MATERIAL_ICONS } from '@pages';
import { getArrayOfNumbers } from '@utils';
import { Select } from '@custom';
import { EllipseWidget, RectangleWidget, WidgetThemes } from '../EditorPage/_components/widgets';
import { pages } from './_constants';

const fontFamilies = ['Roboto', 'Arial', 'Calibry', 'Imact', 'Lobster'].map((i) => ({
  id: i,
  label: i
}));
const fontSizes = [8, 10, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72].map((i) => ({ id: i, label: i }));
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
    emoji: '🙂',
    // : {
    //   colons: ':slightly_smiling_face:',
    //   emoticons: (3)[(':)', '(:', ':-)')],
    //   id: 'slightly_smiling_face',
    //   name: 'Slightly Smiling Face',
    //   native: '🙂',
    //   short_names: ['slightly_smiling_face'],
    //   skin: null,
    //   unified: '1f642'
    // },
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

const QuestionWidgetWrapper = ({ isEditor, isReadOnly }: any) => {
  const [selected, seSelected] = useState();
  const [params, setParams] = useState({
    question: 'question',
    confirm: 'Yes',
    decline: 'No'
  });

  const handleChange = useCallback(({ value }) => seSelected(value), []);
  const handleChangeParams = useCallback((newValue) => setParams(newValue), []);

  return (
    <QuestionWidget
      isEditor={isEditor}
      isReadOnly={isReadOnly}
      params={params}
      value={selected}
      onChange={handleChange}
      onChangeParams={handleChangeParams}
    />
  );
};

const SelectWrapper = () => {
  const [selected, seSelected] = useState();

  const handleChange = useCallback(({ value }) => seSelected(value), []);

  return (
    <Select
      fieldName="Select option"
      options={fontFamilies}
      placeholder="Select option"
      selected={selected}
      onChange={handleChange}
    />
  );
};

const RectangleWrapper = ({ isEditor, isReadOnly }: any) => {
  const [params, setParams] = useState({
    fillColor: '',
    fillBorderRadius: '',
    fillOpacity: '',
    strokeThickness: '',
    strokeColor: '',
    strokeOpacity: ''
  });

  const handleChangeParams = useCallback((newValue) => setParams(newValue), []);

  return (
    <RectangleWidget
      isEditor={isEditor}
      isReadOnly={isReadOnly}
      opacities={opacities}
      params={params}
      title="Rectangle"
      onChangeParams={handleChangeParams}
    />
  );
};

const EllipseWrapper = ({ isEditor, isReadOnly }: any) => {
  const [params, setParams] = useState({
    fillColor: '',
    fillOpacity: '',
    strokeThickness: '',
    strokeColor: '',
    strokeOpacity: ''
  });

  const handleChangeParams = useCallback((newValue) => setParams(newValue), []);

  return (
    <EllipseWidget
      isEditor={isEditor}
      isReadOnly={isReadOnly}
      opacities={opacities}
      params={params}
      title="Ellipse"
      onChangeParams={handleChangeParams}
    />
  );
};

const style = {
  display: 'flex',
  width: '100%',
  marginBottom: '30px',
  justifyContent: 'space-around'
};

export const HomePage = memo(() => (
  <AppLayout center>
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

    <div style={style}>
      <div>
        <EllipseWrapper />
      </div>
      <div>
        <EllipseWrapper isEditor />
      </div>
      <div>
        <EllipseWrapper isReadOnly />
      </div>
    </div>

    <div style={style}>
      <div>
        <RectangleWrapper />
      </div>
      <div>
        <RectangleWrapper isEditor />
      </div>
      <div>
        <RectangleWrapper isReadOnly />
      </div>
    </div>

    <div style={style}>
      <div>
        <QuestionWidgetWrapper />
      </div>
      <div>
        <QuestionWidgetWrapper isEditor />
      </div>
      <div>
        <QuestionWidgetWrapper isReadOnly />
      </div>
    </div>

    <div style={style}>
      <div>
        <SliderWidgetWrapper />
      </div>
      <div>
        <WidgetThemesWrapper />
      </div>
      <div>
        <SwipeUpWrapper />
        <SelectWrapper />
        <TextWidgetWrapper />
      </div>

      <div style={style}>
        <div>
          <SwipeUpWrapper />
        </div>
        <div>
          <SelectWrapper />
        </div>
        <div>
          <div />
        </div>
      </div>
    </div>
  </AppLayout>
));
