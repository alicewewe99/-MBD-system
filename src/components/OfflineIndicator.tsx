import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus.ts';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-[#FCF9F1] border-[1.5px] border-[#3B2E25] px-3.5 py-2 text-xs font-bold text-[#2B211A] shadow-lg">
      <WifiOff className="w-4 h-4 text-[#C23E34]" />
      <span>離線模式中 · 仍可正常產生與複製 MBD 通知</span>
    </div>
  );
};
