import React, { useEffect, useState } from 'react';
import { API } from '@services';
import { useTranslation } from 'react-i18next';
import { PieChart } from '@components';
import { useIsMobile } from '@hooks';
import './AnalyticsAppsStat.scss';

interface AnalyticsAppsStatProps {
  dateFrom: string;
  dateTo: string;
}

export const AnalyticsAppsStat: React.FC<AnalyticsAppsStatProps> = ({ dateFrom, dateTo }) => {
  const [appsStats, setAppsStats] = useState<{ label: string; value: number }[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useIsMobile();

  const { t } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      const { data } = await API.analytics.getReport({
        unit: 'app',
        dateFrom,
        dateTo
      });

      if (data.data && !data.error) {
        setAppsStats(
          data.data.items?.map((item: any) => ({
            label: item.value,
            value: item.total
          })) ?? []
        );
      }

      setIsLoading(false);
    };

    if (dateFrom && dateTo) {
      fetchData();
    }
  }, [dateFrom, dateTo]);

  useEffect(() => {
    if (!appsStats.length && !isLoading) {
      setAppsStats([
        {
          label: t('dashboard.analytics.allApps'),
          value: 1
        }
      ]);
    }
  }, [appsStats, isLoading]);

  return (
    <PieChart
      data={appsStats}
      height={isMobile ? 100 : 200}
      isLoading={isLoading}
      width={isMobile ? 100 : 200}
    />
  );
};
