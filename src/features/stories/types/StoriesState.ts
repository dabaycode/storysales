import { WidgetObjectType } from '@storysdk/react';
import { GroupPositionType, SaveStatus, Story } from '.';

export enum EditorMode {
  DESIGN = 'design',
  LOGIC = 'logic'
}

export type ChangedWidgetType = {
  widgetId: string;
  saveStatus: SaveStatus;
};

export type ChangedObjectsType = {
  id: string;
  storyId: string;
  widgetId?: string;
  saveStatus: SaveStatus;
};
export interface StoriesState {
  stories: { [storyId: string]: Story };
  editor: {
    widgetsBuffer: { storyId: string | null; widgets: WidgetObjectType[] };
    selectedStoryId: string | null;
    selectedWidgetIds: string[];
    group: GroupPositionType | null;
    isPickerOpen: boolean;
    keepRatio: boolean;
    changedObjects: ChangedObjectsType[];
    editorMode: EditorMode;
  };
  filter: any;
  status: 'idle' | 'pending' | 'loaded';
  creatingStatus: 'notcreated' | 'creating' | 'created';
}
