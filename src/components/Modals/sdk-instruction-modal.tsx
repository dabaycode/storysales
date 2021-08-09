import React, { useState } from 'react';
import { ButtonGroup, Form, Row } from 'reactstrap';
import {
  ModalOld,
  ModalAlert,
  ModalText,
  ModalHeader,
  ModalFooter,
  ModalContainer,
  Button,
  CopyInput,
  TabContainer
} from '@components';
import { SendInstructionModal } from './send-instruction-modal';

export const SDKInstructionModal = () => {
  const [showSendInstructionModal, setShowSendInstructionModal] = useState(true);
  const [isSelected, setRSelected] = useState(1);

  const buttonAppleColor = isSelected === 1 ? 'primary' : 'transparent';
  const buttonAndroidColor = isSelected === 2 ? 'primary' : 'transparent';

  const toggleSendInstructionModal = () => setShowSendInstructionModal(!showSendInstructionModal);

  const CocoaComponent = () => (
    <Row className="gy-0_9375" noGutters xs={12}>
      <ModalText>Add the following line to your Podfile:</ModalText>
      <div>
        <CopyInput color="blue" size="sm" type="text" value="pod 'ApphudSDK'" />
      </div>
      <ModalText>
        In Objective-C project make sure use_frameworks! is added in your Podfile. Run in the
        Terminal:
      </ModalText>
      <div>
        <CopyInput color="blue" size="sm" type="text" value="pod install" />
      </div>
    </Row>
  );

  const SwiftComponent = () => (
    <Row className="gy-0_9375" noGutters xs={12}>
      <div>
        <CopyInput
          color="blue"
          inputClassName="rounded-top-0"
          size="sm"
          type="text"
          value="import ApphudSDK"
        />
      </div>
    </Row>
  );

  const tabs1 = [
    { text: 'CocoaPods', id: '1', component: CocoaComponent },
    { text: 'Carthage', id: '2', component: CocoaComponent },
    { text: 'SPM', id: '3', component: CocoaComponent },
    { text: 'Manually', id: '4', component: CocoaComponent }
  ];

  const tabs2 = [
    { text: 'Swift', id: '1', component: SwiftComponent },
    { text: 'Objective-C', id: '2', component: SwiftComponent }
  ];

  return (
    <>
      <ModalOld centered fade={false} isOpen size="lg">
        <ModalContainer>
          <Form>
            <ModalHeader title="Integrate SDK">
              <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-12">
                <Button
                  active={isSelected === 1}
                  className="rounded"
                  color={buttonAppleColor}
                  iconClassName="text-white"
                  iconName="apple"
                  onlyIcon
                  size="sm"
                  text="Apple"
                  onClick={() => setRSelected(1)}
                />
                <Button
                  active={isSelected === 2}
                  className="rounded"
                  color={buttonAndroidColor}
                  iconClassName="text-green"
                  iconName="android"
                  onlyIcon
                  size="sm"
                  text="Android"
                  onClick={() => setRSelected(2)}
                />
              </ButtonGroup>
            </ModalHeader>
            <Row className="gy-0_9375" noGutters xs={12}>
              <ModalAlert>
                <span>
                  <a href="#learn">Learn more</a>
                  <span>about how to install and set up iOS SDK.</span>
                </span>
              </ModalAlert>
              <ModalText>
                Install StorySDK. It can be installed via CocoaPods, Carthage, Swift Package Manager
                or manually.
              </ModalText>
              <TabContainer paneColor="black" tabs={tabs1} />
              <ModalText>Import Apphud SDK to AppDelegate:</ModalText>
              <ModalText>Initialize Apphud in application:didFinishLaunchingWithOptions</ModalText>
              <TabContainer noBody tabs={tabs2} />
            </Row>
            <ModalFooter>
              <div className="row">
                <Button
                  className="flex-grow-1 flex-basis-0 w-17_5"
                  color="outline-blue"
                  iconName="send"
                  text="Send instructions to developer"
                  onClick={toggleSendInstructionModal}
                />
                <Button
                  className="ml-1_25 flex-grow-1 flex-basis-0 w-17_5"
                  color="primary"
                  text="Next"
                />
              </div>
            </ModalFooter>
          </Form>
        </ModalContainer>
      </ModalOld>
      <SendInstructionModal isOpen={showSendInstructionModal} toggle={toggleSendInstructionModal} />
    </>
  );
};
