import { Story } from '.';

export interface StoriesState {
  stories: { [storyId: string]: Story };
  editor: {
    selectedWidget: Story['id'] | null;
    selectedStory: string;
    viewSettings: boolean;
  };
  filter: any;
  status: 'idle' | 'pending' | 'loaded';
  savingStatus: 'notsaved' | 'saving' | 'saved';
}
