import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const initAnimations = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

  const media = gsap.matchMedia();

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const pageHeader = document.querySelector('.page-header');
    const heroContent = document.querySelector('#home-hero-content');

    if (heroContent) {
      gsap.from(heroContent.children, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out'
      });
    }

    if (pageHeader) {
      gsap.from(pageHeader.querySelectorAll('.page-header-content > *'), {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }

    gsap.utils.toArray('.reveal').forEach((element) => {
      gsap.from(element, {
        y: 34,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true
        }
      });
    });

    const progressBar = document.querySelector('#progress-bar');
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  });

  window.__gsapAnimations = {
    cleanup: () => {
      media.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    }
  };
};

initAnimations();
