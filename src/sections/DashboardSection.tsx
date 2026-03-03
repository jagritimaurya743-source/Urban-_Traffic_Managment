import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Car, Gauge, Footprints, Timer, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface DashboardSectionProps {
  className?: string;
}

const metrics = [
  { label: 'Queue Length', value: '18 vehicles', icon: Car },
  { label: 'Flow Rate', value: '1,240 vph', icon: Gauge },
  { label: 'Pedestrian Wait', value: '12s', icon: Footprints },
  { label: 'Last Green', value: '46s', icon: Timer },
];

export default function DashboardSection({ className = '' }: DashboardSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const bottomChartRef = useRef<HTMLDivElement>(null);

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
          scrub: 0.7,
        },
      });

      // ENTRANCE (0-30%)
      // Left panel from left
      scrollTl.fromTo(
        leftPanelRef.current,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // Right card from right
      scrollTl.fromTo(
        rightCardRef.current,
        { x: '50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.06
      );

      // Bottom chart from bottom
      scrollTl.fromTo(
        bottomChartRef.current,
        { y: '40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // Background parallax
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.05 },
        { scale: 1, ease: 'none' },
        0
      );

      // SETTLE (30-70%): Hold positions

      // EXIT (70-100%)
      scrollTl.fromTo(
        leftPanelRef.current,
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
        bottomChartRef.current,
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
      id="dashboard"
      className={`relative w-full h-screen overflow-hidden ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/intersection_junction.jpg"
          alt="Intersection junction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-transparent to-navy/80" />
      </div>

      {/* Left Data Panel */}
      <div
        ref={leftPanelRef}
        className="absolute left-[6vw] top-[18vh] w-[28vw] min-w-[300px] glass-panel rounded-2xl p-6"
        style={{ willChange: 'transform, opacity' }}
      >
        <h3 className="font-heading font-semibold text-xl text-foreground mb-6">
          Junction 42 — Live Metrics
        </h3>

        <div className="space-y-4">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
                  <metric.icon className="w-5 h-5 text-cyan" />
                </div>
                <span className="text-muted-foreground text-sm">{metric.label}</span>
              </div>
              <span className="font-heading font-semibold text-foreground">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-sm">System Status</span>
            <span className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </span>
          </div>
        </div>
      </div>

      {/* Right Signal Status Card */}
      <div
        ref={rightCardRef}
        className="absolute right-[6vw] top-[18vh] w-[24vw] min-w-[260px] glass-panel rounded-2xl p-6"
        style={{ willChange: 'transform, opacity' }}
      >
        <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
          Signal Status
        </h3>

        <div className="flex items-center justify-center py-6">
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl animate-pulse-glow" />
            
            {/* Status indicator */}
            <div className="relative w-24 h-24 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-emerald-400 flex items-center justify-center">
                <span className="font-heading font-bold text-navy text-lg">GO</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-emerald-400 font-heading font-semibold text-xl mb-1">
            GREEN (N-S)
          </p>
          <p className="text-muted-foreground text-sm">
            Remaining: <span className="font-mono text-foreground">24s</span>
          </p>
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">E-W Status</span>
            <span className="text-rose-400 font-medium">RED</span>
          </div>
        </div>
      </div>

      {/* Bottom Mini Chart */}
      <div
        ref={bottomChartRef}
        className="absolute left-1/2 -translate-x-1/2 bottom-[8vh] w-[44vw] min-w-[400px] glass-panel rounded-2xl p-6"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-heading font-medium text-foreground flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyan" />
            Flow (last 10 min)
          </h4>
          <span className="font-mono text-xs text-cyan">+12% vs avg</span>
        </div>

        {/* SVG Chart */}
        <div className="h-20 w-full">
          <svg
            viewBox="0 0 400 80"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            
            {/* Area fill */}
            <path
              d="M0,60 Q50,50 100,45 T200,35 T300,40 T400,25 L400,80 L0,80 Z"
              fill="url(#chartGradient)"
            />
            
            {/* Line */}
            <path
              d="M0,60 Q50,50 100,45 T200,35 T300,40 T400,25"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="2"
              className="animate-draw-line"
            />
            
            {/* Data points */}
            {[
              [0, 60],
              [100, 45],
              [200, 35],
              [300, 40],
              [400, 25],
            ].map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#00F0FF"
                className="animate-pulse"
                style={{ animationDelay: `${i * 200}ms` }}
              />
            ))}
          </svg>
        </div>

        <div className="flex justify-between mt-2 text-xs text-muted-foreground font-mono">
          <span>10:00</span>
          <span>10:05</span>
          <span>10:10</span>
        </div>
      </div>
    </section>
  );
}
