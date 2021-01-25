// import createSagaMiddleware from 'redux-saga';
import { createStore } from 'redux';
import { rootReducer } from './root-reducer';

// const isDev = process.env.NODE_ENV === 'development';

// const sagaMiddleware = isDev ? createSagaMiddleware(rootReducer);

export const ReduxStore = createStore(rootReducer);
