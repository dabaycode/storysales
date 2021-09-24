import React, { useEffect } from 'react';
import block from 'bem-cn';
import './Tabs.scss';
import { useHistory, useParams } from 'react-router-dom';

const b = block('Tabs');

export type TabType = { id: string; title: string; component: React.ComponentType };

interface Props {
  tabs: TabType[];
}

export const Tabs: React.FunctionComponent<Props> = (props) => {
  const { tabs } = props;
  const [currentTabId, setCurrentTabId] = React.useState(tabs[0].id);

  const handleToggleTab = (tab: TabType['id']) => () => {
    setCurrentTabId(tab);
  };

  const params = useParams();

  useEffect(() => {
    setCurrentTabId(tabs[0].id);
  }, [params, tabs]);

  return (
    <div className={b()}>
      <nav className={b('tabsLine')}>
        {tabs.map((tab) => (
          <button
            className={b('tab', { current: tab.id === currentTabId })}
            key={tab.id}
            onClick={handleToggleTab(tab.id)}
          >
            {tab.title}
          </button>
        ))}
      </nav>
      <div className={b('tabContainer')}>
        {tabs.map((tab) => {
          const Component = tab.component;

          return (
            <div className={b('tabPanel', { current: tab.id === currentTabId })} key={tab.id}>
              <Component />
            </div>
          );
        })}
      </div>
    </div>
  );
};
