import React, { useState } from 'react';
import classNames  from 'classnames';
import './assets/scss/app.scss';
import { Container, Modal, Form, FormGroup, CustomInput, Label, Input, Button, Row, Col, FormText, Alert, Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'reactstrap'; // 1
import ReactTags from 'react-tag-autocomplete';
import Icon from './components/icon/icon'; // 1
import { themes } from './theme/theme'; // 1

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

  const toggle = () => setDropdownOpen(prevState => !prevState);

  const labelClass = classNames({
    'form-label mb-0_5 d-flex align-items-center': true,
    'text-white': themes.NIGHT === 'night', // theme === themes.NIGHT
    // 'text-black': themes.DAY === theme, // theme === themes.DAY
    // 'text-opacity-50': !focus,
    // 'text-danger': invalid,
  });

  const labelClass2 = classNames({
    'form-label mb-0_5 d-flex align-items-center': true,
    // 'text-white': themes.NIGHT === 'night', // theme === themes.NIGHT
    'text-black': themes.DAY === 'day', // theme === themes.DAY
    // 'text-opacity-50': !focus,
    // 'text-danger': invalid,
  });

  const thClass = classNames({
    'text-sm font-weight-bold text-truncate': true,
  });

  const dropdownItemClass = classNames({
    'pl-0 text-sm py-0_625 pr-0_625': true,
  });

  const dropdownItemIconClass = classNames({
    'w-1_125 mx-0_625': true,
  });

  function onDelete(i){
    tags.splice(i, 1)
    setTags({ tags })
  }

  function onAddition(tag) {
    const newTags = [].concat(tags, tag)

    setTags({ newTags })
  }

  const labelIconLeftClass = classNames({
    'form-label-icon w-1_125 h-1_125 mr-0_5': true,
  });

  const labelIconRightClass = classNames({
    'form-label-icon w-0_75 h-0_75 ml-0_375': true,
  });

  const formControlClass = classNames({
    'placeholder-opacity-50 input-input': true,
    'bg-black border-black text-white placeholder-white': themes.NIGHT === 'night', // theme === themes.NIGHT
    // 'bg-blue text-gray-975 placeholder-black placeholder-black-50': themes.DAY === theme, // theme === themes.DAY
    // 'border-danger': invalid,
  });

  const formControlClass2 = classNames({
    'placeholder-opacity-50 input-input': true,
    // 'bg-black border-black text-white placeholder-white': themes.NIGHT === 'night', // theme === themes.NIGHT
    'bg-blue border-blue text-gray-975 placeholder-black placeholder-black-50': themes.DAY === 'day', // theme === themes.DAY
    // 'border-danger': invalid,
  });

  const formControlClass3 = classNames({
    'placeholder-opacity-50 input-input': true,
    // 'bg-black border-black text-white placeholder-white': themes.NIGHT === 'night', // theme === themes.NIGHT
    'bg-white border-white text-gray-975 placeholder-black placeholder-black-50': themes.DAY === 'day', // theme === themes.DAY
    // 'border-danger': invalid,
  });

  const formGroupClass = classNames({
    'position-relative': true,
  });

  const modalContentClass = classNames({
    'shadow-none': true,
    'modal-theme-night bg-dark text-white': themes.NIGHT === 'night', // theme === themes.NIGHT
    // 'modal-theme-day bg-white text-black': themes.DAY === false, // theme === themes.DAY
  });

  const buttonClass = classNames({
    'text-truncate h-2_5 position-relative': true,
    'btn-with-icon': true, // validWithIcon = true
  });

  const buttonOnlyIconClass = classNames({
    'h-2_5 w-2_5 btn-only-icon position-relative': true,
    'btn-with-icon': true, // validWithIcon = true
  });

  const alertClass = classNames({
    'text-sm px-0_875 py-0_5': true,
  });

  const formTextClass = classNames({
    'text-xs text-opacity-50 mt-0_5 d-block': true,
    'text-white': themes.NIGHT === 'night', // theme === themes.NIGHT
    // 'text-black': themes.DAY === theme, // theme === themes.DAY
  });

  const avatarClass = classNames({
    'w-1_5 h-1_5 object-cover rounded-circle mr-0_5': true,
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
        <div className="input-container has-icon input-icon-left">
          <Input
            type="text"
            className={classNames({
              [formControlClass2]: true,
              'text-sm': true
            })}
            readonly
            value="app_QZHZ6GhAdrcr6G56hjk8u6uKx2Csug"
          />
          <span className="input-icon-wrapper">
            <Icon className="input-icon text-primary" name="copy" />
          </span>
        </div>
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
        <Dropdown isOpen={dropdownOpen} toggle={toggle}>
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
        <Dropdown isOpen={dropdownOpen} toggle={toggle}>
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
        <Dropdown isOpen={dropdownOpen} toggle={toggle}>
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
        <Dropdown isOpen={dropdownOpen} toggle={toggle}>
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

  const invalid = true;

  return (
    <div>
      {/* Sign Up */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <h1 className="h4 mb-1_25 text-center">
                  Sign Up to StorySDK
                </h1>
                <div id="form-modal-container-1">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-1">
                    <div className="p-1_875">
                      <Button color="white" className={buttonClass} block>
                        <span className="btn-icon-wrapper d-flex align-items-center justify-content-center"><Icon className="btn-icon" name="google" /></span>
                        <span className="text-truncate">Sign Up with Google</span>
                      </Button>
                    </div>
                    <div className="p-1_875 border-top border-white border-opacity-20">
                      <Form>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            Email
                            <sup>*</sup>
                          </Label>
                          <Input type="text" placeholder="Enter email" text="seraleev.viktor@gmail.com" required className={formControlClass} />
                        </FormGroup>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            Full Name
                            <sup>*</sup>
                          </Label>
                          <Input type="text" placeholder="Full Name" required className={formControlClass} />
                        </FormGroup>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>Password</Label>
                          <Input type="password" placeholder="Password" required className={formControlClass} />
                        </FormGroup>
                        <div className="my-1_25">
                          <CustomInput type="checkbox" id="accept" label="Can't click this label to check!" htmlFor="accept" />
                        </div>
                        <div className="mt-1_25">
                          <Button color="primary" block>Sign Up</Button>
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
                <footer className="mt-1_25 text-center">
                  <a className="text-black" href="">Login</a>
                  <span className="mx-0_5">-</span>
                  <a className="text-black" href="">Help</a>
                </footer>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* Sign Up 2 */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <h1 className="h4 mb-1_25 text-center">
                  Sign Up to StorySDK
                </h1>
                <div id="form-modal-container-2">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-2">
                    <div className="p-1_875">
                      <Button color="white" className={buttonClass} block>
                        <span className="btn-icon-wrapper d-flex align-items-center justify-content-center"><Icon className="btn-icon" name="google" /></span>
                        <span className="text-truncate">Sign Up with Google</span>
                      </Button>
                    </div>
                    <div className="p-1_875 border-top border-white border-opacity-20">
                      <Form>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            {invalid && <span>↪ </span>}
                            <span>Email</span>
                            <sup>*</sup>
                          </Label>
                          <Input type="text" placeholder="Email" text="seraleev.viktor@gmail.com" required invalid className={formControlClass} />
                        </FormGroup>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            Full Name
                            <sup>*</sup>
                          </Label>
                          <Input type="text" placeholder="Full Name" required className={formControlClass} />
                        </FormGroup>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>Password</Label>
                          <Input type="password" placeholder="Password" required className={formControlClass} />
                        </FormGroup>
                        <div className="my-1_25">
                          <CustomInput type="checkbox" id="accept" htmlFor="accept">
                            {invalid && <span>↪ </span>}
                            Can&apos;t click this label to check!
                          </CustomInput>
                        </div>
                        <Alert color="danger2" fade={false} className={alertClass}>
                          Oops! No user exists with such email.
                        </Alert>
                        <div className="mt-1_25">
                          <Button color="primary" block>Sign Up</Button>
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
                <footer className="mt-1_25 text-center">
                  <a className="text-black" href="">Login</a>
                  <span className="mx-0_5">-</span>
                  <a className="text-black" href="">Help</a>
                </footer>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* Login */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <h1 className="h4 mb-1_25 text-center">
                  Sign In to StorySDK
                </h1>
                <div id="form-modal-container-3">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-3">
                    <div className="p-1_875">
                      <Button color="white" className={buttonClass} block>
                        <span className="btn-icon-wrapper d-flex align-items-center justify-content-center"><Icon className="btn-icon" name="google" /></span>
                        <span className="text-truncate">Login with Google</span>
                      </Button>
                    </div>
                    <div className="p-1_875 border-top border-white border-opacity-20">
                      <Form>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            Email
                            <sup>*</sup>
                          </Label>
                          <Input type="text" placeholder="Email" text="seraleev.viktor@gmail.com" required className={formControlClass} />
                        </FormGroup>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>Password</Label>
                          <Input type="password" placeholder="Password" required className={formControlClass} />
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" block>Login</Button>
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
                <footer className="mt-1_25 text-center">
                  <a className="text-black" href="">Forget Password</a>
                  <span className="mx-0_5">-</span>
                  <a className="text-black" href="">Sign Up</a>
                  <span className="mx-0_5">-</span>
                  <a className="text-black" href="">Help</a>
                </footer>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* Reset password */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <h1 className="h4 mb-1_25 text-center">
                  Reset Password
                </h1>
                <div id="form-modal-container-4">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-4">
                    <div className="p-1_875">
                      <Form>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            Email
                            <sup>*</sup>
                          </Label>
                          <Input type="text" placeholder="Email" required className={formControlClass} />
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" block>Reset password</Button>
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
                <footer className="mt-1_25 text-center">
                  <a className="text-black" href="">Back to Login</a>
                </footer>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* Enter code */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <h1 className="h4 mb-1_25 text-center">
                  New Password
                </h1>
                <div id="form-modal-container-5">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-5">
                    <div className="p-1_875">
                      <Form>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            Code from email
                            <sup>*</sup>
                          </Label>
                          <Input type="text" placeholder="Enter Code" required className={formControlClass} />
                        </FormGroup>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            New Password
                            <sup>*</sup>
                          </Label>
                          <div className="input-container has-icon">
                            <Input type="password" placeholder="Password" required className={formControlClass} />
                            <span className="input-icon-wrapper">
                              <Icon className="input-icon" name="view" />
                            </span>
                          </div>
                          <FormText class={formTextClass}>Password must contain at least 8 characters</FormText>
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" block>Reset password</Button>
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
                <footer className="mt-1_25 text-center">
                  <a className="text-black" href="">Back to Login</a>
                </footer>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* App settings scheme and token */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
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
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            <Icon
                              className={classNames({
                                [labelIconLeftClass]: true,
                                'text-white text-opacity-50': true
                              })}
                              name="url"
                            />
                            URL Scheme
                            <Icon
                              className={classNames({
                                [labelIconRightClass]: true,
                                'text-white text-opacity-50': true
                              })}
                              name="question"
                            />
                          </Label>
                          <div className="input-container has-icon">
                            <Input type="text" className={formControlClass} value="app://ingripapp" />
                            <span className="input-icon-wrapper">
                              <Icon className="input-icon text-primary" name="copy" />
                            </span>
                          </div>
                        </FormGroup>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            <Icon
                              className={classNames({
                                [labelIconLeftClass]: true,
                                'text-white text-opacity-50': true
                              })}
                              name="token"
                            />
                            Test Instance token
                            <Icon
                              className={classNames({
                                [labelIconRightClass]: true,
                                'text-white text-opacity-50': true
                              })}
                              name="question"
                            />
                          </Label>
                          <div className="input-container has-icon">
                            <Input type="text" className={formControlClass} value="app_QZHZ6GhAdrcr6G56hjk8u6uKx2Csug" />
                            <span className="input-icon-wrapper">
                              <Icon className="input-icon text-primary" name="copy" />
                            </span>
                          </div>
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" block>Save</Button>
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* Add URL Scheme */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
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
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            <Icon
                              className={classNames({
                                [labelIconLeftClass]: true,
                                'text-white text-opacity-50': true
                              })}
                              name="url"
                            />
                            URL Scheme
                            <Icon
                              className={classNames({
                                [labelIconRightClass]: true,
                                'text-white text-opacity-50': true
                              })}
                              name="question"
                            />
                          </Label>
                          <div className="input-container has-icon">
                            <Input type="text" className={formControlClass} value="app://ingripapp" />
                            <span className="input-icon-wrapper">
                              <Icon className="input-icon text-primary" name="copy" />
                            </span>
                          </div>
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" block>Save</Button>
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* New invite */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <div id="form-modal-container-8">
                  <Modal noBody isOpen fade={false} backdrop={false} modalClassName="modal-static" className="my-0" contentClassName={modalContentClass} container="form-modal-container-8">
                    <div className="p-1_875">
                      <Form>
                        <h4 className="h4 text-truncate mb-1_25">Invite user</h4>
                        <FormGroup className={formGroupClass}>
                          <Label className={labelClass}>
                            Email
                          </Label>
                          <Input type="text" placeholder="Enter email" text="" className={formControlClass} />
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
                        <FormGroup className={formGroupClass}>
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
                          <Input
                            type="text"
                            className={formControlClass}
                          />
                        </FormGroup>
                        <div className="mt-1_25">
                          <Button color="primary" block>Invite user</Button>
                        </div>
                      </Form>
                    </div>
                  </Modal>
                </div>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* Account */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={4}>
              <section className="form-section d-flex flex-column">
                <Form>
                  <h4 className="h4 mb-1_875">
                    Accounts settings
                  </h4>
                  <FormGroup className={formGroupClass}>
                    <Label className={labelClass2}>
                      Your Name
                    </Label>
                    <Input type="text" className={formControlClass3} value="Viktor Seraleev" />
                  </FormGroup>
                  <FormGroup className={formGroupClass}>
                    <Label className={labelClass2}>
                      Email
                    </Label>
                    <Input type="text" className={formControlClass3} value="seraleev@yandex.ru" />
                  </FormGroup>
                  <div className="mt-1_875" />
                  <h4 className="h4 mb-1_875">
                    Change Password
                  </h4>
                  <FormGroup className={formGroupClass}>
                    <Label className={labelClass2}>
                      New Password
                    </Label>
                    <Input type="password" placeholder="Password" className={formControlClass3} />
                    <FormText class={formTextClass}>Password must contain at least 8 characters</FormText>
                  </FormGroup>
                  <FormGroup className={formGroupClass}>
                    <Label className={labelClass2}>
                      Repeat password
                    </Label>
                    <Input type="password" placeholder="New password" className={formControlClass3} />
                  </FormGroup>
                  <div className="mt-1_25">
                    <Button color="primary" block>Save Information</Button>
                  </div>
                </Form>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      {/* App settings */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={12}>
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">App Settings</h4>
                  <Button className="h-2_125" color="primary">
                    <Icon className="w-0_625 h-0_625 mr-0_5" name="plus" />
                    <span className="text-xs">
                      Add new app
                    </span>
                  </Button>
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
      </main>
      {/* Team */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={12}>
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">Team</h4>
                  <Button className="h-2_125" color="primary">
                    <Icon className="w-0_625 h-0_625 mr-0_5" name="plus" />
                    <span className="text-xs">
                      Invite User
                    </span>
                  </Button>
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
      </main>
      {/* Team invation */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={12}>
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">Team</h4>
                  <Button className="h-2_125" color="primary">
                    <Icon className="w-0_625 h-0_625 mr-0_5" name="plus" />
                    <span className="text-xs">
                      Invite User
                    </span>
                  </Button>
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
                  <Button className="h-2_125" color="primary">
                    <Icon className="w-0_625 h-0_625 mr-0_5" name="plus" />
                    <span className="text-xs">
                      Invite User
                    </span>
                  </Button>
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
      </main>
      {/* Devices */}
      <main className="min-vh-100 w-100 d-flex align-items-center justify-content-center form-container">
        <Container className="px-1_875 py-1_875">
          <Row noGutters className="justify-content-center">
            <Col xs={12}>
              <section className="d-flex flex-column">
                <header className="d-flex flex-nowrap align-items-center mb-1_25">
                  <h4 className="h4 text-truncate flex-fill">Test device</h4>
                  <Button className="h-2_125" color="primary">
                    <Icon className="w-0_625 h-0_625 mr-0_5" name="plus" />
                    <span className="text-xs">
                      Add news device
                    </span>
                  </Button>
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
      </main>
    </div>
  );
}

export default App;
