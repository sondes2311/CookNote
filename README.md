<div align="center">
  <img src="assets/images/cooknote-logo.png" alt="Logo CookNote" width="160" />
  <h1>CookNote</h1>
  <p><strong>Recettes, liste de courses et carnet de cuisine</strong></p>
  <p>Application mobile locale développée dans le cadre du module Cross Platform React Native.</p>
</div>

## Présentation

CookNote accompagne les étudiants et les personnes qui souhaitent organiser leurs repas. L'application permet de découvrir des recettes, de créer sa propre collection, d'adapter les quantités au nombre de convives, de préparer ses courses et de conserver un carnet de réalisations culinaires.

Le catalogue est intégré à l'application sous forme de JSON. Les comptes, la session et les données personnelles sont conservés localement sur le téléphone. Aucun serveur applicatif n'est nécessaire.

## Fonctionnalités

| Module | Fonctionnalités |
| --- | --- |
| Authentification | Inscription, connexion, validation des formulaires, mot de passe hashé, session persistée et déconnexion. |
| Découvrir | Catalogue de 45 recettes, 5 catégories, recette aléatoire, recherche par titre ou ingrédient, filtres de difficulté et de durée. |
| Détail recette | Photos, ingrédients, étapes, ajustement des portions de 1 à 8, favoris et ajout à la liste de courses. |
| Mes recettes | Favoris, création, modification et suppression de recettes personnelles, formulaires dynamiques et photos. |
| Courses | Liste regroupée par recette, suivi des articles achetés, suppression et vidage de la liste. |
| Carnet | Réalisations culinaires, photo, date, note, commentaire, consultation et modification. |
| Profil | Informations du compte, statistiques, thème clair/sombre et mode de simulation d'erreurs. |
| Natif | Caméra, galerie, scanner QR, gestion des permissions, icône personnalisée et écran de démarrage Android. |

Le projet prévoit également les fonctionnalités bonus suivantes :

- Génération de QR codes pour partager une recette.
- Fusion des mêmes ingrédients dans les courses, à unité et état d'achat identiques, tout en conservant la vue par recette.
- Import/export des recettes personnelles en JSON, validation, détection des doublons et prise en charge des photos compatibles.
- Tests unitaires du calcul des quantités.

## Technologies et choix techniques

| Technologie | Utilisation |
| --- | --- |
| React Native CLI 0.89 | Développement mobile natif multiplateforme, sans Expo. |
| TypeScript | Typage strict, unions, types utilitaires et gardes de type. |
| React Navigation | Navigation typée, stacks imbriqués, onglets et modale de scan. |
| Zustand | Gestion d'état, actions asynchrones, sélecteurs et persistance. |
| MMKV | Stockage local des données et des sessions. |
| react-native-quick-crypto | Hash des mots de passe. |
| VisionCamera et module barcode scanner | Prise de photo et lecture des QR codes. |
| react-native-image-picker | Sélection de photos dans la galerie. |
| react-native-fs | Stockage local des photos et lecture/écriture de fichiers JSON. |
| react-native-bootsplash | Écran de démarrage natif Android. |
| @react-native-documents/picker | Sélection et enregistrement des documents JSON. |
| ESLint et Jest | Qualité du code et tests unitaires. |

React Native CLI facilite l'intégration des bibliothèques natives et permet de maîtriser le projet Android et iOS. React Navigation a été choisi pour organiser les écrans en stacks et onglets imbriqués, avec un flux public/privé piloté par la session et des paramètres typés.

## Architecture du projet

```text
CookNote/
├── android/                       # Projet natif Android
├── ios/                           # Projet natif iOS
├── assets/
│   ├── data/                      # Catalogue JSON
│   ├── images/                    # Photos et identité visuelle
│   └── bootsplash/                # Ressources de démarrage
├── src/
│   ├── components/atomic-design/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   ├── organisms/
│   │   └── templates/
│   ├── constants/
│   ├── context/
│   ├── hooks/
│   ├── navigation/
│   ├── repositories/
│   ├── screens/
│   ├── store/
│   ├── theme/
│   ├── types/
│   └── utils/
├── __tests__/
└── App.tsx
```

Le projet applique Atomic Design afin de réutiliser les composants génériques. Le template `AppLayout` centralise la structure des écrans.

La séparation des responsabilités repose notamment sur :

- **Écrans et composants :** interface et interactions.
- **Stores Zustand :** état, actions métier, données dérivées et persistance.
- **Repositories :** accès au catalogue et gestion des échanges de fichiers.
- **Utilitaires :** validation, mise à l'échelle des quantités, traitement des images et QR codes.

Le repository du catalogue valide les recettes avec une garde de type et simule une source de données asynchrone, avec un délai de 300 à 800 ms. Le mode « Simuler des erreurs » permet de démontrer les états de chargement, d'erreur et de nouvelle tentative.

## Navigation

```text
RootNavigator
├── Auth : Connexion / Inscription
└── Partie privée
    ├── Découvrir → Catégorie → Détail recette
    ├── Mes recettes → Formulaire / Détail recette
    ├── Courses
    ├── Carnet → Formulaire / Détail réalisation
    ├── Profil
    └── Scanner QR (modale)
```

## Persistance et confidentialité

Les stores utilisent le middleware `persist` avec un adaptateur MMKV. Les favoris, recettes personnelles, courses et réalisations sont associés à l'identifiant du compte connecté. Le démarrage attend la réhydratation des données avant de masquer le splash.

Les mots de passe sont hashés et ne sont pas enregistrés en clair. Les photos personnelles sont copiées dans un dossier de documents de l'application plutôt que de conserver uniquement un chemin temporaire.

Ce système correspond aux contraintes pédagogiques d'une application locale. Il ne constitue pas un mécanisme d'authentification distant ni un système de sécurité de production. Les données et fichiers exportés restent sous la responsabilité de l'utilisateur.

## Installation

### Prérequis

- Node.js (environnement de développement utilisé : Node 22).
- npm.
- JDK 17.
- Android Studio, Android SDK et outils de plateforme (`adb`).
- Un émulateur Android ou un téléphone avec débogage USB activé.
- Pour iOS : un Mac avec Xcode et les dépendances natives configurées.

Vérifier l'environnement :

```bash
node -v
npm -v
java -version
npx react-native doctor
```

### Récupérer et installer le projet

Cloner le dépôt Git CookNote fourni par le binôme, puis se placer dans son dossier :

```bash
cd CookNote
npm ci
```

### Lancer Android

Ouvrir deux terminaux dans le dossier à la racine du projet.

**Terminal 1 — Metro :**

```bash
npm start
```

**Terminal 2 — Installation et lancement :**

```bash
adb devices
adb reverse tcp:8081 tcp:8081
npm run android
```

Si le port 8081 est déjà occupé, arrêter l'ancienne instance Metro ou utiliser celle du projet. Après l'ajout d'une bibliothèque native, reconstruire l'application avec `npm run android`.

### Lancer iOS

Le projet contient les ressources natives iOS, dont l'icône AppIcon. Sur un Mac, configurer les dépendances iOS selon le mode d'intégration natif du projet, puis exécuter :

```bash
npm run ios
```

La compilation et le fonctionnement complet sur iOS restent à valider. Le développement et les essais sur appareil ont été effectués sur Android.

## Contrôles de qualité

```bash
npx tsc --noEmit
npm run lint
npm test -- --runInBand __tests__/scaleQuantity.test.ts
```

Les six tests unitaires du calcul des portions ont réussi : multiplication, division, quantité inchangée, quantité négative refusée et contrôle des bornes de portions. Relancer les contrôles sur la version finale avant livraison.

### Scénario de démonstration

1. Créer un compte puis se connecter.
2. Consulter une catégorie et rechercher une recette.
3. Filtrer les résultats par difficulté et durée.
4. Ajuster les portions, ajouter un favori et générer des courses.
5. Créer une recette personnelle avec une photo.
6. Cocher des courses et utiliser la fusion des ingrédients.
7. Ajouter une réalisation avec une note et un commentaire.
8. Scanner un QR valide, puis vérifier le traitement d'un identifiant inconnu.
9. Exporter puis importer des recettes JSON.
10. Activer le thème sombre, simuler une erreur et réessayer.
11. Redémarrer l'application et vérifier la persistance et la séparation de deux comptes.

## Générer un APK Android

Depuis Windows, à la racine :

```powershell
cd android
.\gradlew.bat assembleRelease
cd ..
Get-ChildItem .\android\app\build\outputs\apk\release\ -Filter *.apk
```

La signature de l'APK doit être correctement configurée. Installer et vérifier le résultat sur un téléphone, notamment sans Metro ni connexion réseau. Ne pas publier de clé privée, de mot de passe de signature ni de fichier de configuration sensible dans Git.

## Captures d'écran

À intégrer après les tests sur téléphone. Les captures doivent montrer l'application réellement exécutée.

<!--
Créer le dossier docs/screenshots et ajouter les captures réelles.
Puis décommenter les liens ci-dessous.

| Connexion | Découvrir | Détail recette |
| --- | --- | --- |
| ![Connexion](docs/screenshots/login.png) | ![Découvrir](docs/screenshots/discover.png) | ![Détail recette](docs/screenshots/recipe-detail.png) |

| Mes recettes | Courses | Carnet |
| --- | --- | --- |
| ![Mes recettes](docs/screenshots/my-recipes.png) | ![Courses](docs/screenshots/shopping.png) | ![Carnet](docs/screenshots/journal.png) |

| Profil | Scanner QR | Thème sombre |
| --- | --- | --- |
| ![Profil](docs/screenshots/profile.png) | ![Scanner QR](docs/screenshots/scanner.png) | ![Thème sombre](docs/screenshots/dark-mode.png) |
-->

## Organisation du travail

Projet académique réalisé en binôme dans le cadre du module Cross Platform React Native.

| Membre | Tâches réalisées |
| --- | --- |
| À compléter : premier membre | À compléter selon les contributions réelles. |
| À compléter : deuxième membre | À compléter selon les contributions réelles. |

Le travail est organisé par branches de fonctionnalités (`feature/...`) et commits descriptifs suivant Conventional Commits. La répartition doit correspondre à l'historique Git et aux contributions effectivement réalisées.

```bash
git log --oneline --graph --all
git shortlog -sn --all
```

