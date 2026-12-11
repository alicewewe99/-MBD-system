import React from 'react';
import { Trash2, Calendar, User, FileText } from 'lucide-react';
import { MbdCase } from '../types.ts';

interface CaseCardProps {
  index: number;
  caseData: MbdCase;
  onChange: (updates: Partial<MbdCase>) => void;
  onDelete: () => void;
  canDelete: boolean;
}

const COMMON_REASONS = [
  '病況穩定出院',
  '返家療養',
  '轉院進一步治療',
  '定期門診追蹤',
];

export const CaseCard: React.FC<CaseCardProps> = ({
  index,
  caseData,
  onChange,
  onDelete,
  canDelete,
}) => {
  const setQuickDate = (daysFromToday: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysFromToday);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    onChange({ date: `${yyyy}-${mm}-${dd}` });
  };

  return (
    <section
      id={`case-card-${caseData.id}`}
      className="pen-wash-card p-5 rounded-2xl relative"
    >
      {/* Card Top Row: Chapter-style heading + optional delete button */}
      <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-[#3B2E25]/15">
        <div className="flex items-center gap-2.5">
          {/* Tiny hand-inked mushroom chapter icon */}
          <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
            <path
              d="M4,15 C4,8 9,4 14,4 C19,4 24,8 24,15 C20,17 8,17 4,15 Z"
              fill="#DF5D51"
              stroke="#3B2E25"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="10.5" cy="10" r="2.2" fill="#FFFDF8" />
            <circle cx="17.5" cy="11" r="1.8" fill="#FFFDF8" />
            <path
              d="M10,16 L9,23 C9,24.5 19,24.5 19,23 L18,16"
              fill="#F4E8CE"
              stroke="#3B2E25"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
          <h3 className="font-storybook text-base font-bold text-[#2B211A] tabular-nums">
            第 {index} 站 · 冒險個案資料
          </h3>
        </div>

        {canDelete && (
          <button
            type="button"
            id={`remove-case-btn-${caseData.id}`}
            onClick={onDelete}
            className="min-w-[44px] min-h-[44px] -mr-2 -my-2 flex items-center justify-center rounded-xl text-[#6E5A49] hover:text-[#B9382E] hover:bg-[#F5E0DC] transition-colors cursor-pointer"
            title="刪除此組"
            aria-label={`刪除第 ${index} 組個案`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor={`case-name-${caseData.id}`}
            className="text-xs font-bold text-[#2B211A] mb-1.5 flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5 text-[#5E4B3C]" />
            <span>個案姓名</span>
          </label>
          <input
            type="text"
            id={`case-name-${caseData.id}`}
            value={caseData.name}
            onChange={(e) => onChange({ name: e.target.value })}
            autoComplete="off"
            className="case-name w-full px-3.5 py-2.5 min-h-[44px] bg-[#FFFDF8] border-[1.5px] border-[#5E4B3C] rounded-xl focus:outline-none focus:border-[#C23E34] focus:ring-2 focus:ring-[#D94F44]/20 text-sm text-[#2B211A] placeholder-[#9E8B78] transition-colors"
            placeholder="請輸入個案姓名（例如：林小明）"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <div className="flex items-center justify-between mb-1.5 gap-2">
              <label
                htmlFor={`case-date-${caseData.id}`}
                className="text-xs font-bold text-[#2B211A] flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#5E4B3C]" />
                <span>出院日期</span>
              </label>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setQuickDate(0)}
                  className="text-[11px] font-bold bg-[#F3E6C8] hover:bg-[#EAD6A8] text-[#2B211A] px-2 py-0.5 rounded-md border border-[#5E4B3C]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  今天
                </button>
                <button
                  type="button"
                  onClick={() => setQuickDate(1)}
                  className="text-[11px] font-bold bg-[#F3E6C8] hover:bg-[#EAD6A8] text-[#2B211A] px-2 py-0.5 rounded-md border border-[#5E4B3C]/60 transition-colors cursor-pointer whitespace-nowrap"
                >
                  明天
                </button>
              </div>
            </div>
            <input
              type="date"
              id={`case-date-${caseData.id}`}
              value={caseData.date}
              onChange={(e) => onChange({ date: e.target.value })}
              autoComplete="off"
              className="case-date font-mono-tabular w-full px-3.5 py-2.5 min-h-[44px] bg-[#FFFDF8] border-[1.5px] border-[#5E4B3C] rounded-xl focus:outline-none focus:border-[#C23E34] focus:ring-2 focus:ring-[#D94F44]/20 text-sm text-[#2B211A] transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor={`case-reason-${caseData.id}`}
              className="text-xs font-bold text-[#2B211A] mb-1.5 flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#5E4B3C]" />
              <span>出院原因</span>
            </label>
            <input
              type="text"
              id={`case-reason-${caseData.id}`}
              value={caseData.reason}
              onChange={(e) => onChange({ reason: e.target.value })}
              autoComplete="off"
              className="case-reason w-full px-3.5 py-2.5 min-h-[44px] bg-[#FFFDF8] border-[1.5px] border-[#5E4B3C] rounded-xl focus:outline-none focus:border-[#C23E34] focus:ring-2 focus:ring-[#D94F44]/20 text-sm text-[#2B211A] placeholder-[#9E8B78] transition-colors"
              placeholder="請輸入出院原因"
            />
          </div>
        </div>

        {/* Quick reason buttons */}
        <div className="pt-1 flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-medium text-[#5E4B3C] mr-1">常用原因：</span>
          {COMMON_REASONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onChange({ reason: r })}
              className="text-xs font-medium bg-[#FAF3E3] hover:bg-[#E7EEDB] text-[#2B211A] px-2.5 py-1.5 rounded-lg border border-[#5E4B3C]/45 transition-colors cursor-pointer whitespace-nowrap"
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
