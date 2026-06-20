"use client";

interface PlanCardProps {
  subject: string;
  examDate?: string;
  topics?: string;
  planText: string;
  onDelete?: () => void;
}

export default function PlanCard({ subject, examDate, topics, planText, onDelete }: PlanCardProps) {
  // Helper to parse simple markdown formatting into beautiful One UI typography components
  const renderPlanContent = (text: string) => {
    if (!text) return null;
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      const trimmed = line.trim();

      // Heading 2 (e.g. ## Weekly Schedule)
      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={idx} className="text-xl font-bold text-zinc-900 mt-7 mb-3.5 border-b border-zinc-200/60 pb-2.5 first:mt-0 tracking-tight">
            {trimmed.replace("## ", "")}
          </h2>
        );
      }

      // Heading 3 (e.g. ### 📚 Study Plan)
      if (trimmed.startsWith("### ")) {
        return (
          <h3 key={idx} className="text-lg font-bold text-zinc-900 mt-6 mb-3 flex items-center gap-2 first:mt-0 tracking-tight">
            {trimmed.replace("### ", "")}
          </h3>
        );
      }

      // Heading 4 (e.g. #### 📅 Weekly Schedule)
      if (trimmed.startsWith("#### ")) {
        return (
          <h4 key={idx} className="text-base font-semibold text-zinc-800 mt-4.5 mb-2.5 flex items-center gap-2">
            {trimmed.replace("#### ", "")}
          </h4>
        );
      }

      // Bullet List item (e.g. * Monday (Foundations): ...)
      if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
        const bulletText = trimmed.substring(2);
        const parts = bulletText.split("**");
        return (
          <li key={idx} className="ml-5 list-disc text-zinc-600 my-2 leading-relaxed text-sm md:text-base">
            {parts.map((part, pidx) =>
              pidx % 2 === 1 ? (
                <strong key={pidx} className="font-semibold text-zinc-900">{part}</strong>
              ) : (
                part
              )
            )}
          </li>
        );
      }

      // Spacer for empty lines
      if (trimmed === "") {
        return <div key={idx} className="h-4" />;
      }

      // Plain paragraphs with potential inline bold text
      const parts = trimmed.split("**");
      return (
        <p key={idx} className="text-zinc-650 my-1.5 leading-relaxed text-sm md:text-base">
          {parts.map((part, pidx) =>
            pidx % 2 === 1 ? (
              <strong key={pidx} className="font-semibold text-zinc-900">{part}</strong>
            ) : (
              part
            )
          )}
        </p>
      );
    });
  };

  return (
    <div className="bg-white/65 backdrop-blur-xl border border-white/40 shadow-[0_12px_40px_rgba(31,38,135,0.04)] rounded-[32px] p-6 md:p-8 hover:scale-[1.01] hover:shadow-[0_16px_48px_rgba(31,38,135,0.06)] transition-all duration-300">
      <div className="border-b border-zinc-200/50 pb-5 mb-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center flex-wrap gap-3">
              <h2 className="text-2xl md:text-3xl font-black text-zinc-900 tracking-tight truncate max-w-[260px] md:max-w-md">
                {subject}
              </h2>
              {examDate && (
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 border border-blue-500/20 shadow-sm">
                  🗓️ Exam: {examDate}
                </span>
              )}
            </div>
          </div>
          
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-2.5 rounded-2xl text-zinc-400 hover:text-red-650 hover:bg-red-500/10 hover:border-red-500/20 border border-transparent transition-all duration-200 cursor-pointer shadow-sm hover:shadow bg-white/70"
              title="Delete study plan"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
        </div>

        {topics && (
          <p className="text-xs md:text-sm text-zinc-500 mt-2.5 flex items-center gap-2">
            <span className="font-bold text-zinc-700">Topics:</span>
            <span className="truncate max-w-[280px] md:max-w-md bg-zinc-100/50 px-2 py-0.5 rounded-lg border border-zinc-200/20">{topics}</span>
          </p>
        )}
      </div>

      <div className="max-h-[500px] overflow-y-auto pr-3 scrollbar-thin scrollbar-thumb-zinc-200/80 scrollbar-track-transparent hover:scrollbar-thumb-zinc-300">
        <div className="space-y-1.5 text-zinc-700">
          {renderPlanContent(planText)}
        </div>
      </div>
    </div>
  );
}
