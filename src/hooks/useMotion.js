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
            { yPercent: -strength * 0.5, scale: 1.08 },
            {
              yPercent: strength * 0.5,
              scale: 1.08,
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

        // Gentle parallax drift for hero copy column on scroll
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
