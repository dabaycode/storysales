import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { StoriesGroupBase } from '../storiesGroupFeature/types';

interface Collabarator {
  id: string;
  appId: string;
  collabaratorEmail: string;
  collabaratorId: string;
  creatorId: string;
  role: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface State {
  list: Collabarator[];
  status: string;
}

const initialState: State = {
  list: [],
  status: 'idle'
};

export const collaboratorsSlice = createSlice({
  name: 'collaborators',
  initialState,
  reducers: {
    reset: () => initialState,
    init: (state, action: PayloadAction<Collabarator[]>) => {
      state.list = action.payload;
      state.status = 'loaded';
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    }
  }
});

export const fetchCollaborators = createAsyncThunk(
  'collaborators/fetchCollaborators',
  async (params: { appId: string }, { dispatch }) => {
    dispatch(collaboratorsSlice.actions.setStatus('pending'));
    const { data } = await API.collabolators.getList(params);

    if (data.data && !data.error) {
      dispatch(
        collaboratorsSlice.actions.init(
          data.data.map((rawCollab: any) => ({
            id: rawCollab.id,
            appId: rawCollab.app_id,
            collabaratorEmail: rawCollab.collabarator_email,
            collabaratorId: rawCollab.collabarator_id,
            creatorId: rawCollab.creator_id,
            role: rawCollab.role,
            status: rawCollab.status,
            createdAt: rawCollab.created_at,
            updatedAt: rawCollab.updated_at
          }))
        )
      );
    }
  }
);

export const fetchCreateCollaborator = createAsyncThunk(
  'collaborators/fetchCreateCollaborator',
  async (params: { appId: string; collaboratorEmail: string; role: string }, { dispatch }) => {
    const { data } = await API.collabolators.create(params);

    if (data.data && !data.error) {
      dispatch(fetchCollaborators(params));
    }
  }
);

export const fetchUpdateCollaborator = createAsyncThunk(
  'collaborators/fetchUpdateCollaborator',
  async (
    params: { appId: string; collabolatorId: string; role: string; status: string },
    { dispatch }
  ) => {
    const { data } = await API.collabolators.update(params);

    if (data.data && !data.error) {
      dispatch(fetchCollaborators(params));
    }
  }
);

export const fetchRemoveCollaborator = createAsyncThunk(
  'collaborators/fetchRemoveCollaborator',
  async (params: { appId: string; collabolatorId: string }, { dispatch }) => {
    const { data } = await API.collabolators.remove(params);

    if (data.data && !data.error) {
      dispatch(fetchCollaborators(params));
    }
  }
);
