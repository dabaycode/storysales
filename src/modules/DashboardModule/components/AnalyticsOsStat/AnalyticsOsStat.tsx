import React, { useEffect, useState } from 'react';
import { API } from '@services';
import { useTranslation } from 'react-i18next';
import { IconStatAndroid, IconStatIos, IconStatWeb } from '@components';
import { AnalyticsPercentageTable } from '../AnalyticsPercentageTable';
import './AnalyticsOsStat.scss';

interface AnalyticsOsStat {
  appId: string;
  dateFrom: string;
  dateTo: string;
}

enum OsType {
  IOS = 'ios',
  WEB = 'web',
  ANDROID = 'android'
}

interface OsStat {
  icon: JSX.Element;
  title: string;
  value: number;
}

export const AnalyticsOsStat: React.FC<AnalyticsOsStat> = ({ appId, dateFrom, dateTo }) => {
  const [osStats, setOstats] = useState<OsStat[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useTranslation();

  const osTranslation = {
    ios: t('dashboard.analytics.ios'),
    web: t('dashboard.analytics.web'),
    android: t('dashboard.analytics.android')
  };

  const getOsType = (os: string) => {
    if (os.includes('ios')) {
      return OsType.IOS;
    }

    if (os.includes('android')) {
      return OsType.ANDROID;
    }

    return OsType.WEB;
  };

  const getOsIcon = (os: OsType) => {
    switch (os) {
      case OsType.IOS:
        return <IconStatIos />;
      case OsType.ANDROID:
        return <IconStatAndroid />;
      case OsType.WEB:
        return <IconStatWeb />;
      default:
        return null;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      const { data } = await API.analytics.getReport({
        appId,
        unit: 'os',
        dateFrom,
        dateTo
      });

      if (data.data && !data.error) {
        setOstats(
          data.data.items
            ?.map((item: any) => {
              const deviceType = getOsType(item.value);

              return {
                icon: getOsIcon(deviceType),
                title: osTranslation[deviceType],
                value: item.total
              };
            })
            .reduce((acc: any, item: any) => {
              const existingItem = acc.find((i: any) => i.title === item.title);
              if (existingItem) {
                existingItem.value += item.value;
              } else {
                acc.push(item);
              }
              return acc;
            }, []) ?? []
        );
      }

      setIsLoading(false);
    };

    if (dateFrom && dateTo) {
      fetchData();
    }
  }, [dateFrom, dateTo, appId]);

  useEffect(() => {
    if (!osStats?.length && !isLoading) {
      setOstats([
        {
          icon: <IconStatIos />,
          title: osTranslation[OsType.IOS],
          value: 0
        },
        {
          icon: <IconStatAndroid />,
          title: osTranslation[OsType.ANDROID],
          value: 0
        },
        {
          icon: <IconStatWeb />,
          title: osTranslation[OsType.WEB],
          value: 0
        }
      ]);
    }
  }, [osStats, isLoading]);

  return (
    <AnalyticsPercentageTable
      isLoading={isLoading}
      items={osStats}
      title={t('dashboard.analytics.os')}
    />
  );
};
