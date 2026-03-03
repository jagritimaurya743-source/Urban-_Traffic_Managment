import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Activity, Car, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const stats = [
  { label: 'Active Signals', value: '1,247', icon: Activity },
  { label: 'Vehicles / Hour', value: '48,920', icon: Car },
  { label: 'Avg Wait', value: '34s', icon: Clock },
  { label: 'Incidents', value: '3', icon: AlertTriangle },
];

export default function HeroSection({ className = '' }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);

  // Entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background entrance
      tl.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2 }
      );

      // Headline words animation
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.06 },
          '-=0.6'
        );
      }

      // Underline animation
      tl.fromTo(
        underlineRef.current,
        { width: '0%' },
        { width: '100%', duration: 0.6 },
        '-=0.3'
      );

      // Subheadline + CTA
      tl.fromTo(
        [subheadlineRef.current, ctaRef.current],
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
        '-=0.4'
      );

      // Stats bar
      tl.fromTo(
        statsRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        '-=0.3'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([headlineRef.current, subheadlineRef.current, ctaRef.current, statsRef.current], {
              opacity: 1,
              y: 0,
            });
            gsap.set(bgRef.current, { scale: 1, y: 0 });
          },
        },
      });

      // ENTRANCE (0-30%): Micro parallax only (entrance done on load)
      scrollTl.fromTo(
        bgRef.current,
        { y: 0 },
        { y: '-2vh', ease: 'none' },
        0
      );

      // SETTLE (30-70%): Hold position

      // EXIT (70-100%): Elements exit
      scrollTl.fromTo(
        contentRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        statsRef.current,
        { y: 0, opacity: 1 },
        { y: '14vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, y: '-2vh' },
        { scale: 1.06, y: '-8vh', ease: 'none' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToDashboard = () => {
    const element = document.querySelector('#dashboard');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`relative w-full h-screen overflow-hidden ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform, opacity' }}
      >
        <img
          src="/hero_city_aerial.jpg"
          alt="City aerial view"
          className="w-full h-full object-cover"
        />
        {/* Vignette overlay */}
        <div className="absolute inset-0 vignette-overlay" />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-transparent to-navy/80" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center h-full px-6"
        style={{ willChange: 'transform, opacity' }}
      >
        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-heading font-bold text-center text-foreground"
          style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)' }}
        >
          <span className="word inline-block">Adaptive</span>{' '}
          <span className="word inline-block">Signals.</span>{' '}
          <span className="word inline-block">Smarter</span>{' '}
          <span className="word inline-block">Streets.</span>
        </h1>

        {/* Accent underline */}
        <div
          ref={underlineRef}
          className="h-1 bg-cyan mt-4 mb-6"
          style={{ width: '0%', maxWidth: '200px' }}
        />

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-muted-foreground text-center max-w-2xl mb-8"
          style={{ fontSize: 'clamp(1rem, 1.5vw, 1.25rem)' }}
        >
          Real-time AI that adjusts traffic lights, predicts congestion, and cuts
          commute times.
        </p>

        {/* CTA Button */}
        <div ref={ctaRef}>
          <Button
            size="lg"
            onClick={scrollToDashboard}
            className="bg-cyan text-navy hover:bg-cyan-dark font-semibold px-8 py-6 text-lg rounded-xl group transition-all duration-300 hover:shadow-glow-strong hover:-translate-y-0.5"
          >
            Enter Dashboard
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Stats Bar */}
      <div
        ref={statsRef}
        className="absolute bottom-[8vh] left-[6vw] right-[6vw] z-10"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="glass-panel rounded-2xl p-4 lg:p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 lg:gap-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-5 h-5 lg:w-6 lg:h-6 text-cyan" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="font-heading font-bold text-xl lg:text-2xl text-foreground">
                    {stat.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
