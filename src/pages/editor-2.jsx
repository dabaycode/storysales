import React from 'react';
import classNames from 'classnames';
import { ButtonGroup } from 'reactstrap';
import { Layout } from 'components/layout';
import { Header, HeaderButton } from 'components/header';
import { Input } from 'components/input/index';
import Icon from 'components/icon/icon';
import { Button, SwitchButton } from 'components/button';
import { FontDropdown, FontSizeDropdown } from 'components/dropdowns/index';
import './box.scss';

const EditorPage = () => {
  const HeaderComponent = () => (
    <>
      <Header>
        <div className="header-actions">
          <HeaderButton href="/dashboard" iconName="chevron-left" tag="a" text="Back" />
          <HeaderButton iconName="ru" iconVariant="flag" text="Russian" />
        </div>
        <div className="header-actions">
          <HeaderButton avatar="http://placehold.it/24x24" text="Group 1" />
        </div>
        <div className="header-actions">
          <HeaderButton text="Cancel" />
          <HeaderButton color="primary" iconName="save" text="Save" />
        </div>
      </Header>
    </>
  );

  const boxContainerClasses = classNames('box-container p-1_25 bg-dark rounded my-1');
  const boxWrapperClasses = classNames('box-wrapper d-grid gap-0_75');
  const boxLineClasses = classNames(
    'd-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start'
  );

  const boxHowClasses = classNames(boxContainerClasses, 'box-how');
  const boxSaleClasses = classNames(boxContainerClasses, 'box-sale');
  const boxQuestionClasses = classNames(boxContainerClasses, 'box-question');
  const boxTalkClasses = classNames(boxContainerClasses, 'box-talk');

  return (
    <Layout contentClassName="py-0" header={HeaderComponent} isHeader isSidemenu isSubmenu>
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
            <Button
              color="black"
              iconName="align-left"
              iconVariant="editor"
              onlyIcon
              size="xs"
              text="Align left"
            />
            <Button
              color="black"
              iconName="align-center"
              iconVariant="editor"
              onlyIcon
              size="xs"
              text="Align center"
            />
            <Button
              color="black"
              iconName="align-right"
              iconVariant="editor"
              onlyIcon
              size="xs"
              text="Align right"
            />
          </div>
          <div className={boxLineClasses}>
            <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
            <SwitchButton
              color="black"
              id="exampleCustomSwitch2"
              label="Fill"
              name="customSwitch"
              size="xs"
            />
            <Button color="black" iconName="opacity" size="xs" text="100%" />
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
          <Input
            className="box-textarea"
            color="black"
            rows={3}
            type="textarea"
            value="How are you?"
          />
          <Button className="box-button1" color="black" iconName="xxx" onlyIcon />
          <Button className="box-button2" color="black" iconName="xxx" onlyIcon />
        </div>
      </div>
      <div
        className={boxContainerClasses}
        style={{
          width: '294px'
        }}
      >
        <div className={boxWrapperClasses}>
          <div className={boxLineClasses}>
            <Button color="black" iconName="XXX" size="xs" text="#5E50B5" uppercase />
            <Button color="black" iconName="xxx" size="xs" text="0" uppercase />
            <Button color="black" iconName="xxx" size="xs" text="100%" uppercase />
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
            <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
          </div>
          <div className={boxLineClasses}>
            <Input color="black" text="Swipe up" />
            <Button color="black" iconName="swipe-up" onlyIcon text="menu" />
          </div>
          <div className={boxLineClasses}>
            <Input color="black" iconName="url" iconPosition="left" placeholder="Swipe up URL" />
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
          <Input className="box-textarea" color="black" rows={3} type="textarea" value="Swipe up" />
          <Button className="box-button" color="black" iconName="xxx" onlyIcon />
          <Input
            className="box-input"
            color="black"
            iconClassName="text-primary"
            iconName="calendar"
            iconPosition="right"
            type="text"
            value="OCT 7, 2019 15:39"
          />
        </div>
      </div>
      <div
        className={boxQuestionClasses}
        style={{
          width: '356px'
        }}
      >
        <div className={boxWrapperClasses}>
          <Input
            className="box-textarea"
            color="black"
            rows={2}
            type="textarea"
            value="Your question..."
          />
          <Input className="box-input1" color="black" type="text" value="Yes" />
          <Input className="box-input2" color="black" type="text" value="Yes" />
        </div>
      </div>
      <div
        className={boxTalkClasses}
        style={{
          width: '382px'
        }}
      >
        <div className={boxWrapperClasses}>
          <Input
            className="box-textarea"
            color="black"
            rows={3}
            type="textarea"
            value="How are you?"
          />
          <span className="box-avatar w-4 h-4 object-cover rounded-circle bg-black d-flex align-items-center justify-content-center">
            <Icon className="text-white text-opacity-50" name="image" />
          </span>
          <Button className="box-button" color="black" iconName="xxx" onlyIcon />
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
            <SwitchButton
              color="black"
              id="exampleCustomSwitch2"
              label="Mark Correct Answer"
              name="customSwitch"
              size="xs"
            />
          </div>
          <Input color="black" rows={3} type="textarea" value="Choose answer" />
          <Input
            color="black"
            iconName="a"
            iconPosition="left"
            iconVariant="editor"
            value="Answer 1"
          />
          <Input
            color="black"
            iconName="b"
            iconPosition="left"
            iconVariant="editor"
            value="Answer 2"
          />
          <Input
            color="black"
            iconName="check"
            iconPosition="left"
            iconVariant="editor"
            value="Answer 2"
          />
          <Button color="black" iconName="add" iconVariant="editor" text="Add answer" />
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
              <Button
                className="rounded text-white"
                color="primary"
                size="xs"
                text="Text Settings"
              />
              <Button
                className="rounded text-white"
                color="transparent"
                size="xs"
                text="Colors Button"
              />
            </ButtonGroup>
          </div>
          <div className={boxLineClasses}>
            <FontDropdown />
            <FontSizeDropdown />
            <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
          </div>
          <div className={boxLineClasses}>
            <Input color="black" text="Click me" />
            <Button color="black" iconName="swipe-up" onlyIcon text="menu" />
          </div>
          <div className={boxLineClasses}>
            <Input color="black" iconName="url" iconPosition="left" placeholder="Swipe up URL" />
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
              <Button
                className="rounded text-white"
                color="transparent"
                size="xs"
                text="Text Settings"
              />
              <Button
                className="rounded text-white"
                color="primary"
                size="xs"
                text="Colors of button"
              />
            </ButtonGroup>
          </div>
          <div className={boxLineClasses}>
            <Button color="black" iconName="opacity" size="xs" text="0" uppercase />
            <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
          </div>
          <div className={boxLineClasses}>
            <SwitchButton
              color="black"
              id="exampleCustomSwitch2"
              label="Borders"
              name="customSwitch"
              size="xs"
            />
            <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
            <Button color="black" iconName="border-width" size="xs" text="1" uppercase />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EditorPage;
