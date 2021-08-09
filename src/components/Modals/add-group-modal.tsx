import React from 'react';
import { Form } from 'reactstrap';
import {
  Icon,
  ModalOld,
  ModalContainer,
  ModalHeader,
  ModalTitleOld,
  Button,
  SwitchButton,
  FormGroup,
  FormLabel as Label,
  Input
} from '@components';

export const AddGroupModal = ({ ...props }) => {
  const avatarClass =
    'w-4_25 h-4_25 object-cover rounded-circle bg-black d-flex align-items-center justify-content-center mr-1_25';

  return (
    <ModalOld {...props} centered size="sm">
      <ModalContainer>
        <Form>
          <ModalHeader>
            <ModalTitleOld>Add new story group</ModalTitleOld>
          </ModalHeader>
          <FormGroup className="d-flex flex-nowrap align-items-center">
            <div className={avatarClass}>
              <Icon className="w-1_5 h-1_5 text-white text-opacity-50" name="img" />
            </div>
            <div className="flex-fill">
              <Label>Group name</Label>
              <Input color="black" type="text" value="New Group" />
            </div>
          </FormGroup>
          <div className="d-grid grid-cols-2 gap-0_75 flex-nowrap">
            <FormGroup>
              <Label>Start date</Label>
              <Input
                color="black"
                iconClassName="text-primary"
                iconName="calendar"
                iconPosition="right"
                type="text"
                value="OCT 7, 2019 15:39"
              />
            </FormGroup>
            <FormGroup>
              <Label>End date</Label>
              <Input
                color="black"
                iconClassName="text-primary"
                iconName="calendar"
                iconPosition="right"
                type="text"
                value="Without date"
              />
            </FormGroup>
          </div>
          <FormGroup>
            <Label>View limit</Label>
            <div className="d-grid gap-0_75 flex-nowrap grid-cols-3">
              <SwitchButton
                className="col-span-1"
                color="black"
                id="exampleCustomSwitch2"
                label="View limit"
                name="customSwitch"
              />
              <Input
                className="col-span-2"
                color="black"
                disabled
                iconName="view"
                placeholder="Enter view limit"
                type="text"
              />
            </div>
          </FormGroup>
          <FormGroup>
            <Label>Segment of users</Label>
            <Input color="black" type="text" />
          </FormGroup>
          <div className="mt-1_25">
            <Button block color="primary" text="Create Story Group" />
          </div>
        </Form>
      </ModalContainer>
    </ModalOld>
  );
};
