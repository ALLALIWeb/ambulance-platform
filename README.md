# Ambulance Proche — plateforme ambulances Maroc

Annuaire géolocalisé des sociétés d'ambulance (FR / AR) + outil de gestion par abonnement pour les sociétés.

**Stack :** Next.js 15 (App Router, Server Actions) · Supabase (Postgres, Auth, Storage, RLS) · Tailwind CSS · Vercel.

## Fonctionnalités

| Espace | Contenu |
|---|---|
| **Public** | Localisation automatique du visiteur → sociétés les plus proches triées par distance (les sociétés « mises en avant » passent en tête dans un rayon de 25 km). Boutons Appeler / WhatsApp directs (aucun intermédiaire). Bandeau « Appeler le 15 ». Pages SEO par ville et par société, sitemap, JSON-LD, FR + AR (RTL). |
| **Société** | Tableau de bord (appels et WhatsApp reçus via l'annuaire, CA du mois, impayés), ambulances (statut disponible / en course / maintenance), chauffeurs, documents avec date d'expiration et scan (assurance, visite technique, vignette, autorisation…), courses, clients, factures et devis (numérotation automatique F-2026-0001, TVA, montant en lettres, impression / PDF, conversion devis → facture, facturation d'un lot de courses). |
| **Admin** | Validation / suspension des sociétés, prolongation d'abonnement, mise en avant, formule suggérée selon la taille de la flotte, revenu mensuel estimé. |
| **Chauffeur** | Espace mobile `/fr/chauffeur` : courses assignées, démarrer / terminer (le statut de l'ambulance suit), itinéraire Google Maps, appel du contact, statut de l'ambulance, ses documents. Accès créé par la société depuis *Chauffeurs*. |
| **Applications** | Clients : site installable (PWA, page hors-ligne avec « Appeler le 15 »). Sociétés et chauffeurs : application Android / iOS dans `mobile/` (voir `mobile/README.md`). |
| **Alertes** | Cron quotidien : documents qui expirent sous 15 jours → WhatsApp + notification push au responsable. Nouvelle course assignée → notification push au chauffeur. |

## Mise en route

1. **Supabase** : créez un projet, puis dans *SQL Editor* exécutez `supabase/install_complet.sql` (base vide ; regroupe les migrations 0001 à 0005), puis `supabase/migrations/0006_mode_demo_et_photos_chauffeur.sql`.
2. **Variables** : copiez `.env.example` vers `.env.local` et remplissez les clés (*Project Settings → API*).
3. **Lancer en local** :
   ```bash
   npm install
   npm run dev        # http://localhost:3000
   ```
4. **Créer votre compte admin** : inscrivez-vous via `/fr/inscription`, puis dans *SQL Editor* :
   ```sql
   update public.profiles set role = 'admin'
   where id = (select id from auth.users where email = 'votre@email.com');
   ```
5. **Auth Supabase** : *Authentication → URL Configuration* → mettez `https://votre-domaine` en *Site URL* et ajoutez `https://votre-domaine/api/auth/callback**` aux Redirect URLs (inscription et « mot de passe oublié » passent par ce lien).
6. **Déploiement Vercel** : importez le repo, ajoutez les variables d'environnement. Le cron (`vercel.json`) appelle `/api/cron/expiry-alerts` chaque jour à 07:00 UTC avec `CRON_SECRET`.

### Alertes WhatsApp (optionnel)
WhatsApp Cloud API (Meta) : créez un template approuvé (ex. `document_expiry_alert`) avec 3 variables :
`Bonjour {{1}}, les documents suivants arrivent à expiration : {{2}}. Échéance la plus proche : {{3}} jours.`
Renseignez `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TEMPLATE_NAME`. Sans ces variables, rien n'est envoyé (les alertes restent visibles dans le tableau de bord).

## Cycle de vie d'une société
1. Elle s'inscrit → statut `pending` (invisible dans l'annuaire, mais peut déjà utiliser la gestion).
2. L'admin valide → `approved` + **1 mois d'essai** automatique.
3. Visible tant que `subscription_until ≥ aujourd'hui`. L'admin prolonge à chaque paiement (+1 / +3 / +6 / +12 mois).

Formules (modifiables dans `lib/constants.ts`) : 1–3 ambulances 300 DH, 4–8 : 600 DH, 9+ : 1 000 DH / mois, mise en avant +500 DH.

## Sécurité
- Row Level Security sur toutes les tables : une société ne voit que ses données.
- Une société ne peut pas modifier son statut, son abonnement ni sa mise en avant (trigger SQL).
- Scans des documents dans un bucket privé, consultables par URL signée (1 h).
- La position GPS des visiteurs n'est jamais enregistrée.

## À faire avant la mise en ligne
- Vérifier que la page d'accueil affiche bien les villes **depuis la base** : si la table `cities` est vide ou injoignable, le site affiche une liste de secours et écrit `[cities] …` dans les logs Vercel (migration 0001 non exécutée, ou mauvaises clés Supabase).
- Renseigner `NEXT_PUBLIC_SITE_URL` et `NEXT_PUBLIC_CONTACT_EMAIL` dans Vercel, puis redéployer.
- Faire relire **Conditions d'utilisation** et **Confidentialité** (`lib/legal.ts`) par un juriste, et déclarer le traitement à la **CNDP** (loi 09-08).
- Vérifier le taux de TVA applicable au transport sanitaire avec votre comptable (réglable par société, 20 % par défaut).
- Exiger l'autorisation de transport sanitaire de chaque société avant de la valider.

## Arborescence
```
app/[locale]/(public)    annuaire, villes, fiches société, pages légales
app/[locale]/(auth)      connexion, inscription
app/[locale]/onboarding  création de la société
app/[locale]/dashboard   espace société (flotte, documents, courses, factures…)
app/[locale]/admin       administration
app/[locale]/chauffeur   espace chauffeur (mobile)
app/api                  nearby, track, cron, auth callback
lib/                     i18n (fr/ar), supabase, constantes, utilitaires
supabase/migrations      schéma SQL complet
mobile/                  application Android / iOS (Capacitor)
public/sw.js             service worker (PWA)
```
