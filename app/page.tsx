"use client"

import { useState } from "react"
import Image from "next/image"
import { Mail, X } from "lucide-react"

export default function Home() {
  const [showContact, setShowContact] = useState(false)

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#05000b] px-4 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#3a0066_0%,#140024_45%,#020004_100%)]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)] [background-size:80px_80px]" />

      <div className="absolute h-[600px] w-[600px] rounded-full bg-cyan-400/15 blur-[140px]" />
      <div className="absolute h-[500px] w-[500px] rounded-full bg-fuchsia-500/15 blur-[130px]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-[-15%] h-[130%] w-[42vw] animate-[beam_13s_linear_infinite] bg-gradient-to-r from-transparent via-cyan-300/22 to-transparent blur-xl" />
        <div className="absolute left-0 top-[-15%] h-[130%] w-[35vw] animate-[beam_17s_linear_infinite] bg-gradient-to-r from-transparent via-fuchsia-300/20 to-transparent blur-xl" />
        <div className="absolute left-0 top-[-15%] h-[130%] w-[52vw] animate-[beam_22s_linear_infinite] bg-gradient-to-r from-transparent via-white/12 to-transparent blur-2xl" />
      </div>

      <section className="relative z-10 flex w-full max-w-6xl flex-col items-center justify-center">
        <div className="relative flex h-[360px] w-[360px] items-center justify-center max-md:h-[270px] max-md:w-[270px]">
          <div className="absolute h-[400px] w-[400px] rounded-full bg-cyan-400/20 blur-[90px]" />
          <div className="absolute h-[280px] w-[280px] rounded-full bg-fuchsia-500/20 blur-[80px]" />

          <div className="absolute inset-0 animate-[spin_40s_linear_infinite] rounded-full border-[4px] border-dashed border-cyan-300/70 shadow-[0_0_35px_#22d3ee]" />
          <div className="absolute inset-10 animate-[spin_55s_linear_infinite_reverse] rounded-full border border-fuchsia-300/50 shadow-[0_0_25px_#d946ef]" />

          <div className="relative flex h-[210px] w-[210px] items-center justify-center overflow-hidden rounded-full border border-white/15 bg-black/35 backdrop-blur-xl shadow-[inset_0_0_40px_#ffffff15,0_0_80px_#06b6d4]">
            <Image
              src="/logo12.png"
              alt="Webstate logo"
              width={260}
              height={260}
              priority
              className="scale-125 drop-shadow-[0_0_60px_#38bdf8]"
            />
          </div>
        </div>

        <div className="relative -mt-2 w-full max-w-4xl rounded-[1.5rem] border border-white/10 bg-white/[0.05] px-6 pb-8 pt-9 text-center shadow-[0_0_50px_#7c3aed44] backdrop-blur-xl">
          <h1 className="bg-gradient-to-r from-white via-cyan-100 to-fuchsia-200 bg-clip-text text-[clamp(1.8rem,4.5vw,3.8rem)] font-black leading-[1.3] text-transparent">
            Hjemmesiden er under ombygning
          </h1>

          <p className="mt-3 text-xs uppercase tracking-[0.45em] text-cyan-100/70">
            Vi er snart tilbage
          </p>

          <button
            onClick={() => setShowContact(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-300/10 px-6 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-100 shadow-[0_0_25px_#22d3ee66] transition hover:scale-105 hover:bg-cyan-300/20"
          >
            <Mail size={14} />
            Kontakt
          </button>
        </div>
      </section>

      {showContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-xl">
          <div className="relative w-full max-w-[1180px] rounded-[1.8rem] border border-cyan-200/25 bg-[#120022]/95 px-10 py-12 text-center shadow-[0_0_100px_#22d3ee88,0_0_160px_#d946ef55]">
            <button
              onClick={() => setShowContact(false)}
              className="absolute right-5 top-5 rounded-full border border-white/20 bg-white/10 p-2 text-white/80 transition hover:scale-110 hover:bg-white/20"
              aria-label="Luk kontakt"
            >
              <X size={18} />
            </button>

            <p className="text-xs font-bold uppercase tracking-[0.45em] text-fuchsia-200/70">
              Direkte kontakt
            </p>

            <a
              href="mailto:webstate.kontakt@gmail.com"
              className="mx-auto mt-8 block w-full bg-gradient-to-r from-cyan-200 via-white to-fuchsia-200 bg-clip-text pb-4 text-center text-[clamp(1.45rem,4.35vw,4rem)] font-black leading-[1.2] tracking-[-0.04em] text-transparent drop-shadow-[0_0_40px_rgba(34,211,238,0.65)] md:whitespace-nowrap"
            >
              webstate.kontakt@gmail.com
            </a>

            <p className="mt-4 text-sm text-cyan-100/55">
              Klik på mailen for at åbne din mail-app
            </p>

            <div className="mx-auto mt-7 h-[2px] w-52 bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_25px_#22d3ee]" />
          </div>
        </div>
      )}

      <style>{`
        @keyframes beam {
          0% {
            transform: translateX(-120vw) rotate(12deg);
            opacity: 0;
          }

          12% {
            opacity: 0.65;
          }

          50% {
            opacity: 0.75;
          }

          88% {
            opacity: 0.65;
          }

          100% {
            transform: translateX(165vw) rotate(12deg);
            opacity: 0;
          }
        }
      `}</style>
    </main>
  )
}