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
import { ClickMeWidget } from './EditorPage/_components/widgets/ClickMeWidget';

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

      <ClickMeWidget />
    </Layout>
  );
};

export default EditorPage;
