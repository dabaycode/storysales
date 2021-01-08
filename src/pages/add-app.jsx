import React  from 'react';
import { Form } from 'reactstrap'
import Layout from 'components/layout/layout'
import Modal from 'components/modal/modal'
import { FormGroup, FormLabel as Label } from 'components/form/index'
import Button from 'components/button/button'
import AppButtons from 'components/button/app-buttons';
import Input from 'components/input/input'

const AddApp = () => (
  <Layout>
    <Modal isOpen centered fade={false}>
      <div className="p-1_875">
        <Form>
          <header className="d-flex flex-nowrap align-items-center mb-1_25">
            <h4 className="h4 text-truncate flex-fill">Add your app</h4>
            <AppButtons />
          </header>
          <FormGroup>
            <Label required>
              Your App ID
            </Label>
            <Input type="text" placeholder="Example: id123456789 or com.company.app" required color="black" />
          </FormGroup>
          <div className="mt-1_25">
            <Button color="primary" block disabled text="Add app" />
          </div>
        </Form>
      </div>
    </Modal>
  </Layout>
);

export default AddApp;
