import { Templates } from '@features';
import { Story } from '@features/stories';
import { GroupType } from '@storysdk/react';

export interface StoriesTemplateBase {
  id: string;
  title: string;
  image: string;
  fileId?: string;
  description: string;
  stories: Story[];
  category: Templates.Category;
  type: GroupType;
  active: boolean;
  settings?: any;
  templateData?: any;
}
