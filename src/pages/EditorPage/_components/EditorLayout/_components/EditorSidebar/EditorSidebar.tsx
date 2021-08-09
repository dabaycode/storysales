import React from 'react';
import block from 'bem-cn';
import { NavLink, Route, Switch } from 'react-router-dom';
import { Icon } from '@components';
import { EditorEmojiTab, EditorSimpleTab, EditorWidgetsTab } from './_components';
import './EditorSidebar.scss';

const b = block('EditorSidebar');

type PropsType = {
  className?: string;
  [key: string]: any;
};

const items = [
  { iconName: 'text-1', href: '/editor/simple' },
  { iconName: 'lightning', href: '/editor/widgets' },
  { iconName: 'sticker', href: '/editor/emoji' }
];

export const EditorSidebar = ({ className = '' }: PropsType) => (
  <div className={b()}>
    <nav className={b('navigation')}>
      {items.map(({ href, iconName }) => (
        <NavLink activeClassName={b('link', { active: true })} className={b('link')} to={href}>
          <Icon className={b('icon').toString()} name={iconName} variant="editor" />
        </NavLink>
      ))}
    </nav>
    <div className={b('main')}>
      <Switch>
        <Route component={EditorSimpleTab} path="/editor/simple" />
        <Route component={EditorWidgetsTab} path="/editor/widgets" />
        <Route component={EditorEmojiTab} path="/editor/emoji" />
      </Switch>
    </div>
  </div>
);
