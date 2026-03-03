# ProExcelAI - Automatisation Intelligente d'Excel avec l'IA

ProExcelAI est un SaaS web professionnel qui permet d'automatiser l'analyse, le nettoyage et la transformation de fichiers Excel/CSV via une interface conversationnelle IA.

## Fonctionnalites Principales

### Import Intelligent
- Support des fichiers Excel (.xlsx, .xls) et CSV
- Analyse automatique de la structure et des types de donnees
- Detection des anomalies et valeurs manquantes
- Validation de taille (max 50MB)

### Chat IA Excel
- Interface conversationnelle type ChatGPT
- Questions en langage naturel
- Suggestions de questions rapides
- Actions directes sur les donnees

### Controles Avances
- **Power Query** : Optimisation et creation de requetes
- **Graphiques** : Colonnes, Lignes, Secteurs, Nuages, Combo, Dashboard
- **DAX** : Croissance A/A, Moyenne Mobile, Total YTD, Cumul
- **VBA** : Generation de macros (nettoyage, formatage, automatisation)
- **Automatisation** : Analyse intelligente combinee

### Apercu des Donnees
- Tableau pagine avec navigation
- Statistiques par colonnes (numeriques, textuelles)
- Affichage des types de donnees

## Architecture Technique

### Frontend
- **Next.js 14** avec TypeScript
- **TailwindCSS** pour le design
- **Axios** pour les appels API
- **react-dropzone** pour l'upload
- **react-markdown** pour le rendu des messages
- **react-hot-toast** pour les notifications

### Backend (a configurer separement)
- **Python FastAPI** pour l'API REST
- **Pandas** pour la manipulation de donnees
- **OpenAI API** pour l'intelligence artificielle

## Structure du Projet

```
pro-excel-ai-v/
  src/
    app/
      globals.css         # Styles globaux Tailwind
      layout.tsx          # Layout racine Next.js
      page.tsx            # Page principale
    components/
      AdvancedControls.tsx  # Controles Power Query, DAX, VBA, Charts
      ChatInterface.tsx     # Interface de chat IA
      DataPreview.tsx       # Apercu des donnees avec pagination
      FileUpload.tsx        # Upload de fichiers drag-and-drop
    lib/
      api.ts              # Client API centralise
    types/
      index.ts            # Types TypeScript partages
  public/                 # Fichiers statiques
  package.json
  tsconfig.json
  tailwind.config.ts
  next.config.mjs
  postcss.config.mjs
  .env.example
```

## Installation

### Prerequis
- Node.js 18+
- Python 3.11+ (pour le backend)
- Cle API OpenAI

### 1. Installer les dependances
```bash
npm install
```

### 2. Configurer l'environnement
```bash
cp .env.example .env
# Editez .env avec vos URLs d'API
```

### 3. Demarrer le serveur de developpement
```bash
npm run dev
```

### 4. Acceder a l'application
- Frontend: http://localhost:3000

## Variables d'Environnement

| Variable | Description | Defaut |
|----------|-------------|--------|
| `NEXT_PUBLIC_API_URL` | URL de l'API principale | `http://localhost:8000` |
| `NEXT_PUBLIC_API_ADVANCED_URL` | URL de l'API avancee | `http://localhost:8001` |

## API Endpoints Utilises

### API Principale (port 8000)
- `POST /api/upload` - Upload et analyse de fichier
- `POST /api/chat` - Chat IA conversationnel
- `GET /api/health` - Health check

### API Avancee (port 8001)
- `POST /api/advanced/power-query/optimize` - Optimisation Power Query
- `POST /api/advanced/power-query/create` - Creation de requetes
- `POST /api/advanced/charts/create` - Creation de graphiques
- `POST /api/advanced/dax/measure` - Mesures DAX
- `POST /api/advanced/vba/generate` - Generation VBA
- `POST /api/advanced/excel/complete-automation` - Automatisation complete

## Deploiement

### Production
- Frontend: Vercel, Netlify
- Backend: Heroku, Railway, AWS Lambda

## Licence

MIT License
