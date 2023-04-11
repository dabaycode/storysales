import React, { useEffect } from 'react';
import { RootState, useAppDispatch } from '@store';
import { fetchGetFonts } from '@features/fonts';
import { useSelector } from 'react-redux';
import { GoogleFont } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';

const createLinkElement = () => {
  const headID = document.getElementsByTagName('head')[0];
  const link = document.createElement('link');
  link.type = 'text/css';
  link.rel = 'stylesheet';
  link.id = 'googleFonts';
  headID.appendChild(link);

  return link;
};

const updateLinkHref = (link: any, fonts: GoogleFont[]) => {
  if (fonts.length === 0) return;

  link.href = `https://fonts.googleapis.com/css2?family=${fonts
    .map((font) => font.family.split(' ').join('+'))
    .join('&family=')}`;
};

const loadFontsToPage = (fonts: GoogleFont[]) => {
  const googleFontsLink = document.getElementById('googleFonts');

  if (googleFontsLink && fonts.length) {
    updateLinkHref(googleFontsLink, fonts);
    return;
  }

  updateLinkHref(createLinkElement(), fonts);
};

export const FontsContainer: React.FC = () => {
  const appManager = useSelector((store: RootState) => store.appManager);
  const fonts = useSelector((store: RootState) => store.fonts).fonts;
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (appManager.appsList.length && appManager.current) {
      dispatch(fetchGetFonts(appManager.current));
    }
  }, [appManager.current]);

  useEffect(() => {
    loadFontsToPage(fonts);
  }, [fonts]);

  return <></>;
};
