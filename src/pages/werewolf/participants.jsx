import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/global-config';

import { ParticipantsView } from 'src/sections/werewolf/participants-view';

// ----------------------------------------------------------------------

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{`Participants | ${CONFIG.appName}`}</title>
      </Helmet>

      <ParticipantsView />
    </>
  );
}
