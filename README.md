<div align="center">
  <img src="assets/images/cooknote-logo.png" alt="Logo CookNote" width="120" />
  <h1>CookNote</h1>
  <p><strong>Recettes, liste de courses et carnet de cuisine</strong></p>
  <p>Projet académique — Cross Platform React Native</p>
</div>

## Présentation

CookNote est une application mobile permettant de découvrir des recettes, de créer ses propres recettes, de préparer ses courses et de conserver ses réalisations culinaires. Elle fonctionne entièrement en local, sans backend ni appel réseau applicatif.

Le catalogue contient **45 recettes réparties en 5 catégories** : entrées, plats, desserts, petits-déjeuners et collations.

## Fonctionnalités

| Module | Fonctionnalités |
| --- | --- |
| Authentification | Inscription, connexion, validation, mot de passe hashé et session persistée. |
| Découvrir | Recette du jour, catégories, recherche par titre ou ingrédient avec debounce, filtres de difficulté et de durée. |
| Détail recette | Photo, ingrédients, étapes, portions de 1 à 8, favoris et ajout aux courses. |
| Mes recettes | Favoris, création, modification et suppression de recettes personnelles avec photo. |
| Courses | Regroupement par recette ou par ingrédient, fusion des quantités, suivi des achats et suppression. |
| Carnet | Création, consultation, modification et suppression des réalisations avec photo, date, note et commentaire ; sélection manuelle ou par QR code. |
| Profil | Statistiques, thème clair/sombre, simulation d'erreurs et déconnexion. |

### Bonus

- Génération de QR codes contenant l'identifiant d'une recette accessible dans CookNote.
- Fusion des ingrédients identiques dans les courses.
- Import/export de recettes personnelles en JSON, avec validation et gestion des doublons.
- Tests automatisés Jest.

Les QR codes par identifiant ne transfèrent pas les recettes personnelles entre comptes indépendants ; l'import/export JSON permet ce transfert.

## Captures d'écran

<table>
  <tr>
    <th>Inscription</th>
    <th>Découvrir</th>
    <th>Profil</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/register.png" alt="Inscription" width="210"/></td>
    <td align="center"><img src="docs/screenshots/discover.png" alt="Découvrir" width="210"/></td>
    <td align="center"><img src="docs/screenshots/profile.png" alt="Profil" width="210"/></td>
  </tr>
  <tr>
    <th>Courses par recette</th>
    <th>Courses par ingrédient</th>
    <th>Thème sombre</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/shopping.png" alt="Courses par recette" width="210"/></td>
    <td align="center"><img src="docs/screenshots/shopping-merged.png" alt="Courses fusionnées" width="210"/></td>
    <td align="center"><img src="docs/screenshots/dark-mode.png" alt="Thème sombre" width="210"/></td>
  </tr>
</table>

## Technologies et choix techniques

| Technologie | Rôle |
| --- | --- |
| React Native CLI 0.89 et TypeScript | Développement mobile natif et typage strict. |
| React Navigation | Stacks, quatre onglets et modale QR avec paramètres typés. |
| Zustand et MMKV | Gestion d'état et persistance locale par utilisateur. |
| Context API | Gestion du thème clair/sombre. |
| Quick Crypto | Hash des mots de passe. |
| VisionCamera et Barcode Scanner | Prise de photo et lecture des QR codes. |
| Image Picker et React Native FS | Galerie, persistance des photos et fichiers locaux. |
| BootSplash | Écran de démarrage natif. |
| Document Picker et QRCode SVG | Import/export JSON et génération de QR codes. |
| ESLint et Jest | Qualité du code et tests. |

React Native CLI a été choisi pour intégrer les modules natifs sans Expo. React Navigation permet d'organiser les flux public et privé selon la session et de combiner stacks, onglets et modale.

## Architecture

~~~text
CookNote/
├── android/                       # Projet natif Android
├── ios/                           # Projet natif iOS
├── assets/                        # Catalogue JSON, images, bootsplash
├── docs/screenshots/              # Captures d'écran
├── src/
│   ├── components/atomic-design/   # Atomes, molécules, organismes, templates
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
~~~

L'interface utilise Atomic Design et le template AppLayout. Les écrans passent par les stores Zustand pour accéder au catalogue via le repository et aux données persistées via MMKV. Le repository valide le JSON et simule un délai de 300 à 800 ms ; le mode de simulation fait échouer une requête sur trois. Les photos personnelles sont copiées dans le dossier de documents de l'application. Le bootsplash est masqué après la réhydratation ou en cas d'erreur de démarrage.

L'authentification est locale et ne constitue pas un mécanisme de sécurité de production.

## Installation et lancement

**Prérequis :** Node.js 22, npm, JDK 17, Android Studio, Android SDK 37 et outils ADB.

Cloner le dépôt, puis installer les dépendances :

~~~bash
cd CookNote
npm ci
~~~

Terminal 1 :

~~~bash
npm start
~~~

Terminal 2, avec un téléphone Android connecté ou un émulateur :

~~~bash
adb devices
adb reverse tcp:8081 tcp:8081
npm run android
~~~

Le projet contient les ressources natives iOS, dont l'icône. La compilation iOS nécessite un Mac avec Xcode et reste à valider. Les tests sur appareil ont été réalisés sur Android.

## APK Android Release

Depuis la racine du projet, sous Windows :

~~~powershell
cd android
.\gradlew.bat assembleRelease
cd ..
~~~

L'APK se trouve dans `android/app/build/outputs/apk/release/app-release.apk` (avec la configuration de signature utilisée pour le projet).

Installation sur un téléphone Android :

~~~powershell
adb install -r .\android\app\build\outputs\apk\release\app-release.apk
~~~

La version Release fonctionne sans Metro ni connexion réseau.

## Tests et qualité

~~~bash
npx tsc --noEmit
npm run lint
npm test -- --runInBand
~~~

| Suite de tests | Résultats |
| --- | --- |
| scaleQuantity.test.ts | 6/6 |
| App.test.tsx | 3/3 |
| **Total** | **9/9** |

Les tests couvrent le recalcul des portions, leurs limites et les états de démarrage et de réhydratation. Des tests fonctionnels manuels ont également été réalisés sur la version Release Android.

## Organisation du travail

Projet académique réalisé individuellement par **Sondes Affes** dans le cadre du module Cross Platform React Native.

L'ensemble des tâches a été réalisé individuellement : analyse, conception, développement, design, tests, documentation et génération de l'APK. Le développement est organisé en branches de fonctionnalités fusionnées dans main et utilise des commits au format Conventional Commits.

~~~bash
git log --oneline --graph --all
git shortlog -sn --all
~~~
