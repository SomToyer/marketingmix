'use client';

import { Platform } from '@/types';
import { getPlatformIcon, getPlatformColor, getPlatformSpec } from '@/lib/platformSpecs';
import { PlatformAdapter } from '@/adapters/platformAdapter';
import { cn } from '@/lib/utils';

interface PlatformCardProps {
  platform: Platform;
  isSelected: boolean;
  onToggle: (platform: Platform) => void;
}

export function PlatformCard({ platform, isSelected, onToggle }: PlatformCardProps) {
  const spec = getPlatformSpec(platform);
  const icon = getPlatformIcon(platform);
  const color = getPlatformColor(platform);
  const recommendations = PlatformAdapter.getRecommendations(platform);

  return (
    <div
      onClick={() => onToggle(platform)}
      className={cn(
        'rounded-lg border-2 p-4 cursor-pointer transition-all hover:shadow-lg',
        isSelected
          ? 'border-primary-500 bg-primary-50 shadow-md'
          : 'border-gray-200 hover:border-primary-300'
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={cn('w-10 h-10 rounded-full flex items-center justify-center text-white', color)}>
            <span className="text-xl">{icon}</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 capitalize">{platform}</h3>
            <p className="text-xs text-gray-500">
              {spec.imageSpecs.aspectRatio} • Max {spec.imageSpecs.maxSize}MB
            </p>
          </div>
        </div>
        <div
          className={cn(
            'w-6 h-6 rounded-full border-2 flex items-center justify-center',
            isSelected
              ? 'border-primary-500 bg-primary-500'
              : 'border-gray-300'
          )}
        >
          {isSelected && <span className="text-white text-sm">✓</span>}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs text-gray-600">
          <p><strong>Titel:</strong> max. {spec.maxTitleLength} Zeichen</p>
          <p><strong>Beschreibung:</strong> max. {spec.maxDescriptionLength} Zeichen</p>
        </div>

        {isSelected && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <p className="text-xs font-semibold text-gray-700 mb-1">Empfehlungen:</p>
            <ul className="text-xs text-gray-600 space-y-1">
              {recommendations.slice(0, 2).map((rec, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="mr-1">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
