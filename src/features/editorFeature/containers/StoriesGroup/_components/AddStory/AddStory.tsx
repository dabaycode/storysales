import React, { FunctionComponent, useState } from 'react';
import block from 'bem-cn';
import './AddStory.scss';
import { Icon } from '@components';

const b = block('AddStory');

interface Props {
  onClick(): void;

  // buttons: Array<{
  //   title: string;
  //   icon: string;
  //   onClick(): void;
  // }>;
}

const AddStory: FunctionComponent<Props> = (props) => {
  const { onClick } = props;
  // const [isHover, setHover] = useState(false);

  // const handleMouseEnter = () => {
  //   setHover(true);
  // };

  // const handleMouseLeave = () => {
  //   setHover(false);
  // };

  return (
    <div className={b()} role="button" tabIndex={0} onClick={onClick} onKeyDown={onClick}>
      <div className={b('circle')}>
        <Icon className={b('plus-icon').toString()} name="add" variant="editor" />
      </div>

      {/* <div className={b('button-group')}>
        {buttons.map(({ title, icon, onClick }) => (
          <button className={b('button')} key={title} onClick={onClick}>
            <Icon className={b('btn-icon').toString()} name={icon} variant="editor" />
            <span className={b('btn-text')}>{title}</span>
          </button>
        ))}
      </div> */}
    </div>
  );
};

export default AddStory;
