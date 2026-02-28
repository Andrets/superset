import { useSelector } from 'react-redux';
import { getSelectorsFromStorage } from './utils';
import { RootState } from '../../../types';

export const useLocalStorageSelectors = () => {
  const rlsData = useSelector((state: RootState) => state.orders);

  const orderId = rlsData?.orders?.selectedValue?.id;
  const companyId = rlsData?.companies?.selectedValue?.id;
  const dashboardId = useSelector<any, number>(
    ({ dashboardInfo }) => dashboardInfo?.id,
  );
  const userId = useSelector<any, number>(({ user }) => user?.userId);
  if (!orderId || !companyId || !dashboardId || !userId) return;

  return getSelectorsFromStorage(userId, dashboardId, orderId, companyId);
};
