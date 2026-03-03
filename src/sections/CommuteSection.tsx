import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Fuel, Leaf, ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CommuteSectionProps {
  className?: string;
}

export default function CommuteSection({ className = '' }: CommuteSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const beforeCardRef = useRef<HTMLDivElement>(null);
  const afterCardRef = useRef<HTMLDivElement>(null);
  const savingsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=125%',
          pin: true,
          scrub: 0.7,
        },
      });

      // ENTRANCE (0-30%)
      // Before card from left
      scrollTl.fromTo(
        beforeCardRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // After card from right
      scrollTl.fromTo(
        afterCardRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.06
      );

      // Savings highlight from bottom
      scrollTl.fromTo(
        savingsRef.current,
        { y: '40vh', scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, ease: 'power2.out' },
        0.14
      );

      // Background
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.05 },
        { scale: 1, ease: 'none' },
        0
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        beforeCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        afterCardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        savingsRef.current,
        { y: 0, opacity: 1 },
        { y: '18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { scale: 1 },
        { scale: 1.05, ease: 'none' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full h-screen overflow-hidden ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/highway_commute.jpg"
          alt="Highway commute"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-transparent to-navy/70" />
      </div>

      {/* Before Card */}
      <div
        ref={beforeCardRef}
        className="absolute left-[8vw] top-1/2 -translate-y-1/2 w-[26vw] min-w-[280px] glass-panel rounded-2xl p-6"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading font-semibold text-xl text-muted-foreground">
            Before
          </h3>
          <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center">
            <Clock className="w-5 h-5 text-rose-400" />
          </div>
        </div>

        <div className="text-center py-6">
          <p className="text-muted-foreground text-sm mb-2">Avg Commute</p>
          <p className="font-heading font-bold text-6xl text-rose-400">42</p>
          <p className="text-muted-foreground text-lg">min</p>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Stops per trip</span>
            <span className="text-foreground font-medium">8.4</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Fuel consumption</span>
            <span className="text-foreground font-medium">High</span>
          </div>
        </div>
      </div>

      {/* After Card */}
      <div
        ref={afterCardRef}
        className="absolute right-[8vw] top-1/2 -translate-y-1/2 w-[26vw] min-w-[280px] glass-panel rounded-2xl p-6"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading font-semibold text-xl text-cyan">
            After
          </h3>
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <Clock className="w-5 h-5 text-emerald-400" />
          </div>
        </div>

        <div className="text-center py-6">
          <p className="text-muted-foreground text-sm mb-2">Avg Commute</p>
          <p className="font-heading font-bold text-6xl text-emerald-400">32</p>
          <p className="text-muted-foreground text-lg">min</p>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Stops per trip</span>
            <span className="text-emerald-400 font-medium">5.2 ↓</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Fuel consumption</span>
            <span className="text-emerald-400 font-medium">Optimized ↓</span>
          </div>
        </div>
      </div>

      {/* Savings Highlight */}
      <div
        ref={savingsRef}
        className="absolute left-1/2 -translate-x-1/2 bottom-[10vh] w-[28vw] min-w-[320px]"
        style={{ willChange: 'transform, opacity' }}
      >
        {/* Arrow */}
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-full bg-cyan/20 flex items-center justify-center animate-bounce">
            <ArrowDown className="w-6 h-6 text-cyan" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 animate-pulse-glow">
          <div className="text-center">
            <p className="font-mono text-xs text-cyan uppercase tracking-wider mb-2">
              Time Saved
            </p>
            <p className="font-heading font-bold text-5xl text-foreground mb-2">
              10 <span className="text-2xl text-muted-foreground">min/trip</span>
            </p>
            
            <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2">
                <Fuel className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Fuel ↓ 8%</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Emissions ↓ 9%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
