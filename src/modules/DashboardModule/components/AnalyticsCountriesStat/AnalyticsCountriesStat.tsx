import React, { useEffect, useState } from 'react';
import { API } from '@services';
import { PieChart } from '@components';
import './AnalyticsCountriesStat.scss';
import { useIsMobile } from '@hooks';

interface AnalyticsCountriesStatProps {
  appId: string;
  dateFrom: string;
  dateTo: string;
}

export const AnalyticsCountriesStat: React.FC<AnalyticsCountriesStatProps> = ({
  appId,
  dateFrom,
  dateTo
}) => {
  const [countryStats, setCountryStats] = useState<{ label: string; value: number; id: string }[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      const { data } = await API.analytics.getReport({
        appId,
        unit: 'country',
        dateFrom,
        dateTo
      });

      if (data.data && !data.error) {
        setCountryStats(
          data.data?.map((item: any, index: number) => ({
            label: item.value,
            value: item.total,
            id: `${item.value}-${index}`
          })) ?? []
        );
      }

      setIsLoading(false);
    };

    if (dateFrom && dateTo) {
      fetchData();
    }
  }, [dateFrom, dateTo, appId]);

  useEffect(() => {
    if (!countryStats?.length && !isLoading) {
      setCountryStats([
        {
          label: 'Nowhere',
          value: 1,
          id: 'nowhere'
        }
      ]);
    }
  }, [countryStats, isLoading]);

  return (
    <PieChart
      data={countryStats}
      height={isMobile ? 100 : 200}
      isLoading={isLoading}
      width={isMobile ? 100 : 200}
    />
  );
};
