/** "1536" becomes "1.5 KB". */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const units = ['Bytes', 'KB', 'MB', 'GB'];
  const unit = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  return `${Number((bytes / 1024 ** unit).toFixed(2))} ${units[unit]}`;
}

/** Saves an object URL to the user's device. */
export function downloadUrl(url: string, fileName: string): void {
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  link.click();
}
