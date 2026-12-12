import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/global-config';

import { PlayView } from 'src/sections/werewolf/play/play-view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{`Jouer | ${CONFIG.appName}`}</title>
      </Helmet>

      <PlayView />
    </>
  );
}
