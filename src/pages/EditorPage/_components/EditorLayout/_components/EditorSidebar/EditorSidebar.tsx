import React from 'react';
import cn from 'classnames';
import { Link, Route, Switch } from 'react-router-dom';
import { Icon } from '@components';
import { EditorEmojiTab, EditorSimpleTab, EditorWidgetsTab } from './_components';
import './EditorSidebar.scss';

const CLASS_NAME = 'EditorSidebar';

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
  <div className={cn(CLASS_NAME)}>
    <nav className={cn(`${CLASS_NAME}__navigation`)}>
      {items.map(({ href, iconName }) => (
        <Link to={href}>
          <Icon name={iconName} variant="editor" />
        </Link>
      ))}
    </nav>
    <div className={`${CLASS_NAME}__main`}>
      <Switch>
        <Route component={EditorSimpleTab} path="/editor/simple" />
        <Route component={EditorWidgetsTab} path="/editor/widgets" />
        <Route component={EditorEmojiTab} path="/editor/emoji" />
      </Switch>
    </div>
  </div>
);
