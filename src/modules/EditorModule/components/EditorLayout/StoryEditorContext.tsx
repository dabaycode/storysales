import { Story } from '@features';
import React, { createContext, useContext, useReducer } from 'react';

type StoryStateType = Story & {
  isOrderChanged?: boolean;
};

type ActionType = {
  type: string;
  payload: any;
};

const storyEditorReducer = (state: any, action: ActionType) => {
  switch (action.type) {
    case 'SET_STORY': {
      return action.payload;
    }
    default: {
      throw Error(`Unknown action: ${action.type}`);
    }
  }
};

const StoryEditorContext = createContext<any>(null);
const StoryEditorDispatchContext = createContext<any>(null);

export const StoryEditorProvider = ({ children }: any) => {
  const [story, dispatch] = useReducer<any>(storyEditorReducer, null);

  return (
    <StoryEditorContext.Provider value={story}>
      <StoryEditorDispatchContext.Provider value={dispatch}>
        {children}
      </StoryEditorDispatchContext.Provider>
    </StoryEditorContext.Provider>
  );
};

export const useStoryEditor = () => useContext(StoryEditorContext);
export const useStoryEditorDispatch = () => useContext(StoryEditorDispatchContext);
