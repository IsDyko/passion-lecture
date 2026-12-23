# Passion Lecture — frontend Vue

Interface Vue 3 / Vite / Vue Router. Axios est l'unique client HTTP ; les données proviennent de l'API AdonisJS / MySQL.

## Démarrage local

1. Démarrer MySQL et le backend AdonisJS sur le port 3333 (`npm run dev` dans le backend). Les migrations et seeders doivent avoir été exécutés.
2. Dans ce dossier frontend, utiliser Node.js 22.18+ (branche 22) ou 24.12+ :

```sh
npm ci
npm run dev
```

3. Ouvrir l'adresse affichée par Vite (habituellement http://localhost:5173).

Par défaut, Vite transmet `/api` à `http://localhost:3333`. Pour un autre serveur, copier `.env.example` vers `.env.local`, puis modifier `API_PROXY_TARGET` et redémarrer Vite. `VITE_API_URL` permet de choisir une URL API absolue, auquel cas CORS doit autoriser l'origine du frontend côté AdonisJS. En production, configurer un reverse proxy pour `/api` ou fournir l'URL API absolue au build ; le proxy de développement ne fait pas partie de `dist`.

## Contrat API

Préfixe commun `/api/v1`.

| Ressource | Routes utilisées |
|---|---|
| Auth | POST `/auth/login`, `/auth/signup`, `/auth/logout` |
| Profil | GET, PATCH, DELETE `/account/profile` |
| Catalogue | GET `/books`, `/books/:id`; POST `/books`, PATCH et DELETE `/books/:id` (admin) |
| Référentiels | GET, POST `/authors`, `/categories`, `/publishers`; PATCH et DELETE `/:id` (écriture admin) |
| Bibliothèque | GET `/account/books`, POST et DELETE `/account/books/:bookId` |
| Commentaires | GET et POST `/books/:bookId/comments`, PATCH et DELETE `/books/:bookId/comments/:id` |
| Notes | GET et POST `/books/:bookId/ratings`, PATCH et DELETE `/books/:bookId/ratings/:id` |

Les réponses attendues sont les objets/tableaux Lucid directs et `{ user, token }` pour login/signup. Le token peut être une chaîne ou un objet contenant `token` ou `value`. Le rôle admin doit être présent dans `user.role` lors de la connexion (idéalement également dans le transformer du profil). Les paramètres imbriqués doivent être `bookId` et `id` côté backend. Le frontend envoie le token Bearer sur les requêtes ; les permissions restent vérifiées par le backend.

Les formulaires de livres utilisent les clés étrangères `authorId`, `categoryId`, `publisherId` et les champs camelCase du backend. La couverture et l'extrait sont des URL HTTP(S) ; aucun endpoint d'upload n'a été défini. Une URL existante peut être remplacée, mais pas effacée tant que le validator ne supporte pas explicitement `null`. Les référentiels peuvent être alimentés par les seeders ou par l’écran Référentiels réservé aux administrateurs.

La confirmation d'inscription est envoyée sous `password_confirmation` et `passwordConfirmation` pour les conventions de validation possibles ; vérifier le nom exact dans le validator signup.

## Organisation

- `src/services/apiClient.js` : instance Axios commune et gestion du token/erreurs.
- `src/services/BookService.js`, `ReviewService.js`, `ReferenceService.js`, `userService.js` : appels REST.
- `src/stores/userStore.js` : session réactive, conservée pendant la session de l'onglet.
- `src/assets/interface.css` : design partagé.

`npm run build` génère `dist/`. Le backend n'est pas inclus dans cette archive.
