# L'Atelier — boutique de démonstration

Version publique, et volontairement amputée, de la boutique en ligne du dépôt
privé [`CROUDZ/atelier-ingrid`](https://github.com/CROUDZ/atelier-ingrid).
Elle sert de démonstration depuis le portfolio [giovweb.fr](https://www.giovweb.fr),
sur `atelier.giovweb.fr`.

## Les règles de cette copie

1. **Aucune donnée réelle.** Pas de nom, pas d'adresse, pas de logo, pas de
   photo, pas de client de la vraie boutique. Le nom, les créations, les prix,
   les avis et les mentions légales sont inventés ; le logo est redessiné en
   SVG (`src/components/atelier/Logo.tsx`) ; les photos des créations sont des
   images libres d'Unsplash, recadrées en 1200 × 1500 et rangées sous
   `public/produits/`.
2. **Aucune base de données.** Le catalogue est écrit en dur dans
   `src/content/catalogue.ts`. Le site ne lit et n'écrit rien nulle part.
3. **Tout ce qui demandait un serveur affiche le même message :**
   « Non disponible dans la version de démo, me contacter en cas de question. »
   (`src/components/demo/DemoNotice.tsx`). C'est le cas de la connexion, de
   l'inscription, de l'espace client, du paiement et du formulaire de contact.
   L'administration, elle, est reprise en entier : ce sont les écrans du site
   livré, remplis de l'instantané fictif de `src/content/admin.ts`. Seule
   l'écriture est coupée — chaque bouton appelle `refuse()`
   (`src/lib/stores/demoStore.ts`) et le bandeau `DemoWriteToast` dit pourquoi
   rien n'est enregistré.
4. **Aucune indexation.** `robots.txt` interdit tout, et l'en-tête
   `X-Robots-Tag` le répète : la démonstration ne doit pas faire doublon avec
   la vraie boutique dans les moteurs de recherche.

Ce qui reste visitable : l'accueil, la boutique, les fiches produit, le filtre
par catégorie, le panier (gardé dans le navigateur), les pages À propos,
Contact, les pages légales, et toute l'administration (`/admin`), accessible
depuis l'en-tête. La page `/demonstration` explique tout ça aux visiteurs.

## Ce qui a été retiré du dépôt d'origine

| Retiré                                                  | Pourquoi                                              |
| ------------------------------------------------------- | ----------------------------------------------------- |
| Prisma et PostgreSQL                                    | plus aucune donnée stockée                            |
| Auth.js, mots de passe, 2FA, connexion Google           | plus de comptes                                       |
| Stripe, PayPal, Alma                                    | aucun paiement, même en test                          |
| Boxtal (points relais, étiquettes)                      | aucune expédition                                     |
| Nodemailer                                              | aucun e-mail envoyé                                   |
| Toutes les routes `/api` et les écritures de l'admin    | rien à servir ni à enregistrer                        |
| Les statistiques de fréquentation et le bandeau cookies | plus de traceur, donc plus de cookie à faire accepter |

Il reste 8 dépendances d'exécution, aucun service tiers, aucun secret.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3000
```

Vérifications : `npm run check` (ESLint, TypeScript, Prettier).

## Mettre en ligne

Rien à provisionner : ni base, ni clé d'API.

1. Pousser le dépôt sur GitHub, puis l'importer dans Vercel (framework
   détecté : Next.js, aucune commande à changer).
2. Deux variables d'environnement, pour tous les environnements :

   ```
   NEXT_PUBLIC_NAME="L'Atelier"
   NEXT_PUBLIC_BASE_URL="https://atelier.giovweb.fr"
   ```

3. Ajouter le domaine `atelier.giovweb.fr` au projet Vercel, puis créer chez
   le registraire de `giovweb.fr` l'enregistrement que Vercel affiche
   (un `CNAME` `atelier` vers `cname.vercel-dns.com`).

## Modifier la démonstration

- **Les données de l'administration** (commandes, retours, comptes, codes
  promo, demandes, statistiques) : `src/content/admin.ts`. Tout y est daté par
  rapport à `DEMO_TODAY`, le « aujourd'hui » figé de la démonstration, pour que
  l'instantané reste cohérent et identique à chaque build.
- **Le catalogue** (créations, catégories, avis) : `src/content/catalogue.ts`.
  Chaque photo y est nommée par son fichier de `public/produits/` et par son
  texte alternatif. Une pièce sans photo affiche un échantillon de tissu
  dessiné, c'est prévu (`src/components/atelier/FabricSwatch.tsx`).
- **Le message d'indisponibilité** : `DEMO_MESSAGE` dans
  `src/components/demo/DemoNotice.tsx`.
- **Le bandeau permanent** : `src/components/demo/DemoBanner.tsx`.
- **L'identité et les mentions légales** : `src/lib/config.ts`.
