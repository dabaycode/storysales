import { RootState, useAppDispatch } from '@store';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { fetchInitProducts } from '../productsSlice';

export const useFetchProducts = () => {
  const dispatch = useAppDispatch();
  const productsStatus = useSelector((store: RootState) => store.appManager.status);

  useEffect(() => {
    if (productsStatus === 'idle') {
      dispatch(fetchInitProducts());
    }
  }, [dispatch, productsStatus]);
};
