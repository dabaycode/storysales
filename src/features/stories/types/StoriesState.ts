import { GroupPositionType, SaveStatus, Story, WidgetType } from '.';

type ChangedWidgetType = {
  widgetId: string;
  saveStatus: SaveStatus;
};

export type ChangedObjectsType = {
  id: string;
  storyId: string;
  saveStatus: SaveStatus;
  widgets?: ChangedWidgetType[];
};
export interface StoriesState {
  stories: { [storyId: string]: Story };
  editor: {
    widgetsBuffer: { storyId: string | null; widgets: WidgetType[] };
    selectedStoryId: string | null;
    selectedWidgetIds: string[];
    group: GroupPositionType | null;
    isPickerOpen: boolean;
    keepRatio: boolean;
    changedObjects: ChangedObjectsType[];
  };
  filter: any;
  status: 'idle' | 'pending' | 'loaded';
  creatingStatus: 'notcreated' | 'creating' | 'created';
}
