import React, { useEffect } from 'react';
import './StoryGroupsTab.scss';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { fetchGroupsAnalytic } from '@features';
import { RootState, useAppDispatch } from '@store';
import Skeleton from 'react-loading-skeleton';
import { Link, useParams } from 'react-router-dom';
import { t } from 'i18next';
import { shortEnglishHumanizer } from '@utils';

const b = block('StoryGroupsTab');

export const StoryGroupsTab = () => {
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  const groups = useSelector((store: RootState) => store.groupsAnalytic.data);
  const status = useSelector((store: RootState) => store.groupsAnalytic.status);
  const range = useSelector((store: RootState) => store.storiesAnalyticsGroup.range);
  const appsState = useSelector((store: RootState) => store.appManager);

  useEffect(() => {
    if (appId && range.from && range.to && appsState.status === 'loaded') {
      dispatch(fetchGroupsAnalytic({ appId, range }));
    }
  }, [appId, range, dispatch, appsState]);

  const renderGroup = (item: any) => {
    const watchDuration = shortEnglishHumanizer(item.statistic?.duration * 1000);

    // Duration.fromObject({ seconds: item.statistic?.duration })
    //   .normalize()
    //   .toObject();

    return (
      <div className={b('tableRow')} key={`group-${item.id}`}>
        <Link
          className={b('tableCol', { first: true, link: true })}
          to={`/dashboard/${appId}/analytics/${item.id}`}
        >
          <img className={b('tableGroupImg')} src={item.image} />
          <p className={b('tableText')}>{item.title}</p>
        </Link>

        <div className={b('tableCol')}>
          <p className={b('tableText')}>{item.statistic?.open || 0}</p>
        </div>

        <div className={b('tableCol')}>
          <p className={b('tableText')}>{item.statistic?.impression || 0}</p>
        </div>

        <div className={b('tableCol')}>
          <p className={b('tableText')}>{item.statistic?.duration ? `${watchDuration}` : '0s'}</p>
        </div>

        <div className={b('tableCol')}>
          <p className={b('tableText')}>{item.statistic?.click || 0}</p>
        </div>
      </div>
    );
  };

  return (
    <div className={b()}>
      {status === 'pending' ? (
        <div className={b('tableSkelet')}>
          <Skeleton
            height={64}
            style={{
              borderRadius: 12
            }}
            width="100%"
          />

          <Skeleton
            height={64}
            style={{
              borderRadius: 12
            }}
            width="100%"
          />

          <Skeleton
            height={64}
            style={{
              borderRadius: 12
            }}
            width="100%"
          />

          <Skeleton
            height={64}
            style={{
              borderRadius: 12
            }}
            width="100%"
          />

          <Skeleton
            height={64}
            style={{
              borderRadius: 12
            }}
            width="100%"
          />
        </div>
      ) : (
        <>
          {groups.length ? (
            <div className={b('table')}>
              <div className={b('tableHeader')}>
                <div className={b('tableCol', { first: true, head: true })}>
                  <p className={b('tableText', { bold: true })}>
                    {t('dashboard.analitycs.groups.title')}
                  </p>
                </div>
                <div className={b('tableCol', { head: true })}>
                  <p className={b('tableText', { bold: true })}>
                    {t('dashboard.analitycs.groups.open')}
                  </p>
                </div>
                <div className={b('tableCol', { head: true })}>
                  <p className={b('tableText', { bold: true })}>
                    {t('dashboard.analitycs.groups.impression')}
                  </p>
                </div>
                <div className={b('tableCol', { head: true })}>
                  <p className={b('tableText', { bold: true })}>
                    {t('dashboard.analitycs.groups.duration')}
                  </p>
                </div>
                <div className={b('tableCol', { head: true })}>
                  <p className={b('tableText', { bold: true })}>
                    {t('dashboard.analitycs.groups.clicks')}
                  </p>
                </div>
              </div>

              <div className={b('tableContent')}>{groups.map((item) => renderGroup(item))}</div>
            </div>
          ) : (
            <p>{t('dashboard.analitycs.groups.noData')}</p>
          )}
        </>
      )}
    </div>
  );
};
