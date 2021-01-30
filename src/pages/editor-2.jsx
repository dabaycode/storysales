import React from 'react';
import classNames from 'classnames';
import { ButtonGroup } from 'reactstrap';
import { Layout } from 'components/layout';
import { Header, HeaderButton } from 'components/header';
import { Input } from 'components/input/index';
import Icon from 'components/icon/icon';
import { Button, SwitchButton } from 'components/button';
import { FontDropdown, FontSizeDropdown } from 'components/dropdowns';
import { SwipeUpWidget } from './EditorPage/_components/widgets';
import { BoxContainerWidgetSettings } from './EditorPage/_components/widgets/_components';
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

  const boxLineClasses = classNames(
    'd-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start'
  );

  return (
    <Layout contentClassName="py-0" header={HeaderComponent} isHeader isSidemenu isSubmenu>
      <SwipeUpWidget />
      <BoxContainerWidgetSettings className="box-how">
        <Input
          className="box-textarea"
          color="black"
          rows={3}
          type="textarea"
          value="How are you?"
        />
        <Button className="box-button1" color="black" iconName="xxx" onlyIcon />
        <Button className="box-button2" color="black" iconName="xxx" onlyIcon />
      </BoxContainerWidgetSettings>
      <BoxContainerWidgetSettings>
        <div className={boxLineClasses}>
          <Button color="black" iconName="XXX" size="xs" text="#5E50B5" uppercase />
          <Button color="black" iconName="xxx" size="xs" text="0" uppercase />
          <Button color="black" iconName="xxx" size="xs" text="100%" uppercase />
        </div>
      </BoxContainerWidgetSettings>
      <BoxContainerWidgetSettings>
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
      </BoxContainerWidgetSettings>
      <BoxContainerWidgetSettings className="box-sale">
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
      </BoxContainerWidgetSettings>
      <BoxContainerWidgetSettings className="box-question">
        <Input
          className="box-textarea"
          color="black"
          rows={2}
          type="textarea"
          value="Your question..."
        />
        <Input className="box-input1" color="black" type="text" value="Yes" />
        <Input className="box-input2" color="black" type="text" value="Yes" />
      </BoxContainerWidgetSettings>
      <BoxContainerWidgetSettings className="box-talk">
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
      </BoxContainerWidgetSettings>
      <BoxContainerWidgetSettings>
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
      </BoxContainerWidgetSettings>
      <BoxContainerWidgetSettings>
        <div className={boxLineClasses}>
          <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-100">
            <Button className="rounded text-white" color="primary" size="xs" text="Text Settings" />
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
      </BoxContainerWidgetSettings>
      <BoxContainerWidgetSettings>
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
      </BoxContainerWidgetSettings>
    </Layout>
  );
};

export default EditorPage;
