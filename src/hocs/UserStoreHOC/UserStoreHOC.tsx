import React from 'react';
import { observer } from 'mobx-react';

@observer
class AuthHOCWrapped extends React.Component {
  render() {
    return <div>AuthHOCWrapped</div>;
  }
}

export const UserStoreHOC = <AuthHOCWrapped />;
