# Ambulance Pro — application Android / iOS (sociétés + chauffeurs)

Application Capacitor qui ouvre la plateforme en ligne : **le même code que le site**. Chaque mise à jour du site est immédiatement dans l'application, sans republier sur les stores.

- **Société** : se connecte et retrouve son tableau de bord (flotte, documents, courses, factures) + notifications « documents à renouveler ».
- **Chauffeur** : se connecte avec l'accès créé par la société (*Chauffeurs → Créer l'accès*), voit ses courses, démarre / termine, ouvre l'itinéraire Google Maps, appelle le contact, change le statut de son ambulance. Notification à chaque nouvelle course assignée.
- **Clients** : pas d'application, ils utilisent le site installable (PWA).

## Prérequis
- Node.js **24+** (exigé par Capacitor 9)
- Android : Android Studio · iOS : un Mac avec Xcode (ou un service de build cloud comme Codemagic)
- Comptes : Google Play Console (25 $ une fois) · Apple Developer (99 $ / an)

## APK de test (sans rien installer)
GitHub compile l'application tout seul (fichier `.github/workflows/android-apk.yml`) à chaque changement dans `mobile/`, ou à la demande : onglet **Actions** → *Application Android (APK de test)* → **Run workflow**. L'APK est dans **Artifacts** en bas de la page du build (fichier zip à décompresser, puis installer `app-debug.apk` sur le téléphone en autorisant les « sources inconnues »).

L'application ouvre le site en ligne : il n'y a rien à recompiler quand le site change, chaque mise à jour du site est tout de suite dans l'application. On ne recompile que si on change `mobile/` (nom, icône, permissions, Firebase).

Sans Firebase, l'application marche normalement, mais sans notifications push (elle ne les demande pas). Avec le secret `GOOGLE_SERVICES_JSON` (contenu du fichier `google-services.json`) dans *Settings → Secrets and variables → Actions*, l'APK compilé par GitHub a les notifications.

## 1. Adresse du site
L'application ouvre `https://www.ambulances.ma/fr/connexion`. Pour une autre adresse : `APP_URL=https://... npx cap sync`.
Changez aussi `appId` si vous voulez un autre identifiant (ex. `ma.votremarque.pro`) **avant** la première publication.

```bash
cd mobile
npm install
npx cap sync
```

## 2. Notifications push (Firebase)
1. Créez un projet sur console.firebase.google.com.
2. **Android** : ajoutez une app Android avec l'identifiant `ma.ambulanceproche.pro`, téléchargez `google-services.json` et placez-le dans `android/app/`.
3. **iOS** :
   - ajoutez une app iOS (même identifiant), téléchargez `GoogleService-Info.plist` et glissez-le dans `ios/App/App/` depuis Xcode ;
   - Xcode → *File → Add Package Dependencies* → `https://github.com/firebase/firebase-ios-sdk` → cochez **FirebaseMessaging** ;
   - Xcode → *Signing & Capabilities* → ajoutez **Push Notifications** et **Background Modes → Remote notifications** ;
   - Apple Developer → *Keys* → créez une clé APNs (.p8) et importez-la dans Firebase (*Paramètres → Cloud Messaging*).
4. **Serveur** : Firebase → *Paramètres → Comptes de service → Générer une clé privée*, puis dans Vercel :
   `FIREBASE_SERVICE_ACCOUNT` = `base64 -w0 cle.json` (sur Mac : `base64 -i cle.json`).

Le code iOS (`AppDelegate.swift`) convertit déjà le jeton Apple en jeton Firebase dès que le paquet FirebaseMessaging est ajouté.

## 3. Compiler
**Android**
```bash
npx cap open android      # Android Studio → Build → Generate Signed App Bundle (.aab)
```
Publiez le `.aab` dans Google Play Console.

**iOS**
```bash
npx cap open ios          # Xcode → Product → Archive → Distribute App
```

## 4. Icônes et écran de démarrage
Déjà générés depuis `assets/`. Pour les changer : remplacez les images dans `assets/` puis `npm run assets`.

## Conseils pour la validation des stores
- **Apple** refuse parfois les applications qui ne sont « qu'un site dans une coque » (règle 4.2). Mettez en avant ce qui est propre à l'application : notifications push, espace chauffeur, prise de photo des documents.
- Fournissez un **compte de démonstration** (société + chauffeur) dans les notes de validation.
- Préparez une **politique de confidentialité** accessible (page `/fr/confidentialite`) et déclarez l'usage de la localisation et des notifications.
