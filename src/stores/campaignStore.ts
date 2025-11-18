import { create } from 'zustand';
import { Campaign, ContentBase, MediaFile, Platform, PlatformContent } from '@/types';
import { generateId } from '@/lib/utils';

interface CampaignStore {
  campaigns: Campaign[];
  currentCampaign: Campaign | null;

  // Actions
  createCampaign: (name: string) => void;
  setCurrentCampaign: (campaignId: string) => void;
  updateBaseContent: (content: Partial<ContentBase>) => void;
  addMedia: (type: 'images' | 'videos' | 'audios', files: MediaFile[]) => void;
  removeMedia: (type: 'images' | 'videos' | 'audios', fileId: string) => void;
  generatePlatformContent: (platforms: Platform[]) => void;
  updatePlatformContent: (platform: Platform, content: Partial<PlatformContent>) => void;
  deleteCampaign: (campaignId: string) => void;
  updateCampaignStatus: (campaignId: string, status: Campaign['status']) => void;
}

export const useCampaignStore = create<CampaignStore>((set, get) => ({
  campaigns: [],
  currentCampaign: null,

  createCampaign: (name: string) => {
    const newCampaign: Campaign = {
      id: generateId(),
      name,
      status: 'draft',
      createdAt: new Date(),
      baseContent: {
        id: generateId(),
        title: '',
        subtitle: '',
        description: '',
        images: [],
        videos: [],
        audios: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      platformContents: [],
    };

    set((state) => ({
      campaigns: [...state.campaigns, newCampaign],
      currentCampaign: newCampaign,
    }));
  },

  setCurrentCampaign: (campaignId: string) => {
    const campaign = get().campaigns.find((c) => c.id === campaignId);
    set({ currentCampaign: campaign || null });
  },

  updateBaseContent: (content: Partial<ContentBase>) => {
    const { currentCampaign, campaigns } = get();
    if (!currentCampaign) return;

    const updatedCampaign: Campaign = {
      ...currentCampaign,
      baseContent: {
        ...currentCampaign.baseContent,
        ...content,
        updatedAt: new Date(),
      },
    };

    set({
      currentCampaign: updatedCampaign,
      campaigns: campaigns.map((c) =>
        c.id === currentCampaign.id ? updatedCampaign : c
      ),
    });
  },

  addMedia: (type: 'images' | 'videos' | 'audios', files: MediaFile[]) => {
    const { currentCampaign, campaigns } = get();
    if (!currentCampaign) return;

    const updatedCampaign: Campaign = {
      ...currentCampaign,
      baseContent: {
        ...currentCampaign.baseContent,
        [type]: [...currentCampaign.baseContent[type], ...files],
        updatedAt: new Date(),
      },
    };

    set({
      currentCampaign: updatedCampaign,
      campaigns: campaigns.map((c) =>
        c.id === currentCampaign.id ? updatedCampaign : c
      ),
    });
  },

  removeMedia: (type: 'images' | 'videos' | 'audios', fileId: string) => {
    const { currentCampaign, campaigns } = get();
    if (!currentCampaign) return;

    const updatedCampaign: Campaign = {
      ...currentCampaign,
      baseContent: {
        ...currentCampaign.baseContent,
        [type]: currentCampaign.baseContent[type].filter((f) => f.id !== fileId),
        updatedAt: new Date(),
      },
    };

    set({
      currentCampaign: updatedCampaign,
      campaigns: campaigns.map((c) =>
        c.id === currentCampaign.id ? updatedCampaign : c
      ),
    });
  },

  generatePlatformContent: (platforms: Platform[]) => {
    const { currentCampaign, campaigns } = get();
    if (!currentCampaign) return;

    const newPlatformContents: PlatformContent[] = platforms.map((platform) => ({
      ...currentCampaign.baseContent,
      platform,
      adaptedTitle: currentCampaign.baseContent.title,
      adaptedDescription: currentCampaign.baseContent.description,
      optimizedImages: currentCampaign.baseContent.images,
      optimizedVideos: currentCampaign.baseContent.videos,
      hashtags: [],
    }));

    const updatedCampaign: Campaign = {
      ...currentCampaign,
      platformContents: [
        ...currentCampaign.platformContents,
        ...newPlatformContents.filter(
          (pc) => !currentCampaign.platformContents.some((existing) => existing.platform === pc.platform)
        ),
      ],
    };

    set({
      currentCampaign: updatedCampaign,
      campaigns: campaigns.map((c) =>
        c.id === currentCampaign.id ? updatedCampaign : c
      ),
    });
  },

  updatePlatformContent: (platform: Platform, content: Partial<PlatformContent>) => {
    const { currentCampaign, campaigns } = get();
    if (!currentCampaign) return;

    const updatedCampaign: Campaign = {
      ...currentCampaign,
      platformContents: currentCampaign.platformContents.map((pc) =>
        pc.platform === platform ? { ...pc, ...content } : pc
      ),
    };

    set({
      currentCampaign: updatedCampaign,
      campaigns: campaigns.map((c) =>
        c.id === currentCampaign.id ? updatedCampaign : c
      ),
    });
  },

  deleteCampaign: (campaignId: string) => {
    set((state) => ({
      campaigns: state.campaigns.filter((c) => c.id !== campaignId),
      currentCampaign: state.currentCampaign?.id === campaignId ? null : state.currentCampaign,
    }));
  },

  updateCampaignStatus: (campaignId: string, status: Campaign['status']) => {
    set((state) => ({
      campaigns: state.campaigns.map((c) =>
        c.id === campaignId ? { ...c, status } : c
      ),
      currentCampaign:
        state.currentCampaign?.id === campaignId
          ? { ...state.currentCampaign, status }
          : state.currentCampaign,
    }));
  },
}));
