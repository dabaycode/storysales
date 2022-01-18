import React, { useEffect } from 'react';
import './StoryGroupsTab.scss';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { fetchGroupsAnalytic } from '@features';
import { RootState, useAppDispatch } from '@store';
import Skeleton from 'react-loading-skeleton';
import { Link, useParams } from 'react-router-dom';
import { Duration } from 'luxon';

const b = block('StoryGroupsTab');

export const StoryGroupsTab = () => {
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  const groups = useSelector((store: RootState) => store.groupsAnalytic.data);
  const status = useSelector((store: RootState) => store.groupsAnalytic.status);
  const range = useSelector((store: RootState) => store.storiesAnalyticsGroup.range);

  useEffect(() => {
    if (appId) {
      dispatch(fetchGroupsAnalytic({ appId, range }));
    }
  }, [appId, range, dispatch]);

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
                  <p className={b('tableText', { bold: true })}>Story groups</p>
                </div>
                <div className={b('tableCol', { head: true })}>
                  <p className={b('tableText', { bold: true })}>Open</p>
                </div>
                <div className={b('tableCol', { head: true })}>
                  <p className={b('tableText', { bold: true })}>Impression</p>
                </div>
                <div className={b('tableCol', { head: true })}>
                  <p className={b('tableText', { bold: true })}>Duration</p>
                </div>
                <div className={b('tableCol', { head: true })}>
                  <p className={b('tableText', { bold: true })}>Clicks</p>
                </div>
              </div>

              <div className={b('tableContent')}>
                {groups.map((item) => (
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
                      <p className={b('tableText')}>
                        {item.statistic?.duration
                          ? Duration.fromMillis(item.statistic?.duration * 1000).toFormat(
                              'hh:mm:ss'
                            )
                          : '00:00:00'}
                      </p>
                    </div>

                    <div className={b('tableCol')}>
                      <p className={b('tableText')}>{item.statistic?.click || 0}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p>No groups. No data.</p>
          )}
        </>
      )}
    </div>
  );
};
