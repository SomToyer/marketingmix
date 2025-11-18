import { ContentBase, Platform, PlatformContent } from '@/types';
import { getPlatformSpec } from '@/lib/platformSpecs';
import { truncateText } from '@/lib/utils';

export class PlatformAdapter {
  /**
   * Adapts base content to platform-specific requirements
   */
  static adaptContent(baseContent: ContentBase, platform: Platform): PlatformContent {
    const spec = getPlatformSpec(platform);

    // Adapt title and description to platform limits
    const adaptedTitle = truncateText(baseContent.title, spec.maxTitleLength);
    const adaptedDescription = truncateText(
      baseContent.description,
      spec.maxDescriptionLength
    );

    // Generate platform-specific hashtags
    const hashtags = this.generateHashtags(platform, baseContent);

    return {
      ...baseContent,
      platform,
      adaptedTitle,
      adaptedDescription,
      optimizedImages: baseContent.images,
      optimizedVideos: baseContent.videos,
      hashtags,
    };
  }

  /**
   * Generate platform-specific hashtags
   */
  private static generateHashtags(platform: Platform, content: ContentBase): string[] {
    const baseHashtags: string[] = [];

    // Extract potential hashtags from title and description
    const text = `${content.title} ${content.description}`.toLowerCase();
    const words = text.split(/\s+/).filter((word) => word.length > 3);

    // Platform-specific hashtag strategies
    switch (platform) {
      case 'instagram':
      case 'tiktok':
        // These platforms love hashtags
        baseHashtags.push(...words.slice(0, 10).map((w) => `#${w.replace(/[^a-z0-9]/g, '')}`));
        break;
      case 'pinterest':
        // Pinterest uses fewer but more specific hashtags
        baseHashtags.push(...words.slice(0, 5).map((w) => `#${w.replace(/[^a-z0-9]/g, '')}`));
        break;
      case 'reddit':
        // Reddit doesn't use hashtags
        break;
      default:
        baseHashtags.push(...words.slice(0, 3).map((w) => `#${w.replace(/[^a-z0-9]/g, '')}`));
    }

    return baseHashtags.filter((tag) => tag.length > 2);
  }

  /**
   * Get platform-specific recommendations
   */
  static getRecommendations(platform: Platform): string[] {
    const recommendations: Record<Platform, string[]> = {
      instagram: [
        'Verwenden Sie hochwertige, vertikale Bilder (4:5)',
        'Fügen Sie 10-20 relevante Hashtags hinzu',
        'Posten Sie zur besten Zeit (11-13 Uhr, 19-21 Uhr)',
        'Nutzen Sie Instagram Stories für mehr Reichweite',
      ],
      facebook: [
        'Quadratische oder horizontale Bilder funktionieren am besten',
        'Halten Sie Texte kurz und prägnant',
        'Fügen Sie einen Call-to-Action hinzu',
        'Videos generieren mehr Engagement',
      ],
      tiktok: [
        'Vertikale Videos (9:16) sind Pflicht',
        'Kurze, unterhaltsame Inhalte (15-60 Sekunden)',
        'Nutzen Sie trendige Sounds und Hashtags',
        'Authentizität schlägt Perfektion',
      ],
      pinterest: [
        'Vertikale Pins (2:3) performen am besten',
        'Hochwertige, inspirierende Bilder',
        'Klare, beschreibende Titel',
        'Fügen Sie relevante Keywords hinzu',
      ],
      reddit: [
        'Authentischer, ehrlicher Content',
        'Vermeiden Sie zu viel Werbung',
        'Wählen Sie das richtige Subreddit',
        'Diskutieren Sie in den Kommentaren',
      ],
      whatsapp: [
        'Kompakte, mobilfreundliche Inhalte',
        'Klare Call-to-Actions',
        'Persönliche Ansprache',
        'Multimedia-Inhalte für mehr Engagement',
      ],
      seo: [
        'Optimieren Sie Title-Tags (50-60 Zeichen)',
        'Meta-Description mit Keywords (150-160 Zeichen)',
        'Alt-Text für alle Bilder',
        'Mobile-First Ansatz',
      ],
    };

    return recommendations[platform] || [];
  }

  /**
   * Validate content for platform requirements
   */
  static validateContent(content: PlatformContent): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];
    const spec = getPlatformSpec(content.platform);

    // Validate title length
    if (content.adaptedTitle.length > spec.maxTitleLength) {
      errors.push(`Titel ist zu lang (max. ${spec.maxTitleLength} Zeichen)`);
    }

    // Validate description length
    if (content.adaptedDescription.length > spec.maxDescriptionLength) {
      errors.push(`Beschreibung ist zu lang (max. ${spec.maxDescriptionLength} Zeichen)`);
    }

    // Validate images
    if (content.optimizedImages.length === 0 && content.optimizedVideos.length === 0) {
      errors.push('Mindestens ein Bild oder Video erforderlich');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}
