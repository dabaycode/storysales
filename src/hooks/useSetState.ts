import { useState } from 'react';

export const useSetState = (initial: any[]) => {
  const [set, setSet] = useState<any>(new Set(...initial));

  return {
    add: (el: any) =>
      setSet((prev: any) => {
        if (prev.has(el)) return prev;
        prev.add(el);
        return new Set(prev);
      }),
    delete: (el: any) => {
      setSet((prev: any) => {
        if (!prev.has(el)) return prev;
        prev.delete(el);
        return new Set(prev);
      });
    },
    has: (el: any) => set.has(el),
    clear: () => setSet(new Set()),
    [Symbol.iterator]: () => set.values(),
    forEach: (fn: any) => set.forEach(fn),
    keys: () => set.keys(),
    values: () => set.values(),
    get size() {
      return set.size;
    }
  };
};
