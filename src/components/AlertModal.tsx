import React, { useEffect } from 'react';

interface AlertModalProps {
  isOpen: boolean;
  message: string;
  onClose: () => void;
}

export const AlertModal: React.FC<AlertModalProps> = ({ isOpen, message, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="customModal"
      className="fixed inset-0 bg-[#2B211A]/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 transition-opacity"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-[#FCF9F1] rounded-2xl p-6 max-w-sm w-full shadow-2xl border-2 border-[#3B2E25] text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fine-pen turtle glasses emblem */}
        <div className="w-16 h-16 rounded-2xl bg-[#F4E8CE] border-[1.5px] border-[#3B2E25] flex items-center justify-center mx-auto mb-3.5">
          <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" aria-hidden="true">
            <circle cx="22" cy="34" r="10" fill="#DCEAF0" stroke="#3B2E25" strokeWidth="2.4" />
            <circle cx="42" cy="34" r="10" fill="#DCEAF0" stroke="#3B2E25" strokeWidth="2.4" />
            <path d="M32,33 Q32,29 33,33" stroke="#3B2E25" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M16,20 C22,12 42,12 48,20" fill="#DF5D51" stroke="#3B2E25" strokeWidth="2" />
          </svg>
        </div>
        <h4 className="font-storybook text-lg font-bold text-[#2B211A] mb-2">小烏龜冒險提醒</h4>
        <p id="modalMessage" className="text-sm text-[#5E4B3C] mb-6 leading-relaxed">
          {message}
        </p>
        <button
          type="button"
          id="modalCloseBtn"
          onClick={onClose}
          className="pen-btn-primary w-full py-3 min-h-[44px] text-white rounded-xl font-bold text-sm cursor-pointer"
        >
          確定了解
        </button>
      </div>
    </div>
  );
};
