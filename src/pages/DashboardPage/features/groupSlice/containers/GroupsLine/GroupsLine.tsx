import React from 'react';
import block from 'bem-cn';
import './GroupsLine.scss';
import { Icon } from '@components';

const b = block('GroupsLine');

export const GroupsLine: React.FunctionComponent = (props) => (
  <div className={b()}>
    <div className={b('groupsList')}>
      <div className={b('groupItem')}>
        <button className={b('addGroup')}>
          <Icon className={b('addGroupIcon').toString()} name="add" variant="editor" />
        </button>
        Add group
      </div>
    </div>
  </div>
);
