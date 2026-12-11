import React, { useState } from 'react';
import { Download, Monitor, Smartphone, X, Check } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall.ts';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  const handleInstallClick = async () => {
    if (isInstallable) {
      const success = await install();
      if (!success) {
        setShowGuide(true);
      }
    } else {
      setShowGuide(true);
    }
  };

  if (isInstalled) {
    return (
      <div className="flex items-center gap-1.5 text-xs font-bold text-[#3D5A36] whitespace-nowrap shrink-0">
        <Check className="w-4 h-4 text-[#4B7043]" />
        <span>已安裝為桌面應用</span>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        id="pwaInstallBtn"
        onClick={handleInstallClick}
        className="pen-btn-ghost group flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl shadow-xs cursor-pointer whitespace-nowrap shrink-0"
        title="將抱著大蘋果的可愛烏龜 MBD通知系統加入桌面"
      >
        <img
          src="/icon.svg"
          alt="可愛卡通烏龜拿著大蘋果桌面圖示"
          className="w-5 h-5 rounded-md object-contain border border-[#5E4B3C]/40 group-hover:scale-105 transition-transform"
          referrerPolicy="no-referrer"
        />
        <span className="text-xs font-bold text-[#2B211A] flex items-center gap-1.5">
          <Download className="w-3.5 h-3.5 text-[#C23E34]" />
          <span>加到桌面圖示</span>
        </span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 bg-[#2B211A]/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 transition-opacity"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-[#FCF9F1] rounded-2xl p-6 max-w-md w-full shadow-2xl border-2 border-[#3B2E25] text-left relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="absolute top-3.5 right-3.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-[#5E4B3C] hover:text-[#2B211A] hover:bg-[#EFE6D2] transition-colors cursor-pointer"
              aria-label="關閉"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 mb-5 pr-8">
              <img
                src="/pwa-192x192.png"
                alt="抱大蘋果的可愛烏龜桌面圖示"
                className="w-16 h-16 rounded-2xl shadow-sm border-[1.5px] border-[#3B2E25] bg-[#F6EFE0] object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-storybook text-lg font-bold text-[#2B211A]">
                  將蘋果小烏龜加入桌面
                </h3>
                <p className="text-xs font-medium text-[#5E4B3C] mt-0.5">
                  隨點即開・離線也能快速填寫與複製通知
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs text-[#2B211A]">
              <div className="bg-[#FFFDF8] p-3.5 rounded-xl border border-[#84705E]/40">
                <div className="font-bold text-[#2B211A] flex items-center gap-1.5 mb-1.5">
                  <Monitor className="w-4 h-4 text-[#C23E34]" />
                  <span>電腦（Chrome / Edge / Safari）</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-[#5E4B3C] leading-relaxed">
                  <li>
                    若網址列右側出現 <strong className="text-[#C23E34]">「安裝」</strong> 圖示，直接點擊即可建立桌面捷徑。
                  </li>
                  <li>
                    或點擊右上角選單「⋮」➜「儲存並分享」➜「安裝為應用程式」。
                  </li>
                </ol>
              </div>

              <div className="bg-[#FFFDF8] p-3.5 rounded-xl border border-[#84705E]/40">
                <div className="font-bold text-[#2B211A] flex items-center gap-1.5 mb-1.5">
                  <Smartphone className="w-4 h-4 text-[#4B7043]" />
                  <span>iPhone / iPad（Safari）</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-[#5E4B3C] leading-relaxed">
                  <li>點擊 Safari 底部工具列中央的 <strong>「分享」</strong> 按鈕。</li>
                  <li>向下滑動並點選 <strong>「加入主畫面」</strong>（Add to Home Screen）。</li>
                  <li>點擊右上角「新增」，抱著大蘋果的可愛烏龜就會出現在桌面。</li>
                </ol>
              </div>

              <div className="bg-[#FFFDF8] p-3.5 rounded-xl border border-[#84705E]/40">
                <div className="font-bold text-[#2B211A] flex items-center gap-1.5 mb-1.5">
                  <Smartphone className="w-4 h-4 text-[#B68428]" />
                  <span>Android 手機（Chrome）</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-[#5E4B3C] leading-relaxed">
                  <li>點擊 Chrome 右上角選單「⋮」。</li>
                  <li>選擇 <strong>「安裝應用程式」</strong> 或 <strong>「新增至主螢幕」</strong>。</li>
                </ol>
              </div>
            </div>

            {isInstallable && (
              <button
                type="button"
                onClick={async () => {
                  await install();
                  setShowGuide(false);
                }}
                className="pen-btn-primary w-full mt-4 py-3 min-h-[44px] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>立即啟動瀏覽器安裝</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full mt-2.5 py-2.5 min-h-[40px] text-center text-xs font-bold text-[#5E4B3C] hover:text-[#2B211A] transition-colors cursor-pointer"
            >
              關閉說明
            </button>
          </div>
        </div>
      )}
    </>
  );
};
