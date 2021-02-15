import React from 'react';
import { observer } from 'mobx-react';
import { authStore } from '_store';

type PropsType = {
  authStore: any;
  children: React.ReactNode;
};

@observer
class AuthHOC extends React.Component<PropsType> {
  render() {
    return (
      <div>{this.props.children}</div>
      // <AuthStoreContext.Provider value={authStore}>{this.props.children}</AuthStoreContext.Provider>
    );
  }
}

export { AuthHOC };
