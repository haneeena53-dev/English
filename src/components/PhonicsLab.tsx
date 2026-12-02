import React, { useState } from 'react';
import { Volume2, Play, CheckCircle2, Sparkles } from 'lucide-react';
import { CVC_FAMILIES, CvcWord, SHORT_VOWELS } from '../data/curriculum';
import { playPopSound, playSuccessChime, speakEnglish } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface PhonicsLabProps {
  blendedWords: string[];
  speechSlow: boolean;
  soundEffects: boolean;
  onMarkBlended: (word: string) => void;
}

export const PhonicsLab: React.FC<PhonicsLabProps> = ({
  blendedWords,
  speechSlow,
  soundEffects,
  onMarkBlended,
}) => {
  const [familyIndex, setFamilyIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [isBlending, setIsBlending] = useState(false);
  const [imageError, setImageError] = useState(false);

  const currentFamily = CVC_FAMILIES[familyIndex];
  const currentWord: CvcWord = currentFamily.words[wordIndex] || currentFamily.words[0];
  const isBlended = blendedWords.includes(currentWord.word);

  const handleSelectFamily = (idx: number) => {
    setFamilyIndex(idx);
    setWordIndex(0);
    setActiveSlot(null);
    playPopSound(soundEffects);
  };

  const handleSelectWord = (idx: number) => {
    setWordIndex(idx);
    setActiveSlot(null);
    playPopSound(soundEffects);
    speakEnglish(currentFamily.words[idx].word, { slow: speechSlow });
  };

  const handleBlendSequence = () => {
    if (isBlending) return;
    setIsBlending(true);

    const letters = [currentWord.onset, currentWord.vowel, currentWord.coda];

    // Step 1: Onset
    setActiveSlot(0);
    speakEnglish(letters[0], { slow: true });

    setTimeout(() => {
      setActiveSlot(1);
      speakEnglish(letters[1], { slow: true });
    }, 650);

    setTimeout(() => {
      setActiveSlot(2);
      speakEnglish(letters[2], { slow: true });
    }, 1300);

    setTimeout(() => {
      setActiveSlot(3); // Full word highlight
      speakEnglish(currentWord.word, { slow: speechSlow });
      onMarkBlended(currentWord.word);
      playSuccessChime(soundEffects);
    }, 1950);

    setTimeout(() => {
      setActiveSlot(null);
      setIsBlending(false);
    }, 2800);
  };

  return (
    <section className="space-y-6" aria-label="معمل الصوتيات ودمج الكلمات">
      {/* Intro Banner + Short Vowels Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              معمل الصوتيات ودمج الكلمات القصيرة (CVC)
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed max-w-2xl">
              يتعلم الطفل هنا القراءة بدون حفظ عشوائي: نجمع صوت الحرف الأول مع الحركة القصيرة ثم الحرف الأخير لنقرأ كلمة كاملة بسهولة.
            </p>
          </div>

          {/* 5 Short Vowels Interactive Row */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500">
              اضغط على أي حرف متحرك لسماع صوته القصير:
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5" dir="ltr">
              {SHORT_VOWELS.map((v) => (
                <button
                  key={v.letter}
                  type="button"
                  onClick={() => {
                    playPopSound(soundEffects);
                    speakEnglish(v.speakCue, { slow: true });
                  }}
                  className="p-3 rounded-xl border border-rose-200 bg-rose-50/50 hover:bg-rose-100/70 transition-colors text-center cursor-pointer group"
                >
                  <div className="font-english text-2xl font-bold text-rose-700">
                    {v.letter}
                  </div>
                  <div className="font-english text-xs font-semibold text-slate-600 mt-0.5">
                    {v.exampleWord}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5" dir="rtl">
                    {v.exampleArabic}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[180px]">
          {!imageError ? (
            <img
              src="/src/assets/images/phonics_sound_lab_1795527757398.jpg"
              alt="مكعبات حروف إنجليزية لتعلم القراءة الصوتية"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-sky-50">
              <Sparkles className="w-8 h-8 text-sky-600 mb-2" />
              <span className="text-sm font-semibold text-slate-700">مختبر دمج الأصوات</span>
            </div>
          )}
        </div>
      </div>

      {/* Two-Zone CVC Blender Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Zone (7 cols): Interactive 3-Slot Sound Blender */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
          {/* Family Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <span className="text-sm font-bold text-slate-900">اختر عائلة الكلمات:</span>
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg" dir="ltr">
              {CVC_FAMILIES.map((fam, idx) => (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => handleSelectFamily(idx)}
                  className={`px-3 py-1.5 font-english text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    familyIndex === idx
                      ? 'bg-white text-sky-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {fam.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Tile Sound Blending Stage */}
          <div className="py-4 flex flex-col items-center space-y-6">
            <div className="flex items-center justify-center gap-3 sm:gap-5" dir="ltr">
              {/* Tile 1: Onset */}
              <button
                type="button"
                onClick={() => {
                  playPopSound(soundEffects);
                  speakEnglish(currentWord.onset, { slow: true });
                }}
                className={`w-20 h-24 sm:w-24 sm:h-28 rounded-xl border-2 flex flex-col items-center justify-center transition-transform cursor-pointer ${
                  activeSlot === 0 || activeSlot === 3
                    ? 'border-sky-600 bg-sky-50 scale-105'
                    : 'border-slate-200 bg-slate-50 hover:border-sky-300'
                }`}
              >
                <span className="font-english text-4xl sm:text-5xl font-bold text-sky-700">
                  {currentWord.onset}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 mt-1" dir="rtl">
                  البداية
                </span>
              </button>

              <span className="font-english text-2xl font-bold text-slate-400">+</span>

              {/* Tile 2: Vowel */}
              <button
                type="button"
                onClick={() => {
                  playPopSound(soundEffects);
                  speakEnglish(currentWord.vowel, { slow: true });
                }}
                className={`w-20 h-24 sm:w-24 sm:h-28 rounded-xl border-2 flex flex-col items-center justify-center transition-transform cursor-pointer ${
                  activeSlot === 1 || activeSlot === 3
                    ? 'border-rose-600 bg-rose-50 scale-105'
                    : 'border-rose-200 bg-rose-50/40 hover:border-rose-300'
                }`}
              >
                <span className="font-english text-4xl sm:text-5xl font-bold text-rose-600">
                  {currentWord.vowel}
                </span>
                <span className="text-[11px] font-semibold text-rose-600 mt-1" dir="rtl">
                  متحرك
                </span>
              </button>

              <span className="font-english text-2xl font-bold text-slate-400">+</span>

              {/* Tile 3: Coda */}
              <button
                type="button"
                onClick={() => {
                  playPopSound(soundEffects);
                  speakEnglish(currentWord.coda, { slow: true });
                }}
                className={`w-20 h-24 sm:w-24 sm:h-28 rounded-xl border-2 flex flex-col items-center justify-center transition-transform cursor-pointer ${
                  activeSlot === 2 || activeSlot === 3
                    ? 'border-sky-600 bg-sky-50 scale-105'
                    : 'border-slate-200 bg-slate-50 hover:border-sky-300'
                }`}
              >
                <span className="font-english text-4xl sm:text-5xl font-bold text-sky-700">
                  {currentWord.coda}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 mt-1" dir="rtl">
                  النهاية
                </span>
              </button>
            </div>

            {/* Blended Result Display */}
            <div className="w-full max-w-md rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <WordIllustration
                  illustrationKey={currentWord.illustrationKey}
                  label={currentWord.word}
                  size="md"
                />
                <div>
                  <div className="font-english text-3xl font-bold text-slate-900 tracking-wide">
                    <span>{currentWord.onset}</span>
                    <span className="text-rose-600">{currentWord.vowel}</span>
                    <span>{currentWord.coda}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-600">
                    {currentWord.arabic}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  speakEnglish(currentWord.word, { slow: speechSlow })
                }
                className="p-3 rounded-lg bg-white border border-slate-200 hover:border-sky-300 text-sky-700 transition-colors cursor-pointer shrink-0"
                aria-label="استمع للكلمة"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Primary Blend Trigger */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleBlendSequence}
                disabled={isBlending}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{isBlending ? 'جاري دمج الأصوات...' : 'ادمج وانطق الكلمة'}</span>
              </button>

              {isBlended && (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  تم إتقان الكلمة
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right/Concept Deck (5 cols): Rhyming Words in Family */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              كلمات متناغمة في مجموعة <span className="font-english">{currentFamily.label}</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              اضغط على أي كلمة لتجربة دمجها وسماع نطقها
            </p>
          </div>

          <div className="space-y-2.5">
            {currentFamily.words.map((item, idx) => {
              const selected = idx === wordIndex;
              const mastered = blendedWords.includes(item.word);
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => handleSelectWord(idx)}
                  className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl border transition-colors text-right cursor-pointer ${
                    selected
                      ? 'border-sky-500 bg-sky-50/70'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <WordIllustration
                      illustrationKey={item.illustrationKey}
                      label={item.word}
                      size="sm"
                    />
                    <div>
                      <div className="font-english text-lg font-bold text-slate-900">
                        {item.word}
                      </div>
                      <div className="text-xs text-slate-600">{item.arabic}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {mastered && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-label="تم الإتقان" />
                    )}
                    <Volume2 className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
