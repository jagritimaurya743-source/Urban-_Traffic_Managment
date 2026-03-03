import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, CheckCircle, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

export default function ContactSection({ className = '' }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Form reveal from left
      gsap.fromTo(
        formRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Details reveal from right
      gsap.fromTo(
        detailsRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: detailsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative w-full py-20 lg:py-28 bg-navy-light ${className}`}
    >
      <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <div ref={formRef}>
            <h2 className="font-heading font-bold text-foreground mb-4" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)' }}>
              Ready to optimize your streets?
            </h2>
            <p className="text-muted-foreground mb-8">
              Get a pilot proposal and a live dashboard walkthrough.
            </p>

            {isSubmitted ? (
              <div className="glass-panel rounded-2xl p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                  Request Submitted!
                </h3>
                <p className="text-muted-foreground">
                  Our team will contact you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">
                      Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      required
                      className="bg-navy border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan focus:ring-cyan/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@city.gov"
                      required
                      className="bg-navy border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan focus:ring-cyan/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organization" className="text-foreground">
                    Organization
                  </Label>
                  <Input
                    id="organization"
                    placeholder="City of..."
                    required
                    className="bg-navy border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan focus:ring-cyan/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your traffic management needs..."
                    rows={4}
                    className="bg-navy border-white/10 text-foreground placeholder:text-muted-foreground focus:border-cyan focus:ring-cyan/20 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-cyan text-navy hover:bg-cyan-dark font-semibold py-6 rounded-xl group transition-all duration-300 hover:shadow-glow"
                >
                  Request a Demo
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            )}
          </div>

          {/* Contact Details */}
          <div ref={detailsRef} className="lg:pl-8">
            <div className="glass-panel rounded-2xl p-8 mb-6">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-6">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Email</p>
                    <p className="text-foreground font-medium">
                      sales@flowsync.traffic
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Phone</p>
                    <p className="text-foreground font-medium">
                      +1 (555) 014-2200
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Address</p>
                    <p className="text-foreground font-medium">
                      City Operations Center<br />
                      4400 Metro Pkwy
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="glass-panel rounded-2xl overflow-hidden aspect-video relative">
              <div className="absolute inset-0 bg-gradient-to-br from-navy to-navy-light">
                {/* Stylized map grid */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <defs>
                    <pattern
                      id="mapGrid"
                      width="10"
                      height="10"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 10 0 L 0 0 0 10"
                        fill="none"
                        stroke="rgba(0, 240, 255, 0.15)"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#mapGrid)" />
                  
                  {/* Roads */}
                  <line x1="20" y1="0" x2="20" y2="100" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="2" />
                  <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="2" />
                  <line x1="80" y1="0" x2="80" y2="100" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="2" />
                  <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="2" />
                  <line x1="0" y1="70" x2="100" y2="70" stroke="rgba(0, 240, 255, 0.3)" strokeWidth="2" />
                  
                  {/* Location marker */}
                  <circle cx="50" cy="50" r="4" fill="#00F0FF" />
                  <circle cx="50" cy="50" r="8" fill="none" stroke="#00F0FF" strokeWidth="0.5" opacity="0.5">
                    <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>
              
              <div className="absolute bottom-4 left-4 glass-panel rounded-lg px-3 py-2">
                <p className="text-xs text-muted-foreground">Headquarters</p>
                <p className="text-sm text-foreground font-medium">FlowSync Operations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center">
                <Activity className="w-4 h-4 text-cyan" />
              </div>
              <span className="font-heading font-bold text-foreground">
                FlowSync
              </span>
            </div>

            <p className="text-muted-foreground text-sm text-center">
              © 2024 FlowSync Traffic Systems. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                Support
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
