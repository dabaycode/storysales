import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchInitUser } from '@features';
import { RootState } from '@store';
import { Auth } from '@utils';

export const useAuth = () => {
  const history = useHistory();
  const dispatch = useDispatch();
  const user = useSelector((store: RootState) => store.user.user);

  useEffect(() => {
    if (!Auth.isLoggedIn) {
      history.push('/');
    } else if (!user.id) {
      dispatch(fetchInitUser());
    }
  }, [history, user, dispatch]);
};
