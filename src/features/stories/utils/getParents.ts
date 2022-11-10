export const getParents = (elem: any) => {
  const parents = [];
  while (elem.parentNode && elem.parentNode.nodeName.toLowerCase() !== 'body') {
    elem = elem.parentNode;
    parents.push(elem);
  }
  return parents;
};
