# Feuille de route SUPLIO

Suivi d'avancement des phases de développement.

| Phase | Contenu | Statut |
| --- | --- | --- |
| 1. Audit et préparation | Audit du dépôt, architecture, feuille de route | ✅ Terminée |
| 2. Fondations | Next.js + TypeScript + Tailwind, design system, composants | ✅ Terminée |
| 3. Interface publique | Accueil, catégories, catalogue, recherche, fiches produits, fournisseurs | ✅ Terminée (données de démo) |
| 4. Authentification | Comptes acheteurs/vendeurs, rôles, profils (Supabase Auth) | ✅ Terminée (démo) |
| 5. Marketplace | Catalogue dynamique, gestion produits/vendeurs, recherche réelle | ✅ Terminée (photos produits à venir) |
| 6. Transactions | Panier multi-vendeurs, commandes + sous-commandes, COD, livraison | ⏭️ Suivante |
| 7. Administration | Gestion utilisateurs, vérification fournisseurs, modération, stats | À venir |
| 8. Qualité | Tests fonctionnels/sécurité/responsive, documentation, déploiement | À venir |
| 9. Mobile | Applications Android/iOS avec Expo + React Native | À venir |

## Notes d'architecture pour les phases suivantes

- **Authentification (phase 4)** : ✅ Supabase Auth avec rôles `buyer`,
  `supplier`, `admin` (`public.profiles` + trigger + RLS, voir
  `supabase/schema.sql`). Middleware de session, pages `/inscription` et
  `/connexion`, espaces `/acheteur` et `/vendeur` protégés côté serveur.
- **Transactions (phase 6)** : règle métier clé — panier multi-vendeurs avec
  une commande globale et une sous-commande indépendante par vendeur (montant,
  produits, frais de livraison et suivi propres). Isolation stricte des
  données entre vendeurs (RLS).
- **Multilingue** : français + arabe avec interface RTL complète. La
  structure CSS (`dir="rtl"`, police IBM Plex Sans Arabic) est déjà prévue
  dans le design system.
- **Mobile (phase 9)** : la logique métier sera exposée via une API
  (REST/OpenAPI) réutilisable par les applications Expo sans réécriture.
