import { createRouter, createWebHistory } from 'vue-router'
import CatalogView from '@/views/CatalogView.vue'
import HomeView from '@/views/HomeView.vue'
import MyBooksView from '@/views/MyBooksView.vue'
import AddBookView from '@/views/AddBookView.vue'
import ContactView from '@/views/ContactView.vue'
import { connectedUser } from '@/stores/userStore'

// Configuration des routes de l'application
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      // Page d'accueil : présentation et derniers ajouts
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      // Catalogue : ensemble des livres classés par catégorie
      path: '/catalog',
      name: 'books',
      component: CatalogView,
    },
    {
      // Modification d'un livre existant par son ID
      path: '/books/:id/update',
      name: 'update-book',
      meta: { requiresAdmin: true },
      component: () => import('../views/UpdateBooksView.vue'),
    },
    {
      // Fiche détaillée d'un livre (informations, résumé, notes et avis)
      path: '/books/:id',
      name: 'book-detail',
      component: () => import('../views/BookDetailView.vue'),
    },
    {
      // Espace personnel : liste des livres de l'utilisateur connecté
      path: '/mybooks',
      name: 'mybooks',
      meta: { requiresAuth: true },
      component: MyBooksView,
    },
    {
      // Formulaire d'ajout d'un nouvel ouvrage
      path: '/books/add',
      name: 'add-book',
      meta: { requiresAdmin: true },
      component: AddBookView,
    },
    {
      path: '/admin/references',
      name: 'references',
      component: () => import('../views/ReferencesView.vue'),
      meta: { requiresAdmin: true },
    },
    {
      path: '/account',
      name: 'account',
      component: () => import('../views/AccountView.vue'),
      meta: { requiresAuth: true },
    },
    {
      // Page d'informations de contact et crédits
      path: '/contact',
      name: 'contact',
      component: ContactView,
    },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAdmin && (!connectedUser.connected || connectedUser.role !== 'admin'))
    return { name: 'books' }
  if (to.meta.requiresAuth && !connectedUser.connected) return { name: 'home' }
})

export default router
