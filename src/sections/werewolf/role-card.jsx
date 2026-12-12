import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { TEAMS } from 'src/data/roles';

// ----------------------------------------------------------------------

export const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 16, delay: index * 0.06 },
  }),
  exit: { opacity: 0, scale: 0.85, transition: { duration: 0.2 } },
};

// ----------------------------------------------------------------------

export function RoleCard({ role, index = 0 }) {
  const team = TEAMS[role.team];

  return (
    <Box
      component={m.div}
      layout
      variants={cardVariants}
      custom={index}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.96 }}
    >
      <Box
        component={RouterLink}
        href={`/role/${role.slug}`}
        sx={{
          display: 'block',
          position: 'relative',
          borderRadius: 2.5,
          overflow: 'hidden',
          aspectRatio: '3 / 4',
          textDecoration: 'none',
          color: 'common.white',
          border: `1px solid ${role.color}55`,
          boxShadow: `0 10px 30px -10px ${role.color}66, 0 2px 8px rgba(0,0,0,0.6)`,
          WebkitTapHighlightColor: 'transparent',
          '&:hover img': { transform: 'scale(1.08)' },
          '&:hover .shine': { transform: 'translateX(120%) skewX(-20deg)' },
        }}
      >
        <Box
          component="img"
          src={role.image}
          alt={role.name}
          loading="lazy"
          sx={{
            width: 1,
            height: 1,
            objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
        />

        {/* Reflet lumineux */}
        <Box
          className="shine"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '50%',
            transform: 'translateX(-150%) skewX(-20deg)',
            transition: 'transform 0.9s ease',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)',
          }}
        />

        {/* Dégradé + texte */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            p: 1.5,
            background:
              'linear-gradient(180deg, transparent 45%, rgba(7,10,18,0.75) 75%, rgba(7,10,18,0.98) 100%)',
          }}
        >
          <Box
            sx={{
              alignSelf: 'flex-start',
              px: 1,
              py: 0.25,
              mb: 0.75,
              borderRadius: 1,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 0.5,
              textTransform: 'uppercase',
              color: team.color,
              bgcolor: 'rgba(0,0,0,0.45)',
              border: `1px solid ${team.color}66`,
              backdropFilter: 'blur(6px)',
            }}
          >
            {team.icon} {team.label}
          </Box>

          <Typography
            variant="subtitle1"
            sx={{
              fontFamily: (theme) => theme.typography.fontSecondaryFamily,
              fontWeight: 700,
              lineHeight: 1.2,
              fontSize: { xs: 15, sm: 18 },
              textShadow: '0 2px 8px rgba(0,0,0,0.8)',
            }}
          >
            {role.name}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
