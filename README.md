# 📱 Marketing Mix Manager

Eine moderne Web-Anwendung für Multi-Plattform Marketing Content Management. Laden Sie Ihre Marketing-Materialien einmal hoch und lassen Sie sie automatisch für verschiedene Social Media Plattformen optimieren.

## ✨ Features

- 🎯 **Zentrale Content-Verwaltung**: Ein Upload für alle Plattformen
- 🔄 **Drag & Drop Interface**: Einfaches Hochladen von Bildern, Videos und Audio
- 📊 **Multi-Plattform Support**:
  - Instagram (Feed & Stories)
  - Facebook
  - TikTok
  - Pinterest
  - Reddit
  - WhatsApp Community
  - SEO Optimierung
- 🎨 **Automatische Anpassung**: Content wird automatisch an Plattform-Spezifikationen angepasst
- ✅ **Validierung**: Echtzeit-Validierung gegen Plattform-Anforderungen
- 📝 **Content-Editor**: Bearbeiten von Titel, Untertitel und Beschreibung
- 🏷️ **Hashtag-Generator**: Automatische Generierung plattform-spezifischer Hashtags
- 👀 **Live-Vorschau**: Sehen Sie wie Ihr Content auf jeder Plattform aussieht

## 🚀 Schnellstart

### Voraussetzungen

- Node.js 18+
- npm oder yarn

### Installation

1. **Repository klonen**
   ```bash
   git clone <repository-url>
   cd marketingmix
   ```

2. **Abhängigkeiten installieren**
   ```bash
   npm install
   # oder
   yarn install
   ```

3. **Entwicklungsserver starten**
   ```bash
   npm run dev
   # oder
   yarn dev
   ```

4. **App öffnen**

   Öffnen Sie [http://localhost:3000](http://localhost:3000) in Ihrem Browser

## 📖 Verwendung

### 1. Kampagne erstellen

Klicken Sie auf "Neue Kampagne erstellen" und geben Sie einen Namen ein.

### 2. Content-Informationen eingeben

Füllen Sie die folgenden Felder aus:
- **Titel**: Hauptüberschrift Ihres Contents
- **Untertitel**: Ergänzende Überschrift (optional)
- **Beschreibung**: Ausführliche Beschreibung

### 3. Medien hochladen

- Ziehen Sie Dateien in den Upload-Bereich (Drag & Drop)
- Oder klicken Sie zum Auswählen
- Unterstützte Formate:
  - Bilder: JPG, PNG, GIF, WebP
  - Videos: MP4, MOV, AVI
  - Audio: MP3, WAV, OGG

### 4. Plattformen auswählen

Wählen Sie die Zielplattformen aus. Für jede Plattform sehen Sie:
- Technische Spezifikationen
- Empfohlene Bildgrößen
- Zeichenlimits
- Best Practices

### 5. Content generieren

Klicken Sie auf "Content generieren" um plattform-spezifische Versionen zu erstellen.

### 6. Vorschau & Bearbeiten

- Wechseln Sie zur Vorschau-Ansicht
- Prüfen Sie jeden Plattform-Content
- Validierung zeigt mögliche Probleme an

## 🏗️ Projekt-Struktur

```
marketingmix/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── page.tsx         # Hauptseite
│   │   ├── layout.tsx       # Root Layout
│   │   └── globals.css      # Globale Styles
│   ├── components/          # React Komponenten
│   │   ├── FileUpload.tsx   # Drag & Drop Upload
│   │   ├── ContentEditor.tsx # Content Editor
│   │   └── PlatformCard.tsx # Plattform-Auswahl
│   ├── types/              # TypeScript Typen
│   │   └── index.ts
│   ├── lib/                # Utilities
│   │   ├── utils.ts
│   │   └── platformSpecs.ts # Plattform-Spezifikationen
│   ├── adapters/           # Plattform-Adapter
│   │   └── platformAdapter.ts
│   └── stores/             # State Management
│       └── campaignStore.ts # Zustand Store
├── public/                 # Statische Assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🎨 Plattform-Spezifikationen

### Instagram
- **Bildformat**: 4:5 (1080x1350px)
- **Video**: 9:16, max 60 Sekunden
- **Titel**: max 125 Zeichen
- **Beschreibung**: max 2.200 Zeichen

### Facebook
- **Bildformat**: 1:1 (2048x2048px)
- **Video**: 16:9, max 240 Minuten
- **Titel**: max 255 Zeichen
- **Beschreibung**: max 63.206 Zeichen

### TikTok
- **Bildformat**: 9:16 (1080x1920px)
- **Video**: 9:16, max 10 Minuten
- **Titel**: max 150 Zeichen
- **Beschreibung**: max 2.200 Zeichen

### Pinterest
- **Bildformat**: 2:3 (1000x1500px)
- **Video**: 2:3, max 60 Sekunden
- **Titel**: max 100 Zeichen
- **Beschreibung**: max 500 Zeichen

### Reddit
- **Bildformat**: Beliebig (max 5000x5000px)
- **Video**: Beliebig, max 15 Minuten
- **Titel**: max 300 Zeichen
- **Beschreibung**: max 40.000 Zeichen

### WhatsApp
- **Bildformat**: 1:1 (1600x1600px)
- **Video**: 1:1, max 3 Minuten
- **Titel**: max 100 Zeichen
- **Beschreibung**: max 4.096 Zeichen

### SEO
- **Bildformat**: 1.91:1 (1200x630px)
- **Title Tag**: max 60 Zeichen
- **Meta Description**: max 160 Zeichen

## 🛠️ Technologie-Stack

- **Framework**: Next.js 14 (App Router)
- **Sprache**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **File Upload**: React Dropzone
- **Icons**: Lucide React

## 📦 Verfügbare Scripts

```bash
# Entwicklungsserver starten
npm run dev

# Production Build erstellen
npm run build

# Production Server starten
npm start

# Linting
npm run lint

# Type-Checking
npm run type-check
```

## 🔮 Geplante Features

- [ ] Bildbearbeitung & Filter
- [ ] Video-Schnitt & Anpassung
- [ ] Automatische Größenanpassung von Medien
- [ ] Template-Bibliothek
- [ ] Scheduling & Zeitplanung
- [ ] Analytics & Tracking
- [ ] Team-Kollaboration
- [ ] API-Integration für direktes Posten
- [ ] KI-gestützte Content-Optimierung
- [ ] Multi-Sprach-Support

## 🤝 Mitwirken

Contributions sind willkommen! Bitte erstellen Sie einen Pull Request oder öffnen Sie ein Issue.

## 📄 Lizenz

MIT

## 👨‍💻 Entwickler

Erstellt für effizientes Multi-Plattform Marketing Management.

## 📞 Support

Bei Fragen oder Problemen öffnen Sie bitte ein Issue im Repository.

---

**Viel Erfolg mit Ihrem Marketing Mix! 🚀**
