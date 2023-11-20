import { WidgetObjectType } from '@storysdk/react';
import { InteractiveWidgetsInPlan } from '../consts';

export const getInteractiveWidgetIds = (widgets: WidgetObjectType[]) =>
  widgets
    .filter((widget) => InteractiveWidgetsInPlan.find((type) => type === widget.content.type))
    .map((widget) => widget.id);
