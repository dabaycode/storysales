import { Story } from '.';

export interface StoriesState {
  stories: { [storyId: string]: Story };
  editor: {
    widgetBuffer: any;
    selectedWidget: string | null;
    selectedStory: string;
    viewSettings: boolean;
    isPickerOpen: boolean;
    changedStories: string[];
  };
  filter: any;
  status: 'idle' | 'pending' | 'loaded';
  savingStatus: 'notsaved' | 'saving' | 'saved';
  creatingStatus: 'notcreated' | 'creating' | 'created';
  storiesSavingStatus: 'notsaved' | 'saving' | 'saved';
  readyToSave: boolean;
}
