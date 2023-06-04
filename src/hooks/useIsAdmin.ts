import { UserRole } from '@features/user/types';
import { RootState } from '@store';
import { useSelector } from 'react-redux';

export const useIsAdmin = () => {
  const role = useSelector((store: RootState) => store.user.user.role);

  return role === UserRole.ADMIN;
};
