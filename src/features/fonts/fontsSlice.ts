import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { GoogleFont } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { RootState } from '@store';

interface State {
  fonts: GoogleFont[];
  googleFonts: GoogleFont[];
  status: string;
  appId: string | null;
}

const initialState: State = {
  fonts: [],
  googleFonts: [],
  appId: null,
  status: 'idle'
};

export const fontsSlice = createSlice({
  name: 'fonts',
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<string>) {
      state.status = action.payload;
    },
    init(
      state,
      action: PayloadAction<{ appId: string; fonts: GoogleFont[]; googleFonts: GoogleFont[] }>
    ) {
      state.fonts = action.payload.fonts;
      state.googleFonts = action.payload.googleFonts;
      state.appId = action.payload.appId;
      state.status = 'loaded';
    },
    installFont(state, action: PayloadAction<GoogleFont>) {
      state.fonts.push(action.payload);
    }
  }
});

export const fetchGetFonts = createAsyncThunk(
  'fonts/fetchGetFonts',
  async (appId: string, { dispatch }) => {
    const { data } = await API.apps.get({ appId });

    const { items } = await fetch(
      `https://www.googleapis.com/webfonts/v1/webfonts?key=AIzaSyC-9VCGf0XoxtERAHI1iSi81AvzLCSRkDE`
    ).then((response) => response.json());

    if (data.data.settings.fonts) {
      dispatch(
        fontsSlice.actions.init({ appId, fonts: data.data.settings.fonts, googleFonts: items })
      );
    } else {
      dispatch(fontsSlice.actions.init({ appId, fonts: [], googleFonts: items }));
    }
  }
);

export const fetchInstallFont = createAsyncThunk<
  void,
  GoogleFont,
  {
    state: RootState;
  }
>('fonts/fetchInstallFont', async (font, { dispatch, getState }) => {
  const state = getState().fonts;
  dispatch(fontsSlice.actions.installFont(font));

  if (state.appId) {
    const { data } = await API.apps.get({ appId: state.appId });

    const response = await API.apps.update({
      id: data.data.id,
      settings: {
        ...data.data.settings,
        fonts: [...state.fonts, font]
      }
    });
  }
});
