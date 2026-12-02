import React, { useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4A857]/40 bg-[#2A1D15] px-3.5 py-2 text-xs font-semibold text-[#F6EFE6] transition-colors duration-150 hover:border-[#D4A857] hover:bg-[#3D2B20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857] whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4 text-[#D4A857]" aria-hidden="true" />
        <span>تثبيت التطبيق</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D4A857]/40 bg-[#2A1D15] px-3.5 py-2 text-xs font-semibold text-[#F6EFE6] transition-colors duration-150 hover:border-[#D4A857] hover:bg-[#3D2B20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A857] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4 text-[#D4A857]" aria-hidden="true" />
          <span>تثبيت التطبيق</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-[#D4A857]/25 bg-[#1E140E] p-6 text-[#F6EFE6] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 id="ios-install-title" className="font-display text-lg font-bold text-[#F6EFE6]">
                  تثبيت كافيهوليك على جهازك
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="إغلاق"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#C9BAAB] transition-colors hover:bg-[#2A1D15] hover:text-[#F6EFE6]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#D5C6B3]">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#D4A857] tabular-nums">1.</span>
                  <span>
                    اضغط على زر المشاركة <Share className="inline h-4 w-4 text-[#D4A857] mx-0.5" aria-hidden="true" /> في شريط متصفح Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#D4A857] tabular-nums">2.</span>
                  <span>اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).</span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[44px] rounded-xl bg-[#D4A857] px-4 py-2.5 text-sm font-bold text-[#160F0B] transition-colors hover:bg-[#E2BA70]"
              >
                حسناً
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-16 left-4 right-4 sm:left-auto sm:right-6 z-50 flex items-center gap-2 rounded-xl border border-[#D4A857]/30 bg-[#2A1D15] px-4 py-2.5 text-xs font-medium text-[#F6EFE6] shadow-lg"
    >
      <WifiOff className="h-4 w-4 text-[#D4A857] shrink-0" aria-hidden="true" />
      <span>وضع عدم الاتصال — يتم عرض القائمة المحفوظة محلياً</span>
    </div>
  );
};
