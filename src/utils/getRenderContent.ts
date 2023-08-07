import { EditorWidgetObjectType } from '../features/stories/types';

export const getRenderContent = (content: EditorWidgetObjectType['content']) => {
  // @ts-ignore
  if (content.params.editor) {
    return {
      ...content,
      params: {
        ...content.params,
        // @ts-ignore
        ...content.params.editor
      }
    };
  }

  return content;
};
