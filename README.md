# ProExcelAI - Automatisation Intelligente d'Excel avec l'IA

ProExcelAI est un SaaS web professionnel qui permet d'automatiser l'analyse, le nettoyage et la transformation de fichiers Excel/CSV grâce à une interface conversationnelle avec l'IA.

## 🚀 Fonctionnalités Principales

### 📁 Import Intelligent
- Support des fichiers Excel (.xlsx, .xls) et CSV
- Analyse automatique de la structure et des types de données
- Détection des anomalies et valeurs manquantes

### 🤖 Chat IA Excel
- Interface conversationnelle type ChatGPT
- Questions en langage naturel
- Actions directes sur les données
- Explications pédagogiques

### 🔧 Automatisation Bureautique
- Nettoyage automatique des données
- Transformation de colonnes
- Agrégation et calculs
- Export en formats propres

### 📊 Visualisations et Insights
- Graphiques suggérés automatiquement
- Analyses statistiques
- Recommandations business

## 🏗️ Architecture Technique

### Frontend
- **Next.js 14** avec TypeScript
- **TailwindCSS** pour le design moderne
- **React Hook Form** pour les formulaires
- **Framer Motion** pour les animations
- **Axios** pour les appels API

### Backend
- **Python FastAPI** pour l'API REST
- **Pandas** pour la manipulation de données
- **OpenAI API** pour l'intelligence artificielle
- **Pydantic** pour la validation des données

## 📦 Installation et Démarrage Rapide

### Prérequis
- Node.js 18+ 
- Python 3.11+
- Clé API OpenAI

### 1. Cloner le projet
```bash
git clone <repository-url>
cd "PRO EXCEL AI V"
```

### 2. Installer les dépendances
```bash
# Frontend
cd frontend
npm install

# Backend 
cd ../backend
pip install -r requirements.txt
```

### 3. Configurer l'API OpenAI
Créez un fichier `.env` dans le dossier `backend`:
```env
OPENAI_API_KEY=votre_clé_api_ici
```

### 4. Démarrer les serveurs

**Backend (Terminal 1):**
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend (Terminal 2):**
```bash
cd frontend
npm run dev
```

### 5. Accéder à l'application
- Frontend: http://localhost:3000
- API Documentation: http://localhost:8000/docs

## 🎯 Utilisation

1. **Importez un fichier** Excel ou CSV via l'interface
2. **Analysez l'aperçu** des données avec les statistiques automatiques
3. **Posez vos questions** en langage naturel dans le chat
4. **Obtenez des résultats** : nettoyage, transformations, graphiques

### Exemples de requêtes
- "Explique ce fichier"
- "Nettoie les doublons"
- "Calcule le total par mois"
- "Crée un graphique des ventes par région"
- "Quelles sont les valeurs aberrantes ?"

## 🔧 Configuration

### Variables d'environnement
```env
OPENAI_API_KEY=sk-...              # Clé OpenAI
CORS_ORIGINS=http://localhost:3000  # Origines autorisées
MAX_FILE_SIZE=50                   # Taille max fichier (MB)
```

### Personnalisation
- Modifiez `frontend/tailwind.config.js` pour les couleurs
- Adaptez `backend/app/services/ai_service.py` pour les prompts IA
- Configurez les limites dans `backend/main.py`

## 📊 API Endpoints

### Upload et Analyse
```http
POST /api/upload
Content-Type: multipart/form-data
```

### Chat IA
```http
POST /api/chat
Content-Type: application/json

{
  "message": "Explique les données",
  "data": {...},
  "history": [...]
}
```

### Health Check
```http
GET /api/health
```

## 🚀 Déploiement

### Docker (Recommandé)
```bash
# Build
docker-compose build

# Lancer
docker-compose up -d
```

### Production
- Frontend: Vercel, Netlify
- Backend: Heroku, Railway, AWS Lambda
- Base de données: PostgreSQL (pour les futures fonctionnalités)

## 🔒 Sécurité

- Fichiers temporaires uniquement
- Suppression automatique après traitement
- Clés API chiffrées
- CORS configuré
- Validation des entrées

## 📈 Roadmap

### Version 2.0
- [ ] Abonnements et paiements
- [ ] Historique des analyses
- [ ] Support Google Sheets
- [ ] Automatisations récurrentes
- [ ] Multi-langues (EN/FR)

### Version 3.0
- [ ] Tableaux de bord avancés
- [ ] Connecteurs (API externes)
- [ ] Collaboration d'équipe
- [ ] Export PDF/PowerPoint

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche feature
3. Commit les changements
4. Push vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

MIT License - voir le fichier LICENSE

## 📞 Support

Pour toute question ou support :
- Email: support@proexcelai.com
- Documentation: https://docs.proexcelai.com
- Issues: GitHub Issues

---

**ProExcelAI** - Rendez Excel intelligent 🚀
