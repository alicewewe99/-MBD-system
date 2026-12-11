import React, { useState } from 'react';
import { PWAInstallButton } from './PWAInstallButton.tsx';
import heroIllustration from '../assets/images/turtle_glasses_mario_hero_1797002171894.jpg';

export const Header: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <header className="mb-7">
      {/* Clean single-row top utility bar */}
      <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#3B2E25]/15">
        <a
          href="/"
          className="flex items-center gap-2.5 text-[#2B211A] whitespace-nowrap shrink-0 group"
        >
          <img
            src="/icon.svg"
            alt="抱大蘋果的小烏龜桌面圖示"
            className="w-8 h-8 rounded-lg border border-[#3B2E25]/60 bg-[#FCF9F1] object-contain group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
          <span className="font-storybook text-lg font-bold tracking-tight">
            MBD 通知系統
          </span>
        </a>

        <PWAInstallButton />
      </div>

      {/* Classic Pen & Light Wash Storybook Hero */}
      <div className="pen-wash-card rounded-2xl p-5 sm:p-7 overflow-hidden relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left Typography Zone */}
          <div className="md:col-span-7 space-y-3 text-center md:text-left">
            <p className="text-xs font-medium tracking-wide text-[#5E4B3C]">
              經典鋼筆淡彩繪本 · 瑪利歐冒險篇
            </p>

            <h1 className="font-storybook text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2B211A] leading-tight text-balance">
              眼鏡小烏龜的出院護航冒險
            </h1>

            <p className="text-sm sm:text-base text-[#5E4B3C] leading-relaxed max-w-xl mx-auto md:mx-0">
              輕輕推好圓框眼鏡、背起帆布小包，跟著小烏龜沿著紅蘑菇與綠水管小徑前進。輕鬆登錄每位出院個案，一鍵產出清楚整齊的 MBD 通知書。
            </p>

            <div className="pt-1 flex items-center justify-center md:justify-start gap-2.5 text-xs text-[#6E5A49] flex-wrap">
              <span>多組個案批次編輯</span>
              <span aria-hidden="true">·</span>
              <span>快捷日期與出院原因</span>
              <span aria-hidden="true">·</span>
              <span>一鍵複製標準格式</span>
            </div>
          </div>

          {/* Right Picturebook Illustration Frame */}
          <div className="md:col-span-5">
            <div className="relative rounded-xl overflow-hidden border-[1.5px] border-[#3B2E25] bg-[#FAF4E6] shadow-sm aspect-[4/3]">
              {!imgError ? (
                <img
                  src={heroIllustration}
                  alt="經典鋼筆淡彩繪本風格：可愛卡通烏龜推眼鏡，走在充滿紅蘑菇、綠水管與金幣的瑪利歐冒險小徑上"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#DCEAF0] via-[#FAF4E6] to-[#D8E6CC] text-center">
                  <svg viewBox="0 0 120 90" className="w-28 h-20 mb-1" fill="none">
                    <ellipse cx="60" cy="52" rx="30" ry="22" fill="#BDD19D" stroke="#3B2E25" strokeWidth="2.5" />
                    <circle cx="48" cy="48" r="7" fill="#FFFDF8" stroke="#3B2E25" strokeWidth="2" />
                    <circle cx="68" cy="48" r="7" fill="#FFFDF8" stroke="#3B2E25" strokeWidth="2" />
                    <path d="M55,48 L61,48" stroke="#3B2E25" strokeWidth="2" />
                    <path d="M40,28 C44,18 72,18 76,28 Z" fill="#DF5D51" stroke="#3B2E25" strokeWidth="2" />
                  </svg>
                  <span className="font-storybook text-xs font-bold text-[#2B211A]">
                    眼鏡小烏龜冒險中
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
