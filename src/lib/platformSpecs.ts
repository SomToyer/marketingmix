import { Platform, PlatformRequirements } from '@/types';

// Platform-specific requirements and specifications
export const PLATFORM_SPECS: Record<Platform, PlatformRequirements> = {
  instagram: {
    platform: 'instagram',
    maxTitleLength: 125,
    maxDescriptionLength: 2200,
    imageSpecs: {
      maxWidth: 1080,
      maxHeight: 1350,
      aspectRatio: '4:5',
      maxSize: 30,
    },
    videoSpecs: {
      maxDuration: 60,
      maxSize: 100,
      aspectRatio: '9:16',
    },
    supportedFormats: ['jpg', 'jpeg', 'png', 'mp4'],
  },
  facebook: {
    platform: 'facebook',
    maxTitleLength: 255,
    maxDescriptionLength: 63206,
    imageSpecs: {
      maxWidth: 2048,
      maxHeight: 2048,
      aspectRatio: '1:1',
      maxSize: 100,
    },
    videoSpecs: {
      maxDuration: 240,
      maxSize: 4000,
      aspectRatio: '16:9',
    },
    supportedFormats: ['jpg', 'jpeg', 'png', 'gif', 'mp4', 'mov'],
  },
  tiktok: {
    platform: 'tiktok',
    maxTitleLength: 150,
    maxDescriptionLength: 2200,
    imageSpecs: {
      maxWidth: 1080,
      maxHeight: 1920,
      aspectRatio: '9:16',
      maxSize: 32,
    },
    videoSpecs: {
      maxDuration: 600,
      maxSize: 500,
      aspectRatio: '9:16',
    },
    supportedFormats: ['mp4', 'mov', 'jpg', 'jpeg', 'png'],
  },
  pinterest: {
    platform: 'pinterest',
    maxTitleLength: 100,
    maxDescriptionLength: 500,
    imageSpecs: {
      maxWidth: 1000,
      maxHeight: 1500,
      aspectRatio: '2:3',
      maxSize: 20,
    },
    videoSpecs: {
      maxDuration: 60,
      maxSize: 100,
      aspectRatio: '2:3',
    },
    supportedFormats: ['jpg', 'jpeg', 'png', 'mp4'],
  },
  reddit: {
    platform: 'reddit',
    maxTitleLength: 300,
    maxDescriptionLength: 40000,
    imageSpecs: {
      maxWidth: 5000,
      maxHeight: 5000,
      aspectRatio: 'any',
      maxSize: 20,
    },
    videoSpecs: {
      maxDuration: 900,
      maxSize: 1000,
      aspectRatio: 'any',
    },
    supportedFormats: ['jpg', 'jpeg', 'png', 'gif', 'mp4'],
  },
  whatsapp: {
    platform: 'whatsapp',
    maxTitleLength: 100,
    maxDescriptionLength: 4096,
    imageSpecs: {
      maxWidth: 1600,
      maxHeight: 1600,
      aspectRatio: '1:1',
      maxSize: 16,
    },
    videoSpecs: {
      maxDuration: 180,
      maxSize: 16,
      aspectRatio: '1:1',
    },
    supportedFormats: ['jpg', 'jpeg', 'png', 'mp4'],
  },
  seo: {
    platform: 'seo',
    maxTitleLength: 60,
    maxDescriptionLength: 160,
    imageSpecs: {
      maxWidth: 1200,
      maxHeight: 630,
      aspectRatio: '1.91:1',
      maxSize: 5,
    },
    supportedFormats: ['jpg', 'jpeg', 'png'],
  },
};

export const getPlatformSpec = (platform: Platform): PlatformRequirements => {
  return PLATFORM_SPECS[platform];
};

export const getPlatformIcon = (platform: Platform): string => {
  const icons: Record<Platform, string> = {
    instagram: '📷',
    facebook: '👥',
    tiktok: '🎵',
    pinterest: '📌',
    reddit: '🤖',
    whatsapp: '💬',
    seo: '🔍',
  };
  return icons[platform];
};

export const getPlatformColor = (platform: Platform): string => {
  const colors: Record<Platform, string> = {
    instagram: 'bg-gradient-to-r from-purple-500 to-pink-500',
    facebook: 'bg-blue-600',
    tiktok: 'bg-black',
    pinterest: 'bg-red-600',
    reddit: 'bg-orange-500',
    whatsapp: 'bg-green-500',
    seo: 'bg-gray-700',
  };
  return colors[platform];
};
