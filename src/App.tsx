import React, { useState } from 'react';
import { PlusCircle, Sparkles, Check, Copy, RotateCcw, BookOpen } from 'lucide-react';
import { BackgroundDecor } from './components/BackgroundDecor.tsx';
import { Header } from './components/Header.tsx';
import { CaseCard } from './components/CaseCard.tsx';
import { AlertModal } from './components/AlertModal.tsx';
import { OfflineIndicator } from './components/OfflineIndicator.tsx';
import { MbdCase } from './types.ts';

function getTodayString(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export default function App() {
  const [cases, setCases] = useState<MbdCase[]>([
    { id: '1', name: '', date: getTodayString(), reason: '' },
  ]);
  const [resultText, setResultText] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [modal, setModal] = useState<{ isOpen: boolean; message: string }>({
    isOpen: false,
    message: '',
  });

  const showModal = (message: string) => {
    setModal({ isOpen: true, message });
  };

  const closeModal = () => {
    setModal({ isOpen: false, message: '' });
  };

  const handleAddCase = () => {
    const newCase: MbdCase = {
      id: Date.now().toString(),
      name: '',
      date: getTodayString(),
      reason: '',
    };
    setCases((prev) => [...prev, newCase]);
  };

  const handleRemoveCase = (id: string) => {
    if (cases.length <= 1) return;
    setCases((prev) => prev.filter((c) => c.id !== id));
  };

  const handleUpdateCase = (id: string, updates: Partial<MbdCase>) => {
    setCases((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const handleReset = () => {
    setCases([{ id: Date.now().toString(), name: '', date: getTodayString(), reason: '' }]);
    setResultText('');
    setCopied(false);
  };

  const handleFillSample = () => {
    setCases([
      {
        id: '1',
        name: '陳大山',
        date: getTodayString(),
        reason: '病況穩定出院',
      },
      {
        id: '2',
        name: '王小梅',
        date: getTodayString(),
        reason: '返家自我照護，門診追蹤',
      },
    ]);
  };

  const copyToClipboard = async (text: string) => {
    let success = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        success = true;
      } catch (err) {
        console.warn('Clipboard API error, trying fallback', err);
      }
    }

    if (!success) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch (err) {
        console.error('Fallback copy failed', err);
      }
    }

    if (success) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 3000);
    } else {
      showModal('複製失敗，請手動選取並複製右側文字框內容。');
    }
  };

  const handleGenerateAndCopy = () => {
    let isValid = true;

    for (const c of cases) {
      if (!c.name.trim() || !c.date.trim() || !c.reason.trim()) {
        isValid = false;
        break;
      }
    }

    if (!isValid) {
      showModal('請完整填寫所有個案的欄位資訊（個案姓名、出院日期、出院原因），才能跟著眼鏡小烏龜出發送出通知！');
      return;
    }

    const outputLines: string[] = ['🏥 【MBD通知】 🏥\n'];

    cases.forEach((c) => {
      outputLines.push('──────');
      outputLines.push(`👤 個案：${c.name.trim()}`);
      outputLines.push(`📅 出院日期：${c.date.trim()}`);
      outputLines.push(`📝 出院原因：${c.reason.trim()}`);
    });

    const finalResult = outputLines.join('\n');
    setResultText(finalResult);
    copyToClipboard(finalResult);
  };

  return (
    <div className="min-h-screen text-[#2B211A] px-4 py-5 sm:px-6 sm:py-8 relative">
      <BackgroundDecor />

      <div className="max-w-5xl mx-auto relative z-10">
        <Header />

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Left Column: Case Editors & Primary Actions */}
          <div className="lg:col-span-7 space-y-4">
            {/* Clean toolbar with unboxed metadata */}
            <div className="flex items-center justify-between gap-3 px-0.5 flex-wrap">
              <div className="text-sm font-bold text-[#2B211A] flex items-center gap-2 tabular-nums">
                <span>冒險隊伍</span>
                <span aria-hidden="true" className="text-[#84705E]">·</span>
                <span className="text-[#5E4B3C] font-medium">目前共 {cases.length} 組個案</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFillSample}
                  className="pen-btn-ghost text-xs font-bold px-3 py-2 min-h-[38px] rounded-xl cursor-pointer whitespace-nowrap"
                  title="填入範例資料"
                >
                  填入範例
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="pen-btn-ghost text-xs font-bold px-3 py-2 min-h-[38px] rounded-xl flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  title="重設所有資料"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#5E4B3C]" />
                  <span>重設</span>
                </button>
              </div>
            </div>

            <div id="casesContainer" className="space-y-4">
              {cases.map((c, index) => (
                <CaseCard
                  key={c.id}
                  index={index + 1}
                  caseData={c}
                  onChange={(updates) => handleUpdateCase(c.id, updates)}
                  onDelete={() => handleRemoveCase(c.id)}
                  canDelete={cases.length > 1}
                />
              ))}
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                id="addCaseBtn"
                onClick={handleAddCase}
                className="pen-btn-secondary w-full py-3.5 px-4 min-h-[48px] rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <PlusCircle className="w-4 h-4 text-[#2B211A]" />
                <span>新增個案套組</span>
              </button>

              <button
                type="button"
                id="generateBtn"
                onClick={handleGenerateAndCopy}
                className="pen-btn-primary w-full py-3.5 px-4 min-h-[48px] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-[#FBF3DB]" />
                <span>產生並複製通知文字</span>
              </button>
            </div>
          </div>

          {/* Right Column: Ruled Journal Output Preview & Storybook Guide */}
          <div className="lg:col-span-5 space-y-4">
            <div className="pen-wash-card p-5 rounded-2xl">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#3B2E25]/15">
                <label
                  htmlFor="resultOutput"
                  className="font-storybook text-base font-bold text-[#2B211A] flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-[#C23E34]" />
                  <span>冒險通知書預覽</span>
                </label>

                <div className="flex items-center gap-2">
                  <span
                    id="copyTip"
                    className={`text-xs text-[#3D5A36] font-bold transition-all duration-200 flex items-center gap-1 ${
                      copied ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 text-[#3D5A36]" />
                    <span>已成功複製</span>
                  </span>

                  {resultText && (
                    <button
                      type="button"
                      onClick={() => copyToClipboard(resultText)}
                      className="pen-btn-ghost text-xs font-bold px-2.5 py-1.5 min-h-[34px] rounded-lg flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      title="再次複製"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#5E4B3C]" />
                      <span>複製</span>
                    </button>
                  )}
                </div>
              </div>

              <textarea
                id="resultOutput"
                readOnly
                rows={11}
                value={resultText}
                className="pen-journal-textarea font-mono-tabular w-full p-4 border-[1.5px] border-[#5E4B3C] rounded-xl text-sm text-[#2B211A] placeholder-[#9E8B78] focus:outline-none focus:border-[#C23E34] resize-y"
                placeholder="填寫左側個案資料並點擊「產生並複製通知文字」後，這裡會顯示整齊排版的通知書內容..."
              />
            </div>

            {/* Quiet Storybook Adventure Notes */}
            <aside className="pen-wash-card p-4 rounded-2xl flex items-center gap-3.5">
              <img
                src="/icon.svg"
                alt="抱大蘋果的可愛烏龜"
                className="w-12 h-12 rounded-xl border border-[#3B2E25]/50 bg-[#F6EFE0] object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="text-xs text-[#5E4B3C] leading-relaxed">
                <p className="font-bold text-[#2B211A] mb-0.5">
                  小烏龜的貼心小叮嚀
                </p>
                <p>
                  可同時新增多位出院個案，產生後會自動複製到剪貼簿，直接貼進 LINE 或院內訊息即可傳送。
                </p>
              </div>
            </aside>
          </div>
        </main>
      </div>

      <AlertModal
        isOpen={modal.isOpen}
        message={modal.message}
        onClose={closeModal}
      />
      <OfflineIndicator />
    </div>
  );
}
