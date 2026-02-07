"use client";

import ImageSequence from "@/components/ImageSequence";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  // 200 frames migrated
  const frameCount = 200;

  return (
    <main className="relative bg-party-pink min-h-[500vh] selection:bg-accent-energy selection:text-party-pink">
      <SmoothScroll />
      <Navbar />

      {/* Background Sequence */}
      <div className="fixed inset-0 z-0">
        <ImageSequence frameCount={frameCount} />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 w-full">
        {/* 0-15% Scroll: Hero */}
        <Section className="h-screen" align="center">
          <h1 className="text-6xl md:text-9xl font-display font-black mb-4 tracking-tight text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] uppercase italic transform -skew-x-6">
            PUNCH<br />
            <span className="text-accent-energy drop-shadow-[0_0_30px_rgba(255,255,0,0.8)]">ENERGY</span>
          </h1>
          <p className="text-2xl md:text-4xl text-white font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] max-w-2xl mx-auto leading-tight uppercase tracking-wider">
            머리를 맑게 하는 강렬한 한 방!
          </p>
        </Section>

        {/* Spacer for visual breathing room between scroll points */}
        <div className="h-[50vh]" />

        {/* 15-40% Scroll: Origin */}
        <Section align="right" className="ml-auto">
          <h2 className="text-6xl font-black mb-6 text-white drop-shadow-[0_0_15px_rgba(255,0,153,0.8)] uppercase italic">
            TROPICAL<br /><span className="text-accent-energy">PARADISE</span>
          </h2>
          <p className="text-xl text-white font-bold drop-shadow-md max-w-md bg-party-pink/50 backdrop-blur-sm p-4 rounded-xl border border-white/20">
            하와이? 오키나와? 아니, 여기!<br />
            당신의 일상을 휴양지로 바꾸는 마법.
          </p>
        </Section>

        <div className="h-[50vh]" />

        {/* 40-65% Scroll: Extraction */}
        <Section align="left">
          <h2 className="text-6xl font-black mb-6 text-accent-cool drop-shadow-[0_0_20px_rgba(0,255,255,0.6)] uppercase italic">
            COOLING<br />EXPLOSION
          </h2>
          <p className="text-xl text-white font-bold drop-shadow-md max-w-md bg-party-pink/50 backdrop-blur-sm p-4 rounded-xl border border-white/20">
            갈증을 날려버리는 짜릿한 쿨링감.<br />
            답답한 속이 뻥 뚫리는 시원함!
          </p>
        </Section>

        <div className="h-[50vh]" />

        {/* 65-85% Scroll: Purity */}
        <Section align="center">
          <h2 className="text-6xl font-black mb-6 text-white text-glow uppercase italic">
            PURE<br /><span className="text-accent-energy">FOCUS</span>
          </h2>
          <p className="text-xl text-white font-bold drop-shadow-md max-w-md mx-auto bg-party-pink/50 backdrop-blur-sm p-4 rounded-xl border border-white/20">
            잡념은 사라지고<br />
            오직 즐거움만 남는 시간.
          </p>
        </Section>

        {/* 85-100% Scroll: Reassembly/CTA */}
        <Section align="center" className="h-screen">
          <h2 className="text-8xl font-black mb-8 text-white drop-shadow-[0_0_40px_rgba(255,255,255,1)] uppercase italic transform -skew-x-6">
            GET <span className="text-accent-energy">IT</span> NOW
          </h2>
          <button className="px-12 py-6 text-2xl font-black text-party-pink bg-accent-energy border-4 border-white rounded-full hover:bg-white hover:text-accent-energy hover:scale-110 transition-all shadow-[0_0_50px_rgba(255,255,0,0.8)] uppercase tracking-widest">
            구매하러 가기
          </button>
        </Section>

        <div className="h-[20vh]" />
      </div>
    </main>
  );
}
