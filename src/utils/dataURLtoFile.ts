export const dataURLtoFile = (dataurl: string | ArrayBuffer, filename: string) => {
  const string = dataurl as string;
  const arr = string.split(',');
  let mime;

  const res = arr[0].match(/:(.*?);/);

  if (res) {
    mime = res[1];
  }

  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while ((n -= 1)) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], filename, { type: mime });
};
