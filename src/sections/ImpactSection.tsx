import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingDown, TrendingUp, MapPin, Clock, Building2, Route } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ImpactSectionProps {
  className?: string;
}

const stats = [
  { label: 'Avg Delay', value: '18%', trend: 'down', icon: TrendingDown },
  { label: 'Stop Events', value: '12%', trend: 'down', icon: TrendingDown },
  { label: 'Emissions', value: '9%', trend: 'down', icon: TrendingDown },
  { label: 'Throughput', value: '22%', trend: 'up', icon: TrendingUp },
];

const caseStudies = [
  {
    title: 'Downtown Pilot',
    location: '12 intersections',
    duration: '6 weeks',
    result: '-14% travel time',
    icon: Building2,
  },
  {
    title: 'Harbor Corridor',
    location: '8 intersections',
    duration: '4 weeks',
    result: '-11% stops',
    icon: Route,
  },
];

export default function ImpactSection({ className = '' }: ImpactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const casesRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Headline reveal
      gsap.fromTo(
        headlineRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats cards staggered reveal
      const statCards = statsRef.current?.querySelectorAll('.stat-card');
      if (statCards) {
        gsap.fromTo(
          statCards,
          { y: 30, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Case studies reveal
      const caseCards = casesRef.current?.querySelectorAll('.case-card');
      if (caseCards) {
        gsap.fromTo(
          caseCards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: casesRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full py-20 lg:py-28 bg-navy ${className}`}
    >
      <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-16">
          <h2 className="font-heading font-bold text-foreground mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
            Citywide Impact
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            FlowSync reduces delays, fuel waste, and emissions—without new roads.
          </p>
        </div>

        {/* Stats Grid */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="stat-card glass-panel rounded-2xl p-6 text-center hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center justify-center mb-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    stat.trend === 'down'
                      ? 'bg-emerald-500/10'
                      : 'bg-cyan/10'
                  }`}
                >
                  <stat.icon
                    className={`w-6 h-6 ${
                      stat.trend === 'down' ? 'text-emerald-400' : 'text-cyan'
                    }`}
                  />
                </div>
              </div>
              <p
                className={`font-heading font-bold text-4xl mb-2 ${
                  stat.trend === 'down' ? 'text-emerald-400' : 'text-cyan'
                }`}
              >
                {stat.trend === 'down' ? '↓' : '↑'} {stat.value}
              </p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div ref={casesRef} className="grid md:grid-cols-2 gap-6">
          {caseStudies.map((study) => (
            <div
              key={study.title}
              className="case-card glass-panel rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <study.icon className="w-6 h-6 text-cyan" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground text-lg">
                      {study.title}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <MapPin className="w-3 h-3" />
                      {study.location}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Clock className="w-3 h-3" />
                  {study.duration}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm">Result</span>
                  <span className="font-heading font-semibold text-emerald-400">
                    {study.result}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
