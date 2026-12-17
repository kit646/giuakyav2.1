import React, { useState, useEffect, useRef, lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import ConfirmModal from './components/ConfirmModal'
import ViewSkeleton from './components/ViewSkeleton'
import { loadMasterData, loadTestDetail, gradePaper } from './services/dataService'

const ReadingView = lazy(() => import('./components/ReadingView'))
const ListeningView = lazy(() => import('./components/ListeningView'))
const WritingView = lazy(() => import('./components/WritingView'))
const SpeakingView = lazy(() => import('./components/SpeakingView'))
const ResultView = lazy(() => import('./components/ResultView'))
const GitHubSyncModal = lazy(() => import('./components/GitHubSyncModal'))
import {
  gsap,
  useGSAP,
  prefersReducedMotion,
  initLenisMotion,
  refreshScrollTriggers,
} from './utils/motion'
import {
  getSettings,
  saveSettings,
  getSavedAnswers,
  saveAnswer as persistAnswer,
  clearAnswers as persistClearAnswers,
  clearFlaggedQuestions as persistClearFlagged,
  clearTestProgress as persistClearTestProgress,
  getFlaggedQuestions,
  toggleFlagQuestion as persistToggleFlag,
  saveResult as persistResult,
  getResult as fetchResult,
  getAllTestProgress,
  getAllSavedAnswerCounts,
  getGlobalStats,
  getSyncConfig,
  syncWithGitHubGist
} from './services/storage'
import { Loader2, AlertCircle, HelpCircle, Smartphone, Monitor } from 'lucide-react'

const NAV_STATE_KEY = 'a2_nav_state'
const VIEW_SCROLL_KEY = 'a2_view_scroll_y'
const DASHBOARD_FILTER_KEY = 'a2_dashboard_filter'

const loadSavedNavState = () => {
  try {
    const raw = localStorage.getItem(NAV_STATE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const saveNavState = (state) => {
  try {
    localStorage.setItem(NAV_STATE_KEY, JSON.stringify(state))
  } catch {
    // ignore storage errors
  }
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [loadingTest, setLoadingTest] = useState(false)
  const [error, setError] = useState(null)
  const [masterData, setMasterData] = useState(null)
  
  // App views: 'dashboard' | 'reading' | 'listening' | 'result'
  const [currentView, setCurrentView] = useState('dashboard')
  const [dashboardFilter, setDashboardFilter] = useState(() => {
    try {
      return localStorage.getItem(DASHBOARD_FILTER_KEY) || sessionStorage.getItem(DASHBOARD_FILTER_KEY) || 'all'
    } catch {
      return 'all'
    }
  })
  const [activeTest, setActiveTest] = useState(null)
  const [activePaperKey, setActivePaperKey] = useState('')
  const [examMode, setExamMode] = useState('study') // 'study' | 'exam'
  
  // Test in-progress state
  const [answers, setAnswers] = useState({})
  const [flagged, setFlagged] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [currentResult, setCurrentResult] = useState(null)
  const [reviewMode, setReviewMode] = useState(false)

  // Confirmation Modals
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false)
  const [unansweredQuestions, setUnansweredQuestions] = useState([])
  const [exitExamConfirmOpen, setExitExamConfirmOpen] = useState(false)
  const [resetConfirmTarget, setResetConfirmTarget] = useState(null) // { type: 'active-paper' } | { type: 'dashboard-test', test }
  const [paperResetVersion, setPaperResetVersion] = useState(0)

  const mainRef = useRef(null)
  const isFirstViewRef = useRef(true)
  const dashboardScrollYRef = useRef(0)
  const shouldRestoreDashboardScrollRef = useRef(false)
  const pendingReloadScrollYRef = useRef(null)

  const handleDashboardFilterChange = (nextFilter) => {
    setDashboardFilter(nextFilter)
    dashboardScrollYRef.current = 0
    try {
      localStorage.setItem(DASHBOARD_FILTER_KEY, nextFilter)
      sessionStorage.setItem(DASHBOARD_FILTER_KEY, nextFilter)
    } catch {
      // ignore storage errors
    }
  }

  const saveDashboardScroll = () => {
    if (currentView === 'dashboard') {
      dashboardScrollYRef.current = window.scrollY || 0
    }
  }

  // Restore scroll position when returning to Dashboard from a test view
  useEffect(() => {
    if (currentView !== 'dashboard' || !shouldRestoreDashboardScrollRef.current) return
    shouldRestoreDashboardScrollRef.current = false
    const targetY = dashboardScrollYRef.current || 0
    const rafId = requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: 'auto' })
    })
    return () => cancelAnimationFrame(rafId)
  }, [currentView])

  // Initialize Lenis smooth wheel scrolling synchronized with GSAP ScrollTrigger once
  useEffect(() => initLenisMotion(), [])

  // Subtle 60fps compositor transition when switching views (clears transform on complete for sticky bars)
  useGSAP(
    () => {
      if (isFirstViewRef.current) {
        isFirstViewRef.current = false
        return
      }
      if (!mainRef.current || prefersReducedMotion()) return
      gsap.set(mainRef.current, { willChange: 'transform, opacity' })
      gsap.fromTo(
        mainRef.current,
        { y: 10, opacity: 0.92 },
        {
          y: 0,
          opacity: 1,
          duration: 0.24,
          ease: 'power2.out',
          force3D: true,
          clearProps: 'transform,opacity,willChange',
        }
      )
    },
    { scope: mainRef, dependencies: [currentView, activePaperKey], revertOnUpdate: true }
  )

  // Settings & user stats
  const [bilingualMode, setBilingualMode] = useState(true)
  const [stats, setStats] = useState(getGlobalStats())
  const [progress, setProgress] = useState({})
  const [savedCounts, setSavedCounts] = useState({})

  // GitHub Token Cloud Sync state & refs
  const [syncModalOpen, setSyncModalOpen] = useState(false)
  const [syncConfig, setSyncConfig] = useState(() => getSyncConfig())
  const [syncStatus, setSyncStatus] = useState({ syncing: false, error: null })
  const isSyncingRef = useRef(false)
  const syncTimerRef = useRef(null)
  const lastAutoSyncTriggerRef = useRef(0)
  const activePaperStateRef = useRef({
    activeTest: null,
    activePaperKey: '',
    currentView: 'dashboard',
    reviewMode: false,
  })
  activePaperStateRef.current = { activeTest, activePaperKey, currentView, reviewMode }

  const refreshStateFromStorage = () => {
    setProgress(getAllTestProgress())
    setSavedCounts(getAllSavedAnswerCounts())
    setStats(getGlobalStats())
    setBilingualMode(getSettings().bilingual !== false)

    const {
      activeTest: curTest,
      activePaperKey: curPaperKey,
      currentView: curView,
      reviewMode: curReviewMode,
    } = activePaperStateRef.current

    if (curTest && curPaperKey) {
      setAnswers(getSavedAnswers(curTest.test_id, curPaperKey))
      setFlagged(getFlaggedQuestions(curTest.test_id, curPaperKey))
      if (curView === 'result' || curReviewMode) {
        const updatedResult = fetchResult(curTest.test_id, curPaperKey)
        if (updatedResult) {
          setCurrentResult(updatedResult)
        }
      }
    }
  }

  const triggerBackgroundSync = async (mode = 'merge') => {
    const cfg = getSyncConfig()
    if (!cfg.token || !cfg.autoSync || isSyncingRef.current) return

    isSyncingRef.current = true
    lastAutoSyncTriggerRef.current = Date.now()
    setSyncStatus({ syncing: true, error: null })

    try {
      const result = await syncWithGitHubGist({ mode })
      setSyncConfig(result.config || getSyncConfig())
      refreshStateFromStorage()
      setSyncStatus({ syncing: false, error: null })
    } catch (err) {
      console.warn('Background GitHub sync failed:', err)
      setSyncStatus({
        syncing: false,
        error: err?.message || 'Lỗi đồng bộ GitHub Gist.',
      })
    } finally {
      isSyncingRef.current = false
    }
  }

  const scheduleAutoSync = () => {
    const cfg = getSyncConfig()
    if (!cfg.token || !cfg.autoSync) return

    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current)
    }
    syncTimerRef.current = setTimeout(() => {
      syncTimerRef.current = null
      triggerBackgroundSync('merge')
    }, 2500)
  }

  // Run initial cloud sync on mount and re-sync when switching back from another device/tab
  useEffect(() => {
    const cfg = getSyncConfig()
    if (cfg.token && cfg.autoSync) {
      triggerBackgroundSync('merge')
    }

    const handleFocusOrVisible = () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return
      const latestCfg = getSyncConfig()
      if (!latestCfg.token || !latestCfg.autoSync) return
      if (Date.now() - lastAutoSyncTriggerRef.current < 15000) return
      triggerBackgroundSync('merge')
    }

    window.addEventListener('focus', handleFocusOrVisible)
    document.addEventListener('visibilitychange', handleFocusOrVisible)
    return () => {
      window.removeEventListener('focus', handleFocusOrVisible)
      document.removeEventListener('visibilitychange', handleFocusOrVisible)
      if (syncTimerRef.current) {
        clearTimeout(syncTimerRef.current)
      }
    }
  }, [])

  // View Mode: 'desktop' | 'mobile' (Auto-detected or user toggled)
  const [viewMode, setViewMode] = useState(() => {
    const saved = localStorage.getItem('a2_view_mode')
    if (saved === 'mobile' || saved === 'desktop') return saved
    return typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop'
  })
  const isMobileMode = viewMode === 'mobile'

  // Keep ScrollTrigger positions synced across view / mobile layout changes
  useEffect(() => {
    refreshScrollTriggers()
  }, [currentView, activePaperKey, isMobileMode, loading])

  const handleToggleViewMode = () => {
    setViewMode((prev) => {
      const next = prev === 'mobile' ? 'desktop' : 'mobile'
      localStorage.setItem('a2_view_mode', next)
      return next
    })
  }

  // 1. Initial Load of tests data and localStorage settings
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true)
        const data = await loadMasterData()
        setMasterData(data)
        
        const settings = getSettings()
        setBilingualMode(settings.bilingual !== false)
        
        setProgress(getAllTestProgress())
        setSavedCounts(getAllSavedAnswerCounts())
        setStats(getGlobalStats())

        // Restore last active view & test when user reloads the page
        const savedNav = loadSavedNavState()
        const savedScrollRaw = sessionStorage.getItem(VIEW_SCROLL_KEY)
        const savedScrollY = savedScrollRaw ? Number(savedScrollRaw) : 0
        if (savedScrollY > 0 && Number.isFinite(savedScrollY)) {
          pendingReloadScrollYRef.current = savedScrollY
        }

        if (savedNav && savedNav.currentView && savedNav.currentView !== 'dashboard') {
          const allTestsList = [
            ...(data.sample_test ? [data.sample_test] : []),
            ...(data.tests || []),
            ...(data.online_tests || []),
            ...(data.final_ck_tests || []),
          ]

          if (savedNav.currentView === 'writing') {
            setActiveTest({ title: 'English Writing Practice - WRITING TEST 01' })
            setActivePaperKey('writing')
            setExamMode('study')
            setReviewMode(false)
            setCurrentView('writing')
          } else if (savedNav.currentView === 'speaking') {
            setActiveTest({ title: 'A2.1 SPEAKING TEST (Tiếng Anh 1)' })
            setActivePaperKey('speaking')
            setExamMode('study')
            setReviewMode(false)
            setCurrentView('speaking')
          } else if (savedNav.testId && savedNav.paperKey) {
            const matchedTest = allTestsList.find((t) => t.test_id === savedNav.testId)
            if (matchedTest) {
              const paperKey = savedNav.paperKey
              const mode = savedNav.examMode === 'exam' ? 'exam' : 'study'
              const isReview = Boolean(savedNav.reviewMode)
              const existingResult = fetchResult(matchedTest.test_id, paperKey)

              if (savedNav.currentView === 'result' && existingResult) {
                setActiveTest(matchedTest)
                setActivePaperKey(paperKey)
                setCurrentResult(existingResult)
                setReviewMode(false)
                setCurrentView('result')
              } else if (savedNav.currentView === 'reading' || savedNav.currentView === 'listening') {
                setActivePaperKey(paperKey)
                setExamMode(mode)
                setReviewMode(isReview)
                setAnswers(getSavedAnswers(matchedTest.test_id, paperKey))
                setFlagged(getFlaggedQuestions(matchedTest.test_id, paperKey))
                if (isReview && existingResult) {
                  setCurrentResult(existingResult)
                }
                if (mode === 'exam' && !isReview) {
                  const defaultSeconds = paperKey === 'listening' ? 30 * 60 : 45 * 60
                  const savedTime = Number(savedNav.timeLeft)
                  setTimeLeft(savedTime > 0 && Number.isFinite(savedTime) ? savedTime : defaultSeconds)
                } else {
                  setTimeLeft(0)
                }
                setCurrentView(paperKey === 'listening' ? 'listening' : 'reading')

                const hasLoadedPaper =
                  matchedTest?.papers &&
                  typeof matchedTest.papers[paperKey] === 'object' &&
                  Array.isArray(matchedTest.papers[paperKey].parts)

                if (hasLoadedPaper) {
                  setActiveTest(matchedTest)
                } else {
                  setLoadingTest(true)
                  try {
                    const fullTest = await loadTestDetail(matchedTest)
                    setActiveTest(fullTest)
                  } finally {
                    setLoadingTest(false)
                  }
                }
              }
            }
          }
        }
      } catch (err) {
        console.error('Failed to init app:', err)
        setError('Không thể tải dữ liệu đề thi. Vui lòng kiểm tra lại file /extracted_data/tests_index.json.')
      } finally {
        setLoading(false)
      }
    }
    init()
  }, [])

  // Persist current navigation state so page reload keeps the user in the exact same place
  useEffect(() => {
    if (loading) return
    saveNavState({
      currentView,
      testId: activeTest?.test_id || null,
      paperKey: activePaperKey || '',
      examMode,
      reviewMode,
      timeLeft,
    })
  }, [loading, currentView, activeTest?.test_id, activePaperKey, examMode, reviewMode, timeLeft])

  // Persist scroll position of current view for reload restoration
  useEffect(() => {
    let timer = null
    const persistScroll = () => {
      try {
        sessionStorage.setItem(VIEW_SCROLL_KEY, String(window.scrollY || 0))
      } catch {
        // ignore
      }
    }
    const handleScroll = () => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(persistScroll, 150)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('pagehide', persistScroll)
    window.addEventListener('beforeunload', persistScroll)
    return () => {
      if (timer) clearTimeout(timer)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('pagehide', persistScroll)
      window.removeEventListener('beforeunload', persistScroll)
    }
  }, [])

  // Restore scroll position once after reload finishes loading data & active test
  useEffect(() => {
    if (loading || loadingTest || pendingReloadScrollYRef.current === null) return
    const targetY = pendingReloadScrollYRef.current
    pendingReloadScrollYRef.current = null
    const rafId = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' })
      })
    })
    return () => cancelAnimationFrame(rafId)
  }, [loading, loadingTest, currentView, activeTest?.test_id])

  // 2. Countdown timer for Exam Mode
  useEffect(() => {
    let timerId = null
    if (examMode === 'exam' && !reviewMode && (currentView === 'reading' || currentView === 'listening')) {
      if (timeLeft > 0) {
        timerId = setInterval(() => {
          setTimeLeft((prev) => {
            if (prev <= 1) {
              clearInterval(timerId)
              handleSubmitTest()
              return 0
            }
            return prev - 1
          })
        }, 1000)
      }
    }
    return () => {
      if (timerId) clearInterval(timerId)
    }
  }, [examMode, reviewMode, currentView, timeLeft])

  // Start a test (lazy-fetches full test JSON on first open, then caches in memory)
  const handleStartTest = async (test, paperKey, mode = 'study') => {
    saveDashboardScroll()
    try {
      sessionStorage.removeItem(VIEW_SCROLL_KEY)
    } catch {}
    const targetView = paperKey === 'listening' ? 'listening' : 'reading'
    setActivePaperKey(paperKey)
    setExamMode(mode)
    setReviewMode(false)

    // Load saved answers for this test if available
    const saved = getSavedAnswers(test.test_id, paperKey)
    setAnswers(saved)
    setFlagged(getFlaggedQuestions(test.test_id, paperKey))

    // Set timer based on paper and mode
    if (mode === 'exam') {
      const isListening = paperKey === 'listening'
      setTimeLeft(isListening ? 30 * 60 : 45 * 60)
    } else {
      setTimeLeft(0)
    }

    const hasLoadedPaper =
      test?.papers &&
      typeof test.papers[paperKey] === 'object' &&
      Array.isArray(test.papers[paperKey].parts)

    setCurrentView(targetView)
    window.scrollTo({ top: 0, behavior: 'smooth' })

    if (hasLoadedPaper) {
      setActiveTest(test)
      return
    }

    setActiveTest(null)
    setLoadingTest(true)
    try {
      const fullTest = await loadTestDetail(test)
      setActiveTest(fullTest)
    } catch (err) {
      console.error('Failed to load test detail:', err)
      setError(`Không thể tải nội dung đề thi (${test?.test_id || ''}). Vui lòng thử lại.`)
      setCurrentView('dashboard')
    } finally {
      setLoadingTest(false)
    }
  }

  // Open Writing Practice view
  const handleStartWriting = () => {
    saveDashboardScroll()
    try {
      sessionStorage.removeItem(VIEW_SCROLL_KEY)
    } catch {}
    setActiveTest({ title: 'English Writing Practice - WRITING TEST 01' })
    setActivePaperKey('writing')
    setExamMode('study')
    setReviewMode(false)
    setCurrentView('writing')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Open Speaking Practice view
  const handleStartSpeaking = () => {
    saveDashboardScroll()
    try {
      sessionStorage.removeItem(VIEW_SCROLL_KEY)
    } catch {}
    setActiveTest({ title: 'A2.1 SPEAKING TEST (Tiếng Anh 1)' })
    setActivePaperKey('speaking')
    setExamMode('study')
    setReviewMode(false)
    setCurrentView('speaking')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Switch between papers of the active test (e.g. Reading <-> Listening)
  const handleSwitchPaper = (newPaperKey) => {
    if (!activeTest || !newPaperKey || newPaperKey === activePaperKey) return
    handleStartTest(activeTest, newPaperKey, examMode)
  }

  // Handle student selecting or typing an answer
  const handleAnswer = (qNum, val) => {
    if (activeTest && activePaperKey) {
      persistAnswer(activeTest.test_id, activePaperKey, qNum, val)
      scheduleAutoSync()
    }
    setAnswers((prev) => ({ ...prev, [qNum]: val }))
  }

  // Toggle flag on a question
  const handleToggleFlag = (qNum) => {
    if (activeTest && activePaperKey) {
      persistToggleFlag(activeTest.test_id, activePaperKey, qNum)
      scheduleAutoSync()
    }
    setFlagged((prev) => ({ ...prev, [qNum]: !prev[qNum] }))
  }

  // Request test submission (checks for unanswered questions)
  const handleRequestSubmit = () => {
    if (!activeTest || !activePaperKey) return
    const paper = activeTest.papers[activePaperKey]
    if (!paper || !paper.parts) {
      handleSubmitTest()
      return
    }

    const missing = []
    paper.parts.forEach((p) => {
      if (p.questions && p.questions.length > 0) {
        p.questions.forEach((q) => {
          const num = q.question_number || q.number
          const val = answers[num]
          if (val === undefined || String(val).trim() === '') {
            missing.push(num)
          }
        })
      } else if (p.answers_only) {
        Object.keys(p.answers_only).forEach((k) => {
          const num = parseInt(k)
          const val = answers[num]
          if (val === undefined || String(val).trim() === '') {
            missing.push(num)
          }
        })
      }
    })

    if (missing.length > 0) {
      setUnansweredQuestions(missing)
      setSubmitConfirmOpen(true)
    } else {
      handleSubmitTest()
    }
  }

  // Submit and grade the test
  const handleSubmitTest = () => {
    if (!activeTest || !activePaperKey) return
    const paper = activeTest.papers[activePaperKey]
    if (!paper) return

    const result = gradePaper(paper, answers)
    persistResult(activeTest.test_id, activePaperKey, result)
    scheduleAutoSync()

    setCurrentResult(result)
    setReviewMode(false)
    setProgress(getAllTestProgress())
    setStats(getGlobalStats())
    setCurrentView('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Open test view in Review Mode to inspect mistakes inline
  const handleReviewInTest = () => {
    if (!activeTest || !activePaperKey) return
    setReviewMode(true)
    if (activePaperKey === 'listening') {
      setCurrentView('listening')
    } else {
      setCurrentView('reading')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Return from In-Test Review Mode back to Result summary
  const handleBackToResult = () => {
    setReviewMode(false)
    setCurrentView('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Retake the current test
  const handleRetakeTest = () => {
    if (!activeTest || !activePaperKey) return
    persistClearAnswers(activeTest.test_id, activePaperKey)
    persistClearFlagged(activeTest.test_id, activePaperKey)
    scheduleAutoSync()
    setAnswers({})
    setFlagged({})
    setReviewMode(false)
    setSavedCounts(getAllSavedAnswerCounts())
    setPaperResetVersion((v) => v + 1)
    handleStartTest(activeTest, activePaperKey, examMode)
  }

  // Request undo/reset all answers & flags for current active paper
  const handleRequestResetActivePaper = () => {
    if (!activeTest || !activePaperKey) return
    setResetConfirmTarget({ type: 'active-paper' })
  }

  // Request undo/reset all saved progress & results for a specific test card on Dashboard
  const handleRequestResetDashboardTest = (testItem) => {
    if (!testItem?.test_id) return
    setResetConfirmTarget({ type: 'dashboard-test', test: testItem })
  }

  // Execute confirmed undo/reset
  const handleConfirmReset = () => {
    if (!resetConfirmTarget) return

    if (resetConfirmTarget.type === 'active-paper' && activeTest && activePaperKey) {
      persistClearAnswers(activeTest.test_id, activePaperKey)
      persistClearFlagged(activeTest.test_id, activePaperKey)
      setAnswers({})
      setFlagged({})
      setReviewMode(false)
      if (examMode === 'exam') {
        setTimeLeft(activePaperKey === 'listening' ? 30 * 60 : 45 * 60)
      }
      setPaperResetVersion((v) => v + 1)
      setProgress(getAllTestProgress())
      setSavedCounts(getAllSavedAnswerCounts())
      scheduleAutoSync()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (resetConfirmTarget.type === 'dashboard-test' && resetConfirmTarget.test) {
      persistClearTestProgress(resetConfirmTarget.test, { includeResults: true })
      setProgress(getAllTestProgress())
      setSavedCounts(getAllSavedAnswerCounts())
      setStats(getGlobalStats())
      scheduleAutoSync()
    }

    setResetConfirmTarget(null)
  }

  // Request navigate back to Dashboard
  const handleRequestNavigateHome = () => {
    if (examMode === 'exam' && !reviewMode && (currentView === 'reading' || currentView === 'listening')) {
      setExitExamConfirmOpen(true)
    } else {
      handleNavigateHome()
    }
  }

  // Navigate back to Dashboard directly
  const handleNavigateHome = () => {
    shouldRestoreDashboardScrollRef.current = true
    try {
      sessionStorage.removeItem(VIEW_SCROLL_KEY)
    } catch {}
    setCurrentView('dashboard')
    setActiveTest(null)
    setActivePaperKey('')
    setReviewMode(false)
    setProgress(getAllTestProgress())
    setSavedCounts(getAllSavedAnswerCounts())
    setStats(getGlobalStats())
  }

  // Toggle bilingual translation
  const handleToggleBilingual = () => {
    setBilingualMode((prev) => {
      const next = !prev
      saveSettings({ ...getSettings(), bilingual: next })
      return next
    })
    scheduleAutoSync()
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
        <Loader2 className="w-10 h-10 text-brand-600 animate-spin" />
        <div className="text-slate-600 font-medium font-lexend text-sm">
          Đang tải dữ liệu đề thi Cambridge A2 Key...
        </div>
      </div>
    )
  }

  // Error state
  if (error || !masterData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-coral-200 shadow-xl text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-coral-600 mx-auto" />
          <h2 className="text-xl font-bold text-slate-900">Không thể tải dữ liệu</h2>
          <p className="text-sm text-slate-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700 transition-colors cursor-pointer"
          >
            Tải lại trang
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-vietnam">
      {/* Universal Navbar */}
      <Navbar
        currentView={currentView}
        onNavigateHome={handleRequestNavigateHome}
        bilingualMode={bilingualMode}
        onToggleBilingual={handleToggleBilingual}
        stats={stats}
        activeTest={activeTest}
        activeTestTitle={activeTest?.title}
        activePaperName={activePaperKey === 'listening' ? 'Listening' : activePaperKey === 'writing' ? 'Writing Test 01' : activePaperKey === 'speaking' ? 'Speaking (25 Tests)' : 'Reading & Writing'}
        activePaperKey={activePaperKey}
        examMode={examMode}
        isMobileMode={isMobileMode}
        onToggleViewMode={handleToggleViewMode}
        onSwitchPaper={handleSwitchPaper}
        onOpenSyncModal={() => setSyncModalOpen(true)}
        syncState={{
          connected: Boolean(syncConfig.token),
          syncing: syncStatus.syncing,
          error: Boolean(syncStatus.error),
          lastSyncedAt: syncConfig.lastSyncedAt,
          githubUser: syncConfig.githubUser,
        }}
      />

      {/* Main Content Area */}
      <main ref={mainRef} className={isMobileMode ? 'flex-1 w-full max-w-lg mx-auto' : 'flex-1 w-full'}>
        {currentView === 'dashboard' && (
          <Dashboard
            tests={[...(masterData.tests || []), ...(masterData.online_tests || []), ...(masterData.final_ck_tests || [])]}
            sampleTest={masterData.sample_test}
            progress={progress}
            savedCounts={savedCounts}
            stats={stats}
            filter={dashboardFilter}
            onFilterChange={handleDashboardFilterChange}
            onStartTest={handleStartTest}
            onStartWriting={handleStartWriting}
            onStartSpeaking={handleStartSpeaking}
            onResetTest={handleRequestResetDashboardTest}
            isMobileMode={isMobileMode}
            onToggleViewMode={handleToggleViewMode}
          />
        )}

        {loadingTest && (currentView === 'reading' || currentView === 'listening') && (
          <ViewSkeleton isMobileMode={isMobileMode} currentView={currentView} />
        )}

        {!loadingTest && currentView === 'reading' && activeTest && (
          <Suspense fallback={<ViewSkeleton isMobileMode={isMobileMode} currentView="reading" />}>
            <ReadingView
              test={activeTest}
              paperKey={activePaperKey}
              answers={answers}
              flagged={flagged}
              onAnswer={handleAnswer}
              onToggleFlag={handleToggleFlag}
              onSubmit={handleRequestSubmit}
              bilingualMode={bilingualMode}
              examMode={examMode}
              timeLeft={timeLeft}
              isMobileMode={isMobileMode}
              onToggleViewMode={handleToggleViewMode}
              onSwitchPaper={handleSwitchPaper}
              reviewMode={reviewMode}
              result={currentResult}
              onBackToResult={handleBackToResult}
              onRetakeTest={handleRetakeTest}
              onResetPaper={handleRequestResetActivePaper}
              resetVersion={paperResetVersion}
            />
          </Suspense>
        )}

        {!loadingTest && currentView === 'listening' && activeTest && (
          <Suspense fallback={<ViewSkeleton isMobileMode={isMobileMode} currentView="listening" />}>
            <ListeningView
              test={activeTest}
              answers={answers}
              flagged={flagged}
              onAnswer={handleAnswer}
              onToggleFlag={handleToggleFlag}
              onSubmit={handleRequestSubmit}
              bilingualMode={bilingualMode}
              examMode={examMode}
              timeLeft={timeLeft}
              isMobileMode={isMobileMode}
              onToggleViewMode={handleToggleViewMode}
              onSwitchPaper={handleSwitchPaper}
              reviewMode={reviewMode}
              result={currentResult}
              onBackToResult={handleBackToResult}
              onRetakeTest={handleRetakeTest}
              onResetPaper={handleRequestResetActivePaper}
              resetVersion={paperResetVersion}
            />
          </Suspense>
        )}

        {currentView === 'writing' && (
          <Suspense fallback={<ViewSkeleton isMobileMode={isMobileMode} currentView="reading" />}>
            <WritingView
              onNavigateHome={handleNavigateHome}
              isMobileMode={isMobileMode}
            />
          </Suspense>
        )}

        {currentView === 'speaking' && (
          <Suspense fallback={<ViewSkeleton isMobileMode={isMobileMode} currentView="listening" />}>
            <SpeakingView
              onNavigateHome={handleNavigateHome}
              isMobileMode={isMobileMode}
            />
          </Suspense>
        )}

        {currentView === 'result' && (
          <Suspense fallback={<ViewSkeleton isMobileMode={isMobileMode} currentView="result" />}>
            <ResultView
              result={currentResult}
              test={activeTest}
              paperKey={activePaperKey}
              onRetakeTest={handleRetakeTest}
              onNavigateHome={handleNavigateHome}
              onStartOtherPaper={handleSwitchPaper}
              onReviewInTest={handleReviewInTest}
              isMobileMode={isMobileMode}
            />
          </Suspense>
        )}
      </main>

      {/* Submit Confirmation Modal (when questions remain unanswered) */}
      <ConfirmModal
        isOpen={submitConfirmOpen}
        onClose={() => setSubmitConfirmOpen(false)}
        onConfirm={handleSubmitTest}
        title="Xác nhận nộp bài thi"
        variant="warning"
        confirmText="Vẫn nộp bài"
        cancelText="Làm tiếp bài thi"
        description={
          <div>
            <p>
              Bạn còn <strong className="text-coral-600 font-bold">{unansweredQuestions.length} câu hỏi</strong> chưa điền đáp án 
              {unansweredQuestions.length > 0 && ` (câu ${unansweredQuestions.slice(0, 6).join(', ')}${unansweredQuestions.length > 6 ? '...' : ''})`}.
            </p>
            <p className="mt-1 text-slate-500 text-xs">
              Các câu chưa trả lời sẽ bị tính là sai khi chấm điểm. Bạn có chắc chắn muốn nộp bài ngay bây giờ?
            </p>
          </div>
        }
      />

      {/* Exit Exam Mode Confirmation Modal */}
      <ConfirmModal
        isOpen={exitExamConfirmOpen}
        onClose={() => setExitExamConfirmOpen(false)}
        onConfirm={handleNavigateHome}
        title="Tạm dừng bài thi tính giờ?"
        variant="danger"
        confirmText="Rời phòng thi"
        cancelText="Tiếp tục làm bài"
        description={
          <div>
            <p>
              Bạn đang trong chế độ <strong>Thi Thử Tính Giờ (Exam Mode)</strong>.
            </p>
            <p className="mt-1 text-slate-500 text-xs">
              Tiến độ bài làm đã được lưu vào máy, nhưng đồng hồ đếm ngược sẽ dừng lại. Bạn có chắc muốn quay về trang chủ không?
            </p>
          </div>
        }
      />

      {/* Undo / Reset All Answers Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(resetConfirmTarget)}
        onClose={() => setResetConfirmTarget(null)}
        onConfirm={handleConfirmReset}
        title={
          resetConfirmTarget?.type === 'dashboard-test'
            ? 'Hoàn tác & xóa bài làm của đề này?'
            : 'Hoàn tác & làm lại tất cả câu hỏi?'
        }
        variant="danger"
        confirmText="Xóa đáp án & làm lại"
        cancelText="Giữ lại bài làm"
        description={
          resetConfirmTarget?.type === 'dashboard-test' ? (
            <div>
              <p>
                Bạn có chắc muốn xóa toàn bộ đáp án đã lưu và điểm đã làm cho đề{' '}
                <strong className="text-slate-900">{resetConfirmTarget.test?.title}</strong> để làm lại từ đầu không?
              </p>
              <p className="mt-1 text-slate-500 text-xs">
                Thao tác này chỉ xóa tiến độ của riêng đề này (bao gồm cả Reading & Listening nếu có) và không ảnh hưởng tới các đề khác.
              </p>
            </div>
          ) : (
            <div>
              <p>
                Tất cả đáp án đã chọn/điền và các câu đang ghim trong{' '}
                <strong className="text-slate-900">
                  {activeTest?.title} ({activePaperKey === 'listening' ? 'Listening' : 'Reading & Writing'})
                </strong>{' '}
                sẽ được đặt lại về <strong className="text-coral-600">0 câu</strong>.
              </p>
              <p className="mt-1 text-slate-500 text-xs">
                Sau khi xác nhận, bạn có thể làm lại toàn bộ đề từ đầu như mới.
              </p>
            </div>
          )
        }
      />

      {/* GitHub Token Cloud Sync Modal (Lazy-loaded) */}
      <Suspense fallback={null}>
        {syncModalOpen && (
          <GitHubSyncModal
            isOpen={syncModalOpen}
            onClose={() => setSyncModalOpen(false)}
            syncStatus={syncStatus}
            onConfigChange={(nextCfg) => setSyncConfig(nextCfg)}
            onSyncComplete={(result) => {
              if (syncTimerRef.current) {
                clearTimeout(syncTimerRef.current)
                syncTimerRef.current = null
              }
              lastAutoSyncTriggerRef.current = Date.now()
              if (result?.config) {
                setSyncConfig(result.config)
              }
              setSyncStatus({ syncing: false, error: null })
              refreshStateFromStorage()
            }}
          />
        )}
      </Suspense>

      {/* Floating View Switcher Button (Desktop <-> Mobile) */}
      <div className="fixed bottom-4 right-4 z-50 print:hidden">
        <button
          type="button"
          onClick={handleToggleViewMode}
          className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-900/90 hover:bg-slate-900 text-white shadow-xl shadow-slate-900/25 backdrop-blur-md border border-slate-700/50 text-xs font-bold transition-all cursor-pointer hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-500"
          title={isMobileMode ? "Bấm để đổi sang giao diện Máy tính" : "Bấm để đổi sang giao diện Điện thoại"}
        >
          {isMobileMode ? (
            <>
              <Monitor className="w-4 h-4 text-sunny-400" />
              <span className="hidden sm:inline">Giao diện:</span>
              <span className="text-sunny-300">Máy tính 💻</span>
            </>
          ) : (
            <>
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Giao diện:</span>
              <span className="text-emerald-300">Điện thoại 📱</span>
            </>
          )}
          <span className="sr-only"> — Chuyển đổi giao diện Điện thoại và Máy tính</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-600 font-medium">
        <p>A2 Key Master — Nền tảng ôn thi tiếng Anh Cambridge A2 Key for Schools (KET) dành cho học sinh.</p>
        <p className="mt-1 text-slate-600">Dữ liệu trích xuất từ giáo trình <em>Ready for A2 Key for Schools</em> (Valentina Chen, ELI Publishing) & Đề mẫu giữa kỳ.</p>
      </footer>
    </div>
  )
}
