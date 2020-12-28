import React, { useState } from 'react';
import classNames  from 'classnames';
import './assets/scss/app.scss';
import { Container, Modal, Form, CustomInput, Row, Col, Alert, Dropdown, DropdownMenu, DropdownItem, DropdownToggle, ButtonGroup, TabContent, TabPane, Nav, NavItem, NavLink, Navbar, NavbarBrand, UncontrolledDropdown } from 'reactstrap'; // 1
import ReactTags from 'react-tag-autocomplete';
import Layout from './components/layout/layout'; // 1
import Icon from './components/icon/icon'; // 1
import { themes } from './theme/theme';
import Button from './components/button/button';
import Input from './components/input/input';
import FormGroup from './components/form/form-group';
import FormText from './components/form/form-text';
import Label from './components/form/label';
import LoginRegisterContainer from './components/login-register/login-register-container';

function App() {
  const reactTags = React.createRef()

  const [tags, setTags] = useState([
    { id: 1, name: "Apples" },
    { id: 2, name: "Pears" }
  ]);

  const [suggestions, setSuggestions] = useState([
    { id: 3, name: "Bananas" },
    { id: 4, name: "Mangos" },
    { id: 5, name: "Lemons" },
    { id: 6, name: "Apricots" }
  ])

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => setDropdownOpen(prevState => !prevState);

  const thClass = classNames({
    'text-sm font-weight-bold text-truncate': true,
  });

  const dropdownItemClass = classNames({
    'pl-0 text-sm py-0_625 pr-0_625': true,
  });

  const dropdownItemIconClass = classNames({
    'w-1_125 mx-0_625': true,
  });

  const [activeTab, setActiveTab] = useState('1');

  const toggleTab = tab => {
    if(activeTab !== tab) setActiveTab(tab);
  }

  function onDelete(i){
    tags.splice(i, 1)
    setTags({ tags })
  }

  function onAddition(tag) {
    const newTags = [].concat(tags, tag)

    setTags({ newTags })
  }

  const modalContentClass = classNames({
    'shadow-none': true,
    'modal-theme-night bg-dark text-white': themes.NIGHT === 'night', // theme === themes.NIGHT
    // 'modal-theme-day bg-white text-black': themes.DAY === false, // theme === themes.DAY
  });

  const buttonOnlyIconClass = classNames({
    'h-2_5 w-2_5 btn-only-icon position-relative': true,
    'btn-with-icon': true, // validWithIcon = true
  });

  const alertClass = classNames({
    'text-sm px-0_875 py-0_5': true,
  });

  const avatarClass = classNames({
    'w-1_5 h-1_5 object-cover rounded-circle mr-0_5': true,
  });

  const avatarClassLarge = classNames({
    'w-4_25 h-4_25 object-cover rounded-circle bg-black d-flex align-items-center justify-content-center': true,
  });

  const appRows = [1, 2, 3].map((number) => (
    <div className="grid-table-row d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue relative h-3">
      <span className="grid-table-cell cell-body app text-truncate pl-1">
        <span className="d-flex align-items-center text-truncate">
          <Icon className="mr-0_5 w-1_5 h-1_5" name="story-sdk" />
          <span className="text-sm">Ingrid Planner for instagram</span>
        </span>
      </span>
      <span className="grid-table-cell cell-body token text-truncate">
        <Input type="text" value="app_QZHZ6GhAdrcr6G56hjk8u6uKx2Csug" color="blue" size="sm" iconName="copy" iconClassName="text-primary" iconPosition="left" readonly />
      </span>
      <span className="grid-table-cell cell-body share">
        <div className="d-inline-flex h-2_5 rounded bg-blue position-relative px-0_625 align-items-center w-4_25">
          <CustomInput type="switch" id="exampleCustomSwitch2" name="customSwitch" label="Off" />
        </div>
      </span>
      <span className="grid-table-cell cell-body url">
        <Button className="w-6_25" color="blue"><span className="dotted">O items</span></Button>
      </span>
      <span className="grid-table-cell cell-body actions pr-1_875 text-center">
        <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
          <DropdownToggle color="link" className={buttonOnlyIconClass} caret>
            <span className="btn-icon-wrapper d-flex align-items-center justify-content-center" title="More"><Icon className="btn-icon" name="more" /></span>
            <span className="sr-only">More</span>
          </DropdownToggle>
          <DropdownMenu right>
            <DropdownItem className={dropdownItemClass} tag="a">
              <Icon
                className={dropdownItemIconClass}
                name="url"
              />
              Add Url Scheme
            </DropdownItem>
            <DropdownItem className={dropdownItemClass} tag="a">
              <Icon
                className={dropdownItemIconClass}
                name="token"
              />
              Add Instance token
            </DropdownItem>
            <DropdownItem
              className={classNames({
                [dropdownItemClass]: true,
                'text-primary': true
              })}
              tag="a"
            >
              <Icon
                className={dropdownItemIconClass}
                name="delete"
              />
              Delete app
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </span>
    </div>
  ));

  const deviceRows = [1, 2, 3].map((number) => (
    <div className="grid-table-row d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue relative h-3">
      <span className="grid-table-cell cell-body id text-truncate pl-1">
        <span className="d-flex align-items-center text-truncate">
          <Icon className="mr-0_5 w-1_5 h-1_5" name="story-sdk" />
          <span className="text-sm">Ingrid Planner for instagram</span>
        </span>
      </span>
      <span className="grid-table-cell cell-body name text-truncate">
        <span className="text-sm">name of device</span>
      </span>
      <span className="grid-table-cell cell-body platform">
        <span className="text-sm">platform</span>
      </span>
      <span className="grid-table-cell cell-body actions pr-1_875 text-center">
        <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
          <DropdownToggle color="link" className={buttonOnlyIconClass} caret>
            <span className="btn-icon-wrapper d-flex align-items-center justify-content-center" title="More"><Icon className="btn-icon" name="more" /></span>
            <span className="sr-only">More</span>
          </DropdownToggle>
          <DropdownMenu right>
            <DropdownItem className={dropdownItemClass} tag="a">
              <Icon
                className={dropdownItemIconClass}
                name="url"
              />
              Add Url Scheme
            </DropdownItem>
            <DropdownItem className={dropdownItemClass} tag="a">
              <Icon
                className={dropdownItemIconClass}
                name="token"
              />
              Add Instance token
            </DropdownItem>
            <DropdownItem
              className={classNames({
                [dropdownItemClass]: true,
                'text-primary': true
              })}
              tag="a"
            >
              <Icon
                className={dropdownItemIconClass}
                name="delete"
              />
              Delete app
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </span>
    </div>
  ));

  const teamRows = [1, 2, 3].map((number) => (
    <div className="grid-table-row d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue relative h-3">
      <span className="grid-table-cell cell-body user text-truncate pl-1">
        <span className="d-flex align-items-center text-truncate">
          <img className={avatarClass} src="http://placehold.it/24x24/" alt="" />
          <span className="text-sm">Ingrid Planner for instagram</span>
        </span>
      </span>
      <span className="grid-table-cell cell-body role text-truncate">
        <div className="d-inline-flex h-2_5 rounded bg-blue position-relative px-0_75 align-items-center text-sm">
          Owner (you)
        </div>
      </span>
      <span className="grid-table-cell cell-body actions pr-1_875 text-center">
        <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
          <DropdownToggle color="link" className={buttonOnlyIconClass} caret>
            <span className="btn-icon-wrapper d-flex align-items-center justify-content-center" title="More"><Icon className="btn-icon" name="more" /></span>
            <span className="sr-only">More</span>
          </DropdownToggle>
          <DropdownMenu right>
            <DropdownItem className={dropdownItemClass} tag="a">
              <Icon
                className={dropdownItemIconClass}
                name="unlock"
              />
              Change role
            </DropdownItem>
            <DropdownItem
              className={classNames({
                [dropdownItemClass]: true,
                'text-primary': true
              })}
              tag="a"
            >
              <Icon
                className={dropdownItemIconClass}
                name="delete"
              />
              Revoke member
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </span>
    </div>
  ));

  const invationRows = [1, 2, 3].map((number) => (
    <div className="grid-table-row d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue relative h-3">
      <span className="grid-table-cell cell-body user text-truncate pl-1">
        <span className="d-flex align-items-center text-truncate">
          <img className={avatarClass} src="http://placehold.it/24x24/" alt="" />
          <span className="text-sm">Ingrid Planner for instagram</span>
        </span>
      </span>
      <span className="grid-table-cell cell-body role text-truncate">
        <div className="d-inline-flex h-2_5 rounded bg-blue position-relative px-0_75 align-items-center text-sm">
          Owner (you)
        </div>
      </span>
      <span className="grid-table-cell cell-body actions pr-1_875 text-center">
        <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
          <DropdownToggle color="link" className={buttonOnlyIconClass} caret>
            <span className="btn-icon-wrapper d-flex align-items-center justify-content-center" title="More"><Icon className="btn-icon" name="more" /></span>
            <span className="sr-only">More</span>
          </DropdownToggle>
          <DropdownMenu right>
            <DropdownItem className={dropdownItemClass} tag="a">
              <Icon
                className={dropdownItemIconClass}
                name="refresh"
              />
              Resend invation
            </DropdownItem>
            <DropdownItem
              className={classNames({
                [dropdownItemClass]: true,
                'text-primary': true
              })}
              tag="a"
            >
              <Icon
                className={dropdownItemIconClass}
                name="delete"
              />
              Revoke invation
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </span>
    </div>
  ));

  return (
    <div>
      <Layout center>
        <LoginRegisterContainer />
      </Layout>
      {/* App settings scheme and token */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <div id="form-modal-container-6">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-6">
                    <div className="p-1_875">
                      <Form>
                        <header className="d-flex flex-nowrap align-items-center mb-1_25">
                          <Icon className="mr-0_5 w-1_75 h-1_75" name="story-sdk" />
                          <h6 className="text-sm text-truncate">Ingrid Planner for instagram</h6>
                        </header>
                        <FormGroup>
                          <Label iconName="url" helpText="xxx">
                            URL Scheme
                          </Label>
                          <Input type="text" value="app://ingripapp" color="black" iconName="copy" iconClassName="text-primary" iconPosition="right" />
                        </FormGroup>
                        <FormGroup>
                          <Label iconName="token" helpText="xxx">
                            Test Instance token
                          </Label>
                          <Input type="text" value="app_QZHZ6GhAdrcr6G56hjk8u6uKx2Csug" color="black" iconName="copy" iconClassName="text-primary" iconPosition="right" />
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" text="Save" block />
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* Add URL Scheme */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <div id="form-modal-container-7">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-7">
                    <div className="p-1_875">
                      <Form>
                        <header className="d-flex flex-nowrap align-items-center mb-1_25">
                          <Icon className="mr-0_5 w-1_75 h-1_75" name="story-sdk" />
                          <h6 className="text-sm text-truncate">Ingrid Planner for instagram</h6>
                        </header>
                        <FormGroup>
                          <Label iconName="url" helpText="xxx">
                            URL Scheme
                          </Label>
                          <Input type="text" value="app://ingripapp" color="black" iconName="copy" iconClassName="text-primary" iconPosition="right" />
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" text="Save" block />
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* New invite */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <div id="form-modal-container-8">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-8">
                    <div className="p-1_875">
                      <Form>
                        <h4 className="h4 text-truncate mb-1_25">Invite user</h4>
                        <FormGroup>
                          <Label>
                            Email
                          </Label>
                          <Input type="text" placeholder="Enter email" color="black" />
                        </FormGroup>
                        <div className="d-flex flex-nowrap align-items-center mb-1_25">
                          <Icon className="mr-0_375 w-1_125 h-1_125" name="unlock" />
                          <h4 className="h4 text-truncate">Select role</h4>
                        </div>
                        <FormGroup>
                          <Row xs={12} noGutters className="gy-0_875">
                            <div className="d-flex flex-column">
                              <CustomInput type="radio" label="Account owner" id="c1" htmlFor="c1" />
                              <small className="text-sm mt-0_625">An account owner creates, edits and publishes any story & story group in the account and app(s). She can add new apps to the account.</small>
                            </div>
                            <div className="d-flex flex-column">
                              <CustomInput type="radio" label="App admin" id="c2" htmlFor="c2" />
                              <small className="text-sm mt-0_625">An app owner edits and publishes stories & story groups and see overall reports in her own app(s). She CANNOT add an app to the account.</small>
                            </div>
                            <div className="d-flex flex-column">
                              <CustomInput type="radio" label="Story creator" id="c3" htmlFor="c3" />
                              <small className="text-sm mt-0_625">A story creator creates and edits her own stories & story groups but CANNOT activate them. She can see reports of her own stories & story groups. </small>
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
                          <Input type="text" color="black" />
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" text="Invite user" block />
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* Account */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <Form>
                  <h4 className="h4 mb-1_875">
                    Accounts settings
                  </h4>
                  <FormGroup>
                    <Label color="black">
                      Your Name
                    </Label>
                    <Input type="text" value="Viktor Seraleev" color="white" />
                  </FormGroup>
                  <FormGroup>
                    <Label color="black">
                      Email
                    </Label>
                    <Input type="text" value="seraleev@yandex.ru" color="white" />
                  </FormGroup>
                  <div className="mt-1_875" />
                  <h4 className="h4 mb-1_875">
                    Change Password
                  </h4>
                  <FormGroup>
                    <Label color="black">
                      New Password
                    </Label>
                    <Input type="password" placeholder="Password" color="white" />
                    <FormText>Password must contain at least 8 characters</FormText>
                  </FormGroup>
                  <FormGroup>
                    <Label color="black">
                      Repeat password
                    </Label>
                    <Input type="password" placeholder="New password" color="white" />
                  </FormGroup>
                  <div className="mt-1_25">
                    <Button color="primary" text="Save Information" block />
                  </div>
                </Form>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* App settings */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={12}>
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">App Settings</h4>
                  <Button color="primary" size="xs" text="Add new app" iconName="plus" />
                </header>
                <div className="grid-table bg-white rounded apps-table">
                  <div
                    className="d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue grid-table-head text-sm font-weight-bold h-2_5"
                  >
                    <span className="pl-1 grid-table-cell cell-heading app text-truncate">Apps</span>
                    <span className="grid-table-cell cell-heading token text-truncate">Token</span>
                    <span className="grid-table-cell cell-heading share text-truncate">Share Stories</span>
                    <span className="grid-table-cell cell-heading url text-truncate">Url and Instance</span>
                    <span className="grid-table-cell cell-heading actions text-truncate pr-1_875 text-center">Actions</span>
                  </div>
                  {appRows}
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* Team */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={12}>
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">Team</h4>
                  <Button color="primary" size="xs" text="Invite User" iconName="plus" />
                </header>
                <div className="grid-table bg-white rounded team-table">
                  <div
                    className="d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue grid-table-head text-sm font-weight-bold h-2_5"
                  >
                    <span className="pl-1 grid-table-cell cell-heading user text-truncate">Users</span>
                    <span className="grid-table-cell cell-heading role text-truncate">Role </span>
                    <span className="grid-table-cell cell-heading actions text-truncate pr-1_875 text-center">Actions</span>
                  </div>
                  {teamRows}
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* Team invation */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={12}>
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">Team</h4>
                  <Button color="primary" size="xs" text="Invite User" iconName="plus" />
                </header>
                <div className="grid-table bg-white rounded team-table">
                  <div
                    className="d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue grid-table-head text-sm font-weight-bold h-2_5"
                  >
                    <span className="pl-1 grid-table-cell cell-heading user text-truncate">Users</span>
                    <span className="grid-table-cell cell-heading role text-truncate">Role </span>
                    <span className="grid-table-cell cell-heading actions text-truncate pr-1_875 text-center">Actions</span>
                  </div>
                  {teamRows}
                </div>
              </section>
              <div className="mt-1_875 section-divider" />
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">Invation</h4>
                  <Button color="primary" size="xs" text="Invite User" iconName="plus" />
                </header>
                <div className="grid-table bg-white rounded invation-table">
                  <div
                    className="d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue grid-table-head text-sm font-weight-bold h-2_5"
                  >
                    <span className="pl-1 grid-table-cell cell-heading user text-truncate">Users</span>
                    <span className="grid-table-cell cell-heading role text-truncate">Role </span>
                    <span className="grid-table-cell cell-heading actions text-truncate pr-1_875 text-center">Actions</span>
                  </div>
                  {invationRows}
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* Devices */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={12}>
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">Test device</h4>
                  <Button color="primary" size="xs" text="Add news device" iconName="plus" />
                </header>
                <div className="grid-table bg-white rounded devices-table">
                  <div
                    className="d-grid gap-1_875 align-items-center justify-content-between border-bottom border-color-blue grid-table-head text-sm font-weight-bold h-2_5"
                  >
                    <span className="pl-1 grid-table-cell cell-heading id text-truncate">Device ID (IDFA or Advertising ID)</span>
                    <span className="grid-table-cell cell-heading name text-truncate">Name of Device</span>
                    <span className="grid-table-cell cell-heading platform text-truncate">Platform</span>
                    <span className="grid-table-cell cell-heading actions text-truncate pr-1_875 text-center">Actions</span>
                  </div>
                  {deviceRows}
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* Add app */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <div id="form-modal-container-11">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-11">
                    <div className="p-1_875 border-top border-white border-opacity-20">
                      <Form>
                        <header className="d-flex flex-nowrap align-items-center mb-1_25">
                          <h4 className="h4 text-truncate flex-fill">Add your app</h4>
                          <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-12">
                            <Button color="primary" size="sm" text="Apple" iconName="apple" iconClassName="text-white" onlyIcon className="rounded" />
                            <Button color="transparent" size="sm" text="Android" iconName="android" iconClassName="text-green" onlyIcon className="rounded" />
                          </ButtonGroup>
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
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* SDK instruction */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={8}>
              <section className="form-section d-flex flex-column">
                <div id="form-modal-container-12">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-12">
                    <div className="p-1_875 border-top border-white border-opacity-20">
                      <Form>
                        <header className="d-flex flex-nowrap align-items-center mb-1_25">
                          <h4 className="h4 text-truncate flex-fill">Integrate SDK</h4>
                          <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-12">
                            <Button color="primary" size="sm" text="Apple" iconName="apple" iconClassName="text-white" onlyIcon className="rounded" />
                            <Button color="transparent" size="sm" text="Android" iconName="android" iconClassName="text-green" onlyIcon className="rounded" />
                          </ButtonGroup>
                        </header>
                        <Row xs={12} noGutters className="gy-0_9375">
                          <div className="text-sm-2 rounded p-0_9375 bg-blue text-dark">
                            <a href="">Learn more</a>
                            {' '}
                            about how to install and set up iOS SDK.
                          </div>
                          <div className="text-md">Install StorySDK. It can be installed via CocoaPods, Carthage, Swift Package Manager or manually.</div>
                          <div className="tab-container">
                            <Nav tabs>
                              <NavItem>
                                <NavLink
                                  className={classNames({ active: activeTab === '1' })}
                                  onClick={() => { toggleTab('1'); }}
                                >
                                  CocoaPods
                                </NavLink>
                              </NavItem>
                              <NavItem>
                                <NavLink
                                  className={classNames({ active: activeTab === '2' })}
                                  onClick={() => { toggleTab('2'); }}
                                >
                                  Carthage
                                </NavLink>
                              </NavItem>
                            </Nav>
                            <TabContent activeTab={activeTab}>
                              <TabPane className="bg-black p-0_9375 rounded-bottom" tabId="1">
                                <Row xs={12} noGutters className="gy-0_9375">
                                  <div className="text-md">Add the following line to your Podfile:</div>
                                  <div>
                                    <Input type="text" value="pod 'ApphudSDK'" color="blue" size="sm" iconName="copy" iconPosition="right" readonly />
                                  </div>
                                  <div className="text-md">
                                    In Objective-C project make sure use_frameworks! is added in your Podfile.
                                    Run in the Terminal:
                                  </div>
                                  <div>
                                    <Input type="text" value="pod install" color="blue" size="sm" iconName="copy" iconPosition="right" readonly />
                                  </div>
                                </Row>
                              </TabPane>
                              <TabPane className="p-0_9375 bg-black rounded-bottom" tabId="2">
                                2
                              </TabPane>
                            </TabContent>
                          </div>
                          <div className="text-md">Import Apphud SDK to AppDelegate:</div>
                          <div className="text-md">Initialize Apphud in application:didFinishLaunchingWithOptions</div>
                        </Row>
                        <footer className="d-flex flex-nowrap align-items-center bg-black rounded-bottom justify-content-end py-1_25 px-1_875 mx-n1_875 mb-n1_875 mt-1_25">
                          <Button color="outline-blue" iconName="send" text="Send instructions to developer" />
                          <Button color="primary" text="Next" className="ml-1_25" />
                        </footer>
                      </Form>
                    </div>
                  </Modal>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
      {/* Add group */}
      <Layout>
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <div id="form-modal-container-13">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-13">
                    <div className="p-1_875 border-top border-white border-opacity-20">
                      <Form>
                        <header className="d-flex flex-nowrap align-items-center mb-1_25">
                          <h4 className="h4 text-truncate flex-fill">Add new story group</h4>
                        </header>
                        <div className={avatarClassLarge}>
                          <Icon className="w-1_5 h-1_5 text-white text-opacity-50" name="img" />
                        </div>
                        <FormGroup>
                          <Label>
                            Segment of users
                          </Label>
                          <Input type="text" color="black" />
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" text="Create Story Group" block />
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </Layout>
    </div>
  );
}

export default App;
