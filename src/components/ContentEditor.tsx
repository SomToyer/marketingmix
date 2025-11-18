'use client';

import { useState } from 'react';
import { ContentBase } from '@/types';
import { getPlatformSpec } from '@/lib/platformSpecs';

interface ContentEditorProps {
  content: ContentBase;
  onUpdate: (updates: Partial<ContentBase>) => void;
  maxTitleLength?: number;
  maxDescriptionLength?: number;
}

export function ContentEditor({
  content,
  onUpdate,
  maxTitleLength = 255,
  maxDescriptionLength = 5000,
}: ContentEditorProps) {
  const [title, setTitle] = useState(content.title);
  const [subtitle, setSubtitle] = useState(content.subtitle);
  const [description, setDescription] = useState(content.description);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleSubtitleChange = (value: string) => {
    setSubtitle(value);
    onUpdate({ subtitle: value });
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    onUpdate({ description: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Titel *
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          maxLength={maxTitleLength}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="Geben Sie einen aussagekräftigen Titel ein..."
        />
        <p className="text-xs text-gray-500 mt-1">
          {title.length} / {maxTitleLength} Zeichen
        </p>
      </div>

      <div>
        <label htmlFor="subtitle" className="block text-sm font-medium text-gray-700 mb-2">
          Untertitel
        </label>
        <input
          id="subtitle"
          type="text"
          value={subtitle}
          onChange={(e) => handleSubtitleChange(e.target.value)}
          maxLength={maxTitleLength}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="Optional: Ein ergänzender Untertitel..."
        />
        <p className="text-xs text-gray-500 mt-1">
          {subtitle.length} / {maxTitleLength} Zeichen
        </p>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Beschreibung *
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => handleDescriptionChange(e.target.value)}
          maxLength={maxDescriptionLength}
          rows={6}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          placeholder="Beschreiben Sie Ihren Content ausführlich..."
        />
        <p className="text-xs text-gray-500 mt-1">
          {description.length} / {maxDescriptionLength} Zeichen
        </p>
      </div>
    </div>
  );
}
