/**
 * Triggers a browser download for a given file
 * Creates a temporary anchor element to initiate the download
 * and cleans up resources after the download starts
 *
 * @param file - The file to download
 *
 * @example
 * ```typescript
 * const file = await api.getFile(ApiTarget.V1, 'documents/123');
 * downloadFile(file);
 * ```
 */
export const downloadFile = (file: File): void => {
  const url = URL.createObjectURL(file);

  try {
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Failed to download file', error);
    throw new Error('Failed to initiate file download');
  } finally {
    URL.revokeObjectURL(url);
  }
};
