import { WidgetObjectType } from '@storysdk/react';
import { useEffect, useState } from 'react';
import { calulateValues, getInitWidgetSizes } from '@utils';

export const useWidgetElementsSize = (widget: WidgetObjectType) => {
  const [sizes, setSizes] = useState<any>(undefined);
  const [initSizes, setInitSizes] = useState<any>(undefined);

  useEffect(() => {
    setInitSizes(getInitWidgetSizes(widget.content.type));
  }, []);

  useEffect(() => {
    if (initSizes) {
      const curerntSizes = JSON.parse(JSON.stringify(initSizes));
      calulateValues(curerntSizes, widget);

      setSizes(curerntSizes);
    }
  }, [initSizes, widget.position, widget.positionLimits]);

  return sizes;
};
