import { useEffect, useState } from 'react';
import { EditorWidgetObjectType } from '@features';
import { calulateValues, getInitWidgetSizes } from '@utils';

export type WidgetSizeType = {
  width: number;
  height: number;
};

export const useWidgetElementsSize = (
  widget: EditorWidgetObjectType,
  widgetSize: WidgetSizeType
) => {
  const [sizes, setSizes] = useState<any>(undefined);
  const [initSizes, setInitSizes] = useState<any>(undefined);

  useEffect(() => {
    setInitSizes(getInitWidgetSizes(widget.content.type));
  }, []);

  useEffect(() => {
    if (initSizes) {
      const currentSizes = JSON.parse(JSON.stringify(initSizes));
      calulateValues(currentSizes, widget, widgetSize);

      setSizes(currentSizes);
    }
  }, [initSizes, widgetSize, widget.positionLimits]);

  return sizes;
};
