import { Navigate } from 'react-router';
import { Helmet } from 'react-helmet-async';

import { useParams } from 'src/routes/hooks';

import { CONFIG } from 'src/global-config';
import { getRoleBySlug } from 'src/data/roles';

import { RoleDetailView } from 'src/sections/werewolf/role-detail-view';

// ----------------------------------------------------------------------

export default function Page() {
  const { slug } = useParams();
  const role = getRoleBySlug(slug);

  if (!role) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Helmet>
        <title>{`${role.name} | ${CONFIG.appName}`}</title>
      </Helmet>

      {/* key : remonte la vue à chaque rôle pour rejouer les animations */}
      <RoleDetailView key={role.slug} role={role} />
    </>
  );
}
