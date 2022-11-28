import { GroupPositionType, Story, WidgetType } from '.';

export interface StoriesState {
  stories: { [storyId: string]: Story };
  editor: {
    widgetsBuffer: { storyId: string | null; widgets: WidgetType[] };
    selectedStoryId: string | null;
    selectedWidgetIds: string[];
    group: GroupPositionType | null;
    isPickerOpen: boolean;
    keepRatio: boolean;
    changedStories: string[];
  };
  filter: any;
  status: 'idle' | 'pending' | 'loaded';
  savingStatus: 'notsaved' | 'saving' | 'saved';
  creatingStatus: 'notcreated' | 'creating' | 'created';
  storiesSavingStatus: 'notsaved' | 'saving' | 'saved';
  readyToSave: boolean;
}
