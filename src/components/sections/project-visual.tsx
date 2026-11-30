import { Ribbon } from '@/components/lines/ribbon';
import { cn } from '@/lib/cn';

import type { ProjectKind } from '@/content/projects';

export type { ProjectKind } from '@/content/projects';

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

  if (kind === 'store') {
    return (
      <svg viewBox='0 0 820 400' className='w-[72%]' fill='none' strokeWidth={1}>
        <rect x='0.5' y='0.5' width='819' height='399' rx='12' className={cn(frame, 'fill-background')} />
        <line x1='0' y1='34' x2='820' y2='34' className={frame} />
        <circle cx='20' cy='17' r='4.5' className={frame} />
        <circle cx='36' cy='17' r='4.5' className={frame} />
        <circle cx='52' cy='17' r='4.5' className={frame} />
        <rect x='32' y='66' width='242' height='18' rx='4' className={frame} />
        <rect x='32' y='96' width='176' height='8' rx='4' className={frame} />
        <rect x='32' y='120' width='100' height='28' rx='14' className={accent} />
        {[32, 234, 436].map(x => (
          <g key={x}>
            <rect x={x} y='180' width='190' height='118' rx='6' className={frame} />
            <circle cx={x + 95} cy='239' r='26' className={accent} />
          </g>
        ))}
      </svg>
    );
  }

  if (kind === 'detail') {
    return (
      <svg viewBox='0 0 124 240' className='h-[82%] w-auto' fill='none' strokeWidth={1}>
        <rect x='0.5' y='0.5' width='123' height='239' rx='16' className={cn(frame, 'fill-background')} />
        <circle cx='62' cy='74' r='34' className={accent} />
        <rect x='14' y='150' width='96' height='7' rx='3.5' className={frame} />
        <rect x='14' y='166' width='58' height='7' rx='3.5' className={frame} />
        <rect x='14' y='196' width='96' height='26' rx='13' className={accent} />
      </svg>
    );
  }

  if (kind === 'checkout' || kind === 'alerts') {
    const accentRow = kind === 'alerts' ? 1 : -1;

    return (
      <svg viewBox='0 0 300 200' className='w-[62%]' fill='none' strokeWidth={1}>
        <rect x='0.5' y='0.5' width='299' height='199' rx='10' className={cn(frame, 'fill-background')} />
        {[16, 56, 96].map((y, row) => (
          <g key={y}>
            <rect x='14' y={y} width='28' height='28' rx='4' className={row === accentRow ? accent : frame} />
            <rect x='54' y={y + 6} width='150' height='5' rx='2.5' className={frame} />
            <rect x='54' y={y + 17} width='90' height='5' rx='2.5' className={frame} />
          </g>
        ))}
        <line x1='14' y1='142' x2='286' y2='142' className={frame} />
        {kind === 'checkout' ? (
          <rect x='14' y='160' width='272' height='22' rx='11' className='fill-accent-ui' />
        ) : (
          <rect x='14' y='160' width='120' height='22' rx='11' className={accent} />
        )}
      </svg>
    );
  }

  if (kind === 'agenda') {
    return (
      <svg viewBox='0 0 124 240' className='h-[82%] w-auto' fill='none' strokeWidth={1}>
        <rect x='0.5' y='0.5' width='123' height='239' rx='16' className={cn(frame, 'fill-background')} />
        <rect x='14' y='20' width='60' height='7' rx='3.5' className={frame} />
        {[0, 1, 2, 3].map(column =>
          [0, 1, 2].map(row => (
            <rect
              key={`${column}-${row}`}
              x={14 + column * 25}
              y={44 + row * 25}
              width='20'
              height='20'
              rx='4'
              className={column === 2 && row === 1 ? accent : frame}
            />
          )),
        )}
        <rect x='14' y='134' width='96' height='7' rx='3.5' className={frame} />
        <rect x='14' y='150' width='58' height='7' rx='3.5' className={frame} />
        <rect x='14' y='196' width='96' height='26' rx='13' className={accent} />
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
