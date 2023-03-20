import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { StoryStatus, informSlice, COPY_WIDGET_DEVIATION, makeNewWidgetFromExist } from '@features';
import { BackgroundType, getTextWidgetLayout } from '@modules';
import { RootState } from '@store';
import { nanoid } from 'nanoid';
import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';
import { getStoriesFlatterArr } from '@utils';
import i18n from '../../i18n/i18n';
import {
  StoriesState,
  Story,
  BackgroundBlob,
  GroupPositionType,
  ElementHorizontalAlign,
  ElementVerticalAlign,
  ChangedObjectsType,
  SaveStatus,
  EditorMode,
  StoryLayers
} from './types';
import { WidgetsToImage } from './consts';

const initialState: StoriesState = {
  stories: {},
  editor: {
    widgetsBuffer: { storyId: null, widgets: [] },
    selectedLayersGroupId: null,
    selectedStoryId: null,
    selectedWidgetIds: [],
    group: null,
    changedObjects: [],
    isPickerOpen: false,
    keepRatio: false,
    editorMode: EditorMode.DESIGN
  },
  filter: 'draft',
  status: 'idle',
  creatingStatus: 'created'
};

export const storiesSlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {
    reset: () => initialState,
    initStories(state, action: PayloadAction<StoryLayers>) {
      const sories = getStoriesFlatterArr(action.payload);

      state.stories = action.payload;
      // state.stories = action.payload.reduce((a, story) => ({ ...a, [story.id]: story }), {});
      state.editor = {
        widgetsBuffer: { storyId: null, widgets: [] },
        selectedLayersGroupId: sories.length ? sories[0].layerData.id : null,
        selectedStoryId: sories.length ? sories[0].id : null,
        selectedWidgetIds: [],
        group: null,
        changedObjects: [],
        isPickerOpen: false,
        keepRatio: false,
        editorMode: EditorMode.DESIGN
      };
      state.status = 'loaded';
      state.creatingStatus = 'created';
    },
    setEditorMode(state, action: PayloadAction<EditorMode>) {
      state.editor.editorMode = action.payload;
    },
    updateStories(state, action: PayloadAction<{ layers: Story[]; layersGroupId: string }>) {
      if (state.stories[action.payload.layersGroupId]) {
        state.stories[action.payload.layersGroupId].layers = action.payload.layers.reduce(
          (a, story) => ({ ...a, [story.id]: story }),
          {}
        );
      }
    },
    updateStory(state, action: PayloadAction<Story>) {
      if (action.payload.layerData?.id) {
        state.stories[action.payload.layerData?.id].layers[action.payload.id] = action.payload;
      }

      state.editor.changedObjects = [
        ...state.editor.changedObjects,
        {
          id: nanoid(),
          layersGroupId: action.payload.layerData.id,
          storyId: action.payload.id,
          saveStatus: SaveStatus.NOT_SAVED
        }
      ];
    },
    setChangedObjects(state, action: PayloadAction<ChangedObjectsType[]>) {
      state.editor.changedObjects = action.payload;
    },
    setLoadingStatus(state, action: PayloadAction<StoriesState['status']>) {
      state.status = action.payload;
    },
    setFilter(state, action: PayloadAction<StoryStatus>) {
      state.filter = action.payload;
    },
    addChangedObject(state, action: PayloadAction<ChangedObjectsType>) {
      state.editor.changedObjects = [...state.editor.changedObjects, action.payload];
    },
    deleteChangedObjectsByStoryId(state, action: PayloadAction<string>) {
      state.editor.changedObjects = state.editor.changedObjects.filter(
        (item) => item.storyId !== action.payload
      );
    },
    deleteChangedObjectsByWidgetId(state, action: PayloadAction<string>) {
      state.editor.changedObjects = state.editor.changedObjects.filter(
        (item) => item.widgetId !== action.payload
      );
    },
    deleteChangedObject(state, action: PayloadAction<string>) {
      state.editor.changedObjects = state.editor.changedObjects.filter(
        (item) => item.id !== action.payload
      );
    },
    setChangedObjectSavingStatus(state, action: PayloadAction<{ id: string; status: SaveStatus }>) {
      state.editor.changedObjects = state.editor.changedObjects.map((item) => {
        if (item.id === action.payload.id) {
          return { ...item, saveStatus: action.payload.status };
        }

        return item;
      });
    },
    setCreatingStatus(state, action: PayloadAction<StoriesState['creatingStatus']>) {
      state.creatingStatus = action.payload;
    },
    addStory(state, action: PayloadAction<Story>) {
      if (!state.stories[action.payload.layerData.id]) {
        state.stories[action.payload.layerData.id] = {
          id: action.payload.layerData.id,
          activeLayerId: action.payload.id,
          position: 1,
          layers: {
            [action.payload.id]: action.payload
          }
        };
      } else {
        state.stories[action.payload.layerData.id].layers[action.payload.id] = action.payload;
      }

      state.creatingStatus = 'created';
    },
    removeStory(state, action: PayloadAction<{ layersGroupId: string; storyId: string }>) {
      if (Object.keys(state.stories[action.payload.layersGroupId].layers).length === 1) {
        delete state.stories[action.payload.layersGroupId];
      } else {
        delete state.stories[action.payload.layersGroupId].layers[action.payload.storyId];
      }
    },
    setSelectedLayersGroupId(state, action: PayloadAction<string | null>) {
      state.editor.selectedLayersGroupId = action.payload;
    },
    setSelectedStoryId(state, action: PayloadAction<string | null>) {
      state.editor.selectedStoryId = action.payload;
    },
    setPosition(state, { payload }: PayloadAction<number>) {
      const selectedLayersGroupId = state.editor.selectedLayersGroupId;
      // const selectedStoryId = state.editor.selectedStoryId;

      if (selectedLayersGroupId) {
        const stories = getStoriesFlatterArr(state.stories);

        const duplicatedPositionLayer = Object.values(stories).find(
          ({ position }) => position === payload
        );

        if (duplicatedPositionLayer) {
          state.stories[duplicatedPositionLayer.layerData.id].layers[
            duplicatedPositionLayer.id
          ].position = state.stories[selectedLayersGroupId].layers[0].position;

          state.editor.changedObjects = [
            ...state.editor.changedObjects,
            {
              id: nanoid(),
              layersGroupId: selectedLayersGroupId,
              storyId: duplicatedPositionLayer.id,
              saveStatus: SaveStatus.NOT_SAVED
            }
          ];
        }

        state.stories[selectedLayersGroupId].layers[0].position = payload;
      }
    },
    setVisibility(
      state,
      action: PayloadAction<{
        id: string;
        layersGroupId: string;
        isHidden: boolean;
        currentLocale: string;
      }>
    ) {
      state.stories[action.payload.layersGroupId].layers[action.payload.id].storyData[
        action.payload.currentLocale
      ].is_hidden = action.payload.isHidden;
    },
    setStatus(
      state,
      action: PayloadAction<{
        id: string;
        status: StoryStatus;
        currentLocale: string;
        layersGroupId: string;
      }>
    ) {
      state.stories[action.payload.layersGroupId].layers[action.payload.id].storyData[
        action.payload.currentLocale
      ].status = action.payload.status;
    },
    setBackground(
      state,
      action: PayloadAction<{ id: string; layersGroupId: string; background: BackgroundType }>
    ) {
      state.stories[action.payload.layersGroupId].layers[action.payload.id].background =
        action.payload.background;

      state.editor.changedObjects = [
        ...state.editor.changedObjects,
        {
          id: nanoid(),
          layersGroupId: action.payload.layersGroupId,
          storyId: action.payload.id,
          saveStatus: SaveStatus.NOT_SAVED
        }
      ];
    },
    setBackgroundFilled(
      state,
      action: PayloadAction<{ id: string; layersGroupId: string; isFilled: boolean }>
    ) {
      state.stories[action.payload.layersGroupId].layers[action.payload.id].background.isFilled =
        action.payload.isFilled;

      state.editor.changedObjects = [
        ...state.editor.changedObjects,
        {
          id: nanoid(),
          layersGroupId: action.payload.layersGroupId,
          storyId: action.payload.id,
          saveStatus: SaveStatus.NOT_SAVED
        }
      ];
    },
    updateWidgetsBuffer(state, action: PayloadAction<any>) {
      state.editor.widgetsBuffer = action.payload;
    },
    copyWidgets(
      state,
      action: PayloadAction<{ storyId: string; layersGroupId: string; widgetIds: string[] }>
    ) {
      const selectedStoryId = action.payload.storyId;
      const selectedWidgetIds = action.payload.widgetIds;
      const selectedLayersGroupId = action.payload.layersGroupId;

      if (!selectedWidgetIds.length) {
        return;
      }

      const currentWidgets = state.stories[selectedLayersGroupId].layers[
        selectedStoryId
      ].widgets.filter((widget: any) => selectedWidgetIds.includes(widget.id));

      if (currentWidgets.length) {
        state.editor.widgetsBuffer = { storyId: selectedStoryId, widgets: currentWidgets };
      }
    },
    pasteWidgetsFromBuffer(
      state,
      action: PayloadAction<{
        storyId: string;
        layersGroupId: string;
      }>
    ) {
      const selectedStoryId = action.payload.storyId;
      const selectedLayersGroupId = action.payload.layersGroupId;

      if (state.editor.widgetsBuffer.widgets.length) {
        const copyDeviation =
          selectedStoryId === state.editor.widgetsBuffer.storyId ? COPY_WIDGET_DEVIATION : 0;

        const newWidgets = state.editor.widgetsBuffer.widgets.map((item) =>
          makeNewWidgetFromExist(item, copyDeviation)
        );

        state.stories[selectedLayersGroupId].layers[selectedStoryId].widgets = state.stories[
          selectedLayersGroupId
        ].layers[selectedStoryId].widgets.concat(newWidgets);
      }
    },
    addStoryWidget(state, action: PayloadAction<WidgetObjectType>) {
      const selectedStoryId = state.editor.selectedStoryId;
      const selectedLayersGroupId = state.editor.selectedLayersGroupId;

      if (selectedLayersGroupId && selectedStoryId) {
        state.stories[selectedLayersGroupId].layers[selectedStoryId].widgets.push(action.payload);

        state.editor.changedObjects = [
          ...state.editor.changedObjects,
          {
            id: nanoid(),
            storyId: selectedStoryId,
            layersGroupId: selectedLayersGroupId,
            widgetId: WidgetsToImage.includes(action.payload.content.type)
              ? action.payload.id
              : undefined,
            saveStatus: SaveStatus.NOT_SAVED
          }
        ];
      }
    },
    addStoryWidgets(state, action: PayloadAction<WidgetObjectType[]>) {
      const selectedStoryId = state.editor.selectedStoryId;
      const selectedLayersGroupId = state.editor.selectedLayersGroupId;

      if (selectedLayersGroupId && selectedStoryId) {
        state.stories[selectedLayersGroupId].layers[selectedStoryId].widgets = state.stories[
          selectedLayersGroupId
        ].layers[selectedStoryId].widgets.concat(action.payload);
      }
    },
    removeStoryWidgets(state) {
      const selectedStoryId = state.editor.selectedStoryId;
      const selectedWidgetIds = state.editor.selectedWidgetIds;
      const selectedLayersGroupId = state.editor.selectedLayersGroupId;

      if (selectedStoryId && selectedLayersGroupId && selectedWidgetIds.length) {
        state.stories[selectedLayersGroupId].layers[selectedStoryId].widgets = state.stories[
          selectedLayersGroupId
        ].layers[selectedStoryId].widgets.filter(({ id }) => !selectedWidgetIds.includes(id));

        state.editor.selectedWidgetIds = state.editor.selectedWidgetIds.filter(
          (id) => !selectedWidgetIds.includes(id)
        );

        state.editor.changedObjects = [
          ...state.editor.changedObjects,
          {
            id: nanoid(),
            storyId: selectedStoryId,
            layersGroupId: selectedLayersGroupId,
            saveStatus: SaveStatus.NOT_SAVED
          }
        ];
      }
    },
    updateStoryWidgets(state, action: PayloadAction<WidgetObjectType[]>) {
      const selectedStoryId = state.editor.selectedStoryId;
      const selectedLayersGroupId = state.editor.selectedLayersGroupId;

      if (selectedLayersGroupId && selectedStoryId) {
        state.stories[selectedLayersGroupId].layers[selectedStoryId].widgets = action.payload;
      }
    },
    updateStoryWidget(
      state,
      action: PayloadAction<{
        widgetId: string;
        widget: WidgetObjectType;
        needToSaveImage?: boolean;
        storyId?: string;
        layersGroupId?: string;
      }>
    ) {
      const selectedStoryId = action.payload.storyId ?? state.editor.selectedStoryId;
      const selectedLayersGroupId =
        action.payload.layersGroupId ?? state.editor.selectedLayersGroupId;

      if (selectedLayersGroupId && selectedStoryId) {
        state.stories[selectedLayersGroupId].layers[selectedStoryId].widgets = state.stories[
          selectedLayersGroupId
        ].layers[selectedStoryId].widgets.map((widget) => {
          if (widget.id === action.payload.widgetId) {
            return {
              ...widget,
              ...action.payload.widget
            };
          }

          return widget;
        });

        for (const locale in state.stories[selectedLayersGroupId].layers[selectedStoryId]
          .storyData) {
          if (
            Object.prototype.hasOwnProperty.call(
              state.stories[selectedLayersGroupId].layers[selectedStoryId].storyData,
              locale
            )
          ) {
            state.stories[selectedLayersGroupId].layers[selectedStoryId].storyData[
              locale
            ].widgets = state.stories[selectedLayersGroupId].layers[selectedStoryId].storyData[
              locale
            ].widgets.map((widget: WidgetObjectType) => {
              if (widget.id === action.payload.widgetId) {
                return {
                  ...widget,
                  ...action.payload.widget
                };
              }

              return widget;
            });
          }
        }

        state.editor.changedObjects = [
          ...state.editor.changedObjects,
          {
            id: nanoid(),
            storyId: selectedStoryId,
            layersGroupId: selectedLayersGroupId,
            widgetId: action.payload.needToSaveImage ? action.payload.widgetId : undefined,
            saveStatus: SaveStatus.NOT_SAVED
          }
        ];
      }
    },
    updateStoryWidgetContentParams(
      state,
      action: PayloadAction<{ widgetId: string; params: any; needToSaveImage?: boolean }>
    ) {
      const selectedStoryId = state.editor.selectedStoryId;
      const selectedLayersGroupId = state.editor.selectedLayersGroupId;

      if (selectedLayersGroupId && selectedStoryId) {
        state.stories[selectedLayersGroupId].layers[selectedStoryId].widgets = state.stories[
          selectedLayersGroupId
        ].layers[selectedStoryId].widgets.map((widget) => {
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
        });

        state.editor.changedObjects = [
          ...state.editor.changedObjects,
          {
            id: nanoid(),
            storyId: selectedStoryId,
            layersGroupId: selectedLayersGroupId,
            widgetId: action.payload.needToSaveImage ? action.payload.widgetId : undefined,
            saveStatus: SaveStatus.NOT_SAVED
          }
        ];
      }
    },
    setSelectedStoryWidgetIds(state, action: PayloadAction<string[]>) {
      state.editor.selectedWidgetIds = action.payload;
    },
    setSelectedGroup(state, action: PayloadAction<GroupPositionType | null>) {
      state.editor.group = action.payload;
    },
    setSelectedGroupAlign(
      state,
      action: PayloadAction<ElementHorizontalAlign | ElementVerticalAlign | null>
    ) {
      if (state.editor.group) {
        state.editor.group = {
          ...state.editor.group,
          lastAlign: action.payload
        };
      }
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
    setKeepRatio(state, action: PayloadAction<boolean>) {
      state.editor.keepRatio = action.payload;
    }
  }
});

const convertFromRaw = (raw: any, currentLocale: string, type: Story['type']): Story => ({
  id: raw.id,
  createdAt: raw.created_at,
  widgets: raw.story_data[currentLocale]?.widgets
    ? [...raw.story_data[currentLocale].widgets].map((widget) => ({
        ...widget,
        id: widget.id ?? `W${nanoid()}`
      }))
    : [],
  background: raw.story_data[currentLocale]?.background || {
    type: 'color',
    value: '#ffffff'
  },
  type,
  position: raw.position,
  storyData: raw.story_data,
  layerData: raw.layer_data
});

const getStoriesByLayers = (stories: Story[]): StoryLayers => {
  const storiesByLayers: StoryLayers = {};

  stories.forEach((item: Story) => {
    if (item.layerData) {
      if (!storiesByLayers[item.layerData.id]) {
        storiesByLayers[item.layerData.id] = {
          id: item.layerData.id,
          activeLayerId: item.id,
          layers: { [item.id]: item },
          position: item.position
        };
      } else if (storiesByLayers[item.layerData.id]?.layers) {
        storiesByLayers[item.layerData.id].layers[item.id] = item;
      }
    }
  });

  return storiesByLayers;
};

export const fetchGetStories = createAsyncThunk(
  'stories/fetchGetStories',
  async (params: { appId: string; groupId: string }, { dispatch, getState }) => {
    dispatch(storiesSlice.actions.setLoadingStatus('pending'));

    const state = getState() as any;
    const currentLocale = state.appManager.currentLocale;

    const stories = await API.stories.getList(params);

    const { data, error } = stories.data;

    if (data && !error) {
      const rawStories = data.map((item: any) => convertFromRaw(item, currentLocale, 'exist'));
      const storiesByLayers = getStoriesByLayers(rawStories);

      dispatch(storiesSlice.actions.initStories(storiesByLayers));
    }
  }
);

export const fetchUpdateStoryBackground = createAsyncThunk(
  'stories/fetchUpdateStoryBackground',
  async (
    params: {
      storyId: string;
      layersGroupId: string;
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
            layersGroupId: params.layersGroupId,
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
  { appId: string; groupId: string; storyId: string; layersGroupId: string; isHidden: boolean },
  { state: RootState }
>('stories/fetchChangeStoryVisibility', async (params, { dispatch, getState }) => {
  const { stories, appManager } = getState();

  const currentLocale = appManager.currentLocale || appManager.appLocalization.default;

  const story = stories.stories[params.layersGroupId].layers[params.storyId];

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
        layersGroupId: params.layersGroupId,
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
      widgetType: WidgetsTypes;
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
            },
            needToSaveImage: WidgetsToImage.includes(params.widgetType)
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
    const appLangs = state.appManager.appLocalization.languages;
    const currentLocale = state.appManager.currentLocale;

    const { data, error } = await (
      await API.stories.create(
        params,
        appLangs.map((item: any) => item.shortName)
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
    params: {
      appId: string;
      groupId: string;
      storyId: string;
      layersGroupId: string;
      story?: Story;
    },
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
      dispatch(
        storiesSlice.actions.removeStory({
          layersGroupId: params.layersGroupId,
          storyId: params.storyId
        })
      );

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
  { appId: string; groupId: string; storyId: string; layersGroupId: string; status: StoryStatus },
  { state: RootState }
>('stories/fetchUpdateStoryStatus', async (params, { dispatch, getState }) => {
  const { stories, appManager } = getState();

  const currentLocale = appManager.currentLocale || appManager.appLocalization.default;

  const story = stories.stories[params.layersGroupId].layers[params.storyId];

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
        layersGroupId: params.layersGroupId,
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
    const state = getState() as any;
    const currentLocale = state.appManager.currentLocale;
    const locales = state.appManager.appLocalization.languages.map((lang: any) => lang.shortName);

    await Promise.all(
      params.stories.map((story) =>
        API.stories.update({ ...params, story, currentLocale, locales })
      )
    );

    dispatch(storiesSlice.actions.setChangedObjects([]));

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

export const fetchSaveStory = createAsyncThunk(
  'stories/fetchSaveStory',
  async (
    params: {
      appId: string;
      groupId: string;
      story: Story;
    },
    { dispatch, getState }
  ) => {
    dispatch(storiesSlice.actions.deleteChangedObjectsByStoryId(params.story.id));

    const state = getState() as any;
    const currentLocale = state.appManager.currentLocale;
    const locales = state.appManager.appLocalization.languages.map((lang: any) => lang.shortName);

    await API.stories.update({ ...params, currentLocale, locales });
  }
);

export const fetchSaveWidgetImage = createAsyncThunk(
  'stories/fetchSaveWidgetImage',
  async (
    params: {
      appId: string;
      groupId: string;
      story: Story;
      widget: WidgetObjectType;
    },
    { dispatch, getState }
  ) => {
    dispatch(storiesSlice.actions.deleteChangedObjectsByWidgetId(params.widget.id));

    const state = getState() as any;

    const layoutData = getTextWidgetLayout(
      params.widget.content.type,
      params.widget.position,
      params.widget.content.params,
      state.fonts
    );

    const { data } = await API.stories.html2img({ js: '', ...layoutData });

    if (data && !data.error) {
      const newStory = {
        ...params.story,
        widgets: params.story.widgets.map((widget) => {
          if (widget.id === params.widget.id) {
            return {
              ...widget,
              content: {
                ...widget.content,
                widgetImage: data.data
              }
            };
          }

          return widget;
        })
      };

      const currentLocale = state.appManager.currentLocale;
      const locales = state.appManager.appLocalization.languages.map((lang: any) => lang.shortName);

      await API.stories.update({ ...params, story: newStory, currentLocale, locales });
    }
  }
);
