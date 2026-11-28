import { Typography } from 'polpo/components';

/** Section eyebrow, e.g. "01 — SERVICIOS" (Mono Label, accent-text). */
export const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <Typography variant='small' as='p' noPadding className='m-0 text-accent-text'>
    {children}
  </Typography>
);
