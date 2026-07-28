export type StorageLocation = "local" | "cloud" | null;

export interface AudioFile {
  id: string;
  name: string;
  size: number;
  type: string;
  cloudUrl?: string;
}

export interface AudioDatabase {
  id: string;
  name: string;
  files: AudioFile[];
  storageLocation: StorageLocation;
  createdAt: number;
  updatedAt: number;
  totalSize: number;
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (!bytes || bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export async function saveFileToLocal(id: string, file: File): Promise<void> {
  // Local storage simulation / IndexedDB
  return Promise.resolve();
}

export async function saveFileWithPicker(file: File): Promise<void> {
  return Promise.resolve();
}

export async function deleteFileFromLocal(id: string): Promise<void> {
  return Promise.resolve();
}

export function downloadToComputer(files: { id: string; name: string; size: number; type: string }[], filename: string) {
  const jsonStr = JSON.stringify(files, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${filename}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportDatabaseMetadata(database: AudioDatabase) {
  const jsonStr = JSON.stringify(database, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${database.name}_metadata.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function uploadToCloud(files: File[], onProgress?: (p: number) => void): Promise<string> {
  if (onProgress) {
    onProgress(50);
    setTimeout(() => onProgress(100), 500);
  }
  return "https://media-upload.net/uploads/sample.mp3";
}

export async function getStorageUsage(): Promise<{ used: number; total: number }> {
  return { used: 12450000, total: 1073741824 };
}

export async function initDB(): Promise<void> {
  return Promise.resolve();
}
