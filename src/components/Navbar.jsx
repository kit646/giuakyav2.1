import React from 'react'
import { GraduationCap, Flame, Award, Languages, ArrowLeft, Smartphone, Monitor, Cloud, RefreshCw } from 'lucide-react'

export default function Navbar({
  currentView,
  onNavigateHome,
  bilingualMode,
  onToggleBilingual,
  stats,
  activeTest,
  activeTestTitle,
  activePaperName,
  activePaperKey,
  examMode,
  isMobileMode,
  onToggleViewMode,
  onSwitchPaper,
  onOpenSyncModal,
  syncState
}) {
  const isTakingTest = currentView === 'reading' || currentView === 'listening' || currentView === 'writing' || currentView === 'speaking'
  const hasBothPapers = Boolean(activeTest && (activeTest.papers?.reading_and_writing || activeTest.papers?.reading) && activeTest.papers?.listening)
  const otherPaperKey = activePaperKey === 'listening'
    ? (activeTest?.papers?.reading ? 'reading' : 'reading_and_writing')
    : 'listening'

  return (
      <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all ${
        isMobileMode ? 'h-14 px-3' : 'h-16 px-4 sm:px-6 lg:px-8'
      }`}>
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Left: Brand or Back Button */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            {isTakingTest && (
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-xl transition-colors cursor-pointer shrink-0"
                title="Quay về danh sách đề thi"
                aria-label="Quay về danh sách đề thi"
              >
                <ArrowLeft className="w-4 h-4 text-slate-600" />
                <span className="hidden sm:inline">Trang chủ</span>
              </button>
            )}

            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-2 text-left cursor-pointer group focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-xl p-1 min-w-0"
              title="Về trang chủ A2 Key Master"
            >
              <div className={`${isMobileMode ? 'w-8 h-8 rounded-lg' : 'w-10 h-10 rounded-xl'} bg-brand-600 text-white flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform`}>
                <GraduationCap className={isMobileMode ? 'w-5 h-5' : 'w-6 h-6'} />
              </div>
              <div className="min-w-0">
                <div className={`font-lexend font-bold leading-tight text-slate-900 group-hover:text-brand-600 transition-colors truncate ${
                  isMobileMode ? 'text-sm max-w-[120px] sm:max-w-xs' : 'text-lg'
                }`}>
                  {isTakingTest && activeTestTitle ? activeTestTitle : 'A2 Key Master'}
                </div>
                <div className="text-[11px] text-slate-500 font-medium truncate flex items-center gap-1.5">
                  {isTakingTest && activePaperName ? (
                    <>
                      <span className="text-brand-600 font-semibold">{activePaperName}</span>
                      {hasBothPapers && onSwitchPaper && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            onSwitchPaper(otherPaperKey)
                          }}
                          className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold border border-slate-200 transition-colors cursor-pointer"
                          title="Đổi sang phần kỹ năng còn lại"
                        >
                          Đổi sang {activePaperKey === 'listening' ? '📖 Đọc' : '🎧 Nghe'}
                        </button>
                      )}
                    </>
                  ) : (
                    'Luyện Thi A2.1'
                  )}
                </div>
              </div>
              <span className="sr-only"> — Về trang chủ</span>
            </button>
          </div>

          {/* Center / Right: Mode Tag & View Switch & Bilingual Switch & Stats */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Exam Mode Tag */}
            {isTakingTest && (
              <div className={`px-2 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 shrink-0 ${
                examMode === 'exam' 
                  ? 'bg-sunny-100 text-sunny-800 border border-sunny-300' 
                  : 'bg-brand-50 text-brand-700 border border-brand-200'
              }`}>
                <span className={`w-2 h-2 rounded-full ${examMode === 'exam' ? 'bg-sunny-500 animate-pulse' : 'bg-brand-500'}`} />
                <span className="hidden md:inline">{examMode === 'exam' ? 'Thi Thử (Tính giờ)' : 'Luyện Tập Tự Do'}</span>
              </div>
            )}

            {/* Cloud Sync Button (GitHub Token) */}
            {onOpenSyncModal && (
              <button
                type="button"
                onClick={onOpenSyncModal}
                className={`relative inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                  syncState?.error
                    ? 'bg-coral-50 text-coral-800 border border-coral-300 hover:bg-coral-100'
                    : syncState?.connected
                      ? 'bg-brand-50 text-brand-800 border border-brand-200 hover:bg-brand-100'
                      : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
                }`}
                title={
                  syncState?.syncing
                    ? 'Đang đồng bộ dữ liệu với GitHub Cloud...'
                    : syncState?.error
                      ? 'Đồng bộ gặp lỗi — Bấm để kiểm tra GitHub Token'
                      : syncState?.connected
                        ? `Đã kết nối GitHub (@${syncState.githubUser || 'Cloud'}) — Bấm để đồng bộ`
                        : 'Kết nối GitHub Token để đồng bộ giữa Laptop & Điện thoại'
                }
              >
                {syncState?.syncing ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-brand-600" />
                ) : (
                  <Cloud
                    className={`w-3.5 h-3.5 ${
                      syncState?.error
                        ? 'text-coral-600'
                        : syncState?.connected
                          ? 'text-brand-600'
                          : 'text-slate-600'
                    }`}
                  />
                )}
                <span className={isMobileMode ? 'sr-only' : 'hidden md:inline'}>
                  {syncState?.syncing ? 'Đang đồng bộ...' : 'Đồng bộ'}
                </span>
                <span className="sr-only"> dữ liệu qua GitHub Token</span>
                {(syncState?.connected || syncState?.error) && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      syncState?.error
                        ? 'bg-coral-500'
                        : syncState?.syncing
                          ? 'bg-sunny-500 animate-pulse'
                          : 'bg-emerald-500'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </button>
            )}

            {/* BUTTON 1: Switch between Desktop Mode and Mobile Mode */}
            <button
              type="button"
              onClick={onToggleViewMode}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                isMobileMode
                  ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
              title={isMobileMode ? "Đang ở chế độ Điện thoại (Bấm để chuyển sang Máy tính)" : "Đang ở chế độ Máy tính (Bấm để chuyển sang Điện thoại)"}
            >
              {isMobileMode ? (
                <>
                  <Smartphone className="w-3.5 h-3.5 text-white" />
                  <span>ĐT</span>
                </>
              ) : (
                <>
                  <Monitor className="w-3.5 h-3.5 text-slate-600" />
                  <span className="hidden sm:inline">Máy tính</span>
                  <span className="sm:hidden">PC</span>
                </>
              )}
              <span className="sr-only"> — Chuyển đổi giao diện</span>
            </button>

            {/* Bilingual Toggle Button */}
            <button
              type="button"
              onClick={onToggleBilingual}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                bilingualMode 
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 shadow-2xs' 
                  : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
              }`}
              title="Bật/Tắt hiển thị lời giải nghĩa tiếng Việt"
              aria-pressed={bilingualMode}
            >
              <Languages className={`w-3.5 h-3.5 ${bilingualMode ? 'text-emerald-600' : 'text-slate-600'}`} />
              <span className="hidden md:inline">Song ngữ:</span>
              <span className="font-bold">{bilingualMode ? 'VI' : 'EN'}</span>
              <span className="sr-only"> ({bilingualMode ? 'BẬT' : 'TẮT'})</span>
            </button>

            {/* Streak Badge (hidden on mobile) */}
            {!isMobileMode && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-sunny-50 text-sunny-800 border border-sunny-200 rounded-xl text-xs font-semibold">
                <Flame className="w-4 h-4 text-sunny-500 fill-sunny-500" />
                <span>{stats?.streakDays || 3} ngày</span>
              </div>
            )}

            {/* Cambridge Average Score Badge (hidden on mobile) */}
            {!isMobileMode && stats?.totalTestsCompleted > 0 && (
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-brand-50 text-brand-800 border border-brand-200 rounded-xl text-xs font-medium">
                <Award className="w-4 h-4 text-brand-600" />
                <span>ĐTB: <strong className="font-bold">{stats.averageScore}/100</strong></span>
              </div>
            )}
          </div>

        </div>
      </header>
  )
}
