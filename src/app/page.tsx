'use client';

import { useState } from 'react';
import { useCampaignStore } from '@/stores/campaignStore';
import { FileUpload } from '@/components/FileUpload';
import { ContentEditor } from '@/components/ContentEditor';
import { PlatformCard } from '@/components/PlatformCard';
import { Platform, MediaFile } from '@/types';
import { PlatformAdapter } from '@/adapters/platformAdapter';
import { Plus, Save, Share2, Eye } from 'lucide-react';

const PLATFORMS: Platform[] = [
  'instagram',
  'facebook',
  'tiktok',
  'pinterest',
  'reddit',
  'whatsapp',
  'seo',
];

export default function Home() {
  const {
    campaigns,
    currentCampaign,
    createCampaign,
    updateBaseContent,
    addMedia,
    removeMedia,
    generatePlatformContent,
  } = useCampaignStore();

  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);
  const [showPreview, setShowPreview] = useState(false);

  const handleCreateCampaign = () => {
    const name = prompt('Kampagnenname eingeben:');
    if (name) {
      createCampaign(name);
    }
  };

  const handlePlatformToggle = (platform: Platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  const handleGenerateContent = () => {
    if (selectedPlatforms.length === 0) {
      alert('Bitte wählen Sie mindestens eine Plattform aus!');
      return;
    }
    generatePlatformContent(selectedPlatforms);
    setShowPreview(true);
  };

  const handleFilesAdded = (files: MediaFile[]) => {
    const images = files.filter((f) => f.type === 'image');
    const videos = files.filter((f) => f.type === 'video');
    const audios = files.filter((f) => f.type === 'audio');

    if (images.length > 0) addMedia('images', images);
    if (videos.length > 0) addMedia('videos', videos);
    if (audios.length > 0) addMedia('audios', audios);
  };

  if (!currentCampaign) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Marketing Mix Manager
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Verwalten Sie Ihren Content für alle Social Media Plattformen an einem Ort
          </p>
          <button
            onClick={handleCreateCampaign}
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-lg"
          >
            <Plus className="mr-2 h-5 w-5" />
            Neue Kampagne erstellen
          </button>

          {campaigns.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Ihre Kampagnen
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {campaigns.map((campaign) => (
                  <div
                    key={campaign.id}
                    className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => useCampaignStore.getState().setCurrentCampaign(campaign.id)}
                  >
                    <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {campaign.platformContents.length} Plattformen
                    </p>
                    <span
                      className={`inline-block mt-2 px-2 py-1 rounded text-xs ${
                        campaign.status === 'published'
                          ? 'bg-green-100 text-green-800'
                          : campaign.status === 'ready'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {campaign.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {currentCampaign.name}
              </h1>
              <p className="text-sm text-gray-500">
                Marketing Mix Manager
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Eye className="mr-2 h-4 w-4" />
                {showPreview ? 'Editor' : 'Vorschau'}
              </button>
              <button
                onClick={handleGenerateContent}
                className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Share2 className="mr-2 h-4 w-4" />
                Content generieren
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showPreview ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Content Editor */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Content-Informationen
                </h2>
                <ContentEditor
                  content={currentCampaign.baseContent}
                  onUpdate={updateBaseContent}
                />
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Media Upload
                </h2>
                <FileUpload
                  onFilesAdded={handleFilesAdded}
                  files={[
                    ...currentCampaign.baseContent.images,
                    ...currentCampaign.baseContent.videos,
                    ...currentCampaign.baseContent.audios,
                  ]}
                  onFileRemove={(fileId) => {
                    const file = [
                      ...currentCampaign.baseContent.images,
                      ...currentCampaign.baseContent.videos,
                      ...currentCampaign.baseContent.audios,
                    ].find((f) => f.id === fileId);

                    if (file) {
                      if (file.type === 'image') removeMedia('images', fileId);
                      else if (file.type === 'video') removeMedia('videos', fileId);
                      else removeMedia('audios', fileId);
                    }
                  }}
                />
              </div>
            </div>

            {/* Right Column - Platform Selection */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Plattformen auswählen
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  Wählen Sie die Plattformen, für die Sie Content generieren möchten
                </p>
                <div className="grid grid-cols-1 gap-4">
                  {PLATFORMS.map((platform) => (
                    <PlatformCard
                      key={platform}
                      platform={platform}
                      isSelected={selectedPlatforms.includes(platform)}
                      onToggle={handlePlatformToggle}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Plattform-Vorschau
              </h2>
              {currentCampaign.platformContents.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  Noch kein Content generiert. Klicken Sie auf &quot;Content generieren&quot;.
                </p>
              ) : (
                <div className="space-y-8">
                  {currentCampaign.platformContents.map((platformContent) => {
                    const validation = PlatformAdapter.validateContent(platformContent);
                    return (
                      <div
                        key={platformContent.platform}
                        className="border border-gray-200 rounded-lg p-6"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold capitalize">
                            {getPlatformIcon(platformContent.platform)}{' '}
                            {platformContent.platform}
                          </h3>
                          {validation.isValid ? (
                            <span className="text-green-600 text-sm">✓ Valide</span>
                          ) : (
                            <span className="text-red-600 text-sm">⚠ Fehler</span>
                          )}
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="text-sm font-medium text-gray-700">
                              Titel
                            </label>
                            <p className="text-gray-900">
                              {platformContent.adaptedTitle}
                            </p>
                          </div>

                          <div>
                            <label className="text-sm font-medium text-gray-700">
                              Beschreibung
                            </label>
                            <p className="text-gray-900">
                              {platformContent.adaptedDescription}
                            </p>
                          </div>

                          {platformContent.hashtags && platformContent.hashtags.length > 0 && (
                            <div>
                              <label className="text-sm font-medium text-gray-700">
                                Hashtags
                              </label>
                              <p className="text-primary-600">
                                {platformContent.hashtags.join(' ')}
                              </p>
                            </div>
                          )}

                          {!validation.isValid && (
                            <div className="bg-red-50 border border-red-200 rounded p-3">
                              <p className="text-sm font-medium text-red-800 mb-1">
                                Fehler:
                              </p>
                              <ul className="text-sm text-red-700 list-disc list-inside">
                                {validation.errors.map((error, idx) => (
                                  <li key={idx}>{error}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// Helper function to get platform icon
function getPlatformIcon(platform: Platform): string {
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
}
