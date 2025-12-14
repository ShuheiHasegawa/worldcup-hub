import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const useGSAP = (animation: (element: HTMLElement) => void, dependencies: any[] = []) => {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (elementRef.current) {
      animation(elementRef.current);
    }
  }, dependencies);

  return elementRef;
};

export const fadeInUp = (element: HTMLElement, delay = 0) => {
  gsap.fromTo(element, 
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 0.8, delay, ease: "power2.out" }
  );
};

export const slideInLeft = (element: HTMLElement, delay = 0) => {
  gsap.fromTo(element,
    { opacity: 0, x: -100 },
    { opacity: 1, x: 0, duration: 0.8, delay, ease: "power2.out" }
  );
};

export const scaleIn = (element: HTMLElement, delay = 0) => {
  gsap.fromTo(element,
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration: 0.6, delay, ease: "back.out(1.7)" }
  );
};

export const staggerCards = (elements: NodeListOf<Element>) => {
  gsap.fromTo(elements,
    { opacity: 0, y: 30, scale: 0.95 },
    { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      duration: 0.6, 
      stagger: 0.1, 
      ease: "power2.out" 
    }
  );
};