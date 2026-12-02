import React, { useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  Layers,
  LayoutGrid,
  ChevronRight,
  ChevronLeft,
  Sparkles,
} from 'lucide-react';
import { VOCABULARY_CATEGORIES, VocabItem } from '../data/curriculum';
import { playPopSound, playSuccessChime, speakEnglish } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface VocabularyStudioProps {
  masteredWords: string[];
  speechSlow: boolean;
  soundEffects: boolean;
  onToggleMastered: (word: string) => void;
}

export const VocabularyStudio: React.FC<VocabularyStudioProps> = ({
  masteredWords,
  speechSlow,
  soundEffects,
  onToggleMastered,
}) => {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'flashcard'>('grid');
  const [flashIndex, setFlashIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const currentCategory = VOCABULARY_CATEGORIES[categoryIndex];
  const flashItem: VocabItem = currentCategory.items[flashIndex] || currentCategory.items[0];

  const handleCategoryChange = (idx: number) => {
    setCategoryIndex(idx);
    setFlashIndex(0);
    playPopSound(soundEffects);
  };

  const handleSpeakItem = (item: VocabItem) => {
    playPopSound(soundEffects);
    speakEnglish(item.word, { slow: speechSlow });
  };

  const handleToggleMastery = (item: VocabItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const alreadyMastered = masteredWords.includes(item.word);
    onToggleMastered(item.word);
    if (!alreadyMastered) {
      playSuccessChime(soundEffects);
    } else {
      playPopSound(soundEffects);
    }
  };

  return (
    <section className="space-y-6" aria-label="القاموس المصور للكلمات">
      {/* Category Header & Artwork Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <span>{currentCategory.titleEn}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{currentCategory.items.length} كلمات</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              {currentCategory.titleAr}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {currentCategory.subtitleAr}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
              {VOCABULARY_CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(idx)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    categoryIndex === idx
                      ? 'bg-white text-sky-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat.titleAr}
                </button>
              ))}
            </div>

            {/* Grid vs Flashcard View Switch */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>الشبكة</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('flashcard')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'flashcard'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>بطاقات مركزة</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[170px]">
          {!imageError ? (
            <img
              src="/src/assets/images/vocab_animals_scene_1795527756873.jpg"
              alt="رسوم تعليمية لحيوانات المزرعة والغابة"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-emerald-50 text-center">
              <Sparkles className="w-8 h-8 text-emerald-600 mb-2" />
              <span className="text-sm font-semibold text-slate-700">القاموس المصور</span>
            </div>
          )}
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentCategory.items.map((item) => {
            const isMastered = masteredWords.includes(item.word);
            return (
              <div
                key={item.word}
                onClick={() => handleSpeakItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSpeakItem(item);
                  }
                }}
                className={`bg-white rounded-xl border p-4 flex flex-col justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isMastered
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <WordIllustration
                    illustrationKey={item.illustrationKey}
                    label={item.word}
                    colorHex={item.colorHex}
                    numberValue={item.numberValue}
                    size="md"
                  />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeakItem(item);
                    }}
                    className="w-9 h-9 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label={`استمع لكلمة ${item.word}`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <div className="font-english text-2xl font-bold text-slate-900">
                    {item.word}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600 mt-0.5">
                    <span className="font-semibold text-slate-800">{item.arabic}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-xs text-slate-500">({item.phoneticHint})</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleToggleMastery(item, e)}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isMastered
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isMastered ? 'أعرف هذه الكلمة' : 'تحديد كـ "أعرفها"'}</span>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        /* Focused Flashcard View */
        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{currentCategory.titleAr}</span>
            <span className="tabular-nums">
              بطاقة {flashIndex + 1} من {currentCategory.items.length}
            </span>
          </div>

          <div className="flex flex-col items-center text-center py-4 space-y-4">
            <WordIllustration
              illustrationKey={flashItem.illustrationKey}
              label={flashItem.word}
              colorHex={flashItem.colorHex}
              numberValue={flashItem.numberValue}
              size="lg"
            />

            <div className="font-english text-4xl sm:text-5xl font-bold text-slate-900">
              {flashItem.word}
            </div>

            <div className="text-xl font-bold text-slate-700">
              {flashItem.arabic}{' '}
              <span className="text-sm font-normal text-slate-500">
                ({flashItem.phoneticHint})
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleSpeakItem(flashItem)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>نطق الكلمة</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                const prev =
                  (flashIndex - 1 + currentCategory.items.length) %
                  currentCategory.items.length;
                setFlashIndex(prev);
                speakEnglish(currentCategory.items[prev].word, { slow: speechSlow });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
              <span>السابق</span>
            </button>

            <button
              type="button"
              onClick={(e) => handleToggleMastery(flashItem, e)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                masteredWords.includes(flashItem.word)
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {masteredWords.includes(flashItem.word) ? 'متقنة' : 'حفظتها'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                const next = (flashIndex + 1) % currentCategory.items.length;
                setFlashIndex(next);
                speakEnglish(currentCategory.items[next].word, { slow: speechSlow });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span>التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
