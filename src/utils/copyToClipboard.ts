export const copyToClipboard = (text: string): void => {
  // Use Clipboard API if available
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => {})
      .catch((error) => {
        console.error('Failed to copy text:', error);
      });
  } else {
    // Fallback for browsers that don't support Clipboard API
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    try {
      document.execCommand('copy');
    } catch (error) {
      console.error('Failed to copy text:', error);
    }

    document.body.removeChild(textarea);
  }
};
