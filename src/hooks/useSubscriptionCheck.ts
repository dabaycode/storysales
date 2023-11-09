import { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@store';
import { UserPlan, UserRole } from '@features/user/types';

export const useSubscriptionCheck = () => {
  const history = useHistory();
  const dispatch = useDispatch();
  const user = useSelector((store: RootState) => store.user.user);

  useEffect(() => {
    if (user.id && user.role !== UserRole.ADMIN && (!user.plan || user.plan === UserPlan.FREE)) {
      history.push('/account/plans');
    }
  }, [history, user, dispatch]);
};
