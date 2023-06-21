import { StoriesState, StoryLayer } from '@features/stories';
import { Templates } from '.';

export interface TemplateStoriesState extends StoriesState {
  selectedStoryLayers: StoryLayer[];
  selectedStoriesCategory: Templates.Category | null;
  selectedGroupSettings: any;
}
