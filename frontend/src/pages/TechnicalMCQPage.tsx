import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Star,
  Search,
  Filter,
  RotateCcw,
  Clock,
  Sparkles,
  Award,
  Layers,
  Cpu,
  Terminal,
  Coffee,
  Brain,
  BarChart3,
  Cloud,
  ShieldAlert,
  Network,
  ChevronRight,
  BookOpen,
  Mic,
  ArrowRight,
  Check,
  AlertTriangle,
  Database,
  FileCode2,
  Sheet,
} from 'lucide-react';
import {
  TECHNICAL_MCQS,
  MCQ_TOPICS_META,
  TechnicalMCQ,
  MCQTopic,
} from '../data/technicalMCQData';

const TOPIC_ICONS: Record<string, React.ElementType> = {
  'Computer Networks': Network,
  'Operating Systems': Cpu,
  'Java': Coffee,
  'Python': Terminal,
  'OOPS': Layers,
  'Artificial Intelligence': Brain,
  'Machine Learning': BarChart3,
  'Cloud Computing': Cloud,
  'Cyber Security': ShieldAlert,
  'Pseudocode': FileCode2,
  'SQL & DBMS': Database,
  'MS Office & Excel': Sheet,
};

const DIFFICULTY_BADGES: Record<string, { bg: string; text: string; border: string }> = {
  Beginner: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    text: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  Intermediate: {
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-800',
  },
  Advanced: {
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    text: 'text-rose-700 dark:text-rose-400',
    border: 'border-rose-200 dark:border-rose-800',
  },
};

type ViewMode = 'practice' | 'exam';

export const TechnicalMCQPage: React.FC = () => {
  // Mode: Practice (instant feedback) vs Exam (timed test with review)
  const [mode, setMode] = useState<ViewMode>('practice');

  // Persistence: User selected answers & bookmarks
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>(() => {
    try {
      const saved = localStorage.getItem('technical_mcq_answers');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem('technical_mcq_bookmarks');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  // Filter states
  const [activeTopic, setActiveTopic] = useState<MCQTopic | 'all'>('all');
  const [activeDifficulty, setActiveDifficulty] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unattempted' | 'correct' | 'incorrect' | 'bookmarked'>('all');

  // Exam mode states
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examTimeRemaining, setExamTimeRemaining] = useState(1800); // 30 minutes in seconds
  const [examActive, setExamActive] = useState(false);

  // Sync to local storage
  const handleSelectOption = (questionId: number, optionId: string) => {
    if (mode === 'exam' && examSubmitted) return;
    const updated = { ...selectedAnswers, [questionId]: optionId };
    setSelectedAnswers(updated);
    localStorage.setItem('technical_mcq_answers', JSON.stringify(updated));
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem('technical_mcq_bookmarks', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const resetAllProgress = () => {
    if (window.confirm('Are you sure you want to reset all your MCQ practice answers?')) {
      setSelectedAnswers({});
      localStorage.removeItem('technical_mcq_answers');
    }
  };

  // Exam Timer
  useEffect(() => {
    let timer: any = null;
    if (mode === 'exam' && examActive && !examSubmitted && examTimeRemaining > 0) {
      timer = setInterval(() => {
        setExamTimeRemaining((prev) => {
          if (prev <= 1) {
            setExamSubmitted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [mode, examActive, examSubmitted, examTimeRemaining]);

  const startExam = () => {
    setExamActive(true);
    setExamSubmitted(false);
    setExamTimeRemaining(1800);
  };

  const submitExam = () => {
    setExamSubmitted(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Filtered Questions
  const filteredQuestions = useMemo(() => {
    return TECHNICAL_MCQS.filter((q) => {
      // Topic
      if (activeTopic !== 'all' && q.topic !== activeTopic) {
        return false;
      }

      // Difficulty
      if (activeDifficulty !== 'all' && q.difficulty !== activeDifficulty) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesScenario = q.scenario.toLowerCase().includes(query);
        const matchesQuestion = q.question.toLowerCase().includes(query);
        const matchesSubtopic = q.subtopic.toLowerCase().includes(query);
        const matchesTopic = q.topic.toLowerCase().includes(query);
        const matchesCompanies = q.companies.some((c) => c.toLowerCase().includes(query));
        const matchesTags = q.tags.some((t) => t.toLowerCase().includes(query));
        if (!matchesScenario && !matchesQuestion && !matchesSubtopic && !matchesTopic && !matchesCompanies && !matchesTags) {
          return false;
        }
      }

      // Status
      const userAns = selectedAnswers[q.id];
      if (statusFilter === 'unattempted' && userAns !== undefined) return false;
      if (statusFilter === 'correct' && userAns !== q.correctOption) return false;
      if (statusFilter === 'incorrect' && (userAns === undefined || userAns === q.correctOption)) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedIds.has(q.id)) return false;

      return true;
    });
  }, [activeTopic, activeDifficulty, searchQuery, statusFilter, selectedAnswers, bookmarkedIds]);

  // Overall Statistics
  const totalQuestions = TECHNICAL_MCQS.length;
  const attemptedCount = Object.keys(selectedAnswers).length;
  const correctCount = TECHNICAL_MCQS.filter((q) => selectedAnswers[q.id] === q.correctOption).length;
  const incorrectCount = attemptedCount - correctCount;
  const accuracyPercent = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  return (
    <div className="space-y-6 py-2">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-indigo-900/40 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/20 text-brand-300 border border-brand-500/30">
              <HelpCircle className="w-3.5 h-3.5 text-brand-400" />
              Technical MCQs Arena
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <Sparkles className="w-3 h-3 text-amber-400" />
              12 Core Technical Domains
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <Award className="w-3 h-3 text-emerald-400" />
              Real-World Application Scenarios
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              High-Yield Technical MCQs
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Curated for recruitment assessments (Accenture, TCS, Cognizant, IBM). Practice realistic scenario & application-based questions across Pseudocode, SQL & DBMS, MS Office/Excel, Networks, OS, Java, Python, OOPS, AI, Cloud, and Security.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-800">
            <div className="grid grid-cols-1 sm:flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => setMode('practice')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  mode === 'practice'
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" /> Practice Mode (Instant)
              </button>
              <button
                onClick={() => {
                  setMode('exam');
                  if (!examActive) startExam();
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  mode === 'exam'
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                <Clock className="w-3.5 h-3.5 shrink-0" /> Timed Exam (30 Min)
              </button>
            </div>

            {mode === 'exam' && examActive && !examSubmitted && (
              <div className="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto">
                <div className="px-3 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono font-bold text-xs flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 animate-pulse shrink-0" />
                  {formatTime(examTimeRemaining)}
                </div>
                <button
                  onClick={submitExam}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                >
                  Submit Exam
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Analytics Scoreboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Attempted</span>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white my-1">
            {attemptedCount} <span className="text-xs font-normal text-slate-400">/ {totalQuestions}</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-brand-500 h-full rounded-full transition-all"
              style={{ width: `${(attemptedCount / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Correct Answers</span>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 my-1">
            {correctCount}
          </div>
          <span className="text-[11px] text-slate-400">Accurate solutions</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">Incorrect Attempts</span>
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 my-1">
            {incorrectCount}
          </div>
          <span className="text-[11px] text-slate-400">Review detailed explanations</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Overall Accuracy</span>
            <button
              onClick={resetAllProgress}
              title="Reset progress"
              className="text-slate-400 hover:text-rose-500 text-[11px] flex items-center gap-0.5"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
          <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 my-1">
            {accuracyPercent}%
          </div>
          <span className="text-[11px] text-slate-400">Based on {attemptedCount} attempted</span>
        </div>
      </div>

      {/* 12 Topics Quick Pills Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-brand-500" />
            Filter by Domain (12 Core Tracks):
          </span>
          <span className="text-xs text-slate-500">{totalQuestions} Total Questions</span>
        </div>

        <div className="flex sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          <button
            onClick={() => setActiveTopic('all')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
              activeTopic === 'all'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            All Tracks ({totalQuestions})
          </button>

          {MCQ_TOPICS_META.map((t) => {
            const Icon = TOPIC_ICONS[t.name] || HelpCircle;
            const isSelected = activeTopic === t.name;
            const topicTotal = TECHNICAL_MCQS.filter((q) => q.topic === t.name).length;
            const topicSolvedCount = TECHNICAL_MCQS.filter(
              (q) => q.topic === t.name && selectedAnswers[q.id] !== undefined
            ).length;

            return (
              <button
                key={t.id}
                onClick={() => setActiveTopic(t.name)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-all border ${
                  isSelected
                    ? 'bg-brand-50 text-brand-700 border-brand-300 dark:bg-brand-950/60 dark:text-brand-300 dark:border-brand-800 shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80'
                }`}
              >
                <Icon className="w-3.5 h-3.5 opacity-80 shrink-0" />
                <span>{t.name}</span>
                <span className="text-[10px] opacity-60">({topicSolvedCount}/{topicTotal})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Difficulty Filter Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            aria-label="Search Technical MCQs"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions by scenario, keywords (deadlock, GIL, XSS, VLOOKUP)..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
          {/* Difficulty */}
          <select
            aria-label="Filter MCQs by difficulty"
            value={activeDifficulty}
            onChange={(e) => setActiveDifficulty(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="all">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          {/* Status Filter */}
          <select
            aria-label="Filter MCQs by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="all">All Status</option>
            <option value="unattempted">Unattempted</option>
            <option value="correct">Correct Only</option>
            <option value="incorrect">Incorrect Only</option>
            <option value="bookmarked">Bookmarked ⭐</option>
          </select>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              No MCQs match your filter criteria
            </h3>
            <p className="text-xs text-slate-500">
              Try adjusting your search query, difficulty level, or selecting 'All Topics'.
            </p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const TopicIcon = TOPIC_ICONS[q.topic] || HelpCircle;
            const diffStyle = DIFFICULTY_BADGES[q.difficulty];
            const userChoice = selectedAnswers[q.id];
            const hasAnswered = userChoice !== undefined;
            const isCorrect = userChoice === q.correctOption;
            const isBookmarked = bookmarkedIds.has(q.id);

            // In exam mode, don't reveal explanations until submitted
            const showFeedback = mode === 'practice' ? hasAnswered : examSubmitted;

            return (
              <div
                key={q.id}
                className={`p-5 rounded-3xl bg-white dark:bg-slate-900 border transition-all shadow-sm space-y-4 ${
                  showFeedback
                    ? isCorrect
                      ? 'border-emerald-300 dark:border-emerald-900/80 bg-emerald-50/20'
                      : 'border-rose-300 dark:border-rose-900/80 bg-rose-50/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-brand-400/60'
                }`}
              >
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      Q{q.id}
                    </span>
                    <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      <TopicIcon className="w-3.5 h-3.5" />
                      {q.topic}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      • {q.subtopic}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border ${diffStyle.bg} ${diffStyle.text} ${diffStyle.border}`}
                    >
                      {q.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleBookmark(q.id)}
                      title={isBookmarked ? 'Remove Bookmark' : 'Bookmark for revision'}
                      className="p-1 rounded-lg text-slate-400 hover:text-amber-500 transition-colors"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          isBookmarked ? 'fill-amber-400 text-amber-500' : ''
                        }`}
                      />
                    </button>
                    {showFeedback && (
                      <span
                        className={`text-xs font-extrabold flex items-center gap-1 px-2.5 py-0.5 rounded-full ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Incorrect
                          </>
                        )}
                      </span>
                    )}
                  </div>
                </div>

                {/* Scenario Box */}
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed overflow-x-auto">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    {q.topic === 'Pseudocode' ? 'Pseudocode Snippet:' : 'Scenario / Context:'}
                  </div>
                  <p className={`whitespace-pre-line ${q.topic === 'Pseudocode' ? 'font-mono text-xs bg-slate-900 text-emerald-300 p-3 rounded-xl mt-1' : 'font-sans text-xs sm:text-sm'}`}>
                    {q.scenario}
                  </p>
                </div>

                {/* Core Question Statement */}
                <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {q.question}
                </div>

                {/* Options (A, B, C, D) */}
                <div className="grid grid-cols-1 gap-2.5">
                  {q.options.map((opt) => {
                    const isSelected = userChoice === opt.id;
                    const isRightOption = opt.id === q.correctOption;

                    let optionStyle =
                      'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-brand-400 hover:bg-slate-50 dark:hover:bg-slate-800/80';

                    if (showFeedback) {
                      if (isRightOption) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-medium shadow-sm';
                      } else if (isSelected && !isRightOption) {
                        optionStyle =
                          'border-rose-400 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 line-through';
                      } else {
                        optionStyle = 'opacity-60 border-slate-200 dark:border-slate-800';
                      }
                    } else if (isSelected) {
                      optionStyle =
                        'border-brand-600 bg-brand-50/80 dark:bg-brand-950/60 text-brand-900 dark:text-brand-200 font-semibold shadow-sm';
                    }

                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleSelectOption(q.id, opt.id)}
                        disabled={mode === 'exam' && examSubmitted}
                        className={`p-3.5 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-start gap-3 ${optionStyle}`}
                      >
                        <span
                          className={`w-6 h-6 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${
                            showFeedback && isRightOption
                              ? 'bg-emerald-600 text-white'
                              : showFeedback && isSelected && !isRightOption
                              ? 'bg-rose-600 text-white'
                              : isSelected
                              ? 'bg-brand-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {opt.id}
                        </span>
                        <span className="flex-1 mt-0.5 leading-relaxed">{opt.text}</span>
                        {showFeedback && isRightOption && (
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation & Key Takeaway (Revealed in Practice Mode or After Exam Submission) */}
                {showFeedback && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3 animate-in fade-in duration-200">
                    <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-900/60 space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          Detailed Architectural Explanation
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                          Correct: Option ({q.correctOption})
                        </span>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                        {q.explanation}
                      </p>

                      <div className="pt-2 border-t border-indigo-200/60 dark:border-indigo-900/40 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-start gap-1.5">
                        <span className="text-amber-500 font-bold shrink-0">💡 Key Engineering Takeaway:</span>
                        <span>{q.keyTakeaway}</span>
                      </div>
                    </div>

                    {/* Company Tags & Mock Practice link */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1 text-[11px] text-slate-400">
                        <span className="font-semibold text-slate-500 dark:text-slate-400 mr-1">
                          Frequently Asked At:
                        </span>
                        {q.companies.map((c) => (
                          <span
                            key={c}
                            className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          >
                            {c}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={`/interview/new?topic=${encodeURIComponent(q.topic + ': ' + q.subtopic)}&category=Technical`}
                        className="text-brand-600 dark:text-brand-400 hover:underline font-semibold flex items-center gap-1 text-xs"
                      >
                        <Mic className="w-3 h-3" /> Practice topic in AI Mock Interview →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
