import React, { useState } from 'react';
import classNames from 'classnames';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { ButtonGroup } from 'reactstrap';
import { FontDropdown, FontSizeDropdown } from 'components/dropdowns';
import { BoxContainerWidgetSettings } from '../_components';

const CLASS_NAME = 'ClickMeWidget';

export const ClickMeWidget = () => <ClickMeWidgetSettings />;
