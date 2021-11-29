const fontFamilies = ['Roboto', 'Arial', 'Calibri', 'Impact', 'Lobster'].map((i) => ({
  id: i,
  label: i
}));

const fontSizes = [8, 10, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72].map((i) => ({
  id: `${i}px`,
  label: `${i}px`
}));

export const TEXT_OPTIONS = {
  fontFamilies,
  fontSizes
};
