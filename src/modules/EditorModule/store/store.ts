import { createStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import { editorSlice } from './slice';

export const editorStore = createStore(editorSlice.reducer);
export type EditorState = ReturnType<typeof editorStore.getState>;
export type EditorDispatch = typeof editorStore.dispatch;
export const useEditorDispatch = () => useDispatch<EditorDispatch>();
