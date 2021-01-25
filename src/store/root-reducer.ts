import { combineReducers } from 'redux';

function userStorage(state, { type, payload }) {
  switch (type) {
    case 'SET_USER_INFO_ACTION':
      return { ...state, user: payload };
    default:
      return state;
  }
}

export const rootReducer = combineReducers({ user: userStorage });
