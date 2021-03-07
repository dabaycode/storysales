import React from 'react';
import { DropdownToggle as DropdownToggleComponent } from 'reactstrap';
import { Button } from '@components';
import './DropdownToggle.scss';

const CLASS_NAME = 'DropdownToggle';

type PropsType = {
  component?: React.ReactNode;
  [key: string]: any;
};

export const DropdownToggle = ({ component = null, ...props }: PropsType) => {
  console.log(props);

  if (component) {
    const Component: any = component;

    return (
      <div className="d-flex flex-row flex-nowrap">
        <DropdownToggleComponent className="w-0 px-0 flex-basis-0" color="link" split />
        <Component className={`${CLASS_NAME}`} {...props} />
      </div>
    );
  }

  return (
    <div className="d-flex flex-row flex-nowrap">
      <DropdownToggleComponent className="w-0 px-0" color="link" split />
      <Button className={`${CLASS_NAME}`} {...props} />
    </div>
  );
};
