import Link from "next/link";
import StudyForm from "@/components/StudyForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF] via-[#E0E7FF] to-[#DBEAFE] font-sans transition-all duration-300 text-zinc-800 antialiased selection:bg-blue-500/20">
      
      {/* Frosted Glass Header */}
      <header className="sticky top-0 z-50 bg-white/50 backdrop-blur-xl border-b border-white/40 shadow-[0_2px_12px_rgba(0,0,0,0.01)]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="PrepWise AI Logo"
              className="w-10 h-10 rounded-2xl shadow-sm object-cover border border-white/60"
            />
            <span className="font-black text-zinc-900 tracking-tight text-xl">
              PrepWise AI
            </span>
          </div>
          
          <Link
            href="/plans"
            className="bg-white/75 hover:bg-white text-zinc-700 hover:text-zinc-900 font-bold px-5 py-2.5 rounded-full border border-zinc-200/50 shadow-sm transition-all duration-300 text-sm hover:scale-[1.02] active:scale-[0.98]"
          >
            Saved Plans
          </Link>
        </div>
      </header>

      {/* Hero Section & Planner Container */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        
        {/* Large One UI Hero Title with Logo */}
        <div className="text-center mb-12 md:mb-16 flex flex-col items-center">
          <img
            src="/logo.jpg"
            alt="PrepWise AI Logo"
            className="w-24 h-24 md:w-28 md:h-28 rounded-[28px] shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-white bg-white p-1 mb-6 hover:scale-[1.03] transition-transform duration-300"
          />
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-none">
            PrepWise AI
          </h1>
          <p className="mt-4 text-base md:text-lg font-semibold text-zinc-500 max-w-xl mx-auto leading-relaxed">
            Organize topics, allocate days, and generate interactive schedules using flagship AI algorithms.
          </p>
        </div>

        {/* Modern Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 md:mb-16">
          <div className="bg-white/65 backdrop-blur-xl border border-white/40 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:scale-[1.01] transition-all duration-300">
            <span className="text-2xl">⚡</span>
            <h3 className="font-bold text-zinc-900 mt-2 text-base">Instant Generation</h3>
            <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed font-semibold">Enter your subject and topics to get a day-by-day tailored schedule in seconds.</p>
          </div>
          <div className="bg-white/65 backdrop-blur-xl border border-white/40 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:scale-[1.01] transition-all duration-300">
            <span className="text-2xl">💾</span>
            <h3 className="font-bold text-zinc-900 mt-2 text-base">SaaS Storage</h3>
            <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed font-semibold">Save your generated study schedules securely to Supabase and access them anywhere.</p>
          </div>
          <div className="bg-white/65 backdrop-blur-xl border border-white/40 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:scale-[1.01] transition-all duration-300">
            <span className="text-2xl">🔍</span>
            <h3 className="font-bold text-zinc-900 mt-2 text-base">Advanced Search</h3>
            <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed font-semibold">Filter and recall plans dynamically by subject or keywords with real-time feedback.</p>
          </div>
        </div>

        {/* Study Planner Card Component */}
        <div className="pb-16">
          <StudyForm />
        </div>
        
      </main>
      
    </div>
  );
}