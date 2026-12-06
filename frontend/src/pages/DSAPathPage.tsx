import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Code2,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  Circle,
  Star,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  FileCode2,
  Building2,
  ArrowRight,
  Copy,
  Check,
  RotateCcw,
  Layers,
  Zap,
  Mic,
  Award,
  BookMarked,
  X,
} from 'lucide-react';
import {
  DSA_QUESTIONS,
  DSA_PATTERNS,
  DSA_CHEAT_SHEET,
  DSA_60_DAYS_STRATEGY,
  DSA_DAILY_SCHEDULE,
  DSA_SOLVING_RULES,
  DSA_JAVA_CONCEPTS,
  TOP_25_DSA_IDS,
  DSAQuestion,
  DSAPatternMeta,
} from '../data/dsaQuestions';

const DIFFICULTY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Easy: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    text: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  Medium: {
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-800',
  },
  Hard: {
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    text: 'text-rose-700 dark:text-rose-400',
    border: 'border-rose-200 dark:border-rose-800',
  },
};

const TIER_LABELS: Record<number, { label: string; desc: string; color: string }> = {
  1: { label: 'Tier 1', desc: 'Must Master (1–60)', color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 dark:text-indigo-400' },
  2: { label: 'Tier 2', desc: 'Strong Understanding (61–120)', color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/50 dark:text-purple-400' },
  3: { label: 'Tier 3', desc: 'Advanced (121–150)', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/50 dark:text-amber-400' },
};

type ActiveTab = 'sheet' | 'top25' | 'cheatsheet' | 'strategy' | 'javaguide';

export const DSAPathPage: React.FC = () => {
  const navigate = useNavigate();

  // Navigation tabs
  const [activeTab, setActiveTab] = useState<ActiveTab>('sheet');

  // Persistence: Solved and Bookmarked questions
  const [solvedIds, setSolvedIds] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem('dsa_150_solved');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem('dsa_150_bookmarks');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPattern, setSelectedPattern] = useState<number | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedTier, setSelectedTier] = useState<number | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'solved' | 'unsolved' | 'bookmarked'>('all');
  const [quickFilter, setQuickFilter] = useState<'all' | 'top25' | 'tier1' | 'tier2' | 'tier3'>('all');

  // Accordion open/collapse for patterns
  const [collapsedPatterns, setCollapsedPatterns] = useState<Record<number, boolean>>({});

  // Active modal question for full-fledged view
  const [modalQuestion, setModalQuestion] = useState<DSAQuestion | null>(null);
  const [modalTab, setModalTab] = useState<'solution' | 'comparison' | 'signals'>('solution');
  const [codeCopied, setCodeCopied] = useState(false);

  // Sync to local storage
  const toggleSolved = (id: number) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem('dsa_150_solved', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem('dsa_150_bookmarks', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const togglePatternCollapse = (patternId: number) => {
    setCollapsedPatterns((prev) => ({
      ...prev,
      [patternId]: !prev[patternId],
    }));
  };

  const expandAll = () => setCollapsedPatterns({});
  const collapseAll = () => {
    const all: Record<number, boolean> = {};
    DSA_PATTERNS.forEach((p) => {
      all[p.id] = true;
    });
    setCollapsedPatterns(all);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  // Filtered questions
  const filteredQuestions = useMemo(() => {
    return DSA_QUESTIONS.filter((q) => {
      // Search term
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = q.title.toLowerCase().includes(query);
        const matchesDesc = q.description.toLowerCase().includes(query);
        const matchesPattern = q.patternName.toLowerCase().includes(query);
        const matchesClue = q.clue.toLowerCase().includes(query);
        const matchesCompany = q.companies.some((c) => c.toLowerCase().includes(query));
        if (!matchesTitle && !matchesDesc && !matchesPattern && !matchesClue && !matchesCompany) {
          return false;
        }
      }

      // Pattern
      if (selectedPattern !== 'all' && q.patternId !== selectedPattern) {
        return false;
      }

      // Difficulty
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) {
        return false;
      }

      // Tier
      if (selectedTier !== 'all' && q.tier !== selectedTier) {
        return false;
      }

      // Status
      if (selectedStatus === 'solved' && !solvedIds.has(q.id)) return false;
      if (selectedStatus === 'unsolved' && solvedIds.has(q.id)) return false;
      if (selectedStatus === 'bookmarked' && !bookmarkedIds.has(q.id)) return false;

      // Quick filter
      if (quickFilter === 'top25' && !q.isTop25) return false;
      if (quickFilter === 'tier1' && q.tier !== 1) return false;
      if (quickFilter === 'tier2' && q.tier !== 2) return false;
      if (quickFilter === 'tier3' && q.tier !== 3) return false;

      return true;
    });
  }, [
    searchQuery,
    selectedPattern,
    selectedDifficulty,
    selectedTier,
    selectedStatus,
    quickFilter,
    solvedIds,
    bookmarkedIds,
  ]);

  // Group filtered questions by pattern
  const groupedByPattern = useMemo(() => {
    const groups: Record<number, DSAQuestion[]> = {};
    DSA_PATTERNS.forEach((p) => {
      groups[p.id] = [];
    });
    filteredQuestions.forEach((q) => {
      if (groups[q.patternId]) {
        groups[q.patternId].push(q);
      }
    });
    return groups;
  }, [filteredQuestions]);

  // Statistics calculation
  const totalSolved = solvedIds.size;
  const progressPercent = Math.round((totalSolved / 150) * 100);

  const easySolved = DSA_QUESTIONS.filter((q) => q.difficulty === 'Easy' && solvedIds.has(q.id)).length;
  const easyTotal = DSA_QUESTIONS.filter((q) => q.difficulty === 'Easy').length;

  const medSolved = DSA_QUESTIONS.filter((q) => q.difficulty === 'Medium' && solvedIds.has(q.id)).length;
  const medTotal = DSA_QUESTIONS.filter((q) => q.difficulty === 'Medium').length;

  const hardSolved = DSA_QUESTIONS.filter((q) => q.difficulty === 'Hard' && solvedIds.has(q.id)).length;
  const hardTotal = DSA_QUESTIONS.filter((q) => q.difficulty === 'Hard').length;

  const top25Solved = DSA_QUESTIONS.filter((q) => q.isTop25 && solvedIds.has(q.id)).length;
  const tier1Solved = DSA_QUESTIONS.filter((q) => q.tier === 1 && solvedIds.has(q.id)).length;
  const tier2Solved = DSA_QUESTIONS.filter((q) => q.tier === 2 && solvedIds.has(q.id)).length;
  const tier3Solved = DSA_QUESTIONS.filter((q) => q.tier === 3 && solvedIds.has(q.id)).length;

  return (
    <div className="space-y-6 py-2">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/40 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/20 text-brand-300 border border-brand-500/30">
              <Code2 className="w-3.5 h-3.5 text-brand-400" />
              Ultimate 150 DSA Interview Preparation Sheet
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Award className="w-3 h-3 text-amber-400" />
              15 Essential Patterns
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <Zap className="w-3 h-3 text-emerald-400" />
              Java Optimized
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Master the Top 150 Pattern-Based DSA Questions
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Structured as a systematic 60-day roadmap targeting both product leaders and premier tech companies.
            </p>
          </div>

          {/* Companies Tested Bar */}
          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <span className="font-semibold text-slate-300 flex items-center gap-1 mr-1">
              <Building2 className="w-3.5 h-3.5 text-indigo-400" /> Target Recruiters:
            </span>
            {[
              'Amazon',
              'Microsoft',
              'Google',
              'Zoho',
              'Freshworks',
              'Payoda',
              'Accenture',
              'TCS',
              'Infosys',
              'Wipro',
              'Cognizant',
              'IBM',
              'Capgemini',
              'Deloitte',
              'Startups',
            ].map((company) => (
              <span
                key={company}
                className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] text-slate-300"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Progress & Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Total Progress */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Overall Progress</span>
            <span className="text-xs font-bold text-brand-600 dark:text-brand-400">{progressPercent}%</span>
          </div>
          <div className="my-2">
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {totalSolved} <span className="text-xs font-normal text-slate-400">/ 150 Solved</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
              <div
                className="bg-brand-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
          <div className="text-[11px] text-slate-400">
            {150 - totalSolved} problems remaining
          </div>
        </div>

        {/* Difficulty Breakdown */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">By Difficulty</span>
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">Easy 🟢</span>
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {easySolved} / {easyTotal}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-amber-600 dark:text-amber-400 font-medium">Medium 🟡</span>
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {medSolved} / {medTotal}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-rose-600 dark:text-rose-400 font-medium">Hard 🔴</span>
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {hardSolved} / {hardTotal}
              </span>
            </div>
          </div>
        </div>

        {/* Top 25 Must-Master */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              Top 25 Must-Master
            </span>
            <span className="text-xs font-bold text-slate-500">{Math.round((top25Solved / 25) * 100)}%</span>
          </div>
          <div className="my-1.5">
            <div className="text-xl font-extrabold text-slate-900 dark:text-white">
              {top25Solved} <span className="text-xs font-normal text-slate-400">/ 25</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Top priority for fresher campus & off-campus tests.
            </p>
          </div>
          <button
            onClick={() => {
              setActiveTab('top25');
              setQuickFilter('top25');
            }}
            className="text-[11px] font-semibold text-brand-600 dark:text-brand-400 hover:underline text-left flex items-center gap-1"
          >
            View Top 25 list <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Priority Tiers */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">Priority Tiers</span>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-indigo-600 dark:text-indigo-400 font-medium">Tier 1 (1–60)</span>
              <span className="font-bold">{tier1Solved} / 60</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-purple-600 dark:text-purple-400 font-medium">Tier 2 (61–120)</span>
              <span className="font-bold">{tier2Solved} / 60</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-amber-600 dark:text-amber-400 font-medium">Tier 3 (121–150)</span>
              <span className="font-bold">{tier3Solved} / 30</span>
            </div>
          </div>
        </div>

        {/* 60-Day Quick Action */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50 to-brand-50 dark:from-indigo-950/40 dark:to-brand-950/40 border border-indigo-200/60 dark:border-indigo-900/40 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> 60-Day Prep Plan
            </span>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-snug">
              2–3 hours daily schedule for thorough pattern retention.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('strategy')}
            className="mt-2 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            Explore 60-Day Plan <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <div className="w-full overflow-x-auto no-scrollbar">
        <div
          role="tablist"
          aria-label="DSA Preparation Views"
          className="bg-slate-100 dark:bg-slate-900/90 p-1.5 rounded-2xl inline-flex min-w-max gap-1 border border-slate-200/80 dark:border-slate-800"
        >
          {[
            { id: 'sheet', label: '150 Questions Sheet', icon: BookOpen },
            { id: 'top25', label: '⭐ Top 25 Must-Master', icon: Star },
            { id: 'cheatsheet', label: 'Pattern Signals', icon: Compass },
            { id: 'strategy', label: '60-Day Strategy', icon: Calendar },
            { id: 'javaguide', label: 'Java DSA & 7-Step', icon: FileCode2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveTab(tab.id as ActiveTab);
                  if (tab.id === 'top25') setQuickFilter('top25');
                  else if (tab.id === 'sheet' && quickFilter === 'top25') setQuickFilter('all');
                }}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 150 QUESTIONS SHEET (and TOP 25 view) */}
      {(activeTab === 'sheet' || activeTab === 'top25') && (
        <div className="space-y-4">
          {/* Search and Filters Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  aria-label="Search DSA questions"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 150 problems by name, company, pattern or clue..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {/* Pattern Dropdown */}
                <select
                  aria-label="Filter by DSA pattern"
                  value={selectedPattern}
                  onChange={(e) => setSelectedPattern(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500 truncate"
                >
                  <option value="all">All 15 Patterns</option>
                  {DSA_PATTERNS.map((p) => (
                    <option key={p.id} value={p.id}>
                      P{p.id}: {p.name} ({p.range})
                    </option>
                  ))}
                </select>

                {/* Difficulty Dropdown */}
                <select
                  aria-label="Filter by difficulty"
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option value="all">All Difficulties</option>
                  <option value="Easy">Easy 🟢</option>
                  <option value="Medium">Medium 🟡</option>
                  <option value="Hard">Hard 🔴</option>
                </select>

                {/* Priority Tier Dropdown */}
                <select
                  aria-label="Filter by priority tier"
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500 truncate"
                >
                  <option value="all">All Tiers</option>
                  <option value="1">Tier 1: Must Master</option>
                  <option value="2">Tier 2: Strong Core</option>
                  <option value="3">Tier 3: Advanced</option>
                </select>

                {/* Status Dropdown */}
                <select
                  aria-label="Filter by completion status"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as any)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option value="all">All Status</option>
                  <option value="solved">Solved Only</option>
                  <option value="unsolved">Unsolved Only</option>
                  <option value="bookmarked">Bookmarked ⭐</option>
                </select>
              </div>
            </div>

            {/* Quick Pills & Expand/Collapse Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-slate-400 mr-1 flex items-center gap-1">
                  <Filter className="w-3 h-3" /> Quick Filter:
                </span>
                {[
                  { id: 'all', label: 'All 150 Qs' },
                  { id: 'top25', label: '⭐ Top 25 Must-Master' },
                  { id: 'tier1', label: 'Tier 1 (1–60)' },
                  { id: 'tier2', label: 'Tier 2 (61–120)' },
                  { id: 'tier3', label: 'Tier 3 (121–150)' },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => setQuickFilter(pill.id as any)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                      quickFilter === pill.id
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span>Showing {filteredQuestions.length} of 150 questions</span>
                <span className="text-slate-300 dark:text-slate-700">|</span>
                <button
                  onClick={expandAll}
                  className="hover:text-brand-600 dark:hover:text-brand-400 underline font-medium"
                >
                  Expand all
                </button>
                <button
                  onClick={collapseAll}
                  className="hover:text-brand-600 dark:hover:text-brand-400 underline font-medium"
                >
                  Collapse all
                </button>
              </div>
            </div>
          </div>

          {/* Pattern Sections Accordions */}
          <div className="space-y-4">
            {DSA_PATTERNS.map((pattern) => {
              const questionsInPattern = groupedByPattern[pattern.id] || [];
              if (questionsInPattern.length === 0 && selectedPattern !== 'all') {
                return null;
              }
              if (questionsInPattern.length === 0 && (searchQuery || selectedDifficulty !== 'all' || selectedStatus !== 'all' || quickFilter !== 'all')) {
                return null;
              }

              const isCollapsed = collapsedPatterns[pattern.id] || false;
              const solvedCountInPattern = questionsInPattern.filter((q) => solvedIds.has(q.id)).length;
              const patternSolvedAll = DSA_QUESTIONS.filter((q) => q.patternId === pattern.id && solvedIds.has(q.id)).length;

              return (
                <div
                  key={pattern.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm transition-all"
                >
                  {/* Pattern Header */}
                  <div
                    onClick={() => togglePatternCollapse(pattern.id)}
                    className="p-4 bg-slate-50/80 dark:bg-slate-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-slate-800 transition-colors select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-bold text-xs">
                          Pattern {pattern.id}
                        </span>
                        <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                          {pattern.name} ({pattern.range})
                        </h2>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            pattern.importance === 'Very High'
                              ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                              : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {pattern.importance}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {pattern.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs">
                      {/* Solved Progress in this Pattern */}
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-emerald-500 h-full rounded-full transition-all"
                            style={{ width: `${(patternSolvedAll / 10) * 100}%` }}
                          />
                        </div>
                        <span className="font-bold text-slate-700 dark:text-slate-300 min-w-10">
                          {patternSolvedAll}/10
                        </span>
                      </div>

                      {/* Expand / Collapse Icon */}
                      <button className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white">
                        {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Pattern Questions Table / List */}
                  {!isCollapsed && (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {/* Sub-header with master concepts */}
                      <div className="px-4 py-2 bg-indigo-50/40 dark:bg-indigo-950/20 text-[11px] text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-2 border-b border-indigo-100 dark:border-indigo-900/30">
                        <span className="font-semibold text-indigo-700 dark:text-indigo-400">
                          Patterns to master:
                        </span>
                        {pattern.patternsToMaster.map((pm, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-indigo-100 dark:border-indigo-900 text-slate-700 dark:text-slate-300"
                          >
                            {pm}
                          </span>
                        ))}
                      </div>

                      {questionsInPattern.map((q) => {
                        const isSolved = solvedIds.has(q.id);
                        const isBookmarked = bookmarkedIds.has(q.id);
                        const diffStyle = DIFFICULTY_COLORS[q.difficulty];
                        const tierInfo = TIER_LABELS[q.tier];

                        return (
                          <div
                            key={q.id}
                            className={`p-3.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors ${
                              isSolved ? 'bg-slate-50/40 dark:bg-slate-900/40 opacity-90' : ''
                            }`}
                          >
                            {/* Left: Checkbox + Star + Number + Title */}
                            <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
                              {/* Solved Checkbox */}
                              <button
                                onClick={() => toggleSolved(q.id)}
                                title={isSolved ? 'Mark as Unsolved' : 'Mark as Solved'}
                                className="mt-0.5 sm:mt-0 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                              >
                                {isSolved ? (
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 fill-emerald-50 dark:fill-emerald-950" />
                                ) : (
                                  <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                                )}
                              </button>

                              {/* Bookmark Star */}
                              <button
                                onClick={() => toggleBookmark(q.id)}
                                title={isBookmarked ? 'Remove Bookmark' : 'Bookmark for Revision'}
                                className="mt-0.5 sm:mt-0 text-slate-300 hover:text-amber-500 dark:text-slate-600 transition-colors"
                              >
                                <Star
                                  className={`w-4 h-4 ${
                                    isBookmarked
                                      ? 'fill-amber-400 text-amber-500'
                                      : 'hover:fill-amber-400 hover:text-amber-500'
                                  }`}
                                />
                              </button>

                              {/* Question Number */}
                              <span className="font-mono text-xs font-bold text-slate-400 w-8">
                                #{q.id}
                              </span>

                              {/* Title & Badges */}
                              <div className="space-y-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <button
                                    onClick={() => setModalQuestion(q)}
                                    className={`text-xs sm:text-sm font-bold text-left hover:text-brand-600 dark:hover:text-brand-400 hover:underline transition-colors ${
                                      isSolved
                                        ? 'line-through text-slate-500 dark:text-slate-400'
                                        : 'text-slate-900 dark:text-white'
                                    }`}
                                  >
                                    {q.title}
                                  </button>

                                  {/* Top 25 Badge */}
                                  {q.isTop25 && (
                                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                                      <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" />
                                      Top 25 Must-Master
                                    </span>
                                  )}

                                  {/* Difficulty Badge */}
                                  <span
                                    className={`px-2 py-0.5 rounded text-[10px] font-bold border ${diffStyle.bg} ${diffStyle.text} ${diffStyle.border}`}
                                  >
                                    {q.difficulty}
                                  </span>

                                  {/* Tier Badge */}
                                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${tierInfo.color}`}>
                                    {tierInfo.label}
                                  </span>
                                </div>

                                {/* Clue Teaser & Company Tags */}
                                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                                  <span className="text-slate-400 italic">Signal: {q.clue}</span>
                                  <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
                                  <span className="hidden sm:inline font-mono text-[10px] text-slate-400">
                                    Time: {q.timeComplexity} | Space: {q.spaceComplexity}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Right Action Buttons */}
                            <div className="flex items-center gap-2 self-end sm:self-center">
                              {/* Open Detail Modal */}
                              <button
                                onClick={() => {
                                  setModalQuestion(q);
                                  setModalTab('solution');
                                }}
                                className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold transition-colors flex items-center gap-1"
                              >
                                <Code2 className="w-3.5 h-3.5" />
                                Java Solution
                              </button>

                              {/* Online Practice Link */}
                              <a
                                href={`https://leetcode.com/problem-list/top-interview-questions/?search=${q.slug}`}
                                target="_blank"
                                rel="noreferrer"
                                title="Practice Online"
                                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>

                              {/* Mock Interview Launch */}
                              <Link
                                to={`/interview/new?topic=${encodeURIComponent(q.title)}&category=Coding`}
                                title="Practice with AI Interviewer"
                                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                              >
                                <Mic className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: PATTERN SIGNALS CHEAT SHEET */}
      {activeTab === 'cheatsheet' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              Part 3: Pattern Recognition Cheat Sheet
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              One of the biggest differences between an average DSA candidate and a strong candidate is recognizing which algorithm to apply. Master these signals during your interviews:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {DSA_CHEAT_SHEET.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between gap-3 hover:border-brand-300 dark:hover:border-brand-700 transition-colors"
              >
                <div className="space-y-0.5">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Problem Statement Clue
                  </span>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    "{item.clue}"
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Pattern to Consider
                  </span>
                  <span className="inline-block mt-0.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900">
                    {item.pattern}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-800 dark:text-amber-300 space-y-1">
            <span className="font-bold flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-500" /> Interview Golden Note:
            </span>
            <p>
              These are clues, not absolute rules. Real-world coding interview problems may combine multiple patterns (e.g. Binary Search on Answer + Sliding Window, or Prefix Sum + HashMap). Always test edge conditions before implementing.
            </p>
          </div>
        </div>
      )}

      {/* TAB 4: 60-DAY STRATEGY */}
      {activeTab === 'strategy' && (
        <div className="space-y-6">
          {/* Daily Schedule Breakdown */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                Daily 2–3 Hours Execution Schedule
              </h2>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                Total ~2.5 Hours / Day
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Consistency beats cramming. Follow this structured daily breakdown to master 2–3 problems each day with long-term retention.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
              {DSA_DAILY_SCHEDULE.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex flex-col justify-between space-y-2"
                >
                  <div>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      Step {idx + 1}
                    </span>
                    <h3 className="font-bold text-slate-900 dark:text-white text-xs mt-0.5">
                      {item.activity}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700 text-xs font-extrabold text-brand-600 dark:text-brand-400">
                    ⏱ {item.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 60-Day Roadmap Timeline */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              60-Day Pattern-Based Curriculum (15 Phases)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DSA_60_DAYS_STRATEGY.map((block) => {
                const pattern = DSA_PATTERNS.find((p) => p.id === block.patternId);
                const solvedInBlock = DSA_QUESTIONS.filter(
                  (q) => q.patternId === block.patternId && solvedIds.has(q.id)
                ).length;

                return (
                  <div
                    key={block.days}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2 hover:border-brand-400 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                        {block.days}
                      </span>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {solvedInBlock} / {block.count} Solved
                      </span>
                    </div>

                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      Pattern {block.patternId}: {block.topic}
                    </h3>

                    <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-brand-500 h-full rounded-full transition-all"
                        style={{ width: `${(solvedInBlock / block.count) * 100}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[11px]">
                      <span className="text-slate-400 font-medium">
                        Importance: {pattern?.importance}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedPattern(block.patternId);
                          setActiveTab('sheet');
                        }}
                        className="text-brand-600 dark:text-brand-400 hover:underline font-semibold"
                      >
                        Practice 10 Qs →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: JAVA DSA MASTERY & 7-STEP RULES */}
      {activeTab === 'javaguide' && (
        <div className="space-y-6">
          {/* Part 5: Rules for Solving Every Problem */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              Part 5: 7-Step Rules for Solving Every DSA Problem
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Avoid simply watching video solutions and copying code. Use this standardized 7-step evaluation rubric during your practice:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {DSA_SOLVING_RULES.map((rule) => (
                <div
                  key={rule.step}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-brand-600 text-white font-bold text-xs flex items-center justify-center">
                      {rule.step}
                    </span>
                    <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {rule.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 pl-8">
                    {rule.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Part 6: Java Concepts & Syntax Reference */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileCode2 className="w-5 h-5 text-brand-600 dark:text-brand-400" />
              Part 6: Core Java DSA Concepts & Syntax Mastery
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Since Java is your primary interview language, master these fundamental classes, methods, and time complexities:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
              {DSA_JAVA_CONCEPTS.map((c, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 space-y-2 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-indigo-700 dark:text-indigo-400">
                      {c.concept}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {c.usage}
                    </p>
                  </div>
                  <div className="p-2 rounded-lg bg-slate-900 text-emerald-400 font-mono text-[11px] overflow-x-auto">
                    {c.codeSnippet}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Big-O Complexity Hierarchy */}
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-brand-500" />
              Big-O Complexity Scale (Best to Worst)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-xs">
              {[
                { o: 'O(1)', name: 'Constant', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' },
                { o: 'O(log N)', name: 'Logarithmic', color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400' },
                { o: 'O(N)', name: 'Linear', color: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300' },
                { o: 'O(N log N)', name: 'Linearithmic', color: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300' },
                { o: 'O(N²)', name: 'Quadratic', color: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' },
                { o: 'O(2^N)', name: 'Exponential', color: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' },
                { o: 'O(N!)', name: 'Factorial', color: 'bg-rose-200 text-rose-900 dark:bg-rose-900 dark:text-rose-200' },
              ].map((item, idx) => (
                <div key={idx} className={`p-2.5 rounded-xl ${item.color} font-mono font-bold flex flex-col`}>
                  <span>{item.o}</span>
                  <span className="font-sans font-normal text-[10px] mt-0.5 opacity-80">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FULL-FLEDGED QUESTION DETAIL MODAL */}
      {modalQuestion && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dsa-modal-title"
          onClick={() => setModalQuestion(null)}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92dvh] sm:max-h-[90vh] bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3 bg-slate-50/50 dark:bg-slate-800/40">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded font-mono font-bold text-xs bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                    #{modalQuestion.id}
                  </span>
                  <span className="px-2 py-0.5 rounded text-xs font-semibold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 truncate">
                    P{modalQuestion.patternId}: {modalQuestion.patternName}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-bold border ${DIFFICULTY_COLORS[modalQuestion.difficulty].bg} ${DIFFICULTY_COLORS[modalQuestion.difficulty].text} ${DIFFICULTY_COLORS[modalQuestion.difficulty].border}`}
                  >
                    {modalQuestion.difficulty}
                  </span>
                  {modalQuestion.isTop25 && (
                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800 flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> Top 25
                    </span>
                  )}
                </div>

                <h2 id="dsa-modal-title" className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                  {modalQuestion.title}
                </h2>
              </div>

              <button
                onClick={() => setModalQuestion(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs Bar */}
            <div className="px-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 flex gap-4 text-xs font-semibold overflow-x-auto no-scrollbar shrink-0">
              <button
                onClick={() => setModalTab('solution')}
                className={`py-3 border-b-2 whitespace-nowrap transition-colors ${
                  modalTab === 'solution'
                    ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Java Solution
              </button>
              <button
                onClick={() => setModalTab('comparison')}
                className={`py-3 border-b-2 whitespace-nowrap transition-colors ${
                  modalTab === 'comparison'
                    ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Brute Force vs Optimal
              </button>
              <button
                onClick={() => setModalTab('signals')}
                className={`py-3 border-b-2 whitespace-nowrap transition-colors ${
                  modalTab === 'signals'
                    ? 'border-brand-600 text-brand-600 dark:border-brand-400 dark:text-brand-400'
                    : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Signals & Variations
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm">
              {/* TAB 1: SOLUTION */}
              {modalTab === 'solution' && (
                <div className="space-y-4">
                  {/* Problem Description */}
                  <div className="space-y-2">
                    <span className="font-bold text-xs uppercase tracking-wider text-slate-400">
                      Problem Statement
                    </span>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                      {modalQuestion.description}
                    </p>
                  </div>

                  {/* Input / Output Example */}
                  <div className="space-y-1">
                    <span className="font-bold text-xs uppercase tracking-wider text-slate-400">
                      Example Test Case
                    </span>
                    <pre className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 font-mono text-xs text-slate-900 dark:text-emerald-400 whitespace-pre-wrap">
                      {modalQuestion.inputOutput}
                    </pre>
                  </div>

                  {/* Java Code Block */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <FileCode2 className="w-4 h-4 text-indigo-500" />
                        Idiomatic Java Solution ({modalQuestion.timeComplexity} Time, {modalQuestion.spaceComplexity} Space)
                      </span>
                      <button
                        onClick={() => copyCode(modalQuestion.javaCode)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors flex items-center gap-1.5"
                      >
                        {codeCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy Java Code
                          </>
                        )}
                      </button>
                    </div>

                    <div className="relative rounded-2xl bg-slate-950 p-4 border border-slate-800 overflow-x-auto text-slate-200 font-mono text-xs sm:text-sm leading-relaxed">
                      <pre>{modalQuestion.javaCode}</pre>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: BRUTE FORCE VS OPTIMIZED */}
              {modalTab === 'comparison' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Brute Force Card */}
                    <div className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/60 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs uppercase tracking-wider text-rose-700 dark:text-rose-400">
                          Brute-Force Approach
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300">
                          {modalQuestion.bruteForce.timeComplexity}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {modalQuestion.bruteForce.approach}
                      </p>
                      <div className="pt-2 text-[11px] text-slate-500 font-mono">
                        Space Complexity: {modalQuestion.bruteForce.spaceComplexity}
                      </div>
                    </div>

                    {/* Optimized Approach Card */}
                    <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          Optimal Pattern: {modalQuestion.optimized.pattern}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                          {modalQuestion.optimized.timeComplexity}
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {modalQuestion.optimized.approach}
                      </p>
                      <div className="pt-2 text-[11px] text-slate-500 font-mono">
                        Space Complexity: {modalQuestion.optimized.spaceComplexity}
                      </div>
                    </div>
                  </div>

                  {/* Dry Run Advice */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Interviewer Evaluation Tip:
                    </span>
                    <p>
                      During technical screenings at product firms (Amazon, Google, Microsoft, Zoho), articulate the brute-force approach first to establish a baseline. Then describe the invariant that allows optimizing to {modalQuestion.timeComplexity} before writing code.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 3: PATTERN SIGNALS & VARIATIONS */}
              {modalTab === 'signals' && (
                <div className="space-y-4">
                  {/* Signal Card */}
                  <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 space-y-2">
                    <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wider">
                      Pattern Recognition Signal
                    </span>
                    <p className="text-base font-extrabold text-slate-900 dark:text-white">
                      "{modalQuestion.clue}"
                    </p>
                  </div>

                  {/* Interview Variations */}
                  <div className="space-y-2">
                    <span className="font-bold text-xs uppercase tracking-wider text-slate-400">
                      Common Interview Variations & Follow-ups
                    </span>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                      {modalQuestion.variations.map((v, idx) => (
                        <li key={idx}>{v}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Target Companies */}
                  <div className="space-y-2">
                    <span className="font-bold text-xs uppercase tracking-wider text-slate-400">
                      Frequently Tested At
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {modalQuestion.companies.map((c) => (
                        <span
                          key={c}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-safe shrink-0">
              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <button
                  onClick={() => toggleSolved(modalQuestion.id)}
                  className={`px-3 py-2 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors ${
                    solvedIds.has(modalQuestion.id)
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  {solvedIds.has(modalQuestion.id) ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> Solved
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4 shrink-0" /> Mark Solved
                    </>
                  )}
                </button>

                <button
                  onClick={() => toggleBookmark(modalQuestion.id)}
                  className={`px-3 py-2 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors ${
                    bookmarkedIds.has(modalQuestion.id)
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  <Star
                    className={`w-4 h-4 shrink-0 ${
                      bookmarkedIds.has(modalQuestion.id) ? 'fill-amber-500 text-amber-500' : ''
                    }`}
                  />
                  {bookmarkedIds.has(modalQuestion.id) ? 'Bookmarked' : 'Bookmark'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <a
                  href={`https://leetcode.com/problem-list/top-interview-questions/?search=${modalQuestion.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-center gap-1.5"
                >
                  Practice <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <Link
                  to={`/interview/new?topic=${encodeURIComponent(modalQuestion.title)}&category=Coding`}
                  onClick={() => setModalQuestion(null)}
                  className="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Mic className="w-3.5 h-3.5 shrink-0" /> Mock AI
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
