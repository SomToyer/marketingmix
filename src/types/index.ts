// Core types for the Marketing Mix Manager

export type Platform =
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'pinterest'
  | 'reddit'
  | 'whatsapp'
  | 'seo';

export type MediaType = 'image' | 'video' | 'audio';

export interface MediaFile {
  id: string;
  file: File;
  type: MediaType;
  preview: string;
  size: number;
  name: string;
}

export interface ContentBase {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: MediaFile[];
  videos: MediaFile[];
  audios: MediaFile[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PlatformRequirements {
  platform: Platform;
  maxTitleLength: number;
  maxDescriptionLength: number;
  imageSpecs: {
    maxWidth: number;
    maxHeight: number;
    aspectRatio: string;
    maxSize: number; // in MB
  };
  videoSpecs?: {
    maxDuration: number; // in seconds
    maxSize: number; // in MB
    aspectRatio: string;
  };
  supportedFormats: string[];
}

export interface PlatformContent extends ContentBase {
  platform: Platform;
  adaptedTitle: string;
  adaptedDescription: string;
  optimizedImages: MediaFile[];
  optimizedVideos: MediaFile[];
  hashtags?: string[];
  scheduledDate?: Date;
}

export interface Campaign {
  id: string;
  name: string;
  baseContent: ContentBase;
  platformContents: PlatformContent[];
  status: 'draft' | 'ready' | 'published';
  createdAt: Date;
}
