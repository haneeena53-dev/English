import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eraser,
  Volume2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { ALPHABET_CURRICULUM, LetterEntry } from '../data/curriculum';
import { playPopSound, playSuccessChime, speakEnglish } from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface AlphabetStudioProps {
  practicedLetters: string[];
  speechSlow: boolean;
  soundEffects: boolean;
  onMarkPracticed: (letter: string) => void;
  onToggleSpeechSlow: () => void;
}

type LetterFilter = 'all' | 'vowels' | 'consonants';

const PEN_COLORS = [
  { id: 'sky', hex: '#0284C7', label: 'أزرق' },
  { id: 'rose', hex: '#E11D48', label: 'أحمر' },
  { id: 'emerald', hex: '#059669', label: 'أخضر' },
  { id: 'slate', hex: '#0F172A', label: 'داكن' },
];

export const AlphabetStudio: React.FC<AlphabetStudioProps> = ({
  practicedLetters,
  speechSlow,
  soundEffects,
  onMarkPracticed,
  onToggleSpeechSlow,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [filter, setFilter] = useState<LetterFilter>('all');
  const [traceCase, setTraceCase] = useState<'upper' | 'lower'>('upper');
  const [penColor, setPenColor] = useState(PEN_COLORS[0].hex);
  const [hasDrawn, setHasDrawn] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const currentEntry: LetterEntry = ALPHABET_CURRICULUM[selectedIndex];
  const isPracticed = practicedLetters.includes(currentEntry.letter);

  const filteredLetters = ALPHABET_CURRICULUM.filter((item) => {
    if (filter === 'vowels') return item.isVowel;
    if (filter === 'consonants') return !item.isVowel;
    return true;
  });

  const drawGuideCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw ruled primary handwriting lines
    const topY = height * 0.22;
    const midY = height * 0.52;
    const baseY = height * 0.78;

    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#E2E8F0';
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(16, topY);
    ctx.lineTo(width - 16, topY);
    ctx.stroke();

    ctx.strokeStyle = '#BAE6FD';
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(16, midY);
    ctx.lineTo(width - 16, midY);
    ctx.stroke();

    ctx.strokeStyle = '#CBD5E1';
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(16, baseY);
    ctx.lineTo(width - 16, baseY);
    ctx.stroke();

    // Draw ghosted guide letter
    const displayChar =
      traceCase === 'upper' ? currentEntry.letter : currentEntry.lower;

    ctx.font = `600 ${Math.round(height * 0.62)}px 'Fredoka', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(displayChar, width / 2, baseY);

    ctx.lineWidth = 2;
    ctx.strokeStyle = '#94A3B8';
    ctx.setLineDash([5, 5]);
    ctx.strokeText(displayChar, width / 2, baseY);
    ctx.setLineDash([]);
    setHasDrawn(false);
  };

  useEffect(() => {
    drawGuideCanvas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, traceCase]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pos = getPointerPos(e);
    lastPosRef.current = pos;
    setHasDrawn(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPosRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentPos = getPointerPos(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(currentPos.x, currentPos.y);
    ctx.stroke();

    lastPosRef.current = currentPos;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPosRef.current = null;
  };

  const handleSelectLetter = (letter: string) => {
    const idx = ALPHABET_CURRICULUM.findIndex((item) => item.letter === letter);
    if (idx !== -1) {
      setSelectedIndex(idx);
      playPopSound(soundEffects);
      speakEnglish(ALPHABET_CURRICULUM[idx].speakCue, { slow: speechSlow });
    }
  };

  const handleStep = (delta: number) => {
    const nextIdx = (selectedIndex + delta + ALPHABET_CURRICULUM.length) % ALPHABET_CURRICULUM.length;
    setSelectedIndex(nextIdx);
    playPopSound(soundEffects);
    speakEnglish(ALPHABET_CURRICULUM[nextIdx].speakCue, { slow: speechSlow });
  };

  const handlePracticeComplete = () => {
    onMarkPracticed(currentEntry.letter);
    playSuccessChime(soundEffects);
    speakEnglish(`Great job! ${currentEntry.letter}`, { slow: speechSlow });
  };

  return (
    <section className="space-y-6" aria-label="عالم الحروف والكتابة">
      {/* Toolbar: Filter Tabs + Speech Speed Control */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            كل الحروف (26)
          </button>
          <button
            type="button"
            onClick={() => setFilter('vowels')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'vowels'
                ? 'bg-white text-rose-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            حروف متحركة (5)
          </button>
          <button
            type="button"
            onClick={() => setFilter('consonants')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === 'consonants'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            حروف ساكنة (21)
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSpeechSlow}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              speechSlow
                ? 'bg-sky-50 border-sky-200 text-sky-700'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {speechSlow ? 'سرعة النطق: بطيء للمبتدئين' : 'سرعة النطق: عادي'}
          </button>
        </div>
      </div>

      {/* Interactive A-Z Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <div
          className="grid grid-cols-7 sm:grid-cols-9 md:grid-cols-13 gap-2"
          dir="ltr"
        >
          {filteredLetters.map((item) => {
            const isSelected = item.letter === currentEntry.letter;
            const done = practicedLetters.includes(item.letter);
            return (
              <button
                key={item.letter}
                type="button"
                onClick={() => handleSelectLetter(item.letter)}
                className={`relative h-12 rounded-lg font-english text-lg font-semibold transition-all flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isSelected
                    ? item.isVowel
                      ? 'bg-rose-600 text-white shadow-xs'
                      : 'bg-sky-600 text-white shadow-xs'
                    : done
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      : item.isVowel
                        ? 'bg-rose-50/60 text-rose-700 border border-rose-200 hover:bg-rose-100/70'
                        : 'bg-slate-50 text-slate-800 border border-slate-200 hover:bg-slate-100'
                }`}
                aria-label={`Letter ${item.letter}`}
              >
                <span>{item.letter}</span>
                {done && !isSelected && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-emerald-600 absolute top-1 right-1"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Educational Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Zone (7 cols): Letter Display + Interactive Tracing Pad */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          {/* Letter Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <div
                className={`w-20 h-20 rounded-xl flex items-center justify-center font-english text-4xl font-bold shrink-0 border ${
                  currentEntry.isVowel
                    ? 'bg-rose-50 border-rose-200 text-rose-700'
                    : 'bg-sky-50 border-sky-200 text-sky-700'
                }`}
              >
                {currentEntry.letter}
                {currentEntry.lower}
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <span>{currentEntry.isVowel ? 'حرف متحرك (Vowel)' : 'حرف ساكن (Consonant)'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-english text-slate-700">{currentEntry.phonicsLabel}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                  حرف <span className="font-english">{currentEntry.letter}</span>
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="p-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                aria-label="الحرف السابق"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(currentEntry.speakCue, { slow: speechSlow })
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>استمع للنطق</span>
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                className="p-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                aria-label="الحرف التالي"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tracing Pad Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setTraceCase('upper')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  traceCase === 'upper'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                حرف كبير (<span className="font-english">{currentEntry.letter}</span>)
              </button>
              <button
                type="button"
                onClick={() => setTraceCase('lower')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  traceCase === 'lower'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                حرف صغير (<span className="font-english">{currentEntry.lower}</span>)
              </button>
            </div>

            <div className="flex items-center gap-2">
              {PEN_COLORS.map((color) => (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setPenColor(color.hex)}
                  aria-label={`لون القلم ${color.label}`}
                  className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                    penColor === color.hex
                      ? 'border-slate-900 scale-110'
                      : 'border-white ring-1 ring-slate-300'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}

              <button
                type="button"
                onClick={drawGuideCanvas}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer mr-1"
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>مسح</span>
              </button>
            </div>
          </div>

          {/* HTML5 Canvas Tracing Area */}
          <div className="relative rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="w-full h-64 sm:h-72 touch-none cursor-crosshair block"
            />
            {!hasDrawn && (
              <div className="pointer-events-none absolute bottom-3 left-0 right-0 text-center text-xs text-slate-500">
                تتبّع الحرف بالإصبع أو الفأرة على الخطوط المنقطة
              </div>
            )}
          </div>

          {/* Mastery Footer Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-sm text-slate-600">
              {isPracticed ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  تم التدريب على هذا الحرف بنجاح
                </span>
              ) : (
                <span>اكتب الحرف ثم اضغط لإضافة نجمة جديدة</span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={drawGuideCanvas}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>إعادة الكتابة</span>
              </button>
              <button
                type="button"
                onClick={handlePracticeComplete}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isPracticed
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isPracticed ? 'أحسنت! متدرب' : 'أتممت التدريب (+1 نجمة)'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right/Concept Deck (5 cols): Pronunciation Guide & 3 Illustrated Words */}
        <div className="lg:col-span-5 space-y-5">
          {/* Arabic Phonics Tip */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              كيف ينطق الطفل هذا الحرف؟
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {currentEntry.arabicSoundHint}
            </p>
          </div>

          {/* 3 Example Words */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                كلمات تبدأ بحرف <span className="font-english">{currentEntry.letter}</span>
              </h3>
              <span className="text-xs text-slate-500">اضغط للاستماع</span>
            </div>

            <div className="space-y-3">
              {currentEntry.words.map((item) => (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => {
                    playPopSound(soundEffects);
                    speakEnglish(`${currentEntry.letter}. ${item.word}`, {
                      slow: speechSlow,
                    });
                  }}
                  className="w-full flex items-center justify-between gap-4 p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 transition-colors text-right cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <WordIllustration
                      illustrationKey={item.illustrationKey}
                      label={item.word}
                      size="sm"
                    />
                    <div>
                      <div className="font-english text-lg font-bold text-slate-900">
                        <span className={currentEntry.isVowel ? 'text-rose-600' : 'text-sky-600'}>
                          {item.word.charAt(0)}
                        </span>
                        {item.word.slice(1)}
                      </div>
                      <div className="text-sm text-slate-600">{item.arabic}</div>
                    </div>
                  </div>

                  <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-sky-100 text-slate-600 group-hover:text-sky-700 flex items-center justify-center transition-colors shrink-0">
                    <Volume2 className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
