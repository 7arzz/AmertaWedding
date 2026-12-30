import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Sets up GSAP entrance animations, staggered ScrollTrigger reveals,
 * and smooth scrubbed parallax for both desktop and mobile viewports.
 */
export function usePageMotion(containerRef, deps = []) {
  useEffect(() => {
    const root = containerRef.current
    if (!root) return undefined

    const mm = gsap.matchMedia()

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Immediate Hero entrance stagger
        const heroItems = root.querySelectorAll('[data-gsap="hero-item"]')
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 26,
            opacity: 0,
            duration: 0.78,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          })
        }

        // Hero media gentle scale-in
        const heroMedia = root.querySelector('[data-gsap="hero-media"]')
        if (heroMedia) {
          gsap.from(heroMedia, {
            scale: 1.05,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          })
        }

        // 2. Scrubbed Parallax on images & frames (Desktop + Mobile)
        const parallaxImages = root.querySelectorAll('[data-parallax]')
        parallaxImages.forEach((el) => {
          const strength = Number(el.getAttribute('data-parallax')) || 14
          gsap.fromTo(
            el,
            { yPercent: -strength * 0.55, scale: 1.1 },
            {
              yPercent: strength * 0.55,
              scale: 1.1,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          )
        })

        // Gentle parallax drift for columns & headings on scroll
        const floatEls = root.querySelectorAll('[data-parallax-float]')
        floatEls.forEach((el) => {
          const distance = Number(el.getAttribute('data-parallax-float')) || 28
          gsap.to(el, {
            y: -distance,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top+=100',
              end: 'bottom top',
              scrub: 0.7,
            },
          })
        })

        // 3. Scroll-triggered section reveals
        const revealEls = root.querySelectorAll('[data-gsap="reveal"]')
        revealEls.forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          })
        })

        // 4. Staggered reveal groups (cards, phases, process steps, testimonials)
        const groups = root.querySelectorAll('[data-gsap="stagger-group"]')
        groups.forEach((group) => {
          const children = group.querySelectorAll('[data-gsap="stagger-item"]')
          if (children.length === 0) return
          gsap.from(children, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          })
        })
      })
    }, root)

    // Ensure ScrollTrigger measures correctly after layout/images settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 150)

    return () => {
      window.clearTimeout(refreshTimer)
      mm.revert()
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/**
 * GSAP ScrollTrigger pinned vertical-to-horizontal scroll for Alur Kerja.
 * As the user scrolls DOWN, the section pins cleanly below the header and
 * the cards glide horizontally with scrubbed parallax on icons & content.
 * Returns a ScrollTrigger instance ref so arrow buttons / card clicks can
 * scroll to any step smoothly.
 */
export function useHorizontalParallax(
  sectionRef,
  viewportRef,
  trackRef,
  progressFillRef,
  triggerRef,
  stepCount,
  onStepChange,
) {
  useEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    const fill = progressFillRef.current
    if (!section || !viewport || !track || !fill) return undefined

    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const minScale = 1 / Math.max(1, stepCount)
        gsap.set(fill, { scaleX: minScale, transformOrigin: 'left center' })

        const getMaxX = () => Math.max(0, track.scrollWidth - viewport.clientWidth)

        // Main pinned horizontal scroll tween on dedicated opaque section band
        const scrollTween = gsap.to(track, {
          x: () => -getMaxX(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: () => (window.innerWidth < 768 ? 'top top+=60' : 'top top+=72'),
            end: () => `+=${Math.max(getMaxX(), window.innerHeight * 0.7)}`,
            pin: section,
            pinSpacing: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress
              gsap.set(fill, { scaleX: minScale + progress * (1 - minScale) })
              const idx = Math.round(progress * (stepCount - 1))
              const clamped = Math.max(0, Math.min(stepCount - 1, idx))
              onStepChange?.(clamped)
            },
          },
        })

        if (triggerRef) {
          triggerRef.current = scrollTween.scrollTrigger
        }

        // Subtle horizontal parallax inside each card (safe bounds, no edge clipping)
        const cards = track.querySelectorAll('.process-scroll-card')
        cards.forEach((card) => {
          const icon = card.querySelector('.process-scroll-icon-wrap')
          const content = card.querySelector('.process-scroll-content')

          if (icon) {
            gsap.fromTo(
              icon,
              { scale: 0.92, rotate: -6 },
              {
                scale: 1,
                rotate: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: scrollTween,
                  start: 'left right',
                  end: 'center center',
                  scrub: true,
                },
              },
            )
          }

          if (content) {
            gsap.fromTo(
              content,
              { x: 10, opacity: 0.85 },
              {
                x: 0,
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: scrollTween,
                  start: 'left right',
                  end: 'center center',
                  scrub: true,
                },
              },
            )
          }
        })
      })
    }, section)

    const refresh = () => ScrollTrigger.refresh()
    const refreshTimer = window.setTimeout(refresh, 220)
    window.addEventListener('load', refresh)

    return () => {
      window.clearTimeout(refreshTimer)
      window.removeEventListener('load', refresh)
      if (triggerRef) {
        triggerRef.current = null
      }
      mm.revert()
      ctx.revert()
    }
  }, [sectionRef, viewportRef, trackRef, progressFillRef, triggerRef, stepCount, onStepChange])
}
