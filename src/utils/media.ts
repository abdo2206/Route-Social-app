export function createPreviewUrl(
  file: File,
  previousUrl?: string | null,
): string {
  if (previousUrl) {
    URL.revokeObjectURL(previousUrl);
  }
  return URL.createObjectURL(file);
}

export function revokePreviewUrl(url?: string | null): void {
  if (url) {
    URL.revokeObjectURL(url);
  }
}
