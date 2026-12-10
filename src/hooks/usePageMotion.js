import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { setLenis } from './scrollManager';
import { scrollToHash } from '../components/SmartLink';

gsap.registerPlugin(ScrollTrigger);

export default function usePageMotion(containerRef) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const root = containerRef.current || document;
    const $$ = (sel, el = root) => [...el.querySelectorAll(sel)];
    const $ = (sel, el = root) => el.querySelector(sel);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      $$('video[autoplay]').forEach((v) => {
        v.removeAttribute('autoplay');
        v.pause();
      });
      document.documentElement.classList.remove('hero-anim');
      if (hash) scrollToHash(hash, true);
      else window.scrollTo(0, 0);
      return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({ lerp: 0.14 });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const TRANSITION_GUARD_SELECTOR =
        '.pill, .features__card, .room-sec__feat, .review, .travel-day, .travel-timeline__next-day';

      // Create a scroll-triggered reveal that reverses smoothly when scrolling back up.
      const scrollFrom = (targets, fromVars, trigger, { start = 'top 92%', ...stRest } = {}) => {
        const list = (
          Array.isArray(targets) || targets instanceof NodeList || targets instanceof HTMLCollection
            ? [...targets]
            : [targets]
        ).filter(Boolean);
        if (!list.length) return null;

        const guarded = list.filter((el) => el.matches?.(TRANSITION_GUARD_SELECTOR));
        const { onComplete: userOnComplete, clearProps, ...tweenVars } = fromVars;
        const disableTransitions = () => {
          if (guarded.length) gsap.set(guarded, { transitionProperty: 'none' });
        };

        disableTransitions();

        let tween;
        tween = gsap.from(list, {
          ...tweenVars,
          ...(clearProps ? { clearProps } : {}),
          onComplete: () => {
            if (guarded.length) {
              requestAnimationFrame(() => {
                if (!tween || (tween.progress() === 1 && !tween.reversed())) {
                  if (guarded[0]) void guarded[0].offsetWidth;
                  gsap.set(guarded, { clearProps: 'transitionProperty' });
                }
              });
            }
            userOnComplete?.();
          },
          scrollTrigger: {
            trigger: trigger || list[0],
            start,
            toggleActions: 'play none none reverse',
            ...stRest,
            onEnter: (self) => {
              disableTransitions();
              stRest.onEnter?.(self);
            },
            onLeaveBack: (self) => {
              disableTransitions();
              stRest.onLeaveBack?.(self);
            },
          },
        });

        return tween;
      };

      // Circles: apart -> overlapping -> one.
      // Created first: the pin adds scroll height, so every trigger below must be measured after it.
      mm.add({ phone: '(max-width: 640px)', wide: '(min-width: 641px)' }, (mCtx) => {
        const { phone } = mCtx.conditions;
        $$('[data-circles]').forEach((sec) => {
          const [a, b, c] = $$('.circle', sec);
          if (!a || !b || !c) return;
          const d = () => a.offsetWidth;
          const axis = phone ? 'y' : 'x';
          const venn = phone
            ? [{ x: 0, y: () => -d() * 0.32 }, { x: 0, y: 0 }, { x: 0, y: () => d() * 0.32 }]
            : [{ x: () => -d() * 0.26, y: () => d() * 0.14 }, { x: 0, y: () => -d() * 0.2 }, { x: () => d() * 0.26, y: () => d() * 0.14 }];
          gsap.set([a, b, c], { x: 0, y: 0 });
          gsap.set(a, { [axis]: () => -d() * 0.8 });
          gsap.set(c, { [axis]: () => d() * 0.8 });
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sec,
              start: 'top top',
              end: '+=135%',
              pin: true,
              scrub: 0.15,
              refreshPriority: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
          tl.to(a, { ...venn[0], duration: 1 }, 'meet')
            .to(b, { ...venn[1], duration: 1 }, 'meet')
            .to(c, { ...venn[2], duration: 1 }, 'meet')
            .to($$('.circle span', sec), { opacity: 0, duration: 0.45 }, 'meet+=.15')
            .to([a, b, c], { x: 0, y: 0, duration: 0.9 }, 'one')
            .to($('.circles__center', sec), { opacity: 1, duration: 0.4 }, 'one+=.35')
            .fromTo($('.circles__cta .pill', sec), { y: 12, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.6 }, 'one+=.55')
            .to({}, { duration: 0.15 });

          const stage = $('.circles__stage', sec);
          if (stage) {
            scrollFrom(
              stage,
              { opacity: 0, y: 24, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' },
              sec,
              { start: 'top 88%' }
            );
          }
        });
      });

      // Eyebrow labels rise in cleanly (and reverse on scroll up).
      $$('.eyebrow').forEach((el) => {
        if (el.closest('.hero, .hero-full, .modal')) return;
        scrollFrom(
          el,
          { opacity: 0, y: 12, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
          el,
          { start: 'top 92%' }
        );
      });

      // Headings rise out of a mask, one line at a time (and reverse on scroll up).
      $$('[data-lines]').forEach((h) => {
        if (h.closest('.hero')) return;
        const spans = $$('.line > span', h);
        if (spans.length) {
          scrollFrom(spans, { yPercent: 110, duration: 1.1, stagger: 0.1, ease: 'power4.out' }, h, { start: 'top 92%' });
        }
      });

      $$('[data-title-words]').forEach((heading) => {
        const spans = $$('.title__word > span', heading);
        if (spans.length) {
          scrollFrom(
            spans,
            { yPercent: 105, opacity: 0, duration: 0.8, stagger: 0.09, ease: 'power4.out' },
            heading,
            { start: 'top 90%' }
          );
        }
      });

      // Large paragraph lights up word by word.
      $$('[data-words]').forEach((p) => {
        const spans = $$('span', p);
        if (spans.length) {
          gsap.fromTo(spans, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 92%', end: 'bottom 68%', scrub: true } });
        }
      });

      $$('[data-fade]').forEach((el) =>
        scrollFrom(
          el,
          { opacity: 0, y: 28, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' },
          el,
          { start: 'top 92%' }
        )
      );

      // Welcome section.
      mm.add({ stacked: '(max-width: 800px)', motion: '(prefers-reduced-motion: no-preference)' }, ({ conditions }) => {
        const { stacked, motion } = conditions;
        if (!motion) return;
        $$('.welcome').forEach((sec) => {
          const mediaWrap = $('.welcome__media', sec);
          const media = $('.welcome__media img', sec);
          const body = $('.welcome__body', sec);
          const intro = $('.welcome__intro', sec);
          const actions = $('.welcome__actions', sec);
          const rise = { y: stacked ? 12 : 20, duration: stacked ? 0.55 : 0.75, ease: 'power3.out' };

          if (mediaWrap) {
            scrollFrom(mediaWrap, { ...rise, opacity: 0, clearProps: 'transform,opacity' }, mediaWrap, { start: 'top 92%' });
          }
          if (media) {
            gsap.fromTo(media, { scale: stacked ? 1.06 : 1.1 }, {
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: media, start: 'top bottom', end: 'center 55%', scrub: true },
            });
          }
          if (body) {
            scrollFrom(body, { ...rise, opacity: 0, delay: stacked ? 0 : 0.08, clearProps: 'transform,opacity' }, body, { start: 'top 92%' });
          }
          if (intro) {
            scrollFrom(intro, { ...rise, opacity: 0, clearProps: 'transform,opacity' }, intro, { start: 'top 92%' });
          }
          if (actions) {
            scrollFrom(actions, { ...rise, opacity: 0, clearProps: 'transform,opacity' }, actions, { start: 'top 92%' });
          }
        });
      });

      // Fullscreen homepage hero entrance and subtle background parallax.
      const heroFull = $('.hero-full');
      const heroFullBrand = $('.hero-full__brand');
      if (heroFullBrand) {
        const chars = $$('.hero-full__char', heroFullBrand);
        const heroSub = $('.hero-full__sub', heroFull);
        const heroCta = $('.hero-full__cta-wrap', heroFull);
        const heroImg = $('.hero-full__img', heroFull);
        const heroBg = $('.hero-full__bg', heroFull);
        gsap.set(chars, { yPercent: 140, opacity: 0 });
        if (heroSub) gsap.set(heroSub, { y: 12, opacity: 0 });
        if (heroCta) gsap.set(heroCta, { y: 18, opacity: 0 });
        document.documentElement.classList.remove('hero-anim');
        const heroTl = gsap.timeline({ delay: 0.08 });
        heroTl
          .to(chars, {
            yPercent: 0,
            duration: 0.62,
            stagger: 0.032,
            ease: 'power4.out',
            onComplete: () => gsap.set(chars, { clearProps: 'transform,opacity,willChange' }),
          })
          .to(chars, { opacity: 1, duration: 0.44, stagger: 0.032, ease: 'power2.out' }, 0);
        if (heroSub) {
          heroTl.to(
            heroSub,
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.28
          );
        }
        if (heroImg) {
          heroTl.fromTo(
            heroImg,
            { scale: 1.07 },
            { scale: 1, duration: 1.35, ease: 'power3.out', clearProps: 'transform' },
            0
          );
        }
        if (heroCta) {
          heroTl.to(
            heroCta,
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.36
          );
        }
        if (heroFull && heroBg) {
          gsap.fromTo(
            heroBg,
            { yPercent: -3 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: { trigger: heroFull, start: 'top top', end: 'bottom top', scrub: true },
            }
          );
        }
      } else {
        document.documentElement.classList.remove('hero-anim');
      }

      // Split hero entrance.
      if ($('.hero')) {
        const heroEls = $$('.hero__actions > *, .hero__copy .eyebrow, .hero__facts p, .hero__chip');
        const heroTitleSpans = $$('.hero [data-lines] .line > span');
        gsap.set(heroEls, { transition: 'none' });
        gsap.from('.hero__card', { clipPath: 'inset(12% 12% 12% 12% round 40px)', duration: 1.4, ease: 'power4.inOut' });
        gsap.from('.hero__media', { scale: 1.25, duration: 2.2, ease: 'power3.out' });
        if (heroTitleSpans.length) {
          gsap.from(heroTitleSpans, { yPercent: 110, duration: 1.0, stagger: 0.1, delay: 0.25, ease: 'power4.out' });
        }
        gsap.from(heroEls, {
          opacity: 0,
          y: 24,
          duration: 0.9,
          stagger: 0.08,
          delay: 0.5,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => {
            requestAnimationFrame(() => {
              if (heroEls[0]) void heroEls[0].offsetWidth;
              gsap.set(heroEls, { clearProps: 'transition' });
            });
          },
        });
        gsap.fromTo('.hero__media', { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      }

      // Inset image opens to full width.
      $$('.roundels').forEach((wrap) => {
        const items = $$('span', wrap);
        if (items.length) {
          scrollFrom(
            items,
            { opacity: 0, y: 18, scale: 0.88, duration: 0.65, stagger: 0.1, ease: 'back.out(1.4)', clearProps: 'transform,opacity' },
            wrap,
            { start: 'top 92%' }
          );
        }
      });
      $$('[data-expand]').forEach((f) => {
        gsap.fromTo(f, { clipPath: 'inset(0% 14% 0% 14% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: f, start: 'top 90%', end: 'top 15%', scrub: true } });
        const band = $('.band', f);
        if (band) {
          scrollFrom(
            band,
            { opacity: 0, duration: 0.8, ease: 'power2.out', clearProps: 'opacity' },
            f,
            { start: 'top 80%' }
          );
        }
      });
      $$('.expand__frame > img').forEach((i) =>
        gsap.fromTo(i, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: i.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      );
      $$('.parallax').forEach((i) =>
        gsap.fromTo(i, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: i.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      );

      // Stats card, actions, avatars, and arch overlays.
      $$('.stats').forEach((sec) => {
        const textCard = $('.stats__text', sec);
        const avatars = $('.avatars', sec);
        const actions = $('.stats__actions', sec);
        const arch = $('.arch', sec);
        const archOverlays = $$('.arch__top, .arch__cap', sec);
        if (textCard) {
          scrollFrom(
            textCard,
            { opacity: 0, y: 24, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' },
            textCard,
            { start: 'top 92%' }
          );
        }
        if (avatars) {
          scrollFrom(
            avatars,
            { opacity: 0, y: 16, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            avatars,
            { start: 'top 92%' }
          );
        }
        if (actions) {
          scrollFrom(
            actions,
            { opacity: 0, y: 18, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            actions,
            { start: 'top 92%' }
          );
        }
        if (arch && archOverlays.length) {
          scrollFrom(
            archOverlays,
            { opacity: 0, y: 12, duration: 0.65, stagger: 0.08, delay: 0.14, ease: 'power3.out', clearProps: 'transform,opacity' },
            arch,
            { start: 'top 90%' }
          );
        }
      });

      // Cards rise as they arrive (and reverse on scroll up).
      $$('.grid2 .card').forEach((c, i) => {
        const orderIdx = c.style.order ? Number(c.style.order) - 1 : i;
        scrollFrom(
          c,
          { y: 70, opacity: 0, duration: 1, delay: (orderIdx % 2) * 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
          c,
          { start: 'top 92%' }
        );
      });
      mm.add({ phone: '(max-width: 640px)', wide: '(min-width: 641px)' }, ({ conditions }) => {
        if (conditions.wide) {
          $$('.cols__grid .tile').forEach((c, i) => {
            const orderIdx = c.style.order ? Number(c.style.order) - 1 : i;
            scrollFrom(
              c,
              { y: 70, opacity: 0, duration: 1, delay: (orderIdx % 2) * 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
              c,
              { start: 'top 92%' }
            );
          });
        } else {
          $$('.cols__marquee').forEach((wrap) => {
            const rows = $$('.cols__row', wrap);
            if (rows.length) {
              scrollFrom(
                rows,
                { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' },
                wrap,
                { start: 'top 92%' }
              );
            }
          });
        }
      });

      // Map pins drop in (and reverse on scroll up).
      $$('svg.map').forEach((m) =>
        scrollFrom(
          $$('.mappin', m),
          { y: -60, opacity: 0, duration: 0.8, stagger: 0.09, ease: 'bounce.out' },
          m,
          { start: 'top 75%' }
        )
      );

      // Numbers count up (and count back down on scroll up).
      $$('[data-count]').forEach((el) => {
        const to = +el.dataset.count;
        const o = { v: 0 };
        el.textContent = '0';
        gsap.to(o, {
          v: to,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(o.v);
          },
          scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none reverse' },
        });
      });

      // Pills start as circles on the right, then stretch open (and reverse on scroll up).
      mm.add({ mobile: '(max-width: 900px)', desktop: '(min-width: 901px)' }, (mCtx) => {
        const { mobile } = mCtx.conditions;
        const end = mobile ? 'top 44%' : 'top 30%';
        $$('.rows').forEach((r) => {
          const rows = $$('.row', r);
          if (!rows.length) return;
          const pillW = () => rows[0]?.offsetHeight || 74;
          gsap.fromTo(rows, { width: pillW }, {
            width: () => r.clientWidth,
            duration: 1,
            stagger: mobile ? 0.22 : 0.16,
            ease: mobile ? 'none' : 'power2.out',
            scrollTrigger: {
              trigger: r,
              start: 'top 92%',
              end,
              scrub: mobile ? 0.75 : 0.35,
              invalidateOnRefresh: true,
              onRefresh: (self) => {
                if (self.progress === 0) gsap.set(rows, { width: pillW });
                else if (self.progress === 1) gsap.set(rows, { clearProps: 'width' });
              },
              onScrubComplete: (self) => {
                if (self.progress === 1) gsap.set(rows, { clearProps: 'width' });
                else if (self.progress === 0) gsap.set(rows, { width: pillW });
              },
            },
          });
        });
      });

      // Photo columns drift at different speeds on wide screens.
      mm.add('(min-width: 901px)', () => {
        $$('.cols__col').forEach((col) =>
          gsap.fromTo(col, { y: +col.dataset.speed }, { y: -col.dataset.speed, ease: 'none', scrollTrigger: { trigger: col.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
        );
      });

      // Columns closing mark, text, and CTA.
      $$('.cols__end').forEach((end) => {
        const els = [...end.children];
        if (!els.length) return;
        scrollFrom(
          els,
          { opacity: 0, y: 22, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
          end,
          { start: 'top 92%' }
        );
      });

      // Packages cascade together so mobile horizontal scroll cards remain visible when swiped.
      $$('.packs').forEach((wrap) => {
        const cards = $$('.pack', wrap);
        if (cards.length) {
          scrollFrom(
            cards,
            { opacity: 0, y: 28, duration: 0.75, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' },
            wrap,
            { start: 'top 92%' }
          );
        }
        const note = wrap.nextElementSibling;
        if (note && note.classList.contains('small')) {
          scrollFrom(
            note,
            { opacity: 0, y: 16, duration: 0.65, delay: 0.12, ease: 'power3.out', clearProps: 'transform,opacity' },
            note,
            { start: 'top 92%' }
          );
        }
      });

      // Feature cards and lists reveal responsively (4-col desktop, 2-col tablet, 1-col mobile).
      mm.add({ phone: '(max-width: 640px)', tablet: '(min-width: 641px) and (max-width: 1080px)', desktop: '(min-width: 1081px)' }, (mCtx) => {
        const { phone, desktop } = mCtx.conditions;
        $$('.features').forEach((list) => {
          const items = [...list.children];
          if (!items.length) return;
          if (desktop) {
            scrollFrom(
              items,
              { opacity: 0, y: 28, duration: 0.72, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
              list,
              { start: 'top 90%' }
            );
          } else {
            items.forEach((item, idx) => {
              scrollFrom(
                item,
                { opacity: 0, y: phone ? 22 : 26, duration: 0.68, delay: phone ? 0 : (idx % 2) * 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
                item,
                { start: 'top 92%' }
              );
            });
          }
        });
      });

      // Section header action pills.
      $$('.head > .pill').forEach((pill) =>
        scrollFrom(
          pill,
          { opacity: 0, y: 16, duration: 0.65, delay: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' },
          pill,
          { start: 'top 92%' }
        )
      );

      // Dark panels ease in slightly narrower, like a sheet sliding over.
      $$('.sheet:not(.circles)').forEach((s) =>
        gsap.fromTo(s, { clipPath: 'inset(0% 3% 0% 3% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 30px)', ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'top 30%', scrub: true } })
      );

      // Experiences carousel stage and controls.
      $$('.showcase').forEach((sec) => {
        const stage = $('.showcase__stage', sec);
        const nav = $('.showcase__nav', sec);
        if (stage) {
          scrollFrom(
            stage,
            { opacity: 0, y: 28, scale: 0.97, duration: 0.85, ease: 'power3.out', clearProps: 'transform,opacity' },
            stage,
            { start: 'top 90%' }
          );
        }
        if (nav) {
          scrollFrom(
            nav,
            { opacity: 0, y: 18, duration: 0.65, delay: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' },
            nav,
            { start: 'top 92%' }
          );
        }
      });

      // Daily rhythm supporting copy, CTA, and marquee strip.
      $$('.pillsec').forEach((sec) => {
        const desc = $('.pillsec__description', sec);
        const moreEl = $('.pillsec__grid .pill--light, .pillsec__grid .more', sec);
        const ghost = $('.ghost', sec);
        if (desc) {
          scrollFrom(
            desc,
            { opacity: 0, y: 18, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' },
            desc,
            { start: 'top 92%' }
          );
        }
        if (moreEl) {
          scrollFrom(
            moreEl,
            { opacity: 0, y: 18, duration: 0.65, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
            moreEl,
            { start: 'top 92%' }
          );
        }
        if (ghost) {
          scrollFrom(
            ghost,
            { opacity: 0, duration: 0.75, ease: 'power2.out', clearProps: 'opacity' },
            ghost,
            { start: 'top 92%' }
          );
        }
      });

      // Why choose us panel, copy, CTA, and accordion cards.
      $$('.why').forEach((sec) => {
        const panel = $('.why__panel', sec);
        const lead = $('.why__lead', sec);
        const cta = $('.why__cta', sec);
        const list = $('.why__cards', sec);
        const cards = $$('.why__card', sec);
        if (panel) {
          scrollFrom(
            panel,
            { opacity: 0, y: 22, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' },
            panel,
            { start: 'top 92%' }
          );
        }
        if (lead) {
          scrollFrom(
            lead,
            { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' },
            lead,
            { start: 'top 92%' }
          );
        }
        if (cta) {
          scrollFrom(
            cta,
            { opacity: 0, y: 18, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            cta,
            { start: 'top 92%' }
          );
        }
        if (cards.length) {
          scrollFrom(
            cards,
            { opacity: 0, y: 28, duration: 0.72, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
            list || cards[0],
            { start: 'top 90%' }
          );
        }
      });

      // Coastal gallery bento tiles reveal row-by-row across desktop and mobile.
      mm.add({ mobile: '(max-width: 900px)', desktop: '(min-width: 901px)' }, (mCtx) => {
        const { mobile } = mCtx.conditions;
        const cols = mobile ? 2 : 3;
        $$('.bento').forEach((grid) => {
          $$('.bento__item', grid).forEach((item, idx) => {
            scrollFrom(
              item,
              { opacity: 0, y: mobile ? 24 : 32, scale: 0.97, duration: 0.72, delay: (idx % cols) * 0.06, ease: 'power3.out', clearProps: 'transform,opacity' },
              item,
              { start: 'top 92%' }
            );
          });
        });
      });

      // Guest reviews cascade in together so mobile horizontal cards remain visible when swiped.
      $$('.reviews__note').forEach((note) =>
        scrollFrom(
          note,
          { opacity: 0, y: 16, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
          note,
          { start: 'top 92%' }
        )
      );
      $$('.quotes').forEach((wrap) => {
        const cards = $$('.review', wrap);
        if (!cards.length) return;
        scrollFrom(
          cards,
          { opacity: 0, y: 28, duration: 0.75, stagger: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' },
          wrap,
          { start: 'top 92%' }
        );
      });

      // Closing CTA action pill.
      $$('.cta__frame').forEach((frame) => {
        const pill = $('.cta__text .pill', frame);
        if (pill) {
          scrollFrom(
            pill,
            { opacity: 0, y: 18, scale: 0.96, duration: 0.65, delay: 0.16, ease: 'power3.out', clearProps: 'transform,opacity' },
            frame,
            { start: 'top 90%' }
          );
        }
      });

      // Room showcase image scale scrub and amenity feature cards.
      mm.add({ phone: '(max-width: 640px)', wide: '(min-width: 641px)' }, (mCtx) => {
        const { phone } = mCtx.conditions;
        $$('.room-sec').forEach((sec) => {
          const mediaImg = $('.room-sec__media img', sec);
          const feats = $$('.room-sec__feat', sec);
          if (mediaImg) {
            gsap.fromTo(
              mediaImg,
              { scale: phone ? 1.05 : 1.08 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: { trigger: mediaImg.parentElement, start: 'top bottom', end: 'center 55%', scrub: true },
              }
            );
          }
          feats.forEach((feat, idx) => {
            scrollFrom(
              feat,
              { opacity: 0, y: phone ? 20 : 24, duration: 0.65, delay: phone ? 0 : (idx % 2) * 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
              feat,
              { start: 'top 92%' }
            );
          });
        });
      });

      // Schedule table rows and supporting note.
      $$('.table').forEach((table) => {
        const rows = $$('tbody tr', table);
        if (rows.length) {
          scrollFrom(
            rows,
            { opacity: 0, y: 14, duration: 0.55, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' },
            table,
            { start: 'top 90%' }
          );
        }
        const note = table.nextElementSibling;
        if (note && note.classList.contains('small')) {
          scrollFrom(
            note,
            { opacity: 0, y: 16, duration: 0.65, delay: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' },
            note,
            { start: 'top 92%' }
          );
        }
      });

      // Intro panel, card, and media scale scrub.
      $$('.intro').forEach((sec) => {
        const panel = $('.intro__panel, .intro__card', sec);
        const mediaImg = $('.intro__media img', sec);
        if (panel) {
          scrollFrom(
            panel,
            { opacity: 0, y: 24, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' },
            panel,
            { start: 'top 92%' }
          );
        }
        if (mediaImg) {
          gsap.fromTo(
            mediaImg,
            { scale: 1.08 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: mediaImg.parentElement, start: 'top bottom', end: 'center 55%', scrub: true },
            }
          );
        }
      });

      // Interactive travel schedule (clock, day tabs, departure pass, timeline slots).
      $$('.travel-sched').forEach((sec) => {
        const panel = $('.travel-sched__panel', sec);
        const clock = $('.travel-sched__clock-card', sec);
        const daysWrap = $('.travel-sched__days', sec);
        const days = $$('.travel-day', sec);
        const pass = $('.travel-pass', sec);
        const timeline = $('.travel-timeline', sec);
        const timelineList = $('.travel-timeline__list', sec);
        const slots = $$('.travel-slot', sec);
        const nextDayBtn = $('.travel-timeline__next-day', sec);
        const note = $('.travel-sched__note', sec);

        if (panel) {
          scrollFrom(
            panel,
            { opacity: 0, y: 24, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' },
            panel,
            { start: 'top 92%' }
          );
        }
        if (clock) {
          scrollFrom(
            clock,
            { opacity: 0, y: 18, duration: 0.65, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
            clock,
            { start: 'top 92%' }
          );
        }
        if (daysWrap && days.length) {
          scrollFrom(
            days,
            { opacity: 0, y: 18, duration: 0.6, stagger: 0.045, ease: 'power3.out', clearProps: 'transform,opacity' },
            daysWrap,
            { start: 'top 92%' }
          );
        }
        if (pass) {
          scrollFrom(
            pass,
            { opacity: 0, y: 26, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' },
            pass,
            { start: 'top 92%' }
          );
        }
        if (timeline) {
          scrollFrom(
            timeline,
            { opacity: 0, y: 26, duration: 0.75, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
            timeline,
            { start: 'top 92%' }
          );
        }
        if (timelineList && slots.length) {
          scrollFrom(
            slots,
            { opacity: 0, y: 14, duration: 0.55, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity' },
            timelineList,
            { start: 'top 92%' }
          );
        }
        if (nextDayBtn) {
          scrollFrom(
            nextDayBtn,
            { opacity: 0, y: 14, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' },
            nextDayBtn,
            { start: 'top 92%' }
          );
        }
        if (note) {
          scrollFrom(
            note,
            { opacity: 0, y: 14, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' },
            note,
            { start: 'top 92%' }
          );
        }
      });

      // Teacher intro panel and media.
      $$('.teacher-intro').forEach((sec) => {
        const panel = $('.teacher-intro__panel', sec);
        const mediaImg = $('.teacher-intro__media img', sec);
        if (panel) {
          scrollFrom(
            panel,
            { opacity: 0, y: 24, duration: 0.75, ease: 'power3.out', clearProps: 'transform,opacity' },
            panel,
            { start: 'top 92%' }
          );
        }
        if (mediaImg) {
          gsap.fromTo(
            mediaImg,
            { scale: 1.08 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: mediaImg.parentElement, start: 'top bottom', end: 'center 55%', scrub: true },
            }
          );
        }
      });

      // Contact section panel, contact details, form rows, and location map/details.
      $$('.contact').forEach((sec) => {
        const panel = $('.contact__panel', sec);
        const lead = $('.contact__lead', sec);
        const details = $$('.contact__detail', sec);
        const card = $('.contact__card', sec);
        const formRows = $$('.contact__form > *', sec);
        if (panel) {
          scrollFrom(
            panel,
            { opacity: 0, y: 22, duration: 0.72, ease: 'power3.out', clearProps: 'transform,opacity' },
            panel,
            { start: 'top 92%' }
          );
        }
        if (lead) {
          scrollFrom(
            lead,
            { opacity: 0, y: 16, duration: 0.65, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
            lead,
            { start: 'top 92%' }
          );
        }
        if (details.length) {
          scrollFrom(
            details,
            { opacity: 0, y: 18, duration: 0.65, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' },
            $('.contact__details', sec) || details[0],
            { start: 'top 92%' }
          );
        }
        if (card && formRows.length) {
          scrollFrom(
            formRows,
            { opacity: 0, y: 16, duration: 0.6, stagger: 0.06, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
            card,
            { start: 'top 90%' }
          );
        }
      });

      $$('.loc').forEach((sec) => {
        const parts = $$('.loc__address, .loc__actions, .loc__social', sec);
        const map = $('.loc__map', sec);
        if (parts.length) {
          scrollFrom(
            parts,
            { opacity: 0, y: 18, duration: 0.65, stagger: 0.08, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
            $('.loc__panel', sec) || parts[0],
            { start: 'top 90%' }
          );
        }
        if (map) {
          scrollFrom(
            map,
            { opacity: 0, y: 26, scale: 0.98, duration: 0.78, delay: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' },
            map,
            { start: 'top 92%' }
          );
        }
      });

      // FAQ supporting copy and list container entrance.
      $$('.faq').forEach((sec) => {
        const note = $('.faq__grid .muted', sec);
        const list = $('.faq__list', sec);
        if (note) {
          scrollFrom(
            note,
            { opacity: 0, y: 18, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            note,
            { start: 'top 92%' }
          );
        }
        if (list) {
          scrollFrom(
            list,
            { opacity: 0, y: 22, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' },
            list,
            { start: 'top 92%' }
          );
        }
      });

      // Footer columns reveal cleanly as you reach the bottom (and reverse on scroll up).
      $$('.footer__grid').forEach((grid) => {
        const cols = [...grid.children];
        if (!cols.length) return;
        scrollFrom(
          cols,
          { opacity: 0, y: 20, duration: 0.65, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' },
          grid,
          { start: 'top 92%' }
        );
      });
    }, root);

    let refreshTimer;
    const refresh = () => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    const imgs = $$('img');
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', refresh, { once: true });
    });
    document.addEventListener('toggle', refresh, true);
    document.fonts?.ready.then(refresh);

    if (hash) {
      requestAnimationFrame(() => scrollToHash(hash));
    } else {
      lenis.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    }

    return () => {
      clearTimeout(refreshTimer);
      document.removeEventListener('toggle', refresh, true);
      imgs.forEach((img) => img.removeEventListener('load', refresh));
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, [pathname, hash, containerRef]);
}
