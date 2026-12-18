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

/** Saves a file to the user's device. */
export function downloadBlob(blob: Blob, fileName: string): void {
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.href = url;
  link.download = fileName;
  link.click();
  // Freed later, because the browser reads it after the click
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
