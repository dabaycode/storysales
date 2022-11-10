import { createAsyncThunk, createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { StoryStatus, informSlice } from '@features';
import { BackgroundType } from '@modules';
import { RootState } from '@store';
import i18n from '../../i18n/i18n';
import { StoriesState, Story, BackgroundBlob, WidgetType, GroupPositionType } from './types';

const COPY_WIDGET_DEVIATION = 50;

const initialState: StoriesState = {
  stories: {},
  editor: {
    widgetsBuffer: { storyId: null, widgets: [] },
    selectedStoryId: null,
    selectedWidgetIds: [],
    group: null,
    changedStories: [],
    isPickerOpen: false
  },
  filter: 'draft',
  status: 'idle',
  savingStatus: 'saved',
  creatingStatus: 'created',
  readyToSave: false,
  storiesSavingStatus: 'notsaved'
};

export const storiesSlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {
    reset: () => initialState,
    initStories(state, action: PayloadAction<Story[]>) {
      state.stories = action.payload.reduce((a, story) => ({ ...a, [story.id]: story }), {});
      state.editor = {
        widgetsBuffer: { storyId: null, widgets: [] },
        selectedStoryId: action.payload.length ? action.payload[0].id : null,
        selectedWidgetIds: [],
        group: null,
        changedStories: [],
        isPickerOpen: false
      };
      state.status = 'loaded';
      state.savingStatus = 'saved';
      state.creatingStatus = 'created';
    },
    addChangedStory(state, action: PayloadAction<Story['id']>) {
      if (!state.editor.changedStories.some((id) => id === action.payload)) {
        state.editor.changedStories = [...state.editor.changedStories, action.payload];
      }
    },
    updateStories(state, action: PayloadAction<Story[]>) {
      state.stories = action.payload.reduce((a, story) => ({ ...a, [story.id]: story }), {});
      state.readyToSave = false;
    },
    updateStory(state, action: PayloadAction<Story>) {
      const newStories = Object.values(state.stories).map((item) => {
        if (item.id === action.payload.id) {
          return action.payload;
        }

        return item;
      });

      state.stories = newStories.reduce((a, story) => ({ ...a, [story.id]: story }), {});

      if (!state.editor.changedStories.some((id) => id === action.payload.id)) {
        state.editor.changedStories = [...state.editor.changedStories, action.payload.id];
      }

      if (state.savingStatus !== 'saving') {
        state.savingStatus = 'notsaved';
      }

      state.readyToSave = false;
    },
    setChangedStories(state, action: PayloadAction<string[]>) {
      state.editor.changedStories = action.payload;
    },
    setLoadingStatus(state, action: PayloadAction<StoriesState['status']>) {
      state.status = action.payload;
    },
    setFilter(state, action: PayloadAction<StoryStatus>) {
      state.filter = action.payload;
    },
    setSavingStatus(state, action: PayloadAction<StoriesState['savingStatus']>) {
      state.savingStatus = action.payload;
    },
    setStoriesSavingStatus(state, action: PayloadAction<StoriesState['storiesSavingStatus']>) {
      state.storiesSavingStatus = action.payload;
    },
    setCreatingStatus(state, action: PayloadAction<StoriesState['creatingStatus']>) {
      state.creatingStatus = action.payload;
    },
    addStory(state, action: PayloadAction<Story>) {
      state.stories[action.payload.id] = action.payload;
      state.creatingStatus = 'created';
    },
    removeStory(state, action: PayloadAction<Story['id']>) {
      delete state.stories[action.payload];
    },
    setSelectedStoryId(state, action: PayloadAction<string | null>) {
      state.editor.selectedStoryId = action.payload;
    },
    setPosition(state, { payload }: PayloadAction<number>) {
      const selectedStoryId = state.editor.selectedStoryId;

      if (selectedStoryId) {
        const duplicatedPosition = Object.values(state.stories).find(
          ({ position }) => position === payload
        )?.id;

        if (duplicatedPosition) {
          state.stories[duplicatedPosition].position = state.stories[selectedStoryId].position;
        }

        state.stories[selectedStoryId].position = payload;

        if (!state.editor.changedStories.some((id) => id === selectedStoryId)) {
          state.editor.changedStories = [...state.editor.changedStories, selectedStoryId];
        }

        state.savingStatus = 'notsaved';
        state.readyToSave = false;
      }
    },
    setVisibility(
      state,
      action: PayloadAction<{
        id: string;
        isHidden: boolean;
        currentLocale: string;
      }>
    ) {
      state.stories[action.payload.id].storyData[action.payload.currentLocale].is_hidden =
        action.payload.isHidden;
    },
    setStatus(
      state,
      action: PayloadAction<{
        id: string;
        status: StoryStatus;
        currentLocale: string;
      }>
    ) {
      state.stories[action.payload.id].storyData[action.payload.currentLocale].status =
        action.payload.status;
    },
    setBackground(state, action: PayloadAction<{ id: string; background: BackgroundType }>) {
      state.stories[action.payload.id].background = action.payload.background;

      state.editor.changedStories = [...state.editor.changedStories, action.payload.id];

      if (!state.editor.changedStories.some((id) => id === action.payload.id)) {
        state.editor.changedStories = [...state.editor.changedStories, action.payload.id];
      }

      state.savingStatus = 'notsaved';
      state.readyToSave = false;
    },
    updateWidgetsBuffer(state, action: PayloadAction<any>) {
      state.editor.widgetsBuffer = action.payload;
    },
    copyWidgets(state, action: PayloadAction<{ storyId: string; widgetIds: string[] }>) {
      const selectedStoryId = action.payload.storyId;
      const selectedWidgetIds = action.payload.widgetIds;

      if (!selectedWidgetIds.length) {
        return;
      }

      const currentWidgets = state.stories[selectedStoryId].widgets.filter((widget: any) =>
        selectedWidgetIds.includes(widget.id)
      );

      if (currentWidgets.length) {
        state.editor.widgetsBuffer = { storyId: selectedStoryId, widgets: currentWidgets };
      }
    },
    pasteWidgetsFromBuffer(state, action: PayloadAction<string>) {
      const selectedStoryId = action.payload;

      if (state.editor.widgetsBuffer.widgets.length) {
        const copyDeviation =
          selectedStoryId === state.editor.widgetsBuffer.storyId ? COPY_WIDGET_DEVIATION : 0;

        const newWidgets = state.editor.widgetsBuffer.widgets.map((item) => ({
          ...item,
          position: {
            ...item.position,
            origin: {
              width: item.position.origin?.width ?? 0,
              height: item.position.origin?.height ?? 0,
              x: item.position.x + copyDeviation,
              y: item.position.y + copyDeviation
            },
            center: {
              x: item.position.center.x + copyDeviation,
              y: item.position.center.y + copyDeviation
            },
            x: item.position.x + copyDeviation,
            y: item.position.y + copyDeviation
          },
          id: `W${nanoid()}`
        }));

        state.stories[selectedStoryId].widgets = state.stories[selectedStoryId].widgets.concat(
          newWidgets
        );

        if (!state.editor.changedStories.some((id) => id === selectedStoryId)) {
          state.editor.changedStories = [...state.editor.changedStories, selectedStoryId];
        }

        state.savingStatus = 'notsaved';
        state.readyToSave = false;
      }
    },
    addStoryWidget(state, action: PayloadAction<any>) {
      const selectedStoryId = state.editor.selectedStoryId;

      if (selectedStoryId) {
        state.stories[selectedStoryId].widgets.push(action.payload);

        if (!state.editor.changedStories.some((id) => id === selectedStoryId)) {
          state.editor.changedStories = [...state.editor.changedStories, selectedStoryId];
        }

        state.savingStatus = 'notsaved';
        state.readyToSave = false;
      }
    },
    removeStoryWidgets(state) {
      const selectedStoryId = state.editor.selectedStoryId;
      const selectedWidgetIds = state.editor.selectedWidgetIds;

      if (selectedStoryId && selectedWidgetIds.length) {
        state.stories[selectedStoryId].widgets = state.stories[selectedStoryId].widgets.filter(
          ({ id }) => !selectedWidgetIds.includes(id)
        );

        if (!state.editor.changedStories.some((id) => id === selectedStoryId)) {
          state.editor.changedStories = [...state.editor.changedStories, selectedStoryId];
        }

        state.editor.selectedWidgetIds = [];
        state.savingStatus = 'notsaved';
        state.readyToSave = false;
      }
    },
    updateStoryWidgets(state, action: PayloadAction<WidgetType[]>) {
      const selectedStoryId = state.editor.selectedStoryId;

      if (selectedStoryId) {
        state.stories[selectedStoryId].widgets = action.payload;
      }
    },
    updateStoryWidget(state, action: PayloadAction<{ widgetId: string; widget: WidgetType }>) {
      const selectedStoryId = state.editor.selectedStoryId;

      if (selectedStoryId) {
        state.stories[selectedStoryId].widgets = state.stories[selectedStoryId].widgets.map(
          (widget) => {
            if (widget.id === action.payload.widgetId) {
              return {
                ...widget,
                ...action.payload.widget
              };
            }

            return widget;
          }
        );

        if (!state.editor.changedStories.some((id) => id === selectedStoryId)) {
          state.editor.changedStories = [...state.editor.changedStories, selectedStoryId];
        }

        if (state.savingStatus !== 'saving') {
          state.savingStatus = 'notsaved';
        }

        state.readyToSave = false;
      }
    },
    updateStoryWidgetContentParams(
      state,
      action: PayloadAction<{ widgetId: string; params: any }>
    ) {
      const selectedStoryId = state.editor.selectedStoryId;

      if (selectedStoryId) {
        state.stories[selectedStoryId].widgets = state.stories[selectedStoryId].widgets.map(
          (widget) => {
            if (widget.id === action.payload.widgetId) {
              return {
                ...widget,
                content: {
                  ...widget.content,
                  params: {
                    ...widget.content.params,
                    ...action.payload.params
                  }
                }
              };
            }

            return widget;
          }
        );

        if (!state.editor.changedStories.some((id) => id === selectedStoryId)) {
          state.editor.changedStories = [...state.editor.changedStories, selectedStoryId];
        }

        state.savingStatus = 'notsaved';
        state.readyToSave = false;
      }
    },
    setSelectedStoryWidgetIds(state, action: PayloadAction<string[]>) {
      state.editor.selectedWidgetIds = action.payload;
    },
    setSelectedGroup(state, action: PayloadAction<GroupPositionType | null>) {
      state.editor.group = action.payload;
    },
    addSelectedStoryWidgetId(state, action: PayloadAction<string>) {
      state.editor.selectedWidgetIds = [...state.editor.selectedWidgetIds, action.payload];
    },
    deleteSelectedStoryWidgetId(state, action: PayloadAction<string>) {
      state.editor.selectedWidgetIds = state.editor.selectedWidgetIds.filter(
        (id) => id !== action.payload
      );
    },
    setIsPickerOpen(state, action: PayloadAction<boolean>) {
      state.editor.isPickerOpen = action.payload;
    },
    setReadyToSave(state, action: PayloadAction<boolean>) {
      state.readyToSave = action.payload;
    }
  }
});

const convertFromRaw = (raw: any, currentLocale: string, type: Story['type']): Story => ({
  id: raw.id,
  createdAt: raw.created_at,
  widgets: raw.story_data[currentLocale]?.widgets
    ? [...raw.story_data[currentLocale].widgets].map((widget) => ({
      ...widget,
      id: `W${nanoid()}`
    }))
    : [],
  background: raw.story_data[currentLocale]?.background || {
    type: 'color',
    value: '#ffffff'
  },
  type,
  position: raw.position,
  storyData: raw.story_data
});

export const fetchGetStories = createAsyncThunk(
  'stories/fetchGetStories',
  async (params: { appId: string; groupId: string }, { dispatch, getState }) => {
    dispatch(storiesSlice.actions.setLoadingStatus('pending'));

    const state = getState() as any;
    const currentLocale = state.appManager.currentLocale;

    const stories = await API.stories.getList(params);

    const { data, error } = stories.data;

    if (data && !error) {
      dispatch(
        storiesSlice.actions.initStories(
          data.map((item: any) => convertFromRaw(item, currentLocale, 'exist'))
        )
      );
    }
  }
);

export const fetchUpdateStoryBackground = createAsyncThunk(
  'stories/fetchUpdateStoryBackground',
  async (
    params: {
      storyId: string;
      background: BackgroundBlob;
      modalProgressId?: string;
      onUploadProgress: (value: number, modalProgressId?: string) => void;
    },
    { dispatch }
  ) => {
    let storageData;

    if (params.background) {
      storageData = await API.storage.create({
        file: params.background.value,
        onUploadProgress: params.onUploadProgress,
        modalProgressId: params.modalProgressId
      });
    }

    if (storageData && storageData.data && !storageData.data.error) {
      if (storageData && storageData.data) {
        dispatch(
          storiesSlice.actions.setBackground({
            id: params.storyId,
            background: {
              type: params.background.type,
              value: storageData.data.data.file_url,
              fileId: storageData.data.data.id
            }
          })
        );
      }
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: 'error',
          text: i18n.t('notification.files.uploadeError')
        })
      );
    }
  }
);

export const fetchChangeStoryVisibility = createAsyncThunk<
  void,
  { appId: string; groupId: string; storyId: string; isHidden: boolean },
  { state: RootState }
>('stories/fetchChangeStoryVisibility', async (params, { dispatch, getState }) => {
  const { stories, appManager } = getState();

  const currentLocale = appManager.currentLocale || appManager.appLocalization.default;

  const story = stories.stories[params.storyId];

  const storyData = {
    ...story,
    storyData: {
      ...story.storyData,
      [currentLocale]: {
        ...story.storyData[currentLocale],
        is_hidden: params.isHidden
      }
    }
  };

  const { data } = await API.stories.update({
    appId: params.appId,
    groupId: params.groupId,
    story: storyData
  });

  if (data.data && !data.error) {
    dispatch(
      storiesSlice.actions.setVisibility({
        id: params.storyId,
        isHidden: params.isHidden,
        currentLocale
      })
    );

    if (!params.isHidden) {
      dispatch(
        informSlice.actions.addMessage({
          type: 'success',
          text: i18n.t('notification.stories.shown')
        })
      );
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: 'success',
          text: i18n.t('notification.stories.hidden')
        })
      );
    }
  } else {
    dispatch(
      informSlice.actions.addMessage({
        type: 'error',
        text: i18n.t('notification.stories.updateError')
      })
    );
  }
});

export const fetchUpdateStoryWidgetBackground = createAsyncThunk(
  'stories/fetchUpdateStoryWidgetBackground',
  async (
    params: {
      widgetId: string;
      background: BackgroundBlob;
      modalProgressId?: string;
      onUploadProgress?: (value: number, modalProgressId?: string) => void;
    },
    { dispatch }
  ) => {
    let storageData;

    if (params.background) {
      storageData = await API.storage.create({
        file: params.background.value,
        onUploadProgress: params.onUploadProgress,
        modalProgressId: params.modalProgressId
      });
    }

    if (storageData && storageData.data && !storageData.data.error) {
      if (storageData && storageData.data) {
        dispatch(
          storiesSlice.actions.updateStoryWidgetContentParams({
            widgetId: params.widgetId,
            params: {
              fillColor: {
                type: params.background.type,
                value: storageData.data.data.file_url,
                fileId: storageData.data.data.id
              }
            }
          })
        );
      }
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: 'error',
          text: i18n.t('notification.files.uploadeError')
        })
      );
    }
  }
);

export const fetchCreateStory = createAsyncThunk(
  'stories/fetchCreateStory',
  async (params: { appId: string; groupId: string; story?: Story }, { dispatch, getState }) => {
    dispatch(storiesSlice.actions.setCreatingStatus('creating'));

    const state = getState() as any;
    const locales = state.appManager.locales;
    const currentLocale = state.appManager.currentLocale;

    const { data, error } = await (
      await API.stories.create(
        params,
        locales.map((item: any) => item.shortName)
      )
    ).data;

    if (data && !error) {
      dispatch(storiesSlice.actions.addStory(convertFromRaw(data, currentLocale, 'new')));
    }
  }
);

export const fetchRemoveStory = createAsyncThunk(
  'stories/fetchRemoveStory',
  async (
    params: { appId: string; groupId: string; storyId: string; story?: Story },
    { dispatch }
  ) => {
    const { data, error } = await (await API.stories.remove(params)).data;

    if (params.story) {
      // @ts-ignore
      if (params.story.background.fileId) {
        // @ts-ignore
        API.storage.remove({ fileId: params.story.background.fileId });
      }

      if (params.story.widgets.length) {
        params.story.widgets.forEach((widget) => {
          // @ts-ignore
          if (widget.content.params.fillColor && widget.content.params.fillColor.fileId) {
            API.storage.remove({
              // @ts-ignore
              fileId: widget.content.params.fillColor.fileId
            });
          }
        });
      }
    }

    if (data === 'ok' && !error) {
      dispatch(storiesSlice.actions.removeStory(params.storyId));

      dispatch(
        informSlice.actions.addMessage({
          type: 'success',
          text: i18n.t('notification.stories.removed')
        })
      );
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: 'error',
          text: i18n.t('notification.stories.removeError')
        })
      );
    }
  }
);

export const fetchUpdateStoryStatus = createAsyncThunk<
  void,
  { appId: string; groupId: string; storyId: string; status: StoryStatus },
  { state: RootState }
>('stories/fetchUpdateStoryStatus', async (params, { dispatch, getState }) => {
  const { stories, appManager } = getState();

  const currentLocale = appManager.currentLocale || appManager.appLocalization.default;

  const story = stories.stories[params.storyId];

  const storyData = {
    ...story,
    storyData: {
      ...story.storyData,
      [currentLocale]: {
        ...story.storyData[currentLocale],
        status: params.status
      }
    }
  };

  const { data } = await API.stories.update({
    ...params,
    story: storyData
  });

  if (data.data && !data.error) {
    dispatch(
      storiesSlice.actions.setStatus({
        id: params.storyId,
        status: params.status,
        currentLocale
      })
    );

    switch (params.status) {
      case StoryStatus.ACTIVE:
        dispatch(
          informSlice.actions.addMessage({
            type: 'success',
            text: i18n.t('notification.stories.published')
          })
        );

        break;
      case StoryStatus.DRAFT:
        dispatch(
          informSlice.actions.addMessage({
            type: 'success',
            text: i18n.t('notification.stories.drafted')
          })
        );
        break;

      case StoryStatus.INACTIVE:
        dispatch(
          informSlice.actions.addMessage({
            type: 'success',
            text: i18n.t('notification.stories.archived')
          })
        );
        break;
    }
  } else {
    dispatch(
      informSlice.actions.addMessage({
        type: 'error',
        text: i18n.t('notification.stories.updateError')
      })
    );
  }
});

export const fetchSaveStories = createAsyncThunk(
  'stories/fetchSaveStories',
  async (
    params: {
      appId: string;
      groupId: string;
      stories: Story[];
      noNotification?: boolean;
    },
    { dispatch, getState }
  ) => {
    dispatch(storiesSlice.actions.setSavingStatus('saving'));
    dispatch(storiesSlice.actions.setStoriesSavingStatus('saving'));

    const state = getState() as any;
    const currentLocale = state.appManager.currentLocale;
    const locales = state.appManager.appLocalization.languages.map((lang: any) => lang.shortName);

    await Promise.all(
      params.stories.map((story) =>
        API.stories.update({ ...params, story, currentLocale, locales })
      )
    );

    dispatch(storiesSlice.actions.setStoriesSavingStatus('saved'));
    dispatch(storiesSlice.actions.setSavingStatus('saved'));
    dispatch(storiesSlice.actions.setReadyToSave(false));
    dispatch(storiesSlice.actions.setChangedStories([]));

    if (!params.noNotification) {
      dispatch(
        informSlice.actions.addMessage({
          type: 'success',
          // @ts-ignore
          text: i18n.t('notification.stories.saved')
        })
      );
    }
  }
);
