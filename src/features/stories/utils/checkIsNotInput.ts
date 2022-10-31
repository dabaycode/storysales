export const checkIsNotInput = (event: KeyboardEvent) =>
  // @ts-ignore
  event.target?.localName !== 'input' && event.target?.localName !== 'textarea';
