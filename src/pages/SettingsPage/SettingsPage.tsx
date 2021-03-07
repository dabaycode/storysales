import React, { useCallback, useState } from 'react';
import { Header, HeaderButton } from '@components';
import { AppLayout } from '@layouts';
import cn from 'classnames';
import { Route, Switch, withRouter } from 'react-router-dom';
import { SETTINGS_ACCOUNTS_ROUTE, SETTINGS_ROUTE, SETTINGS_TEAM_ROUTE } from '@constants';
import { settingsPageTabs } from './_constants';
import { Tabs } from './_components/Tabs';
import { TeamTab } from './_components/TeamTab';
import { AccountsTabs } from './_components/AccountsTabs';
import './SettingsPage.scss';

// export const TabPane = ({
//   className = '',
//   children,
//   ...props
// }: {
//   className?: string;
//   children?: Array<React.ReactNode> | React.ReactNode;
// }) => {
//   const tabClasses = cn('tab-container', className);

//   return (
//     <div className={tabClasses} {...props}>
//       {children}
//     </div>
//   );
// };

const CLASS_NAME = 'SettingsPage';

export const SettingsPage = withRouter(({ location, history, match }) => {
  const HeaderComponent = () => (
    <Header>
      <HeaderButton href="/dashboard" iconName="chevron-left" tag="a" text="Back to stories" />
    </Header>
  );
  const [activeTab, setActiveTab] = useState(match.params.tab);

  // const isWide = variant === variants.WIDE;

  // const containerClasses = cn('tab-container position-relative', className, {
  //   'tab-container-wide': isWide
  // });

  // const navContainerClasses = cn(
  //   'overflow-hidden max-w-100 tab-nav-container position-relative',
  //   navClassName,
  //   {
  //     'h-2_5': !isWide,
  //     'pt-2_5 h-5 bg-dark': isWide,
  //     'mx-n1_875': [variants.WIDE].includes(variant),
  //     'bg-black': [colors.BLACK].includes(navColor),
  //     'bg-blue': [colors.BLUE].includes(navColor),
  //     'bg-white': [colors.WHITE].includes(navColor),
  //     'bg-transparent': [colors.TRANSPARENT].includes(navColor)
  //   }
  // );

  // const navWrapperClasses = cn(
  //   'flex-nowrap pb-2 overflow-x-auto whitespace-nowrap scrolling-touch w-100',
  //   {
  //     'px-1_875': [variants.WIDE].includes(variant)
  //   }
  // );

  // const tabPaneClasses = cn('', {
  //   'border border-primary bg-black': [colors.BLACK].includes(paneColor),
  //   'bg-blue': [colors.BLUE].includes(paneColor),
  //   'bg-white': [colors.WHITE].includes(paneColor),
  //   'bg-transparent': [colors.TRANSPARENT].includes(paneColor),
  //   'p-0_9375 rounded-bottom': !noBody
  // });

  const handleChange = useCallback(
    ({ id }) => {
      console.log('tab', id);
      console.log('history', history);
      setActiveTab(id);
      history.replace(`${SETTINGS_ROUTE}/${id}`);
    },
    [history]
  );

  return (
    <AppLayout contentClassName="py-0" header={HeaderComponent} isHeader>
      <div className={cn(CLASS_NAME)}>
        <div className={cn(`${CLASS_NAME}__tabs-wrapper`)}>
          <Tabs activeTab={activeTab} tabs={settingsPageTabs} onChange={handleChange} />
        </div>
        <div className={cn(`${CLASS_NAME}__content-wrapper`)}>
          <Switch>
            {/* <Redirect from={SETTINGS_ROUTE} to={SETTINGS_TEAM_ROUTE} /> */}
            <Route component={TeamTab} path={SETTINGS_TEAM_ROUTE} />
            <Route component={AccountsTabs} path={SETTINGS_ACCOUNTS_ROUTE} />
            {/* <Route component={LoginPage} path="/billing" /> */}
          </Switch>
        </div>
      </div>
    </AppLayout>
  );
});
