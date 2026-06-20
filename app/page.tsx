import Link from "next/link";
import StudyForm from "@/components/StudyForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#E0E7FF] font-sans transition-all duration-300 text-zinc-800 antialiased selection:bg-blue-500/20">
      
      {/* Frosted Glass Header */}
      <header className="sticky top-0 z-50 bg-white/40 backdrop-blur-md border-b border-white/50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="PrepWise AI Logo"
              className="w-9 h-9 rounded-xl shadow-sm object-cover border border-white/60"
            />
            <span className="font-extrabold text-zinc-900 tracking-tight text-xl">
              PrepWise AI
            </span>
          </div>
          
          <Link
            href="/plans"
            className="bg-white/75 hover:bg-white text-zinc-700 hover:text-zinc-900 font-semibold px-4 py-2 rounded-full border border-zinc-200/60 shadow-sm transition-all duration-300 text-sm hover:scale-[1.02] active:scale-[0.98]"
          >
            Saved Plans
          </Link>
        </div>
      </header>

      {/* Hero Section & Planner Container */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        
        {/* Large One UI Hero Title with Logo */}
        <div className="text-center mb-10 md:mb-12 flex flex-col items-center">
          <img
            src="/logo.jpg"
            alt="PrepWise AI Logo"
            className="w-24 h-24 md:w-28 md:h-28 rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.06)] border border-white bg-white p-1 mb-6 hover:scale-[1.03] transition-transform duration-300"
          />
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-none">
            PrepWise AI
          </h1>
          <p className="mt-4 text-base md:text-lg font-medium text-zinc-500 max-w-xl mx-auto leading-relaxed">
            Organize topics, allocate days, and generate interactive schedules using flagship AI algorithms.
          </p>
        </div>


        {/* Study Planner Card Component */}
        <div className="pb-12">
          <StudyForm />
        </div>
        
      </main>
      
    </div>
  );
}