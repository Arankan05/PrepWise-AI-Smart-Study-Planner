"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import PlanCard from "@/components/PlanCard";

export default function StudyForm() {
  const [loading, setLoading] = useState(false);
  const [subject, setSubject] = useState("");
  const [topics, setTopics] = useState("");
  const [examDate, setExamDate] = useState("");
  const [plan, setPlan] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function generatePlan() {
    setLoading(true);
    setError(null);
    setPlan("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          topics,
          examDate,
        }),
      });

      const contentType = response.headers.get("content-type");
      if (!response.ok || !contentType || !contentType.includes("application/json")) {
        const text = await response.text();
        throw new Error(
          `Request failed with status ${response.status}${text ? `: ${text.substring(0, 100)}` : ""}`
        );
      }

      const data = await response.json();
      if (!data || !data.success) {
        throw new Error(data?.error || "Failed to generate plan data");
      }

      setPlan(data.plan);

      try {
        const { error: dbError } = await supabase.from("plans").insert([
          {
            subject,
            topics,
            exam_date: examDate,
            plan: data.plan,
          },
        ]);
        if (dbError) {
          console.warn("Could not save to database:", dbError.message);
        }
      } catch (dbErr: any) {
        console.warn("Database storage skipped:", dbErr.message || dbErr);
      }

    } catch (err: any) {
      console.error("Error generating study plan:", err);
      setError(err.message || "An unexpected error occurred while generating your plan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      {/* Study Form Glass Container */}
      <div className="bg-white/55 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.03)] rounded-[32px] p-6 md:p-8 hover:scale-[1.01] transition-all duration-300">
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight">
            Create Study Plan
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            Provide details below to generate a tailored learning schedule.
          </p>
        </div>

        <div className="space-y-5">
          {/* Subject Input */}
          <div className="relative">
            <span className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">
              Subject Name
            </span>
            <input
              className="w-full bg-zinc-100/50 border border-zinc-200/50 focus:border-blue-500/50 rounded-2xl px-4 py-3.5 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 text-sm md:text-base"
              placeholder="e.g. Organic Chemistry, Algorithms"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          {/* Topics Input */}
          <div className="relative">
            <span className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">
              Topics to Cover
            </span>
            <textarea
              className="w-full bg-zinc-100/50 border border-zinc-200/50 focus:border-blue-500/50 rounded-2xl px-4 py-3.5 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 min-h-[110px] resize-none text-sm md:text-base"
              placeholder="e.g. Synthesis pathways, Dynamic Programming, Big O"
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
            />
          </div>

          {/* Exam Date Picker */}
          <div className="relative">
            <span className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 ml-1">
              Exam Date
            </span>
            <input
              type="date"
              className="w-full bg-zinc-100/50 border border-zinc-200/50 focus:border-blue-500/50 rounded-2xl px-4 py-3.5 text-zinc-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 text-sm md:text-base cursor-pointer"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
            />
          </div>

          {/* Premium Generate Button */}
          <button
            onClick={generatePlan}
            disabled={loading || !subject.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-full shadow-[0_4px_14px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none cursor-pointer text-sm md:text-base mt-2"
          >
            {loading ? "Generating Study Plan..." : "Generate Study Plan"}
          </button>
        </div>

        {error && (
          <div className="mt-5 p-4 bg-red-50/80 backdrop-blur border border-red-150 rounded-2xl text-xs md:text-sm text-red-600 shadow-sm flex items-start gap-2">
            <span className="mt-0.5">⚠️</span>
            <div>
              <strong className="font-semibold">Plan failed:</strong> {error}
            </div>
          </div>
        )}
      </div>

      {/* Render AI Result with Glassmorphism PlanCard */}
      {plan && (
        <div className="mt-6 hover:scale-[1.01] transition-all duration-300">
          <PlanCard
            subject={subject}
            examDate={examDate}
            topics={topics}
            planText={plan}
          />
        </div>
      )}
    </div>
  );
}