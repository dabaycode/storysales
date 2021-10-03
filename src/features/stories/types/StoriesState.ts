import { Story, StoryStatus } from '@modules/EditorModule/types';

export interface StoriesState {
  stories: { [storyId: string]: Story };
  editor: {
    selectedWidget: Story['id'] | null;
    selectedStory: string;
    viewSettings: boolean;
  };
  filter: any;
  status: 'idle' | 'pending' | 'loaded';
}
