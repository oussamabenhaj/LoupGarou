import { useState } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { ROLES, TEAMS } from 'src/data/roles';

import { NightBackground } from './night-background';
import { ModeToggle } from './components/mode-toggle';
import { useIsDark, glassStyle } from './components/use-is-dark';

// ----------------------------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 110, damping: 18, delay },
  }),
};

// ----------------------------------------------------------------------

export function RoleDetailView({ role }) {
  const router = useRouter();
  const isDark = useIsDark();
  const glass = glassStyle(isDark);
  const team = TEAMS[role.team];

  const [flipped, setFlipped] = useState(false);

  const index = ROLES.findIndex((r) => r.slug === role.slug);
  const prev = ROLES[(index - 1 + ROLES.length) % ROLES.length];
  const next = ROLES[(index + 1) % ROLES.length];

  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 400], [0, 80]);
  const imageScale = useTransform(scrollY, [0, 400], [1, 0.9]);
  const imageOpacity = useTransform(scrollY, [0, 500], [1, 0.3]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -80) router.push(`/role/${next.slug}`);
    else if (info.offset.x > 80) router.push(`/role/${prev.slug}`);
  };

  return (
    <Box sx={{ position: 'relative', minHeight: '100dvh', overflowX: 'hidden' }}>
      <NightBackground tint={role.color} />

      {/* Barre supérieure */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          px: 2,
          pt: 'calc(env(safe-area-inset-top) + 12px)',
        }}
      >
        <IconButton
          component={RouterLink}
          href="/"
          aria-label="Retour"
          sx={{ ...glass, width: 44, height: 44, color: 'text.primary' }}
        >
          <ArrowBackRoundedIcon />
        </IconButton>

        <Box
          sx={{
            ...glass,
            px: 1.5,
            py: 0.75,
            borderRadius: 5,
            fontSize: 12,
            fontWeight: 700,
            color: 'text.secondary',
          }}
        >
          {index + 1} / {ROLES.length}
        </Box>

        <ModeToggle />
      </Stack>

      <Container
        maxWidth="md"
        sx={{
          position: 'relative',
          zIndex: 1,
          pt: 'calc(env(safe-area-inset-top) + 76px)',
          pb: 'calc(env(safe-area-inset-bottom) + 110px)',
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 3, md: 5 },
            gridTemplateColumns: { xs: '1fr', md: '340px 1fr' },
            alignItems: 'start',
          }}
        >
          {/* Carte (parallaxe + retournement + swipe) */}
          <Box
            component={m.div}
            style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
            sx={{ position: { md: 'sticky' }, top: { md: 90 }, perspective: 1200 }}
          >
            <Box
              component={m.div}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={handleDragEnd}
              onTap={() => setFlipped((f) => !f)}
              initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
              animate={{ opacity: 1, rotateY: flipped ? 180 : 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 70, damping: 14 }}
              sx={{
                position: 'relative',
                mx: 'auto',
                width: { xs: '78%', sm: 320, md: 1 },
                maxWidth: 360,
                aspectRatio: '3 / 4',
                transformStyle: 'preserve-3d',
                cursor: 'grab',
                touchAction: 'pan-y',
                '&:active': { cursor: 'grabbing' },
              }}
            >
              {/* Recto */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 3,
                  overflow: 'hidden',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  border: `1px solid ${role.color}88`,
                  boxShadow: `0 0 60px -10px ${role.color}AA, 0 25px 50px -12px rgba(0,0,0,0.9)`,
                }}
              >
                <Box
                  component="img"
                  src={role.image}
                  alt={role.name}
                  draggable={false}
                  sx={{ width: 1, height: 1, objectFit: 'cover', userSelect: 'none' }}
                />
              </Box>

              {/* Verso */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 3,
                  overflow: 'hidden',
                  transform: 'rotateY(180deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  display: 'grid',
                  placeItems: 'center',
                  background: `radial-gradient(circle at 50% 40%, ${role.color}33, #0B1224 70%)`,
                  border: '2px solid rgba(232,184,92,0.6)',
                  boxShadow: '0 25px 50px -12px rgba(0,0,0,0.9)',
                }}
              >
                <Box
                  component="img"
                  src="/logo/logo1.jpeg"
                  alt=""
                  draggable={false}
                  sx={{
                    width: '75%',
                    aspectRatio: '1',
                    objectFit: 'cover',
                    borderRadius: '50%',
                    border: '2px solid rgba(232,184,92,0.5)',
                  }}
                />
              </Box>
            </Box>

            <Typography
              variant="caption"
              sx={{ display: 'block', textAlign: 'center', mt: 1.5, color: 'text.disabled' }}
            >
              Touchez pour retourner · Glissez pour changer
            </Typography>
          </Box>

          {/* Contenu */}
          <Box component={m.div} initial="hidden" animate="visible">
            <Box
              component={m.div}
              variants={fadeUp}
              custom={0.2}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1.5,
                py: 0.5,
                borderRadius: 5,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: 1,
                textTransform: 'uppercase',
                color: isDark ? team.color : 'text.primary',
                bgcolor: `${team.color}1A`,
                border: `1px solid ${team.color}55`,
              }}
            >
              {team.icon} Camp : {team.label}
            </Box>

            <Typography
              component={m.h1}
              variants={fadeUp}
              custom={0.3}
              variant="h2"
              sx={{
                mt: 1.5,
                fontWeight: 900,
                fontSize: { xs: 34, sm: 48 },
                lineHeight: 1.1,
                color: 'text.primary',
                textShadow: isDark ? `0 0 30px ${role.color}88` : 'none',
              }}
            >
              {role.icon} {role.name}
            </Typography>

            <Typography
              component={m.p}
              variants={fadeUp}
              custom={0.4}
              sx={{
                mt: 1,
                fontStyle: 'italic',
                color: isDark ? role.color : 'text.secondary',
                fontSize: { xs: 16, sm: 18 },
              }}
            >
              « {role.tagline} »
            </Typography>

            {/* Tuiles d'info */}
            <Box
              sx={{
                mt: 3,
                display: 'grid',
                gap: 1.5,
                gridTemplateColumns: { xs: '1fr 1fr', sm: '1fr 1fr' },
              }}
            >
              <InfoTile delay={0.5} label="🌙 Réveil" value={role.wakeUp} />
              <InfoTile delay={0.58} label="🏆 Objectif" value={role.goal} />
            </Box>

            <Section delay={0.65} title="📜 Description" color={role.color}>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                {role.description}
              </Typography>
            </Section>

            <Section delay={0.75} title="✨ Pouvoir" color={role.color}>
              <Typography sx={{ color: 'text.primary', lineHeight: 1.8 }}>{role.power}</Typography>
            </Section>

            <Section delay={0.85} title="💡 Conseils" color={role.color}>
              <Stack spacing={1.25}>
                {role.tips.map((tip, i) => (
                  <Stack
                    key={tip}
                    component={m.div}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + i * 0.12 }}
                    direction="row"
                    spacing={1.5}
                    alignItems="flex-start"
                  >
                    <Box
                      sx={{
                        flexShrink: 0,
                        width: 24,
                        height: 24,
                        mt: 0.25,
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: 12,
                        fontWeight: 800,
                        color: '#070A12',
                        bgcolor: role.color,
                      }}
                    >
                      {i + 1}
                    </Box>
                    <Typography sx={{ color: 'text.secondary' }}>{tip}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Section>
          </Box>
        </Box>
      </Container>

      {/* Navigation bas */}
      <Stack
        component={m.div}
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 120, damping: 18 }}
        direction="row"
        spacing={1.5}
        sx={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 10,
          px: 2,
          pt: 1.5,
          pb: 'calc(env(safe-area-inset-bottom) + 12px)',
          background: isDark
            ? 'linear-gradient(180deg, transparent, rgba(7,10,18,0.95) 40%)'
            : 'linear-gradient(180deg, transparent, rgba(246,239,226,0.95) 40%)',
        }}
      >
        <NavButton role={prev} direction="prev" />
        <NavButton role={next} direction="next" />
      </Stack>
    </Box>
  );
}

// ----------------------------------------------------------------------

function InfoTile({ label, value, delay }) {
  const glass = glassStyle(useIsDark());

  return (
    <Box
      component={m.div}
      variants={fadeUp}
      custom={delay}
      sx={{ ...glass, p: 1.75, borderRadius: 2 }}
    >
      <Typography variant="caption" sx={{ color: 'text.disabled', fontWeight: 700 }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 600 }}>
        {value}
      </Typography>
    </Box>
  );
}

function Section({ title, color, delay, children }) {
  const isDark = useIsDark();
  const glass = glassStyle(isDark);

  return (
    <Box
      component={m.section}
      variants={fadeUp}
      custom={delay}
      sx={{
        ...glass,
        mt: 2,
        p: { xs: 2, sm: 3 },
        borderRadius: 2.5,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: 16,
          bottom: 16,
          width: 3,
          borderRadius: 2,
          bgcolor: color,
          boxShadow: `0 0 12px ${color}`,
        },
      }}
    >
      <Typography variant="h6" sx={{ mb: 1.25, color: isDark ? 'primary.light' : 'primary.dark' }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function NavButton({ role, direction }) {
  const isNext = direction === 'next';
  const glass = glassStyle(useIsDark());

  return (
    <Box
      component={RouterLink}
      href={`/role/${role.slug}`}
      sx={{
        ...glass,
        flex: 1,
        minWidth: 0,
        display: 'flex',
        alignItems: 'center',
        flexDirection: isNext ? 'row-reverse' : 'row',
        gap: 1.25,
        p: 1,
        borderRadius: 2,
        textDecoration: 'none',
        color: 'text.primary',
        transition: 'transform 0.2s ease, border-color 0.2s ease',
        '&:active': { transform: 'scale(0.97)' },
        '&:hover': { borderColor: `${role.color}88` },
      }}
    >
      <Box
        component="img"
        src={role.image}
        alt=""
        sx={{ width: 40, height: 52, borderRadius: 1, objectFit: 'cover', flexShrink: 0 }}
      />
      <Box sx={{ minWidth: 0, textAlign: isNext ? 'right' : 'left' }}>
        <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block' }}>
          {isNext ? 'Suivant →' : '← Précédent'}
        </Typography>
        <Typography variant="subtitle2" noWrap>
          {role.name}
        </Typography>
      </Box>
    </Box>
  );
}
