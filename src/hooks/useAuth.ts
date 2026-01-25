import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { fetchInitUser } from '@features';
import { RootState, useAppDispatch } from '@store';
import { Auth } from '@utils';

export const useAuth = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useSelector((store: RootState) => store.user.user);

  useEffect(() => {
    if (!Auth.isLoggedIn) {
      navigate('/');
    } else if (!user.id) {
      dispatch(fetchInitUser());
    }
  }, [history, user, dispatch]);
};
