import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, Brain, Settings, Server, Cpu, Activity, TrafficCone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HowItWorksSectionProps {
  className?: string;
}

const steps = [
  {
    number: '01',
    title: 'Detect',
    description: 'Cameras + sensors feed real-time data from every junction.',
    icon: Eye,
  },
  {
    number: '02',
    title: 'Predict',
    description: 'AI forecasts demand in the next 5–15 minutes using historical patterns.',
    icon: Brain,
  },
  {
    number: '03',
    title: 'Optimize',
    description: 'Signals adjust timing dynamically to keep traffic flowing smoothly.',
    icon: Settings,
  },
];

const architectureNodes = [
  { label: 'Cameras / Radar / Loops', icon: Eye, x: 10, y: 50 },
  { label: 'Edge Compute', icon: Server, x: 30, y: 30 },
  { label: 'AI Engine', icon: Cpu, x: 50, y: 50 },
  { label: 'Signal Controller', icon: TrafficCone, x: 70, y: 30 },
  { label: 'Dashboard', icon: Activity, x: 90, y: 50 },
];

export default function HowItWorksSection({ className = '' }: HowItWorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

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

      // Steps staggered reveal
      const stepCards = stepsRef.current?.querySelectorAll('.step-card');
      if (stepCards) {
        gsap.fromTo(
          stepCards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stepsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Architecture diagram reveal
      gsap.fromTo(
        diagramRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: diagramRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // SVG path draw animation
      const paths = diagramRef.current?.querySelectorAll('.connection-line');
      if (paths) {
        paths.forEach((path) => {
          const length = (path as SVGPathElement).getTotalLength?.() || 100;
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: diagramRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          });
        });
      }

      // Nodes scale in
      const nodes = diagramRef.current?.querySelectorAll('.arch-node');
      if (nodes) {
        gsap.fromTo(
          nodes,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: diagramRef.current,
              start: 'top 70%',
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
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From detection to optimization—our AI pipeline keeps your city moving.
          </p>
        </div>

        {/* Steps */}
        <div
          ref={stepsRef}
          className="grid md:grid-cols-3 gap-6 mb-20"
        >
          {steps.map((step) => (
            <div
              key={step.number}
              className="step-card glass-panel rounded-2xl p-6 relative overflow-hidden group hover:bg-white/10 transition-colors"
            >
              {/* Number background */}
              <span className="absolute -right-4 -top-8 font-heading font-bold text-8xl text-white/5 select-none">
                {step.number}
              </span>

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-cyan/10 flex items-center justify-center mb-4 group-hover:bg-cyan/20 transition-colors">
                  <step.icon className="w-7 h-7 text-cyan" />
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs text-cyan">{step.number}</span>
                  <h3 className="font-heading font-semibold text-xl text-foreground">
                    {step.title}
                  </h3>
                </div>

                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Diagram */}
        <div ref={diagramRef} className="glass-panel rounded-2xl p-8">
          <h3 className="font-heading font-semibold text-lg text-foreground mb-8 text-center">
            System Architecture
          </h3>

          <div className="relative h-48 w-full">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 60"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Connection lines */}
              <path
                className="connection-line"
                d="M 15 45 Q 22 37 30 30"
                fill="none"
                stroke="rgba(0, 240, 255, 0.4)"
                strokeWidth="0.5"
              />
              <path
                className="connection-line"
                d="M 38 30 Q 44 40 50 45"
                fill="none"
                stroke="rgba(0, 240, 255, 0.4)"
                strokeWidth="0.5"
              />
              <path
                className="connection-line"
                d="M 58 45 Q 64 37 70 30"
                fill="none"
                stroke="rgba(0, 240, 255, 0.4)"
                strokeWidth="0.5"
              />
              <path
                className="connection-line"
                d="M 78 30 Q 84 40 90 45"
                fill="none"
                stroke="rgba(0, 240, 255, 0.4)"
                strokeWidth="0.5"
              />
            </svg>

            {/* Nodes */}
            {architectureNodes.map((node) => (
              <div
                key={node.label}
                className="arch-node absolute flex flex-col items-center"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-navy-light border border-cyan/30 flex items-center justify-center mb-2 hover:bg-cyan/10 transition-colors">
                  <node.icon className="w-5 h-5 text-cyan" />
                </div>
                <span className="text-xs text-muted-foreground text-center whitespace-nowrap">
                  {node.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
