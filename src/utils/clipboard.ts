export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      // Pour les contextes sécurisés
      await navigator.clipboard.writeText(text);
    } else {
      // Fallback pour les contextes non-sécurisés
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        textArea.remove();
      } catch (err) {
        textArea.remove();
        return false;
      }
    }
    return true;
  } catch (err) {
    return false;
  }
};