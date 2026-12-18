# SUPLIO — Marketplace B2B

> **CONNECT. SUPPLY. GROW.**

SUPLIO est une marketplace B2B destinée au marché algérien (lancement : Alger).
Elle connecte fabricants, grossistes, distributeurs, importateurs et
fournisseurs avec les commerçants, détaillants et entreprises acheteuses :
découverte des fournisseurs, catalogues, comparaison d'offres et commandes
en ligne avec paiement à la livraison (COD).

## Stack technique

| Domaine | Technologie |
| --- | --- |
| Frontend Web | Next.js 15 (App Router) + TypeScript |
| Interface | Tailwind CSS 4 + composants réutilisables |
| Base de données | PostgreSQL via Supabase *(phase suivante)* |
| Authentification | Supabase Auth *(phase suivante)* |
| Images | Supabase Storage *(phase suivante)* |
| Mobile (futur) | React Native + Expo |
| Code | GitHub |

## Identité visuelle

- **Vert profond** `#123B32` — couleurs dominantes, header/footer
- **Vert actif** `#20A66A` — actions principales
- **Orange** `#F2A93B` — accents et mises en avant
- **Blanc cassé** `#F5F7F5` — fond général
- **Typographies** : Inter (FR/EN), IBM Plex Sans Arabic (AR, prévu)

> ⚠️ Le logo actuel (`src/components/ui/logo.tsx` + `src/app/icon.svg`) est un
> **placeholder** clairement identifiable (symbole de connexion + wordmark
> SUPLIO). Il sera remplacé par le logo définitif dès que son fichier sera
> disponible.

## Données de démonstration

Les pages publiques utilisent des **données fictives** déclarées dans
`src/lib/demo-data.ts` (fournisseurs et produits inventés, prix indicatifs en
dinars algériens). Un bandeau l'indique en haut du site. Ces données seront
remplacées par Supabase lors de la phase Marketplace, sans changer les pages.

## Démarrage local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

Autres commandes : `npm run build` (build de production), `npm run typecheck`
(vérification TypeScript).

## Structure du projet

```
src/
├── app/                  Pages (App Router)
│   ├── page.tsx          Accueil
│   ├── categories/       Catégories
│   ├── catalogue/        Catalogue + recherche + filtres
│   ├── produits/[slug]/  Fiche produit
│   ├── fournisseurs/     Liste et fiches fournisseurs
│   ├── a-propos/         À propos
│   └── contact/          Contact / devenir fournisseur
├── components/           Design system (layout, ui, cartes, recherche)
└── lib/                  Types métier, données de démo, formatage, wilayas
```

## Authentification (phase 4)

- **Supabase Auth** avec rôles `buyer` / `supplier` / `admin` stockés dans la
  table `public.profiles` (créée par le trigger `on_auth_user_created`).
- Schéma de base : `supabase/schema.sql` — à exécuter une fois dans
  Supabase → SQL Editor.
- Pages : `/inscription` (choix Acheteur/Fournisseur), `/connexion`,
  `/auth/callback` (confirmation e-mail), espaces protégés `/acheteur` et
  `/vendeur` (redirection côté serveur si non connecté).
- Sessions gérées par `@supabase/ssr` (middleware `src/middleware.ts`).
- **RLS activée** : chaque utilisateur ne lit et ne modifie que son propre
  profil. L'isolation des données entre vendeurs sera renforcée en phase 6.

## Sécurité

- Aucune clé secrète dans le code : variables d'environnement uniquement
  (voir `.env.example`), le fichier `.env` n'est jamais commité.
- RLS Supabase, rôles et isolation des données entre vendeurs : mis en place
  lors de la phase Authentification/Marketplace.

## Feuille de route

Voir [ROADMAP.md](ROADMAP.md).
