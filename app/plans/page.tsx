"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import PlanCard from "@/components/PlanCard";

export default function PlansPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  async function fetchPlans() {
    try {
      const { data } = await supabase
        .from("plans")
        .select("*")
        .order("created_at", { ascending: false });

      setPlans(data || []);
    } catch (err) {
      console.error("Error fetching plans:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(planId: string) {
    const confirmed = window.confirm("Are you sure you want to delete this study plan?");
    if (!confirmed) return;

    try {
      const { error } = await supabase
        .from("plans")
        .delete()
        .eq("id", planId);

      if (error) {
        throw error;
      }

      // Remove from state immediately
      setPlans((prev) => prev.filter((p) => p.id !== planId));

      // Show success toast
      setDeleteSuccess("Study plan deleted successfully.");
      setTimeout(() => {
        setDeleteSuccess(null);
      }, 3500);

    } catch (err: any) {
      console.error("Error deleting plan:", err);
      alert("Failed to delete the study plan. Please try again.");
    }
  }

  // Filter plans based on search string matching Subject or Topics
  const filteredPlans = plans.filter((plan) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    const matchSubject = plan.subject?.toLowerCase().includes(query);
    const matchTopics = plan.topics?.toLowerCase().includes(query);
    return matchSubject || matchTopics;
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#E0E7FF] font-sans transition-all duration-300 text-zinc-800 antialiased p-6 md:p-10 selection:bg-blue-500/20">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Block */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white/55 backdrop-blur-xl border border-white/60 p-6 rounded-[28px] shadow-[0_8px_32px_0_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-4">
            <img
              src="/logo.jpg"
              alt="PrepWise AI Logo"
              className="w-12 h-12 rounded-xl shadow-sm object-cover border border-white/60"
            />
            <div>
              <h1 className="text-3xl font-black text-zinc-900 tracking-tight leading-none">
                Saved Study Plans
              </h1>
              <p className="text-sm font-medium text-zinc-500 mt-2">
                Browse and review your historical learning schedules
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="bg-white/90 hover:bg-white text-zinc-700 hover:text-zinc-900 border border-zinc-200/80 font-semibold px-5 py-2.5 rounded-full shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-sm"
          >
            ← Back to Planner
          </Link>
        </header>

        {/* Delete Action Success Banner */}
        {deleteSuccess && (
          <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-700 text-sm font-semibold flex items-center justify-between shadow-sm backdrop-blur-md">
            <span>✨ {deleteSuccess}</span>
            <button 
              onClick={() => setDeleteSuccess(null)} 
              className="text-emerald-500 hover:text-emerald-700 font-bold text-xs bg-emerald-100/50 hover:bg-emerald-100 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Loading Spinner */}
        {loading ? (
          <div className="text-center py-16 bg-white/40 backdrop-blur-md rounded-[32px] border border-white/50 shadow-sm">
            <div className="w-9 h-9 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-zinc-500 font-semibold text-sm">Retrieving your schedules...</p>
          </div>
        ) : plans.length === 0 ? (
          // General Empty State: No plans exist in DB
          <div className="bg-white/55 backdrop-blur-xl border border-white/60 p-12 rounded-[32px] text-center shadow-sm flex flex-col items-center animate-fade-in">
            <img
              src="/logo.jpg"
              alt="PrepWise AI Logo"
              className="w-16 h-16 rounded-2xl shadow-sm object-cover border border-zinc-200/50 mb-4 opacity-75 animate-pulse"
            />
            <h3 className="text-xl font-bold text-zinc-800">No study plans available yet.</h3>
            <p className="text-zinc-500 text-sm mt-1 max-w-sm mx-auto">
              Get started by filling out the study preferences form on the home page.
            </p>
            <Link
              href="/"
              className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full shadow-md shadow-blue-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-sm"
            >
              Generate your first plan now
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Dashboard Statistics Panel */}
            <div className="flex flex-wrap gap-3.5">
              <div className="bg-white/55 backdrop-blur-xl border border-white/60 px-5 py-3 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.01)] text-xs md:text-sm">
                <span className="text-zinc-500 font-semibold">Total Plans:</span>{" "}
                <span className="text-zinc-900 font-black">{plans.length}</span>
              </div>
              <div className="bg-white/55 backdrop-blur-xl border border-white/60 px-5 py-3 rounded-2xl shadow-[0_8px_32px_0_rgba(0,0,0,0.01)] text-xs md:text-sm">
                <span className="text-zinc-500 font-semibold">Showing:</span>{" "}
                <span className="text-zinc-900 font-black">{filteredPlans.length} Results</span>
              </div>
            </div>

            {/* Interactive Real-Time Search Bar */}
            <div className="relative hover:scale-[1.005] transition-transform duration-300">
              <input
                type="text"
                placeholder="Search plans by subject or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/55 backdrop-blur-xl border border-white/60 focus:border-blue-500/50 rounded-2xl px-5 py-3.5 pl-12 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.02)] transition-all duration-300 text-sm md:text-base"
              />
              <span className="absolute left-4.5 top-1/2 -translate-y-1/2 text-zinc-400 select-none text-base">
                🔍
              </span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-650 bg-zinc-200/50 hover:bg-zinc-200 rounded-full w-5 h-5 flex items-center justify-center text-xs transition-colors cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Filtered Search Results Listing */}
            {filteredPlans.length === 0 ? (
              <div className="bg-white/55 backdrop-blur-xl border border-white/60 p-12 rounded-[32px] text-center shadow-sm flex flex-col items-center animate-fade-in">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="text-lg font-bold text-zinc-800">No matching study plans found.</h3>
                <p className="text-zinc-500 text-xs mt-1">
                  We couldn't find any plans matching your search queries. Try another subject.
                </p>
              </div>
            ) : (
              <div className="grid gap-6">
                {filteredPlans.map((plan) => (
                  <PlanCard
                    key={plan.id}
                    subject={plan.subject}
                    examDate={plan.exam_date}
                    topics={plan.topics}
                    planText={plan.plan}
                    onDelete={() => handleDelete(plan.id)}
                  />
                ))}
              </div>
            )}
            
          </div>
        )}
        
      </div>
    </main>
  );
}