import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Video, Thermometer, Droplets, Volume2, Radar, CircleDot, Camera } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CameraGridSectionProps {
  className?: string;
}

const telemetryData = [
  { label: 'Road Temperature', value: '18°C', icon: Thermometer },
  { label: 'Humidity', value: '64%', icon: Droplets },
  { label: 'Noise Level', value: '71 dB', icon: Volume2 },
];

const sensorData = [
  { label: 'Radar Online', value: '24', icon: Radar },
  { label: 'Loop Detectors', value: '186', icon: CircleDot },
  { label: 'Cameras', value: '64', icon: Camera },
];

export default function CameraGridSection({ className = '' }: CameraGridSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const topLeftRef = useRef<HTMLDivElement>(null);
  const topRightRef = useRef<HTMLDivElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);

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
      // Top left from left
      scrollTl.fromTo(
        topLeftRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      // Top right from right
      scrollTl.fromTo(
        topRightRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.06
      );

      // Bottom left from bottom
      scrollTl.fromTo(
        bottomLeftRef.current,
        { y: '40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // Bottom right from bottom
      scrollTl.fromTo(
        bottomRightRef.current,
        { y: '40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.12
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
        topLeftRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        topRightRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bottomLeftRef.current,
        { y: 0, opacity: 1 },
        { y: '18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bottomRightRef.current,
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
      id="sensors"
      className={`relative w-full h-screen overflow-hidden ${className}`}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/urban_camera_scene.jpg"
          alt="Urban camera scene"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-transparent to-navy/70" />
      </div>

      {/* Top Left - Camera Feed 1 */}
      <div
        ref={topLeftRef}
        className="absolute left-[8vw] top-[14vh] w-[28vw] min-w-[300px] glass-panel rounded-2xl overflow-hidden"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="relative aspect-video bg-navy-light">
          {/* Simulated camera feed */}
          <div className="absolute inset-0 bg-gradient-to-br from-navy-light to-navy">
            <div className="absolute inset-0 opacity-30">
              <div className="w-full h-full" style={{
                backgroundImage: `repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 2px,
                  rgba(0, 240, 255, 0.03) 2px,
                  rgba(0, 240, 255, 0.03) 4px
                )`,
              }} />
            </div>
            {/* Moving vehicle dots simulation */}
            <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-cyan/60 animate-pulse" />
            <div className="absolute top-1/3 left-1/2 w-2 h-2 rounded-full bg-cyan/60 animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="absolute top-2/3 left-3/4 w-2 h-2 rounded-full bg-cyan/60 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
          
          {/* Overlay info */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-xs font-mono text-foreground">LIVE</span>
          </div>
          
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-cyan" />
              <span className="text-sm text-foreground">Cam 12 — Main St</span>
            </div>
            <span className="text-xs font-mono text-muted-foreground">10:42:18</span>
          </div>
        </div>
      </div>

      {/* Top Right - Camera Feed 2 */}
      <div
        ref={topRightRef}
        className="absolute right-[8vw] top-[14vh] w-[28vw] min-w-[300px] glass-panel rounded-2xl overflow-hidden"
        style={{ willChange: 'transform, opacity' }}
      >
        <div className="relative aspect-video bg-navy-light">
          {/* Simulated camera feed */}
          <div className="absolute inset-0 bg-gradient-to-br from-navy-light to-navy">
            <div className="absolute inset-0 opacity-30">
              <div className="w-full h-full" style={{
                backgroundImage: `repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 2px,
                  rgba(0, 240, 255, 0.03) 2px,
                  rgba(0, 240, 255, 0.03) 4px
                )`,
              }} />
            </div>
            {/* Moving vehicle dots simulation */}
            <div className="absolute top-1/3 left-1/3 w-2 h-2 rounded-full bg-cyan/60 animate-pulse" />
            <div className="absolute top-1/2 left-2/3 w-2 h-2 rounded-full bg-cyan/60 animate-pulse" style={{ animationDelay: '0.7s' }} />
          </div>
          
          {/* Overlay info */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-xs font-mono text-foreground">LIVE</span>
          </div>
          
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-cyan" />
              <span className="text-sm text-foreground">Cam 13 — Harbor Rd</span>
            </div>
            <span className="text-xs font-mono text-muted-foreground">10:42:21</span>
          </div>
        </div>
      </div>

      {/* Bottom Left - Telemetry Panel */}
      <div
        ref={bottomLeftRef}
        className="absolute left-[8vw] bottom-[10vh] w-[28vw] min-w-[300px] glass-panel rounded-2xl p-5"
        style={{ willChange: 'transform, opacity' }}
      >
        <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
          Environment Telemetry
        </h3>

        <div className="space-y-3">
          {telemetryData.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-cyan" />
                </div>
                <span className="text-muted-foreground text-sm">{item.label}</span>
              </div>
              <span className="font-heading font-semibold text-foreground">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Weather</span>
            <span className="text-foreground font-medium">Clear</span>
          </div>
        </div>
      </div>

      {/* Bottom Right - Sensor Status */}
      <div
        ref={bottomRightRef}
        className="absolute right-[8vw] bottom-[10vh] w-[28vw] min-w-[300px] glass-panel rounded-2xl p-5"
        style={{ willChange: 'transform, opacity' }}
      >
        <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
          Sensor Network Status
        </h3>

        <div className="space-y-3">
          {sensorData.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-muted-foreground text-sm">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-heading font-semibold text-foreground">
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Network Uptime</span>
            <span className="text-emerald-400 font-medium">99.97%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
