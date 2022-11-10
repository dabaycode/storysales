export const chekIsStoryObject = (elem: any) => {
  let isStoryObject = false;

  while (elem.parentNode && elem.parentNode.nodeName.toLowerCase() !== 'body') {
    elem = elem.parentNode;

    if (elem.className.includes('storyObjectComponent')) {
      isStoryObject = true;
      break;
    }
  }
  return isStoryObject;
};
