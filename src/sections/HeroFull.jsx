import { useEffect, useRef } from 'react';
import SmartLink from '../components/SmartLink';
import { Pill } from '../components/Primitives';

export default function HeroFull({
  title = 'Trip B Varkala',
  subtitle = 'Travel like a local',
  button = 'Explore the Experience',
  href = '#experiences',
  image = '/assets/images/hero/home-hero-desktop.webp',
  mobileImage = '/assets/images/hero/home-hero-mobile.webp',
  imageAlt = 'Kayaker paddling along calm coastal waters framed by tropical foliage and Varkala cliffs',
}) {
  const brandRef = useRef(null);

  useEffect(() => {
    const brand = brandRef.current;
    if (!brand) return;

    const syncBrandGradient = () => {
      const w = brand.offsetWidth;
      if (!w) return;
      const chars = brand.querySelectorAll('.hero-full__char');
      for (const ch of chars) {
        const x = ch.parentElement.offsetLeft;
        ch.style.backgroundSize = `${w}px 100%`;
        ch.style.backgroundPosition = `${-x}px 0`;
      }
    };

    syncBrandGradient();
    document.fonts?.ready.then(syncBrandGradient);

    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(syncBrandGradient);
      ro.observe(brand);
    } else {
      window.addEventListener('resize', syncBrandGradient, { passive: true });
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', syncBrandGradient);
    };
  }, [title]);

  const chars = [...title];

  return (
    <section className="hero-full" aria-label="Introduction">
      <div className="hero-full__card">
        <div className="hero-full__bg">
          {mobileImage ? (
            <picture className="hero-full__picture">
              <source media="(max-width: 640px), (max-aspect-ratio: 4/5)" srcSet={mobileImage} />
              <img className="hero-full__img" src={image} alt={imageAlt} fetchPriority="high" decoding="async" />
            </picture>
          ) : (
            <img className="hero-full__img" src={image} alt={imageAlt} fetchPriority="high" decoding="async" />
          )}
        </div>
        <div className="hero-full__brand-wrap">
          <h1 className="hero-full__title">
            <SmartLink ref={brandRef} className="hero-full__brand is-split" to={href}>
              <span className="sr-only">{title}</span>
              {chars.map((ch, idx) =>
                ch === ' ' ? (
                  ' '
                ) : (
                  <span key={idx} className="hero-full__mask" aria-hidden="true">
                    <span className="hero-full__char">{ch}</span>
                  </span>
                )
              )}
            </SmartLink>
          </h1>
          {subtitle ? <p className="hero-full__sub">{subtitle}</p> : null}
        </div>
        <div className="hero-full__cta-wrap">
          <Pill label={button} href={href} variant="glass" icon="down" />
        </div>
      </div>
    </section>
  );
}
