import { Ribbon } from '@/components/lines/ribbon';
import { cn } from '@/lib/cn';

export type ProjectKind = 'web' | 'app' | 'platform';

/*
 * Project thumbnail: a ribbon of lines behind a wireframe of the product (browser, phone or dashboard),
 * drawn with theme tokens. On hover the ribbon drifts ("las líneas reaccionan").
 */
const Wireframe = ({ kind }: { kind: ProjectKind }) => {
  const frame = 'stroke-foreground/45';
  const accent = 'stroke-accent';

  if (kind === 'app') {
    return (
      <svg viewBox='0 0 120 164' className='h-[78%] w-auto' fill='none' strokeWidth={1}>
        <rect x='0.5' y='0.5' width='119' height='163' rx='16' className={cn(frame, 'fill-background')} />
        <rect x='36' y='10' width='48' height='7' rx='3.5' className={frame} />
        <rect x='16' y='40' width='88' height='11' rx='5.5' className={frame} />
        <rect x='16' y='60' width='88' height='11' rx='5.5' className={accent} />
        <rect x='16' y='80' width='88' height='11' rx='5.5' className={frame} />
        <rect x='16' y='100' width='88' height='11' rx='5.5' className={frame} />
      </svg>
    );
  }

  if (kind === 'platform') {
    return (
      <svg viewBox='0 0 340 140' className='w-[80%]' fill='none' strokeWidth={1}>
        <rect x='0.5' y='0.5' width='339' height='139' rx='10' className={cn(frame, 'fill-background')} />
        <rect x='0.5' y='0.5' width='68' height='139' rx='10' className={frame} />
        <rect x='88' y='16' width='66' height='32' rx='6' className={frame} />
        <rect x='166' y='16' width='66' height='32' rx='6' className={frame} />
        <rect x='244' y='16' width='66' height='32' rx='6' className={frame} />
        <polyline points='88,124 110,64 134,46 156,82 182,76 204,40 228,92 252,46 278,30 300,60' className={accent} />
      </svg>
    );
  }

  return (
    <svg viewBox='0 0 520 310' className='w-[70%]' fill='none' strokeWidth={1}>
      <rect x='0.5' y='0.5' width='519' height='309' rx='10' className={cn(frame, 'fill-background')} />
      <line x1='0' y1='31' x2='520' y2='31' className={frame} />
      <circle cx='18' cy='16' r='4' className={frame} />
      <circle cx='32' cy='16' r='4' className={frame} />
      <circle cx='46' cy='16' r='4' className={frame} />
      <rect x='28' y='60' width='220' height='20' rx='4' className={frame} />
      <rect x='28' y='90' width='158' height='10' rx='5' className={frame} />
      <rect x='28' y='118' width='108' height='32' rx='16' className={accent} />
      <rect x='286' y='60' width='188' height='219' rx='6' className={frame} />
      <circle cx='380' cy='170' r='54' className={accent} />
    </svg>
  );
};

export const ProjectVisual = ({ kind, seed, className }: { kind: ProjectKind; seed: number; className?: string }) => (
  <div className={cn('relative flex items-center justify-center overflow-hidden', className)}>
    <Ribbon
      seed={seed + 2}
      lines={32}
      className='project-ribbon absolute inset-x-0 top-[38%] h-[44%] w-full opacity-90'
    />
    <div className='relative flex h-full w-full items-center justify-center'>
      <Wireframe kind={kind} />
    </div>
  </div>
);
