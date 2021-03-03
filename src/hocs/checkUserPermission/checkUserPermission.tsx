import React from 'react';
import { observer } from 'mobx-react';
import { userStore } from '_store';

const checkUserPermission = observer(
  (WrappedComponent: any): any =>
    class extends React.Component {
      componentDidMount() {
        if (!userStore.userInfo) {
          // eslint-disable-next-line no-console
          console.log('Go out!!!!');
        }
      }

      render() {
        return <WrappedComponent />;
      }
    }
);

export { checkUserPermission };
