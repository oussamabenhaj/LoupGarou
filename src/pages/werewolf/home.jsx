import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/global-config';

import { HomeView } from 'src/sections/werewolf/home-view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{`Les Rôles | ${CONFIG.appName}`}</title>
      </Helmet>

      <HomeView />
    </>
  );
}
