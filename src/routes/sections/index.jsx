import { lazy, Suspense } from 'react';

import { WerewolfLayout } from 'src/sections/werewolf/werewolf-layout';

import { authRoutes } from './auth';
import { dashboardRoutes } from './dashboard';

// ----------------------------------------------------------------------

const HomePage = lazy(() => import('src/pages/werewolf/home'));
const PlayPage = lazy(() => import('src/pages/werewolf/play'));
const RolePage = lazy(() => import('src/pages/werewolf/role'));
const ParticipantsPage = lazy(() => import('src/pages/werewolf/participants'));
const Page404 = lazy(() => import('src/pages/error/404'));

const withSuspense = (element) => <Suspense fallback={null}>{element}</Suspense>;

export const routesSection = [
  // Loup-Garou : pages avec la barre de navigation du bas
  {
    element: <WerewolfLayout />,
    children: [
      { path: '/', element: withSuspense(<HomePage />) },
      { path: '/jouer', element: withSuspense(<PlayPage />) },
      { path: '/participants', element: withSuspense(<ParticipantsPage />) },
    ],
  },

  // Détail d'un rôle (plein écran)
  { path: '/role/:slug', element: withSuspense(<RolePage />) },

  // Auth
  ...authRoutes,

  // Dashboard
  ...dashboardRoutes,

  // No match
  { path: '*', element: withSuspense(<Page404 />) },
];
