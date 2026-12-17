import React, { useState, useRef } from 'react'
import { BookOpen, Headphones, Award, Clock, ArrowRight, Play, CheckCircle2, RotateCcw, Sparkles, Flame, Check, Globe, Monitor, GraduationCap, PenLine, Mic } from 'lucide-react'
import {
  useGSAP,
  animateEntrance,
  initScrollRevealBatch,
  refreshScrollTriggers,
} from '../utils/motion'

export default function Dashboard({
  tests = [],
  sampleTest = null,
  progress = {},
  savedCounts = {},
  stats = {},
  filter: controlledFilter,
  onFilterChange,
  onStartTest,
  onStartWriting,
  onStartSpeaking,
  onResetTest,
  isMobileMode = false,
  onToggleViewMode
}) {
  const [localFilter, setLocalFilter] = useState('all') // 'all' | 'official' | 'online' | 'reading' | 'listening'
  const filter = controlledFilter ?? localFilter
  const setFilter = onFilterChange ?? setLocalFilter
  const scopeRef = useRef(null)

  // Hero entrance animation on initial mount
  useGSAP(
    () => {
      animateEntrance(scopeRef.current, '.gsap-hero', { y: 16, duration: 0.42 })
    },
    { scope: scopeRef }
  )

  // Gentle 60fps scroll-triggered reveal for test cards grid (batch-grouped per viewport row)
  useGSAP(
    () => {
      initScrollRevealBatch(scopeRef.current, '.gsap-test-card', {
        y: 20,
        duration: 0.55,
        stagger: 0.055,
        start: 'top 92%',
      })
      refreshScrollTriggers()
    },
    { scope: scopeRef, dependencies: [filter, isMobileMode], revertOnUpdate: true }
  )

  // Separate official tests, online practice tests, Final CK tests, and Google Doc tests
  const allCombinedTests = [
    ...(sampleTest ? [{ ...sampleTest, isSample: true }] : []),
    ...tests
  ]
  const officialTests = allCombinedTests.filter(t => !t.isOnline && !t.isFinalCK)
  const onlineTests = allCombinedTests.filter(t => t.isOnline && !t.isFinalCK)
  const finalCKTests = allCombinedTests.filter(t => t.isFinalCK)
  const docTests = allCombinedTests
    .filter(t => t.docTab || t.highExamProb)
    .sort((a, b) => {
      const aNum = parseInt(String(a.docTab || '').match(/\d+/)?.[0] || '99', 10)
      const bNum = parseInt(String(b.docTab || '').match(/\d+/)?.[0] || '99', 10)
      return aNum - bNum
    })

  // Filtered list
  let displayItems = []
  if (filter === 'all') {
    displayItems = allCombinedTests
  } else if (filter === 'official') {
    displayItems = officialTests
  } else if (filter === 'online') {
    displayItems = onlineTests
  } else if (filter === 'ck') {
    displayItems = finalCKTests
  } else if (filter === 'doc') {
    displayItems = docTests
  } else if (filter === 'reading') {
    displayItems = allCombinedTests.filter(t => t.papers?.reading_and_writing || t.papers?.reading)
  } else if (filter === 'listening') {
    displayItems = allCombinedTests.filter(t => t.papers?.listening)
  }

  const getTestStats = (testId, paperKey) => {
    return progress[`${testId}_${paperKey}`] || null
  }

  return (
    <div ref={scopeRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Hero Banner */}
      <div className="gsap-hero relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 via-brand-700 to-indigo-800 text-white p-6 sm:p-10 shadow-xl shadow-brand-500/10">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs sm:text-sm font-semibold border border-white/20">
            <Sparkles className="w-4 h-4 text-sunny-400" />
            <span>Cambridge A2 Key for Schools (KET) • {tests.length + (sampleTest ? 1 : 0)} Bộ Đề Toàn Diện</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Kho Đề Thi Cambridge A2 Key Chuẩn Quốc Tế
          </h1>

          <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
            Học tập nhẹ nhàng với <strong>8 đề thi thật</strong> từ <em>Ready for A2 Key for Schools</em> + <strong>Đề mẫu giữa kỳ</strong> + <strong>{onlineTests.length} đề luyện thêm online</strong> + <strong>{finalCKTests.length} đề Tiếng Anh CK (Cuối kỳ)</strong>. Tích hợp 100% audio MP3 bản xứ, hỗ trợ song ngữ Việt – Anh và tự động chấm điểm theo thang 100 (tối đa 100 điểm).
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/15">
              <Flame className="w-5 h-5 text-sunny-400 fill-sunny-400" />
              <div className="text-left">
                <div className="text-xs text-slate-200">Chuỗi học tập</div>
                <div className="text-sm font-bold">{stats?.streakDays || 3} ngày liên tiếp</div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/15">
              <Award className="w-5 h-5 text-fresh-400" />
              <div className="text-left">
                <div className="text-xs text-slate-200">Điểm trung bình</div>
                <div className="text-sm font-bold">{stats?.averageScore ? `${stats.averageScore}/100` : 'Chưa có bài thi'}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/15">
              <CheckCircle2 className="w-5 h-5 text-sunny-400" />
              <div className="text-left">
                <div className="text-xs text-slate-200">Kho bài thi</div>
                <div className="text-sm font-bold">{tests.length + (sampleTest ? 1 : 0)} bộ đề sẵn sàng</div>
              </div>
            </div>

            {/* Quick Switch back to Desktop Mode when viewing in Mobile Mode */}
            {isMobileMode && (
              <button
                type="button"
                onClick={onToggleViewMode}
                className="flex items-center gap-2.5 bg-white/20 hover:bg-white/30 active:scale-95 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/30 transition-all cursor-pointer text-left shadow-sm focus:outline-none focus:ring-2 focus:ring-white/50"
                title="Bấm để chuyển sang giao diện máy tính"
              >
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Monitor className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-xs text-slate-200">Đang ở chế độ ĐT</div>
                  <div className="text-sm font-bold flex items-center gap-1.5 text-white">
                    <span>Đổi sang Máy tính 💻</span>
                  </div>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Decorative background circles */}
        <div className="absolute -right-12 -bottom-16 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute right-40 -top-20 w-64 h-64 rounded-full bg-sunny-400/10 pointer-events-none" />
      </div>

      {/* Filter Tabs & Section Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {filter === 'online' ? `Bộ Đề Luyện Thêm (Online Practice - ${onlineTests.length} Đề)` : 
             filter === 'official' ? 'Bộ Đề Chính Thức (Ready for A2 Key & Mẫu)' :
             filter === 'ck' ? `Bộ Đề Tiếng Anh Cuối Kỳ (Tiếng Anh CK - ${finalCKTests.length} Đề)` :
             filter === 'writing' ? 'Luyện Viết Tiếng Anh (Writing Practice)' :
             filter === 'speaking' ? 'Luyện Nói Tiếng Anh A2.1 (Speaking • 25 Đề)' :
             filter === 'doc' ? `Bộ Đề Từ Link Doc (${docTests.length} Đề • Đánh dấu tỷ lệ ra thi cao)` :
             'Danh Sách Đề Thi Cambridge A2 Key'}
          </h2>
          <p className="text-sm text-slate-600 mt-0.5 font-medium">
            Đang hiển thị {displayItems.length + (onStartWriting && (filter === 'all' || filter === 'writing' || filter === 'ck') ? 1 : 0) + (onStartSpeaking && (filter === 'all' || filter === 'speaking' || filter === 'ck') ? 1 : 0)} đề thi phù hợp với bộ lọc
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200 text-xs sm:text-sm font-semibold" role="tablist" aria-label="Bộ lọc danh sách đề thi">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 ${
              filter === 'all'
                ? 'bg-white text-brand-600 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Tất cả ({tests.length + (sampleTest ? 1 : 0)})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'official'}
            onClick={() => setFilter('official')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 ${
              filter === 'official'
                ? 'bg-white text-brand-600 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Đề Sách Gốc ({officialTests.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'online'}
            onClick={() => setFilter('online')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-brand-500 ${
              filter === 'online'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-brand-700 bg-brand-50 hover:bg-brand-100'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Bộ Luyện Thêm ({onlineTests.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'ck'}
            onClick={() => setFilter('ck')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
              filter === 'ck'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Tiếng Anh CK ({finalCKTests.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'doc'}
            onClick={() => setFilter('doc')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-rose-500 ${
              filter === 'doc'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-rose-700 bg-rose-50 hover:bg-rose-100'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Đề Doc ({docTests.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'listening'}
            onClick={() => setFilter('listening')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-audio-500 ${
              filter === 'listening'
                ? 'bg-white text-audio-700 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Listening
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'reading'}
            onClick={() => setFilter('reading')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 ${
              filter === 'reading'
                ? 'bg-white text-brand-600 shadow-sm'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            Reading
          </button>

          {onStartWriting && (
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'writing'}
              onClick={() => setFilter('writing')}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-rose-500 ${
                filter === 'writing'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-rose-700 bg-rose-50 hover:bg-rose-100'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>Writing (1)</span>
            </button>
          )}

          {onStartSpeaking && (
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'speaking'}
              onClick={() => setFilter('speaking')}
              className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-rose-500 ${
                filter === 'speaking'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-rose-700 bg-rose-50 hover:bg-rose-100'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Speaking (25)</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid of Test Cards */}
      <div className={isMobileMode ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'}>
        {onStartWriting && (filter === 'all' || filter === 'writing' || filter === 'ck') && (
          <div className="gsap-test-card rounded-2xl border border-rose-300 ring-2 ring-rose-500/15 hover:border-rose-400 bg-white p-6 shadow-card hover:shadow-card-hover transition-[box-shadow,border-color] duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200/80">
                  Writing • Test 01
                </span>
                <span className="text-xs text-slate-500 font-semibold">A1+ Practice</span>
              </div>
              <h3 className="text-lg font-bold mb-2 leading-snug text-slate-900">
                English Writing Practice - WRITING TEST 01
              </h3>
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between text-xs text-slate-700 bg-rose-50/70 p-2.5 rounded-xl border border-rose-100">
                  <div className="flex items-center gap-2">
                    <PenLine className="w-4 h-4 text-rose-600" />
                    <span className="font-semibold">Part 1 (50–60 words) & Part 2 (Email)</span>
                  </div>
                  <span className="font-bold text-rose-700">10 điểm</span>
                </div>
              </div>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onStartWriting}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 shadow-sm"
              >
                <PenLine className="w-4 h-4" />
                <span>Làm bài Writing Test 01</span>
              </button>
            </div>
          </div>
        )}

        {onStartSpeaking && (filter === 'all' || filter === 'speaking' || filter === 'ck') && (
          <div className="gsap-test-card rounded-2xl border border-rose-300 ring-2 ring-rose-500/15 hover:border-rose-400 bg-white p-6 shadow-card hover:shadow-card-hover transition-[box-shadow,border-color] duration-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200/80">
                  Speaking • 25 Đề
                </span>
                <span className="text-xs text-slate-500 font-semibold">CEFR A2.1</span>
              </div>
              <h3 className="text-lg font-bold mb-2 leading-snug text-slate-900">
                A2.1 SPEAKING TEST (Tiếng Anh 1)
              </h3>
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between text-xs text-slate-700 bg-rose-50/70 p-2.5 rounded-xl border border-rose-100">
                  <div className="flex items-center gap-2">
                    <Mic className="w-4 h-4 text-rose-600" />
                    <span className="font-semibold">Part 1 (4×20s) &amp; Part 2 (60s) • Test 01–25</span>
                  </div>
                  <span className="font-bold text-rose-700">10 điểm</span>
                </div>
              </div>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onStartSpeaking}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 shadow-sm"
              >
                <Mic className="w-4 h-4" />
                <span>Thi Nói Speaking (Test 01–25)</span>
              </button>
            </div>
          </div>
        )}
        {displayItems.map((item) => {
          const testId = item.test_id
          const hasReading = !!(item.papers?.reading_and_writing || item.papers?.reading)
          const hasListening = !!(item.papers?.listening)
          const readingPaperKey = item.papers?.reading ? 'reading' : 'reading_and_writing'

          const readingStats = getTestStats(testId, readingPaperKey)
          const listeningStats = getTestStats(testId, 'listening')
          const readingSavedCount = hasReading ? (savedCounts[`${testId}_${readingPaperKey}`] || 0) : 0
          const listeningSavedCount = hasListening ? (savedCounts[`${testId}_listening`] || 0) : 0
          const hasAnyProgress = Boolean(
            readingStats || listeningStats || readingSavedCount > 0 || listeningSavedCount > 0
          )

          return (
            <div
              key={testId}
              className={`gsap-test-card rounded-2xl border bg-white p-6 shadow-card hover:shadow-card-hover transition-[box-shadow,border-color] duration-200 flex flex-col justify-between ${
                item.highExamProb
                  ? 'border-rose-300 ring-2 ring-rose-500/15 hover:border-rose-400'
                  : item.isFinalCK
                  ? 'border-emerald-300 ring-2 ring-emerald-500/15 hover:border-emerald-400'
                  : item.isSample 
                  ? 'border-sunny-300 ring-2 ring-sunny-400/20' 
                  : item.isOnline
                  ? 'border-indigo-200/80 hover:border-indigo-400'
                  : 'border-slate-200'
              }`}
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      item.isFinalCK
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                        : item.isSample 
                        ? 'bg-sunny-100 text-sunny-800' 
                        : item.isOnline
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-200/60'
                        : 'bg-brand-50 text-brand-700'
                    }`}>
                      {item.isFinalCK
                        ? `Tiếng Anh CK • ${item.paper_type === 'listening' ? 'Listening' : 'Reading'}`
                        : item.isSample 
                        ? 'Mid-Course Sample Test' 
                        : item.isOnline
                        ? `Online Practice • ${item.paper_type === 'listening' ? 'Listening' : 'Reading'}`
                        : `Test ${item.test_number}`}
                    </span>

                    {item.docTab && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200/80">
                        📄 {item.docTab}
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-slate-500 font-semibold">
                    {item.isFinalCK ? (item.ckLabel || 'Đề Cuối Kỳ') : item.isSample ? 'Đề Mẫu Giữa Kỳ' : item.isOnline ? 'EnglishPracticeTest' : 'Ready for A2 Key'}
                  </span>
                </div>

                {/* Title */}
                <h3 className={`text-lg font-bold mb-2 leading-snug ${
                  item.highExamProb ? 'text-rose-700' : 'text-slate-900'
                }`}>
                  {item.title}
                </h3>

                {/* High Exam Probability Annotation (Red Title in Google Doc) */}
                {item.highExamProb && (
                  <div className="mb-3 flex items-start gap-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold leading-snug">
                    <Flame className="w-4 h-4 text-rose-600 fill-rose-500 shrink-0 mt-0.5" />
                    <span>
                      {item.highExamProbNote || `Tỷ lệ ra thi cao: Listening Part ${(item.highExamProbParts || []).join(', ')}`}
                    </span>
                  </div>
                )}

                {/* Description / Parts Info */}
                <div className="space-y-2 mb-6">
                  {/* Reading Info (if test has reading) */}
                  {hasReading && (
                    <div className="flex items-center justify-between text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-brand-600" />
                        <span className="font-semibold">Reading & Writing</span>
                      </div>
                      {readingStats ? (
                        <span className="font-bold text-fresh-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          {readingStats.cambridgeScore}/100
                        </span>
                      ) : readingSavedCount > 0 ? (
                        <span className="font-bold text-brand-600">
                          Đang làm ({readingSavedCount} câu)
                        </span>
                      ) : (
                        <span className="text-slate-500 font-medium">Chưa làm</span>
                      )}
                    </div>
                  )}

                  {/* Listening Info (if test has listening) */}
                  {hasListening && (
                    <div className="flex items-center justify-between text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2">
                        <Headphones className="w-4 h-4 text-audio-600" />
                        <span className="font-semibold">Listening (5 Tracks Audio)</span>
                      </div>
                      {listeningStats ? (
                        <span className="font-bold text-fresh-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          {listeningStats.cambridgeScore}/100
                        </span>
                      ) : listeningSavedCount > 0 ? (
                        <span className="font-bold text-audio-600">
                          Đang làm ({listeningSavedCount} câu)
                        </span>
                      ) : (
                        <span className="text-slate-500 font-medium">Chưa làm</span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                {/* PRACTICE MODE BUTTONS */}
                {hasReading && hasListening ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onStartTest(item, readingPaperKey, 'study')}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs sm:text-sm border border-brand-200 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-2xs"
                      title={`Luyện đọc Reading cho đề ${item.title}`}
                    >
                      <BookOpen className="w-4 h-4 text-brand-600 shrink-0" />
                      <span className="truncate">Luyện Đọc</span>
                      <span className="sr-only"> cho đề {item.title}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onStartTest(item, 'listening', 'study')}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-audio-50 hover:bg-audio-100 text-audio-700 font-bold text-xs sm:text-sm border border-audio-200 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-audio-500 shadow-2xs"
                      title={`Luyện nghe Listening cho đề ${item.title}`}
                    >
                      <Headphones className="w-4 h-4 text-audio-600 shrink-0" />
                      <span className="truncate">Luyện Nghe</span>
                      <span className="sr-only"> cho đề {item.title}</span>
                    </button>
                  </div>
                ) : hasReading ? (
                  <button
                    type="button"
                    onClick={() => onStartTest(item, readingPaperKey, 'study')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-sm border border-brand-200 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500"
                    title={`Luyện đọc Reading cho đề ${item.title}`}
                  >
                    <BookOpen className="w-4 h-4 text-brand-600" />
                    <span>Luyện Đọc Reading</span>
                    <span className="sr-only"> cho đề {item.title}</span>
                  </button>
                ) : hasListening ? (
                  <button
                    type="button"
                    onClick={() => onStartTest(item, 'listening', 'study')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-audio-50 hover:bg-audio-100 text-audio-700 font-bold text-sm border border-audio-200 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-audio-500"
                    title={`Luyện nghe Listening cho đề ${item.title}`}
                  >
                    <Headphones className="w-4 h-4 text-audio-600" />
                    <span>Luyện Nghe Listening (Audio)</span>
                    <span className="sr-only"> cho đề {item.title}</span>
                  </button>
                ) : null}

                {/* EXAM MODE (THI THỰC TẾ CÓ TÍNH GIỜ) BUTTONS */}
                {hasReading && hasListening ? (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onStartTest(item, readingPaperKey, 'exam')}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500"
                      title={`Thi thử tính giờ phần Đọc & Viết (60 phút) cho đề ${item.title}`}
                    >
                      <Clock className="w-3.5 h-3.5 text-sunny-400 shrink-0" />
                      <span className="truncate">Thi Đọc (60p)</span>
                      <span className="sr-only"> cho đề {item.title}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onStartTest(item, 'listening', 'exam')}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95 focus:outline-none focus:ring-2 focus:ring-audio-500"
                      title={`Thi thử tính giờ phần Nghe (30 phút) cho đề ${item.title}`}
                    >
                      <Clock className="w-3.5 h-3.5 text-audio-400 shrink-0" />
                      <span className="truncate">Thi Nghe (30p)</span>
                      <span className="sr-only"> cho đề {item.title}</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onStartTest(item, hasListening ? 'listening' : readingPaperKey, 'exam')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all cursor-pointer shadow-sm hover:scale-[1.01] active:scale-95 focus:outline-none focus:ring-2 focus:ring-slate-700"
                    title={`Bắt đầu thi thử tính giờ cho đề ${item.title}`}
                  >
                    <Clock className="w-4 h-4 text-sunny-400" />
                    <span>Thi Thử Tính Giờ ({hasListening ? 'Listening 30p' : 'Reading 60p'})</span>
                    <span className="sr-only"> cho đề {item.title}</span>
                  </button>
                )}
                {/* UNDO / RESET ALL QUESTIONS FOR THIS TEST */}
                {onResetTest && (
                  <button
                    type="button"
                    disabled={!hasAnyProgress}
                    onClick={() => onResetTest(item)}
                    title={
                      hasAnyProgress
                        ? `Hoàn tác và xóa toàn bộ bài làm của đề ${item.title}`
                        : `Đề ${item.title} chưa có câu trả lời nào được lưu`
                    }
                    className={`w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold border transition-colors focus:outline-none focus:ring-2 focus:ring-coral-400 ${
                      hasAnyProgress
                        ? 'bg-coral-50 hover:bg-coral-100 text-coral-700 border-coral-200 cursor-pointer'
                        : 'bg-slate-50 text-slate-400 border-slate-200/80 cursor-not-allowed'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>Hoàn tác & làm lại đề</span>
                    <span className="sr-only"> {item.title}</span>
                  </button>
                )}
              </div>

            </div>
          )
        })}
      </div>

    </div>
  )
}
