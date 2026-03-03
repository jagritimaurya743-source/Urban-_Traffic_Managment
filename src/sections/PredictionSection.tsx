import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Clock, ArrowRight, AlertCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PredictionSectionProps {
  className?: string;
}

export default function PredictionSection({ className = '' }: PredictionSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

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
      // Banner from top
      scrollTl.fromTo(
        bannerRef.current,
        { y: '-40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // Left card from left
      scrollTl.fromTo(
        leftCardRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // Right card from right
      scrollTl.fromTo(
        rightCardRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.1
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
        bannerRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightCardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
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
      id="predictions"
      className={`relative w-full h-screen overflow-hidden ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/street_prediction.jpg"
          alt="Street prediction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-transparent to-navy/80" />
      </div>

      {/* Top Prediction Banner */}
      <div
        ref={bannerRef}
        className="absolute left-1/2 -translate-x-1/2 top-[14vh] w-[72vw] max-w-4xl glass-panel rounded-2xl p-6"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan/20 flex items-center justify-center animate-pulse-glow">
            <Brain className="w-6 h-6 text-cyan" />
          </div>
          <div className="text-center">
            <p className="font-mono text-xs text-cyan uppercase tracking-wider mb-1">
              AI Forecast
            </p>
            <p className="font-heading font-semibold text-xl text-foreground">
              Heavy influx expected in <span className="text-cyan">8 min</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber/20 flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-amber" />
          </div>
        </div>
      </div>

      {/* Bottom Left - Next Green Card */}
      <div
        ref={leftCardRef}
        className="absolute left-[8vw] bottom-[10vh] w-[26vw] min-w-[280px] glass-panel rounded-2xl p-6"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Clock className="w-5 h-5 text-cyan" />
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Next Green
          </h3>
        </div>

        <div className="text-center py-4">
          <p className="font-heading font-bold text-5xl text-cyan mb-2">
            58s
          </p>
          <p className="text-muted-foreground text-sm">(adaptive timing)</p>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Current phase</span>
            <span className="text-emerald-400 font-medium">N-S Green</span>
          </div>
        </div>
      </div>

      {/* Bottom Right - Suggested Timing Card */}
      <div
        ref={rightCardRef}
        className="absolute right-[8vw] bottom-[10vh] w-[26vw] min-w-[280px] glass-panel rounded-2xl p-6"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center gap-3 mb-4">
          <ArrowRight className="w-5 h-5 text-cyan" />
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Suggested Timing
          </h3>
        </div>

        <div className="space-y-3">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <p className="text-emerald-400 font-medium text-sm mb-1">
              Extend N-S green
            </p>
            <p className="font-heading font-bold text-2xl text-emerald-300">
              +12s
            </p>
          </div>

          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <p className="text-amber-400 font-medium text-sm mb-1">
              Start E-W pre-clear
            </p>
            <p className="font-heading font-bold text-lg text-amber-300">
              Now
            </p>
          </div>
        </div>

        <button className="w-full mt-4 py-3 rounded-xl bg-cyan/20 hover:bg-cyan/30 text-cyan font-medium transition-colors">
          Apply Changes
        </button>
      </div>
    </section>
  );
}
