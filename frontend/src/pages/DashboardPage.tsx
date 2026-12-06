import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mic,
  MessageSquare,
  BookOpen,
  Building2,
  TrendingUp,
  Award,
  Zap,
  Clock,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Flame,
  CheckCircle2,
  FileText,
  Code2,
  HelpCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { analyticsApi, AnalyticsOverview } from '../api/analytics';
import { interviewsApi, InterviewSessionSummary } from '../api/interviews';
import { profileApi, UserProfile } from '../api/profile';
import { resumesApi, ResumeDetail } from '../api/resumes';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [sessions, setSessions] = useState<InterviewSessionSummary[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [latestResume, setLatestResume] = useState<ResumeDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ov, sess, prof, resm] = await Promise.all([
          analyticsApi.getOverview().catch(() => null),
          interviewsApi.listSessions(5).catch(() => []),
          profileApi.getProfile().catch(() => null),
          resumesApi.getLatest().catch(() => null),
        ]);
        setOverview(ov);
        setSessions(sess);
        setProfile(prof);
        setLatestResume(resm);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-8 py-4">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl border border-slate-800/80 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute left-1/3 bottom-0 w-64 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-md text-brand-200 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-brand-300" />
              <span>Target Role: {profile?.target_role || 'Software Development Engineer'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user?.full_name?.split(' ')[0] || 'Candidate'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Systematic daily practice across pattern-based DSA, application MCQs, and AI mock sessions accelerates placement readiness. Current score is{' '}
              <span className="font-bold text-white bg-white/10 px-2 py-0.5 rounded-md border border-white/15">
                {overview?.readiness_score || 0}%
              </span>
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-col items-stretch sm:items-end gap-2.5 border-t sm:border-t-0 border-white/10 pt-4 sm:pt-0 shrink-0">
            <Link
              to="/interview/new"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-semibold text-xs shadow-sm transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <Mic className="w-4 h-4 text-brand-600" />
              Start Mock Interview
            </Link>
            <Link
              to="/resume-prep"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-xs backdrop-blur-md border border-white/15 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <FileText className="w-3.5 h-3.5 text-amber-300" />
              Upload & Analyze Resume
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-1.5 transition-all hover:border-slate-300 dark:hover:border-slate-700">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Readiness Score</span>
            <TrendingUp className="w-4 h-4 text-brand-500" />
          </div>
          <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {overview?.readiness_score ?? 0}%
          </div>
          <div className="text-[11px] text-brand-600 dark:text-brand-400 font-medium">
            Band: {overview?.performance_band || 'In Progress'}
          </div>
        </div>

        {/* KPI 2 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-1.5 transition-all hover:border-slate-300 dark:hover:border-slate-700">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Average Mark</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {overview?.average_score ? `${overview.average_score}/100` : '--/100'}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Across evaluated turns
          </div>
        </div>

        {/* KPI 3 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-1.5 transition-all hover:border-slate-300 dark:hover:border-slate-700">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Questions Practiced</span>
            <BookOpen className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {overview?.total_questions_answered ?? 0}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Out of 500 in Library
          </div>
        </div>

        {/* KPI 4 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-1.5 transition-all hover:border-slate-300 dark:hover:border-slate-700">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Practice Streak</span>
            <Flame className="w-4 h-4 text-rose-500 fill-rose-500" />
          </div>
          <div className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {overview?.current_streak_days ?? 0} Days
          </div>
          <div className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
            Daily target: {profile?.daily_prep_minutes || 30} mins
          </div>
        </div>
      </div>

      {/* Featured Primary Practice Tracks */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            Core Placement Practice Engines
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {/* Featured 1: Ultimate 150 DSA Preparation Sheet */}
          <Link
            to="/dsa-path"
            className="p-6 rounded-3xl bg-gradient-to-br from-indigo-50/90 via-white to-brand-50/50 dark:from-indigo-950/40 dark:via-slate-900 dark:to-brand-950/20 border border-indigo-200/80 dark:border-indigo-800/60 hover:border-brand-500/80 transition-all hover:shadow-md group relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <Code2 className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  150 Questions
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                  ⭐ Pattern-Based
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center justify-between group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                DSA Interview Prep Path
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                15 core interview patterns with complete, production-grade Java solutions, step-by-step algorithms, time/space complexity analysis, and a structured 60-day roadmap.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-indigo-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-brand-600 dark:text-brand-400">
              <span>Arrays, Sliding Window, DP, Graphs & Trees</span>
              <span className="flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Open Roadmap →
              </span>
            </div>
          </Link>

          {/* Featured 2: 300 Technical MCQs */}
          <Link
            to="/technical-mcq"
            className="p-6 rounded-3xl bg-gradient-to-br from-purple-50/90 via-white to-indigo-50/50 dark:from-purple-950/40 dark:via-slate-900 dark:to-indigo-950/20 border border-purple-200/80 dark:border-purple-800/60 hover:border-purple-500/80 transition-all hover:shadow-md group relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                  300 Questions
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  ⚡ 12 Domains
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-1.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center justify-between group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                Technical MCQs & Timed Exam
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Application-based scenario questions and recruitment assessment tracks in Pseudocode, SQL/DBMS, MS Office/Excel, Networks, OS, Java, Python, OOPS, AI, Cloud & Security.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-purple-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-purple-600 dark:text-purple-400">
              <span>Practice Mode & 30-Min Timed Exam</span>
              <span className="flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Start Test →
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* Secondary Interview Tools Grid */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Interview Studio & Knowledge Tools
        </h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {/* Card 1: Resume Defense */}
          <Link
            to="/resume-prep"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/60 transition-all hover:shadow-md hover:-translate-y-0.5 group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
                Resume Defense
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                {latestResume
                  ? `${latestResume.filename} (ATS: ${latestResume.analysis?.ats_score || '--'}/100)`
                  : 'ATS score & personalized project cross-examination.'}
              </p>
            </div>
          </Link>

          {/* Card 2: Mock Interview */}
          <Link
            to="/interview/new"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-500/60 transition-all hover:shadow-md hover:-translate-y-0.5 group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <Mic className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
                Mock Room
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                AI live voice interview with adaptive follow-ups & rubric marks.
              </p>
            </div>
          </Link>

          {/* Card 3: HR Studio */}
          <Link
            to="/hr-studio"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-indigo-500/60 transition-all hover:shadow-md hover:-translate-y-0.5 group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
                HR Answer Studio
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                Draft and critique self-intro & weaknesses without clichés.
              </p>
            </div>
          </Link>

          {/* Card 4: Company Prep */}
          <Link
            to="/company-prep"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-amber-500/60 transition-all hover:shadow-md hover:-translate-y-0.5 group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
                Company Guides
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                Hiring patterns for TCS, Infosys, Wipro, Amazon, Zoho, and IBM.
              </p>
            </div>
          </Link>

          {/* Card 5: Library */}
          <Link
            to="/library"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-rose-500/60 transition-all hover:shadow-md hover:-translate-y-0.5 group space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-between">
                500-Q Library
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                Reference answers, model evaluation criteria & cheat sheets.
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Sessions & Weak Areas Section */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Sessions (2 columns) */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-500" />
              Recent Mock Interviews
            </h2>
            <Link to="/analytics" className="text-xs font-semibold text-brand-600 hover:underline">
              View History
            </Link>
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500 dark:text-slate-400 space-y-3">
              <p>No mock interview sessions completed yet.</p>
              <Link
                to="/interview/new"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs"
              >
                Launch Your First Session
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {sessions.map((sess) => (
                <div key={sess.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {sess.config?.target_role || 'General Interview'} • {sess.config?.mode || 'Mixed'}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Preset: {sess.config?.preset || 'Custom'} • {new Date(sess.created_at).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        sess.status === 'completed'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {sess.status === 'completed'
                        ? sess.final_score != null
                          ? `${sess.final_score}/100`
                          : 'Completed'
                        : 'In Progress'}
                    </span>
                    <Link
                      to={
                        sess.status === 'completed'
                          ? `/interview/${sess.id}/results`
                          : `/interview/${sess.id}`
                      }
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Target Focus & Weak Areas Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            Target Focus Areas
          </h2>

          <div className="space-y-3">
            {(profile?.weakness_areas || [
              'HR & Self-Introduction',
              'Explaining Resume Projects',
            ]).map((area, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-xs flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{area}</span>
                </div>
                <Link
                  to="/library"
                  className="text-[11px] font-semibold text-brand-600 hover:underline"
                >
                  Practice
                </Link>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              to="/roadmap"
              className="w-full py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              View 4-Week Prep Roadmap
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
