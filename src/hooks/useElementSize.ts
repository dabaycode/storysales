import { WidgetPositionType } from '@storysdk/react';
import { useState, useRef, useEffect } from 'react';

type TempParamsType = {
  width: number;
  height: number;
};

export function useElementSize(id: string, initPosition: WidgetPositionType) {
  const [tempParams, setTempParams] = useState<TempParamsType>({
    width: initPosition.width as number,
    height: initPosition.height
  });

  const element = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    element.current = document.querySelector(`#${id}`);
  }, [id]);

  useEffect(() => {
    if (element.current) {
      setTempParams({ width: element.current.clientWidth, height: element.current.clientHeight });
    }
  }, [element.current?.clientWidth, element.current?.clientHeight]);

  return tempParams;
}
