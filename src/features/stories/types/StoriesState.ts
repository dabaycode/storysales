import { Story, WidgetType } from '.';

export interface StoriesState {
  stories: { [storyId: string]: Story };
  editor: {
    widgetBuffer: WidgetType | null;
    hoveredWidgetId: string | null;
    selectedStoryId: string | null;
    selectedWidgetId: string | null;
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
