import React, { useState } from 'react';
import { X, Star, CheckCircle2, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { ALPHABET_CURRICULUM } from '../data/curriculum';
import { ChildProgress } from '../hooks/useProgress';

interface ProgressModalProps {
  isOpen: boolean;
  progress: ChildProgress;
  onClose: () => void;
  onToggleSpeechSlow: () => void;
  onToggleSoundEffects: () => void;
  onResetProgress: () => void;
}

export const ProgressModal: React.FC<ProgressModalProps> = ({
  isOpen,
  progress,
  onClose,
  onToggleSpeechSlow,
  onToggleSoundEffects,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 id="progress-modal-title" className="text-xl font-bold text-slate-900">
              تقرير تقدم الطفل والإعدادات
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              يتم حفظ تقدم الطفل تلقائياً على هذا الجهاز
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="إغلاق النافذة"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>مجموع النجوم</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {progress.stars}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200">
            <div className="text-xs font-semibold text-sky-800">حروف متقنة</div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {progress.practicedLetters.length} / 26
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
            <div className="text-xs font-semibold text-emerald-800">كلمات محفوظة</div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {progress.masteredWords.length}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs font-semibold text-slate-700">كلمات مدمجة</div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {progress.blendedWords.length}
            </div>
          </div>
        </div>

        {/* A-Z Mastery Grid */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900">خريطة الحروف الإنجليزية (A–Z)</h3>
          <div className="grid grid-cols-7 sm:grid-cols-13 gap-1.5" dir="ltr">
            {ALPHABET_CURRICULUM.map((item) => {
              const done = progress.practicedLetters.includes(item.letter);
              return (
                <div
                  key={item.letter}
                  className={`h-9 rounded-lg font-english text-sm font-semibold flex items-center justify-center border ${
                    done
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  {done ? (
                    <span className="inline-flex items-center gap-0.5">
                      {item.letter}
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    </span>
                  ) : (
                    item.letter
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Audio Preferences */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-900">إعدادات الصوت والنطق</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onToggleSpeechSlow}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="text-sm font-semibold text-slate-800">
                نطق بطيء وواضح للأطفال
              </span>
              <span
                className={`text-xs font-bold ${
                  progress.speechSlow ? 'text-sky-700' : 'text-slate-500'
                }`}
              >
                {progress.speechSlow ? 'مفعل' : 'عادي'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleSoundEffects}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                {progress.soundEffects ? (
                  <Volume2 className="w-4 h-4 text-sky-600" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                )}
                <span>المؤثرات الصوتية التشجيعية</span>
              </span>
              <span
                className={`text-xs font-bold ${
                  progress.soundEffects ? 'text-sky-700' : 'text-slate-500'
                }`}
              >
                {progress.soundEffects ? 'مفعل' : 'صامت'}
              </span>
            </button>
          </div>
        </div>

        {/* Reset Progress */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:text-rose-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة ضبط سجل التقدم</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-700">هل أنت متأكد؟</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
              >
                نعم، ابدأ من جديد
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
