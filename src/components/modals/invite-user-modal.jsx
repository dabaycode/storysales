import React from 'react'
import { Form, CustomInput, Row } from 'reactstrap'
import { FormGroup, FormLabel as Label } from 'components/form/index'
import { Modal, ModalContainer, ModalHeader, ModalTitle } from 'components/modal/index'
import { Button } from 'components/button'
import { Input } from 'components/input/index'
import Icon from 'components/icon/icon'

const InviteUserModal = ({ ...props }) => (
  // const reactTags = React.createRef()
  //
  // const [tags, setTags] = useState([
  //   { id: 1, name: "Apples" },
  //   { id: 2, name: "Pears" }
  // ]);
  //
  // const [suggestions, setSuggestions] = useState([
  //   { id: 3, name: "Bananas" },
  //   { id: 4, name: "Mangos" },
  //   { id: 5, name: "Lemons" },
  //   { id: 6, name: "Apricots" }
  // ])
  //
  //
  // function onDelete(i){
  //   tags.splice(i, 1)
  //   setTags({ tags })
  // }
  //
  // function onAddition(tag) {
  //   const newTags = [].concat(tags, tag)
  //
  //   setTags({ newTags })
  // }

  <Modal {...props} centered size="sm">
    <ModalContainer>
      <Form>
        <ModalHeader>
          <ModalTitle>Invite user</ModalTitle>
        </ModalHeader>
        <FormGroup>
          <Label>Email</Label>
          <Input color="black" placeholder="Enter email" type="text" />
        </FormGroup>
        <div className="d-flex flex-nowrap align-items-center mb-1_25">
          <Icon className="mr-0_375 w-1_125 h-1_125" name="unlock" />
          <h4 className="h4 text-truncate">Select role</h4>
        </div>
        <FormGroup>
          <Row className="gy-0_875" noGutters xs={12}>
            <div className="d-flex flex-column">
              <CustomInput htmlFor="c1" id="c1" label="Account owner" type="radio" />
              <small className="text-sm mt-0_625">
                An account owner creates, edits and publishes any story & story group in the account
                and app(s). She can add new apps to the account.
              </small>
            </div>
            <div className="d-flex flex-column">
              <CustomInput htmlFor="c2" id="c2" label="App admin" type="radio" />
              <small className="text-sm mt-0_625">
                An app owner edits and publishes stories & story groups and see overall reports in
                her own app(s). She CANNOT add an app to the account.
              </small>
            </div>
            <div className="d-flex flex-column">
              <CustomInput htmlFor="c3" id="c3" label="Story creator" type="radio" />
              <small className="text-sm mt-0_625">
                A story creator creates and edits her own stories & story groups but CANNOT activate
                them. She can see reports of her own stories & story groups.{' '}
              </small>
            </div>
          </Row>
        </FormGroup>
        <FormGroup>
          {/*
          <ReactTags
          ref={reactTags}
          tags={tags}
          suggestions={suggestions}
          onDelete={onDelete}
          onAddition={onAddition}
          classNames={{
          root: 'react-tags form-control bg-black border-black text-white placeholder-white',
          // rootFocused: 'is-focused',
          // selected: 'react-tags__selected',
          // selectedTag: 'react-tags__selected-tag',
          // selectedTagName: 'react-tags__selected-tag-name',
          // search: 'react-tags__search',
          // searchWrapper: 'react-tags__search-wrapper',
          // searchInput: 'react-tags__search-input',
          // suggestions: 'react-tags__suggestions',
          // suggestionActive: 'is-active',
          // suggestionDisabled: 'is-disabled'
          }}
          />
          */}
          <Input color="black" type="text" />
        </FormGroup>
        <div className="mt-1_25">
          <Button block color="primary" text="Invite user" />
        </div>
      </Form>
    </ModalContainer>
  </Modal>
)

export default InviteUserModal
