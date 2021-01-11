import React, { useState } from 'react';
import { Form, Row } from 'reactstrap'
import { Modal, ModalAlert, ModalText, ModalHeader, ModalFooter, ModalContainer } from 'components/modal/index'
import Button from 'components/button/button'
import AppButtons from 'components/buttons/app-buttons'
import { CopyInput } from 'components/input/index'
import { TabContainer } from 'components/tab/index'
import SendInstructionModal from './send-instruction-modal'

const SDKInstructionModal = () => {
  const [showSendInstructionModal, setShowSendInstructionModal] = useState(true);
  const toggleSendInstructionModal = () => setShowSendInstructionModal(!showSendInstructionModal);

  const CocoaComponent = () => (
    <Row xs={12} noGutters className="gy-0_9375">
      <ModalText>Add the following line to your Podfile:</ModalText>
      <div>
        <CopyInput
          type="text"
          value="pod 'ApphudSDK'"
          color="blue"
          size="sm"
        />
      </div>
      <ModalText>
        In Objective-C project make sure use_frameworks! is added in your Podfile.
        Run in the Terminal:
      </ModalText>
      <div>
        <CopyInput
          type="text"
          value="pod install"
          color="blue"
          size="sm"
        />
      </div>
    </Row>
  )

  const SwiftComponent = () => (
    <Row xs={12} noGutters className="gy-0_9375">
      <div>
        <CopyInput
          type="text"
          value="import ApphudSDK"
          color="blue"
          size="sm"
          inputClassName="rounded-top-0"
        />
      </div>
    </Row>
  )

  const tabs1 = [
    { text: "CocoaPods", id: "1", component: CocoaComponent },
    { text: "Carthage", id: "2", component: CocoaComponent },
    { text: "SPM", id: "3", component: CocoaComponent },
    { text: "Manually", id: "4", component: CocoaComponent },
  ];

  const tabs2 = [
    { text: "Swift", id: "1", component: SwiftComponent },
    { text: "Objective-C", id: "2", component: SwiftComponent },
  ];

  return (
    <>
      <Modal isOpen fade={false} centered size="lg">
        <ModalContainer>
          <Form>
            <ModalHeader title="Integrate SDK">
              <AppButtons />
            </ModalHeader>
            <Row xs={12} noGutters className="gy-0_9375">
              <ModalAlert>
                <a href="">Learn more</a>
                {' '}
                about how to install and set up iOS SDK.
              </ModalAlert>
              <ModalText>
                Install StorySDK. It can be installed via CocoaPods, Carthage, Swift Package
                Manager or manually.
              </ModalText>
              <TabContainer tabs={tabs1} paneColor="black" />
              <ModalText>Import Apphud SDK to AppDelegate:</ModalText>
              <ModalText>Initialize Apphud in application:didFinishLaunchingWithOptions</ModalText>
              <TabContainer tabs={tabs2} noBody />
            </Row>
            <ModalFooter>
              <div className="row">
                <Button color="outline-blue" iconName="send" text="Send instructions to developer" className="flex-grow-1 flex-basis-0 w-17_5" onClick={toggleSendInstructionModal} />
                <Button color="primary" text="Next" className="ml-1_25 flex-grow-1 flex-basis-0 w-17_5" />
              </div>
            </ModalFooter>
          </Form>
        </ModalContainer>
      </Modal>
      <SendInstructionModal isOpen={showSendInstructionModal} toggle={toggleSendInstructionModal} />
    </>
  )
};

export default SDKInstructionModal;
