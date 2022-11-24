export const getStoryObject = (elem: any) => {
  let objectElement;
  while (elem.parentNode && elem.parentNode.nodeName.toLowerCase() !== 'body') {
    elem = elem.parentNode;

    if (elem?.className?.length && elem?.className?.includes('storyObjectComponent')) {
      objectElement = elem;
      break;
    }
  }

  return objectElement;
};
