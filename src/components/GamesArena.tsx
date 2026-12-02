import React, { useCallback, useEffect, useState } from 'react';
import {
  Volume2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Trophy,
} from 'lucide-react';
import { CVC_FAMILIES, VOCABULARY_CATEGORIES, VocabItem } from '../data/curriculum';
import {
  playGentleError,
  playPopSound,
  playSuccessChime,
  speakEnglish,
} from '../utils/audio';
import { WordIllustration } from './WordIllustration';

interface GamesArenaProps {
  speechSlow: boolean;
  soundEffects: boolean;
  onRecordGameWin: (bonusStars?: number) => void;
}

type GameMode = 'listen' | 'spell' | 'match';

const ALL_VOCAB_ITEMS: VocabItem[] = VOCABULARY_CATEGORIES.flatMap((c) => c.items).filter(
  (item) => item.illustrationKey !== 'color' && item.illustrationKey !== 'number'
);

const SPELLABLE_WORDS = CVC_FAMILIES.flatMap((f) => f.words).map((w) => ({
  word: w.word.toUpperCase(),
  arabic: w.arabic,
  illustrationKey: w.illustrationKey,
}));

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const GamesArena: React.FC<GamesArenaProps> = ({
  speechSlow,
  soundEffects,
  onRecordGameWin,
}) => {
  const [gameMode, setGameMode] = useState<GameMode>('listen');

  // --- Game 1: Listen & Find ---
  const [listenOptions, setListenOptions] = useState<VocabItem[]>([]);
  const [listenTarget, setListenTarget] = useState<VocabItem | null>(null);
  const [listenStatus, setListenStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [listenStreak, setListenStreak] = useState(0);

  // --- Game 2: Spell the Word ---
  const [spellTarget, setSpellTarget] = useState(SPELLABLE_WORDS[0]);
  const [scrambledTiles, setScrambledTiles] = useState<{ id: number; char: string; used: boolean }[]>([]);
  const [placedChars, setPlacedChars] = useState<{ tileId: number; char: string }[]>([]);
  const [spellStatus, setSpellStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');

  // --- Game 3: Memory Pair Match ---
  const [matchCards, setMatchCards] = useState<
    { uid: string; pairId: string; type: 'word' | 'picture'; item: VocabItem; matched: boolean }[]
  >([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchMoves, setMatchMoves] = useState(0);
  const [matchWon, setMatchWon] = useState(false);

  const setupListenRound = useCallback(
    (shouldSpeak = false) => {
      const pool = shuffleArray(ALL_VOCAB_ITEMS).slice(0, 4);
      const target = pool[Math.floor(Math.random() * pool.length)];
      setListenOptions(pool);
      setListenTarget(target);
      setListenStatus('playing');
      if (shouldSpeak && target) {
        speakEnglish(target.word, { slow: speechSlow });
      }
    },
    [speechSlow]
  );

  const setupSpellRound = useCallback(() => {
    const pick = SPELLABLE_WORDS[Math.floor(Math.random() * SPELLABLE_WORDS.length)];
    setSpellTarget(pick);
    const chars = pick.word.split('').map((char, idx) => ({
      id: idx,
      char,
      used: false,
    }));
    let shuffled = shuffleArray(chars);
    if (shuffled.map((c) => c.char).join('') === pick.word) {
      shuffled = [...shuffled.slice(1), shuffled[0]];
    }
    setScrambledTiles(shuffled);
    setPlacedChars([]);
    setSpellStatus('playing');
  }, []);

  const setupMatchRound = useCallback(() => {
    const chosen = shuffleArray(ALL_VOCAB_ITEMS).slice(0, 4);
    const deck = shuffleArray(
      chosen.flatMap((item) => [
        { uid: `${item.word}-w`, pairId: item.word, type: 'word' as const, item, matched: false },
        { uid: `${item.word}-p`, pairId: item.word, type: 'picture' as const, item, matched: false },
      ])
    );
    setMatchCards(deck);
    setFlippedIndices([]);
    setMatchMoves(0);
    setMatchWon(false);
  }, []);

  useEffect(() => {
    setupListenRound(false);
    setupSpellRound();
    setupMatchRound();
  }, [setupListenRound, setupSpellRound, setupMatchRound]);

  // Handlers for Listen & Find
  const handleListenGuess = (choice: VocabItem) => {
    if (listenStatus === 'correct' || !listenTarget) return;
    if (choice.word === listenTarget.word) {
      setListenStatus('correct');
      const nextStreak = listenStreak + 1;
      setListenStreak(nextStreak);
      playSuccessChime(soundEffects);
      onRecordGameWin(1);
    } else {
      setListenStatus('wrong');
      setListenStreak(0);
      playGentleError(soundEffects);
    }
  };

  // Handlers for Spell the Word
  const handlePickSpellTile = (tileId: number) => {
    if (spellStatus === 'correct') return;
    const tile = scrambledTiles.find((t) => t.id === tileId);
    if (!tile || tile.used) return;

    playPopSound(soundEffects);
    const nextPlaced = [...placedChars, { tileId: tile.id, char: tile.char }];
    setPlacedChars(nextPlaced);
    setScrambledTiles((prev) =>
      prev.map((t) => (t.id === tileId ? { ...t, used: true } : t))
    );

    if (nextPlaced.length === spellTarget.word.length) {
      const formed = nextPlaced.map((p) => p.char).join('');
      if (formed === spellTarget.word) {
        setSpellStatus('correct');
        playSuccessChime(soundEffects);
        speakEnglish(spellTarget.word.toLowerCase(), { slow: speechSlow });
        onRecordGameWin(2);
      } else {
        setSpellStatus('wrong');
        playGentleError(soundEffects);
      }
    }
  };

  const handleResetSpellAttempt = () => {
    setPlacedChars([]);
    setScrambledTiles((prev) => prev.map((t) => ({ ...t, used: false })));
    setSpellStatus('playing');
  };

  // Handlers for Memory Pair Match
  const handleFlipMatchCard = (index: number) => {
    if (matchWon) return;
    if (flippedIndices.includes(index)) return;
    if (matchCards[index].matched) return;
    if (flippedIndices.length >= 2) return;

    playPopSound(soundEffects);
    if (matchCards[index].type === 'word') {
      speakEnglish(matchCards[index].item.word, { slow: speechSlow });
    }

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMatchMoves((m) => m + 1);
      const [firstIdx, secondIdx] = nextFlipped;
      const first = matchCards[firstIdx];
      const second = matchCards[secondIdx];

      if (first.pairId === second.pairId) {
        setTimeout(() => {
          playSuccessChime(soundEffects);
          setMatchCards((prev) => {
            const updated = prev.map((c, idx) =>
              idx === firstIdx || idx === secondIdx ? { ...c, matched: true } : c
            );
            if (updated.every((c) => c.matched)) {
              setMatchWon(true);
              onRecordGameWin(3);
            }
            return updated;
          });
          setFlippedIndices([]);
        }, 420);
      } else {
        setTimeout(() => {
          playGentleError(soundEffects);
          setFlippedIndices([]);
        }, 780);
      }
    }
  };

  return (
    <section className="space-y-6" aria-label="ألعاب التحدي والذكاء">
      {/* Game Selector Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setGameMode('listen')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              gameMode === 'listen'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. اسمع واختر
          </button>
          <button
            type="button"
            onClick={() => setGameMode('spell')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              gameMode === 'spell'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. رتّب حروف الكلمة
          </button>
          <button
            type="button"
            onClick={() => setGameMode('match')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              gameMode === 'match'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3. طابق الكلمة بالصورة
          </button>
        </div>

        <div className="text-xs font-semibold text-slate-500">
          تحديات تفاعلية لتثبيت الكلمات والتهجئة
        </div>
      </div>

      {/* Game 1: Listen & Find */}
      {gameMode === 'listen' && listenTarget && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">اسمع الكلمة واختر الصورة الصحيحة</h2>
              <p className="text-sm text-slate-600 mt-1">
                اضغط على زر الاستماع ثم اختر البطاقة المطابقة
              </p>
            </div>
            <div className="text-sm font-semibold text-amber-700 tabular-nums">
              سلسلة الإجابات: {listenStreak}
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => speakEnglish(listenTarget.word, { slow: speechSlow })}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-base font-semibold transition-colors cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              <span>استمع للكلمة الآن</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {listenOptions.map((item) => {
              const isCorrectChoice =
                listenStatus === 'correct' && item.word === listenTarget.word;
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => handleListenGuess(item)}
                  className={`p-5 rounded-xl border-2 flex flex-col items-center gap-3 transition-colors cursor-pointer ${
                    isCorrectChoice
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-slate-200 hover:border-sky-300 hover:bg-slate-50'
                  }`}
                >
                  <WordIllustration
                    illustrationKey={item.illustrationKey}
                    label={item.word}
                    size="md"
                  />
                  <div className="text-center">
                    <div className="font-english text-lg font-bold text-slate-900">
                      {item.word}
                    </div>
                    <div className="text-sm text-slate-600">{item.arabic}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {listenStatus !== 'playing' && (
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
              {listenStatus === 'correct' ? (
                <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>ممتاز! إجابة صحيحة (+1 نجمة)</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-rose-700">
                  <AlertCircle className="w-5 h-5" />
                  <span>حاول مرة أخرى واستمع جيداً للكلمة</span>
                </div>
              )}

              <button
                type="button"
                onClick={() => setupListenRound(true)}
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                سؤال جديد
              </button>
            </div>
          )}
        </div>
      )}

      {/* Game 2: Spell the Word */}
      {gameMode === 'spell' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-2xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">رتّب الحروف لتكوين الكلمة</h2>
              <p className="text-sm text-slate-600 mt-1">
                اضغط على الحروف بالترتيب الصحيح من اليسار لليمين
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakEnglish(spellTarget.word.toLowerCase(), { slow: speechSlow })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-sky-700 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>تلميح صوتي</span>
            </button>
          </div>

          <div className="flex flex-col items-center gap-3 py-2">
            <WordIllustration
              illustrationKey={spellTarget.illustrationKey}
              label={spellTarget.word}
              size="lg"
            />
            <div className="text-lg font-bold text-slate-800">{spellTarget.arabic}</div>
          </div>

          {/* Answer Slots */}
          <div className="flex items-center justify-center gap-3" dir="ltr">
            {spellTarget.word.split('').map((_, idx) => {
              const placed = placedChars[idx];
              return (
                <div
                  key={idx}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 flex items-center justify-center font-english text-3xl font-bold ${
                    spellStatus === 'correct'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : spellStatus === 'wrong'
                        ? 'border-rose-400 bg-rose-50 text-rose-700'
                        : placed
                          ? 'border-sky-500 bg-sky-50 text-sky-700'
                          : 'border-dashed border-slate-300 bg-slate-50 text-slate-400'
                  }`}
                >
                  {placed ? placed.char : ''}
                </div>
              );
            })}
          </div>

          {/* Letter Tile Bank */}
          <div className="flex items-center justify-center gap-3" dir="ltr">
            {scrambledTiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                disabled={tile.used || spellStatus === 'correct'}
                onClick={() => handlePickSpellTile(tile.id)}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl font-english text-2xl font-bold border transition-all cursor-pointer ${
                  tile.used
                    ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-default'
                    : 'bg-white text-slate-900 border-slate-300 hover:border-sky-500 hover:bg-sky-50 shadow-xs'
                }`}
              >
                {tile.char}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div>
              {spellStatus === 'correct' && (
                <span className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <CheckCircle2 className="w-5 h-5" />
                  رائع! كتبت الكلمة بشكل صحيح (+2 نجوم)
                </span>
              )}
              {spellStatus === 'wrong' && (
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-rose-700">
                  <AlertCircle className="w-5 h-5" />
                  ترتيب غير صحيح، اضغط مسح للمحاولة مجدداً
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetSpellAttempt}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>مسح</span>
              </button>
              <button
                type="button"
                onClick={setupSpellRound}
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                كلمة جديدة
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game 3: Memory Pair Match */}
      {gameMode === 'match' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-3xl mx-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">طابق كل كلمة إنجليزية بصورتها</h2>
              <p className="text-sm text-slate-600 mt-1">
                اقلب بطاقتين متطابقتين حتى تكمل جميع الأزواج
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-600 tabular-nums">
                المحاولات: {matchMoves}
              </span>
              <button
                type="button"
                onClick={setupMatchRound}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>لعب جديد</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {matchCards.map((card, idx) => {
              const isRevealed = card.matched || flippedIndices.includes(idx);
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleFlipMatchCard(idx)}
                  className={`h-32 rounded-xl border-2 p-3 flex flex-col items-center justify-center transition-colors cursor-pointer ${
                    card.matched
                      ? 'border-emerald-400 bg-emerald-50/70'
                      : isRevealed
                        ? 'border-sky-500 bg-white'
                        : 'border-slate-200 bg-slate-100 hover:bg-slate-200/70'
                  }`}
                >
                  {!isRevealed ? (
                    <span className="font-english text-2xl font-bold text-slate-400">
                      ?
                    </span>
                  ) : card.type === 'word' ? (
                    <div className="text-center">
                      <div className="font-english text-xl font-bold text-slate-900">
                        {card.item.word}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">{card.item.arabic}</div>
                    </div>
                  ) : (
                    <WordIllustration
                      illustrationKey={card.item.illustrationKey}
                      label={card.item.word}
                      size="md"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {matchWon && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-sm">
                <Trophy className="w-5 h-5 text-amber-600" />
                <span>أحسنت! أكملت مطابقة جميع الكلمات في {matchMoves} محاولات (+3 نجوم)</span>
              </div>
              <button
                type="button"
                onClick={setupMatchRound}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
              >
                جولة جديدة
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
