import { Story } from '@features/stories';

export interface StoriesTemplateBase {
  id: string;
  title: string;
  description: string;
  stories: Story[];
}
