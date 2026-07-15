"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Rocket, ChevronLeft, ChevronRight, Globe } from "lucide-react";
import { Hero } from "@/components/hero";
import { OSDashboard } from "@/components/os-dashboard";
import { ScrollProgress } from "@/components/scroll-progress";
import { RevealText, ScrollReveal } from "@/components/reveal-text";
import { BentoGrid, BentoCard } from "@/components/bento-grid";
import { InfiniteMarquee } from "@/components/infinite-marquee";
import { HorizontalScroll, HorizontalScrollCard } from "@/components/horizontal-scroll";
import { StickySection, ParallaxLayer, CountUp } from "@/components/sticky-section";
import { ClickPopup } from "@/components/click-popup";
import { projects } from "@/data/projects";

function StatsSection() {
  const stats = [
    { id: "opensource", icon: "🔓", title: "Open Source", value: 100, suffix: "%" },
    { id: "coffee", icon: "☕", title: "Coffee Consumed", value: 9999, suffix: "+" },
  ];

  return (
    <section className="py-16 relative">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <RevealText
              text="Built with caffeine and bad decisions"
              as="h2"
              className="text-3xl md:text-4xl font-bold text-gradient mb-4"
            />
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              Numbers don&apos;t lie. (Except these — we rounded up for dramatic effect.)
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.id} delay={i * 0.1}>
              <motion.div
                className="glass rounded-2xl p-8 text-center group hover:bg-glass-hover transition-all"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </span>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-white/40">{stat.title}</p>
                {stat.id === "coffee" && (
                  <p className="text-[10px] text-white/20 mt-1 italic">
                    twist: I don&apos;t drink coffee 🥲
                  </p>
                )}
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesBentoSection() {
  const bentoItems = [
    {
      id: "free",
      icon: "💜",
      title: "Completely Free",
      description: "No subscriptions. No premium editions. No 'Download Manager.' Just software that works. Seriously.",
      color: "#a855f7",
      span: "2x1" as const,
    },
    {
      id: "opensource",
      icon: "🔓",
      title: "Open Source",
      description: "Every line of code is public. Fork it. Fix it. Improve it. Share it. We dare you.",
      color: "#22c55e",
    },
    {
      id: "privacy",
      icon: "🛡️",
      title: "Zero Tracking",
      description: "No telemetry, no analytics, no data collection. Your computer is yours. Weird concept, right?",
      color: "#06b6d4",
    },
    {
      id: "quality",
      icon: "✨",
      title: "Premium Feel",
      description: "Smooth animations, glass interfaces, GPU acceleration. Because good software should look good too.",
      color: "#f59e0b",
      span: "2x1" as const,
    },
    {
      id: "community",
      icon: "🌍",
      title: "Community Driven",
      description: "Built by real people for real people. Not by a board of directors for shareholders.",
      color: "#ec4899",
    },
    {
      id: "soul-name",
      icon: "💀",
      title: "Why the name Soul?",
      description: "People keep asking me this. I still don't have an answer.",
      color: "#f472b6",
      span: "2x1" as const,
      children: (
        <div className="text-sm text-white/40 leading-relaxed space-y-3 pt-4 border-t border-white/[0.06]">
          <p>&quot;Why are you so obsessed with the name Soul? Your YouTube name is Soul, and so many of your projects start with Soul.&quot; 🥲</p>
          <p className="flex items-center gap-2">
            <span>So... what&apos;s the reason?</span>
            <span className="text-lg">🤔</span>
          </p>
          <p className="text-white/60 font-semibold">I DON&apos;T KNOW. 😭</p>
          <p>Seriously, I just picked the name randomly one day. Then, over the years, I somehow built an entire ecosystem around it. Now it&apos;s just... there. 🤷</p>
          <p>At this point, I don&apos;t even know why I still use it. It just feels wrong to use anything else. 💀</p>
        </div>
      ),
    },
  ];

  return (
    <section className="py-16 relative">
      <div className="fixed top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-12">
            <RevealText
              text="Why SOUL Labs?"
              as="h2"
              className="text-3xl md:text-4xl font-bold text-gradient mb-4"
            />
            <p className="text-white/40 text-lg">
              Five reasons we won&apos;t ask for your credit card. Plus the embarrassing story behind the name.
            </p>
          </div>
        </ScrollReveal>

        <BentoGrid items={bentoItems} />
      </div>
    </section>
  );
}

function HorizontalShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isResetting = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);

  const allProjects = projects;
  if (allProjects.length === 0) return null;

  const cards = allProjects.map((p) => ({
    icon: p.icon,
    title: p.name,
    desc: p.tagline,
    color: p.color,
    id: p.id,
    type: p.type,
    coverImage: p.coverImage,
  }));

  const cardCount = cards.length;
  const loopedCards = [...cards, ...cards, ...cards];

  useEffect(() => {
    if (!scrollRef.current || cardCount === 0) return;
    const gap = 24;
    const cardWidth = scrollRef.current.children[0]?.clientWidth || 400;
    scrollRef.current.scrollLeft = (cardWidth + gap) * cardCount;
  }, [cardCount]);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current || cardCount === 0 || isResetting.current) return;
    const el = scrollRef.current;
    const gap = 24;
    const cardWidth = el.children[0]?.clientWidth || 400;
    const setWidth = (cardWidth + gap) * cardCount;

    if (el.scrollLeft >= setWidth * 2) {
      isResetting.current = true;
      el.scrollLeft = setWidth;
      requestAnimationFrame(() => { isResetting.current = false; });
    } else if (el.scrollLeft <= 0) {
      isResetting.current = true;
      el.scrollLeft = setWidth;
      requestAnimationFrame(() => { isResetting.current = false; });
    }
  }, [cardCount]);

  useEffect(() => {
    if (isPaused || cardCount === 0) return;
    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      const gap = 24;
      const cardWidth = scrollRef.current.children[0]?.clientWidth || 400;
      scrollRef.current.scrollBy({
        left: cardWidth + gap,
        behavior: "smooth",
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, cardCount]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const gap = 24;
    const cardWidth = scrollRef.current.children[0]?.clientWidth || 400;
    const scrollAmount = cardWidth + gap;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-16 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 mb-16">
        <ScrollReveal>
          <RevealText
            text="Explore our galaxy"
            as="h2"
            className="text-3xl md:text-4xl font-bold text-gradient mb-4"
          />
          <p className="text-white/40 text-lg">
            Every project has a story. Some involve caffeine. Some involve 3 AM debugging sessions.
          </p>
        </ScrollReveal>
      </div>

      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-glass-hover transition-all shadow-lg"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-6 overflow-x-auto px-6 pb-8 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {loopedCards.map((card, i) => (
            <ScrollReveal key={i} delay={i * 0.1} direction={i % 2 === 0 ? "up" : "down"}>
              <motion.div
                className="min-w-[320px] md:min-w-[400px] glass rounded-3xl p-8 snap-start group/card hover:bg-glass-hover transition-all cursor-pointer shrink-0"
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                onClick={() => setPopupOpen(true)}
              >
                {card.coverImage ? (
                  <div className="w-full aspect-video rounded-xl overflow-hidden mb-5">
                    <img
                      src={card.coverImage}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                    />
                  </div>
                ) : (
                  <span className="text-5xl block mb-6 group-hover/card:scale-110 transition-transform duration-300">
                    {card.icon}
                  </span>
                )}
                <h3 className="text-xl font-semibold text-white mb-3">{card.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{card.desc}</p>
                <div
                  className="mt-6 h-1 w-12 rounded-full transition-all duration-500 group-hover/card:w-20"
                  style={{ backgroundColor: card.color }}
                />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-glass-hover transition-all shadow-lg"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <ClickPopup isOpen={popupOpen} onClose={() => setPopupOpen(false)} />
    </section>
  );
}

function MarqueeSection() {
  const items = [
    "FREE SOFTWARE", "OPEN SOURCE", "NO ADS", "NO TRACKING",
    "ZERO SUBSCRIPTIONS", "CAFFEINE POWERED", "COMMUNITY FIRST",
    "BUILT WITH ❤️",
  ];

  return (
    <section className="py-16 relative overflow-hidden border-y border-white/[0.06]">
      <InfiniteMarquee items={items} direction="left" speed={25} />
      <InfiniteMarquee items={items} direction="right" speed={20} className="-mt-12" />
    </section>
  );
}

function CTASection() {
  return (
    <StickySection className="relative" height="20vh">
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent pointer-events-none" />
      
      <div className="text-center px-6 max-w-3xl mx-auto">
        <ScrollReveal>
          <RevealText
            text="Ready to explore?"
            as="h2"
            mode="chars"
            className="text-4xl md:text-6xl font-bold text-gradient mb-6"
          />
        </ScrollReveal>
        
        <ScrollReveal delay={0.3}>
          <p className="text-lg text-white/40 mb-10 max-w-xl mx-auto">
            No sign-ups. No email required. No &quot;Download Manager.&quot; Just click and go.
            <br />
            <span className="text-white/20 text-sm">(We promise. We hate that stuff too.)</span>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/software"
              className="group relative px-8 py-4 rounded-2xl bg-white text-black font-medium text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Software
                <Rocket className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="/about"
              className="group relative px-8 py-4 rounded-2xl glass text-white/80 font-medium text-sm transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              <span className="relative z-10 flex items-center gap-2">
                About Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a
              href="/web-projects"
              className="group relative px-8 py-4 rounded-2xl glass text-white/80 font-medium text-sm transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Websites
                <Globe className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </StickySection>
  );
}

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      <MarqueeSection />
      <StatsSection />
      <FeaturesBentoSection />
      <HorizontalShowcase />
      <CTASection />
      <section className="relative z-10">
        <OSDashboard />
      </section>
    </>
  );
}
