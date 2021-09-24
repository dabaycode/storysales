import React from 'react';
import block from 'bem-cn';
import { Link } from 'react-router-dom';
import './NavButton.scss';
import { IconBack } from '@components';

interface Props {
  text: string;
  link: string;
}

const b = block('NavButton');

export const NavButton: React.FunctionComponent<Props> = ({ text, link }) => (
  <Link className={b()} to={link}>
    <IconBack className={b('icon')} />
    {text}
  </Link>
);
