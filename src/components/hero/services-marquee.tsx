import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const SPEED_PX_PER_SECOND = 40;

const MarqueeItems = ({ items, hidden = false }: { items: Array<string>; hidden?: boolean }) => (
  <ul aria-hidden={hidden || undefined} className='flex shrink-0 items-center gap-5 pr-5 md:gap-7 md:pr-7'>
    {items.map(item => (
      <li key={item} className='flex items-center gap-5 md:gap-7'>
        <span>{item}</span>
        <span aria-hidden className='text-accent-text lg:text-accent'>
          ✦
        </span>
      </li>
    ))}
  </ul>
);

/** Services marquee at the foot of the banner: loops at 40 px/s, pauses on hover and focus. */
export const ServicesMarquee = () => {
  const { t } = useTranslation();
  const trackRef = useRef<HTMLDivElement>(null);
  const services = t('hero.services', { returnObjects: true });
  const servicesShort = t('hero.servicesShort', { returnObjects: true });

  // Duration from the width of one copy of the items, so the speed stays at 40 px/s.
  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const observer = new ResizeObserver(() => {
      const width = track.scrollWidth / 2;

      track.style.setProperty('--marquee-duration', `${width / SPEED_PX_PER_SECOND}s`);
    });

    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label={t('hero.servicesLabel')}
      className='marquee overflow-hidden border-t border-border bg-background py-3.5 text-label text-foreground-soft md:py-[1.125rem] md:text-body'
    >
      <div ref={trackRef} className='marquee-track flex w-max'>
        {/* Short names on mobile, full names from tablet up (as in Figma). */}
        <div className='flex md:hidden'>
          <MarqueeItems items={servicesShort} />
          <MarqueeItems items={servicesShort} hidden />
        </div>
        <div className='hidden md:flex'>
          <MarqueeItems items={services} />
          <MarqueeItems items={services} hidden />
        </div>
      </div>
    </section>
  );
};
