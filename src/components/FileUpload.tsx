'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X } from 'lucide-react';
import { MediaFile, MediaType } from '@/types';
import { generateId, createPreviewUrl, formatFileSize, isImageFile, isVideoFile, isAudioFile } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFilesAdded: (files: MediaFile[]) => void;
  files: MediaFile[];
  onFileRemove: (fileId: string) => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  label?: string;
}

export function FileUpload({
  onFilesAdded,
  files,
  onFileRemove,
  accept = {
    'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
    'video/*': ['.mp4', '.mov', '.avi'],
    'audio/*': ['.mp3', '.wav', '.ogg'],
  },
  maxSize = 100 * 1024 * 1024, // 100MB
  label = 'Dateien hochladen',
}: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const mediaFiles: MediaFile[] = acceptedFiles.map((file) => {
        let type: MediaType = 'image';
        if (isVideoFile(file)) type = 'video';
        else if (isAudioFile(file)) type = 'audio';

        return {
          id: generateId(),
          file,
          type,
          preview: createPreviewUrl(file),
          size: file.size,
          name: file.name,
        };
      });

      onFilesAdded(mediaFiles);
    },
    [onFilesAdded]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple: true,
  });

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-primary-400'
        )}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <p className="text-lg font-medium text-gray-700 mb-2">{label}</p>
        <p className="text-sm text-gray-500">
          {isDragActive
            ? 'Dateien hier ablegen...'
            : 'Dateien hierher ziehen oder klicken zum Auswählen'}
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Unterstützt: Bilder, Videos, Audio (max. {maxSize / (1024 * 1024)}MB)
        </p>
      </div>

      {files.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {files.map((file) => (
            <div
              key={file.id}
              className="relative group rounded-lg overflow-hidden border border-gray-200 hover:border-primary-400 transition-colors"
            >
              <div className="aspect-square bg-gray-100 flex items-center justify-center">
                {file.type === 'image' && (
                  <img
                    src={file.preview}
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                )}
                {file.type === 'video' && (
                  <video
                    src={file.preview}
                    className="w-full h-full object-cover"
                    controls={false}
                  />
                )}
                {file.type === 'audio' && (
                  <div className="text-center p-4">
                    <div className="text-4xl mb-2">🎵</div>
                    <p className="text-xs text-gray-600">{file.name}</p>
                  </div>
                )}
              </div>

              <button
                onClick={() => onFileRemove(file.id)}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="truncate">{file.name}</p>
                <p className="text-gray-300">{formatFileSize(file.size)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
