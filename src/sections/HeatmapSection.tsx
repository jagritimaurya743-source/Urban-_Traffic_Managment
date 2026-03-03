import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Navigation, TrendingDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeatmapSectionProps {
  className?: string;
}

const bottlenecks = [
  { location: 'Main St & 4th', volume: '1,820 vph', severity: 'high' },
  { location: 'Harbor Bridge', volume: '1,640 vph', severity: 'high' },
  { location: 'West Loop', volume: '1,510 vph', severity: 'medium' },
  { location: 'Central Ave', volume: '1,390 vph', severity: 'medium' },
];

const heatmapSpots = [
  { x: 30, y: 40, intensity: 0.9, size: 80 },
  { x: 55, y: 35, intensity: 0.8, size: 70 },
  { x: 70, y: 55, intensity: 0.7, size: 60 },
  { x: 45, y: 65, intensity: 0.6, size: 50 },
  { x: 25, y: 70, intensity: 0.5, size: 45 },
];

export default function HeatmapSection({ className = '' }: HeatmapSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const heatmapRef = useRef<HTMLDivElement>(null);
  const legendRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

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
          scrub: 0.8,
        },
      });

      // ENTRANCE (0-30%)
      // Heatmap scale up
      scrollTl.fromTo(
        heatmapRef.current,
        { scale: 0.86, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0
      );

      // Legend fade in
      scrollTl.fromTo(
        legendRef.current,
        { y: '-20vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      // Bottlenecks list from right
      scrollTl.fromTo(
        listRef.current,
        { x: '50vw', opacity: 0 },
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
        heatmapRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.06, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        legendRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        listRef.current,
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
      id="map"
      className={`relative w-full h-screen overflow-hidden ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/city_grid_aerial.jpg"
          alt="City grid aerial"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/50" />
      </div>

      {/* Legend */}
      <div
        ref={legendRef}
        className="absolute left-[8vw] top-[12vh] glass-panel rounded-xl px-4 py-2 flex items-center gap-4"
        style={{ willChange: 'transform, opacity' }}
      >
        <span className="text-muted-foreground text-sm">Density</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Low</span>
          <div className="w-24 h-2 rounded-full bg-gradient-to-r from-cyan/30 via-cyan/60 to-cyan" />
          <span className="text-xs text-cyan">High</span>
        </div>
      </div>

      {/* Heatmap Overlay */}
      <div
        ref={heatmapRef}
        className="absolute left-1/2 -translate-x-1/2 top-[52vh] -translate-y-1/2 w-[78vw] h-[56vh]"
        style={{ willChange: 'transform, opacity' }}
      >
        {/* Heatmap spots */}
        {heatmapSpots.map((spot, index) => (
          <div
            key={index}
            className="absolute rounded-full animate-pulse-glow"
            style={{
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              width: spot.size,
              height: spot.size,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(circle, rgba(0, 240, 255, ${spot.intensity}) 0%, rgba(0, 240, 255, ${spot.intensity * 0.5}) 40%, transparent 70%)`,
              animationDelay: `${index * 300}ms`,
            }}
          />
        ))}

        {/* Grid overlay */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="rgba(0, 240, 255, 0.1)"
                strokeWidth="0.3"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>

        {/* Hotspot markers */}
        {[
          { x: 30, y: 40, label: 'Main St' },
          { x: 55, y: 35, label: 'Harbor' },
          { x: 70, y: 55, label: 'West Loop' },
        ].map((marker, i) => (
          <div
            key={i}
            className="absolute flex items-center gap-2"
            style={{
              left: `${marker.x}%`,
              top: `${marker.y}%`,
              transform: 'translate(-50%, -100%)',
            }}
          >
            <MapPin className="w-5 h-5 text-cyan" />
            <span className="text-xs text-foreground bg-navy/80 px-2 py-1 rounded">
              {marker.label}
            </span>
          </div>
        ))}
      </div>

      {/* Top Bottlenecks List */}
      <div
        ref={listRef}
        className="absolute right-[6vw] top-[22vh] w-[22vw] min-w-[260px] glass-panel rounded-2xl p-5"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Navigation className="w-5 h-5 text-cyan" />
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Top Bottlenecks
          </h3>
        </div>

        <div className="space-y-3">
          {bottlenecks.map((item, index) => (
            <div
              key={item.location}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    item.severity === 'high'
                      ? 'bg-rose-500/20 text-rose-400'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-foreground text-sm font-medium">
                    {item.location}
                  </p>
                  <p className="text-muted-foreground text-xs">{item.volume}</p>
                </div>
              </div>
              <TrendingDown
                className={`w-4 h-4 ${
                  item.severity === 'high' ? 'text-rose-400' : 'text-amber-400'
                }`}
              />
            </div>
          ))}
        </div>

        <button className="w-full mt-4 py-2 rounded-lg bg-cyan/20 hover:bg-cyan/30 text-cyan text-sm font-medium transition-colors">
          View All Routes
        </button>
      </div>
    </section>
  );
}
