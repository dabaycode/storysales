import React, { useState }  from 'react';
import classNames from 'classnames';
import { Form, Nav, NavItem, NavLink, TabPane, TabContent, Row } from 'reactstrap'
import Layout from 'components/layout/layout'
import Modal from 'components/modal/modal'
import Button from 'components/button/button'
import AppButtons from 'components/button/app-buttons'
import Input from 'components/input/input'
import { TabContainer } from 'components/tab/index'
import {Link} from "react-router-dom";

const SDKInstruction = () => {
  const [activeTab, setActiveTab] = useState('1');

  const toggleTab = tab => {
    if(activeTab !== tab) setActiveTab(tab);
  }

  const tabPaneClasses = 'bg-black p-0_9375 rounded-bottom border border-primary';

  const tabs = [
    { text: "CocoaPods", id: "1" },
    { text: "Carthage", id: "2" },
    { text: "SPM", id: "3" },
    { text: "Manually", id: "4" },
  ];

  return (
    <Layout>
      <Modal isOpen fade={false} centered size="lg">
        <div className="p-1_875">
          <Form>
            <header className="d-flex flex-nowrap align-items-center mb-1_25">
              <h4 className="h4 text-truncate flex-fill">Integrate SDK</h4>
              <AppButtons />
            </header>
            <Row xs={12} noGutters className="gy-0_9375">
              <div className="text-sm-2 rounded p-0_9375 bg-blue text-dark">
                <a href="">Learn more</a>
                {' '}
                about how to install and set up iOS SDK.
              </div>
              <div className="text-md">
                Install StorySDK. It can be installed via CocoaPods, Carthage, Swift Package
                Manager or manually.
              </div>
              <TabContainer>
                <Nav tabs>
                  {
                    tabs.map(({ id, text }) => (
                      <NavItem key={id}>
                        <NavLink
                          className={classNames({active: activeTab === id})}
                          onClick={() => {
                            toggleTab(id);
                          }}
                        >
                          {text}
                        </NavLink>
                      </NavItem>
                    ))
                  }
                </Nav>
                <TabContent activeTab={activeTab}>
                  {
                    tabs.map(({ id, text }) => (
                      <TabPane key={id} className={tabPaneClasses} tabId={id}>
                        item
                      </TabPane>
                    ))
                  }
                </TabContent>
              </TabContainer>
              <div className="text-md">Import Apphud SDK to AppDelegate:</div>
              <div className="text-md">Initialize Apphud in application:didFinishLaunchingWithOptions</div>
            </Row>
            <footer
              className="d-flex flex-nowrap align-items-center bg-black rounded-bottom justify-content-end py-1_25 px-1_875 mx-n1_875 mb-n1_875 mt-1_25"
            >
              <Button color="outline-blue" iconName="send" text="Send instructions to developer" className="flex-grow-1 flex-basis-0 w-17_5" />
              <Button color="primary" text="Next" className="ml-1_25 flex-grow-1 flex-basis-0 w-17_5" />
            </footer>
          </Form>
        </div>
      </Modal>
    </Layout>
  )
};

export default SDKInstruction;
