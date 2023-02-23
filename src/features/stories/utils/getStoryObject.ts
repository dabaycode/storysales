export const getStoryObject = (elem: any) => {
  if (elem?.className?.length && elem?.className?.includes('StoryObjectComponent')) {
    return elem;
  }

  let objectElement;

  while (elem.parentNode && elem.parentNode.nodeName.toLowerCase() !== 'body') {
    elem = elem.parentNode;

    if (elem?.className?.length && elem?.className?.includes('StoryObjectComponent')) {
      objectElement = elem;
      break;
    }
  }

  return objectElement;
};
