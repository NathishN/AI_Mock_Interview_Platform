import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  Mic,
  MessageSquare,
  Building2,
  TrendingUp,
  Award,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Code2,
  HelpCircle,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-24 py-8">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-50/80 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-brand-800 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-brand-500" />
          <span>Intelligent Campus Placement Preparation Suite</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
          Master Coding, MCQs & Mock Interviews with{' '}
          <span className="bg-gradient-to-r from-brand-600 via-indigo-600 to-indigo-500 bg-clip-text text-transparent">
            InterviewAce AI
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          The comprehensive interview preparation platform engineered for engineering students and graduates. Master 150 pattern-based DSA questions, 300 technical assessment MCQs, and real-time AI voice mock interviews.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
          <Link
            to="/register"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold shadow-md shadow-brand-500/20 transition-all text-sm active:scale-95"
          >
            Start Free Practice
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/dsa-path"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300/80 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold transition-all text-sm active:scale-95 shadow-xs"
          >
            <Code2 className="w-4 h-4 text-brand-500" />
            150 DSA Pattern Sheet
          </Link>
          <Link
            to="/technical-mcq"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/40 hover:bg-indigo-100/50 dark:hover:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-semibold transition-all text-sm active:scale-95"
          >
            <HelpCircle className="w-4 h-4 text-indigo-500" />
            300 Technical MCQs
          </Link>
        </div>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 border-t border-slate-200/80 dark:border-slate-800">
          <div className="p-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
            <div className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">150</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">DSA Pattern Problems</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
            <div className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">300</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Technical MCQs</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
            <div className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">500+</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Interview Question Bank</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60">
            <div className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">&lt; 1s</div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">AI Feedback Latency</div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Deliberate Practice for Every Interview Stage
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            From technical screening and coding to HR and managerial discussions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Flagship Card 1: 150 DSA */}
          <Link
            to="/dsa-path"
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-900/60 shadow-xs hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <Code2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                15 Core Patterns
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                150 DSA Problem Sheet
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Pattern-based problems with complete Java code, step-by-step algorithms, and a structured 60-day roadmap.
              </p>
            </div>
          </Link>

          {/* Flagship Card 2: 300 MCQs */}
          <Link
            to="/technical-mcq"
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-purple-200/80 dark:border-purple-900/60 shadow-xs hover:border-purple-500 hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                12 Technical Domains
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                300 Technical MCQs
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                High-yield scenario questions in Pseudocode, SQL, MS Office, Networks, OS, Java, Python, and Security.
              </p>
            </div>
          </Link>

          {/* Card 1 */}
          <Link
            to="/interview/new"
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <Mic className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                Real-Time Voice AI
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                AI Mock Interview Room
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Realistic interview conditions with voice/text input and adaptive follow-up questions tailored to your answers.
              </p>
            </div>
          </Link>

          {/* Card 2 */}
          <Link
            to="/hr-studio"
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                Behavioral & STAR
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                HR Answer Studio
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Build personalized, authentic answers for self-intro, strengths, and weaknesses without clichés.
              </p>
            </div>
          </Link>

          {/* Card 3 */}
          <Link
            to="/company-prep"
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Recruiter Blueprints
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                Company-Specific Guides
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Round-by-round hiring breakdowns and coaching tips for TCS, Infosys, Amazon, Zoho, and IBM.
              </p>
            </div>
          </Link>

          {/* Card 4 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 group">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                Objective Evaluation
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Deterministic Scoring
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Marks scored across technical correctness, clarity, completeness, and reasoning on a 100-point rubric.
              </p>
            </div>
          </div>

          {/* Card 5 */}
          <Link
            to="/analytics"
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                Skill Diagnostics
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                Readiness Analytics
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Track skill breakdowns on radar charts, monitor score trends over time, and remediate weak areas.
              </p>
            </div>
          </Link>

          {/* Card 6 */}
          <Link
            to="/library"
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-brand-500 hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
                Exhaustive Knowledge
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                500 Question Library
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Curated questions with model answers, evaluation rubrics, common mistakes, and speed-cheat sheets.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Call to action */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-tr from-brand-900 to-indigo-900 text-white text-center space-y-6 shadow-xl">
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
          Ready to Clear Your Dream Company Interview?
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
          Join thousands of engineering freshers mastering high-pressure interviews through objective, AI-driven coaching.
        </p>
        <div>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-brand-900 hover:bg-slate-100 font-bold text-sm shadow-lg transition-transform hover:scale-105"
          >
            Create Free Account
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
