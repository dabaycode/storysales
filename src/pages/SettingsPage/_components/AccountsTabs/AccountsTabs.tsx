import React from 'react';
import { Form, Row, Col } from 'reactstrap';
import { Input } from '@components/input';
import { Button } from '@components/button';
import { FormGroup, FormLabel as Label, FormText } from '@components/form/index';

export const AccountsTabs = () => (
  <Row noGutters>
    <Col xs={4}>
      <section className="form-section d-flex flex-column">
        <Form>
          <h4 className="h4 mb-1_875">Accounts settings</h4>
          <FormGroup>
            <Label color="black">Your Name</Label>
            <Input color="white" type="text" value="Viktor Seraleev" />
          </FormGroup>
          <FormGroup>
            <Label color="black">Email</Label>
            <Input color="white" type="text" value="seraleev@yandex.ru" />
          </FormGroup>
          <div className="mt-1_875" />
          <h4 className="h4 mb-1_875">Change Password</h4>
          <FormGroup>
            <Label color="black">New Password</Label>
            <Input color="white" placeholder="Password" type="password" />
            <FormText color="black">Password must contain at least 8 characters</FormText>
          </FormGroup>
          <FormGroup>
            <Label color="black">Repeat password</Label>
            <Input color="white" placeholder="New password" type="password" />
          </FormGroup>
          <div className="mt-1_25">
            <Button block color="primary" text="Save Information" />
          </div>
        </Form>
      </section>
    </Col>
  </Row>
);
