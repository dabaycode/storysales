import React from 'react';
import classNames from 'classnames';
import { ButtonGroup } from 'reactstrap';
import Layout from 'components/layout/layout'
import { Header, HeaderBtn } from 'components/header/index';
import { Input } from 'components/input/index';
import Icon from 'components/icon/icon';
import { Button, SwitchButton  } from 'components/button/index';
import  { FontDropdown, FontSizeDropdown } from 'components/dropdowns/index'
import './box.scss'

const EditorPage = () => {
  const HeaderComponent = () => (
    <>
      <Header>
        <div className="header-actions">
          <HeaderBtn iconName="chevron-left" text="Back" tag="a" href="/dashboard" />
          <HeaderBtn iconName="ru" text="Russian" iconVariant="flag" />
        </div>
        <div className="header-actions">
          <HeaderBtn text="Group 1" avatar="http://placehold.it/24x24" />
        </div>
        <div className="header-actions">
          <HeaderBtn text="Cancel" />
          <HeaderBtn iconName="save" text="Save" color="primary" />
        </div>
      </Header>
    </>
  )

  const boxContainerClasses = classNames('box-container p-1_25 bg-dark rounded my-1');
  const boxWrapperClasses = classNames('box-wrapper d-grid gap-0_75');
  const boxLineClasses = classNames('d-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start');

  const boxHowClasses = classNames(boxContainerClasses, 'box-how');
  const boxSaleClasses = classNames(boxContainerClasses, 'box-sale');
  const boxQuestionClasses = classNames(boxContainerClasses, 'box-question');
  const boxTalkClasses = classNames(boxContainerClasses, 'box-talk');

  return (
    <Layout isHeader isSidemenu isSubmenu contentClassName="py-0" header={HeaderComponent}>
      <div
        className={boxContainerClasses}
        style={{
          width: '380px'
        }}
      >
        <div className={boxWrapperClasses}>
          <div className={boxLineClasses}>
            <FontDropdown />
            <FontSizeDropdown />
            <Button size="xs" onlyIcon iconName="align-left" text="Align left" color="black" iconVariant="editor" />
            <Button size="xs" onlyIcon iconName="align-center" text="Align center" color="black" iconVariant="editor" />
            <Button size="xs" onlyIcon iconName="align-right" text="Align right" color="black" iconVariant="editor" />
          </div>
          <div className={boxLineClasses}>
            <Button color="black" size="xs" text="#fff" iconName="color" uppercase />
            <SwitchButton id="exampleCustomSwitch2" name="customSwitch" label="Fill" color="black" size="xs" />
            <Button size="xs" iconName="opacity" text="100%" color="black" />
          </div>
        </div>
      </div>
      <div
        className={boxHowClasses}
        style={{
          width: '356px'
        }}
      >
        <div className={boxWrapperClasses}>
          <Input className="box-textarea" type="textarea" color="black" value="How are you?" rows={3} />
          <Button className="box-button1" onlyIcon iconName="xxx" color="black" />
          <Button className="box-button2" onlyIcon iconName="xxx" color="black" />
        </div>
      </div>
      <div
        className={boxContainerClasses}
        style={{
          width: '294px'
        }}
      >
        <div
          className={boxWrapperClasses}
        >
          <div className={boxLineClasses}>
            <Button color="black" size="xs" text="#5E50B5" iconName="XXX" uppercase />
            <Button color="black" size="xs" text="0" iconName="xxx" uppercase />
            <Button color="black" size="xs" text="100%" iconName="xxx" uppercase />
          </div>
        </div>
      </div>
      <div
        className={boxContainerClasses}
        style={{
          width: '380px'
        }}
      >
        <div className={boxWrapperClasses}>
          <div className={boxLineClasses}>
            <FontDropdown />
            <FontSizeDropdown />
            <Button color="black" size="xs" text="#fff" iconName="color" uppercase />
          </div>
          <div className={boxLineClasses}>
            <Input color="black" text="Swipe up" />
            <Button iconName="swipe-up" text="menu" color="black" onlyIcon />
          </div>
          <div className={boxLineClasses}>
            <Input color="black" placeholder="Swipe up URL" iconName="url" iconPosition="left" />
          </div>
        </div>
      </div>
      <div
        className={boxSaleClasses}
        style={{
          width: '356px'
        }}
      >
        <div className={boxWrapperClasses}>
          <Input className="box-textarea" type="textarea" color="black" value="Swipe up" rows={3} />
          <Button className="box-button" onlyIcon iconName="xxx" color="black" />
          <Input className="box-input" type="text" value="OCT 7, 2019 15:39" color="black" iconName="calendar" iconClassName="text-primary" iconPosition="right" />
        </div>
      </div>
      <div
        className={boxQuestionClasses}
        style={{
          width: '356px'
        }}
      >
        <div className={boxWrapperClasses}>
          <Input className="box-textarea" type="textarea" color="black" value="Your question..." rows={2} />
          <Input className="box-input1" type="text" value="Yes" color="black" />
          <Input className="box-input2" type="text" value="Yes" color="black" />
        </div>
      </div>
      <div
        className={boxTalkClasses}
        style={{
          width: '382px'
        }}
      >
        <div className={boxWrapperClasses}>
          <Input className="box-textarea" type="textarea" color="black" value="How are you?" rows={3} />
          <span className="box-avatar w-4 h-4 object-cover rounded-circle bg-black d-flex align-items-center justify-content-center">
            <Icon name="image" className="text-white text-opacity-50" />
          </span>
          <Button className="box-button" onlyIcon iconName="xxx" color="black" />
        </div>
      </div>
      <div
        className={boxContainerClasses}
        style={{
          width: '360px'
        }}
      >
        <div className={boxWrapperClasses}>
          <div className={boxLineClasses}>
            <SwitchButton id="exampleCustomSwitch2" name="customSwitch" label="Mark Correct Answer" color="black" size="xs" />
          </div>
          <Input type="textarea" color="black" value="Choose answer" rows={3} />
          <Input color="black" value="Answer 1" iconName="a" iconPosition="left" iconVariant="editor" />
          <Input color="black" value="Answer 2" iconName="b" iconPosition="left" iconVariant="editor" />
          <Input color="black" value="Answer 2" iconName="check" iconPosition="left" iconVariant="editor" />
          <Button text="Add answer" iconName="add" color="black" iconVariant="editor" />
        </div>
      </div>
      <div
        className={boxContainerClasses}
        style={{
          width: '359px'
        }}
      >
        <div className={boxWrapperClasses}>
          <div className={boxLineClasses}>
            <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-100">
              <Button size="xs" text="Text Settings" className="rounded text-white" color="primary" />
              <Button size="xs" text="Colors Button" className="rounded text-white" color="transparent" />
            </ButtonGroup>
          </div>
          <div className={boxLineClasses}>
            <FontDropdown />
            <FontSizeDropdown />
            <Button color="black" size="xs" text="#fff" iconName="color" uppercase />
          </div>
          <div className={boxLineClasses}>
            <Input color="black" text="Click me" />
            <Button iconName="swipe-up" text="menu" color="black" onlyIcon />
          </div>
          <div className={boxLineClasses}>
            <Input color="black" placeholder="Swipe up URL" iconName="url" iconPosition="left" />
          </div>
        </div>
      </div>
      <div
        className={boxContainerClasses}
        style={{
          width: '359px'
        }}
      >
        <div className={boxWrapperClasses}>
          <div className={boxLineClasses}>
            <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-100">
              <Button size="xs" text="Text Settings" className="rounded text-white" color="transparent" />
              <Button size="xs" text="Colors of button" className="rounded text-white" color="primary" />
            </ButtonGroup>
          </div>
          <div className={boxLineClasses}>
            <Button color="black" size="xs" text="0" iconName="opacity" uppercase />
            <Button color="black" size="xs" text="#fff" iconName="color" uppercase />
          </div>
          <div className={boxLineClasses}>
            <SwitchButton id="exampleCustomSwitch2" name="customSwitch" label="Borders" color="black" size="xs" />
            <Button color="black" size="xs" text="#fff" iconName="color" uppercase />
            <Button color="black" size="xs" text="1" iconName="border-width" uppercase />
          </div>
        </div>
      </div>
    </Layout>
  )
};

export default EditorPage;
