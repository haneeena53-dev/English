import { useRef, useState } from 'react';
import { BookOpen, Mic, Shapes, Gamepad2, Star } from 'lucide-react';
import { Header, LearningModule } from './components/Header';
import { AlphabetStudio } from './components/AlphabetStudio';
import { PhonicsLab } from './components/PhonicsLab';
import { VocabularyStudio } from './components/VocabularyStudio';
import { GamesArena } from './components/GamesArena';
import { ProgressModal } from './components/ProgressModal';
import { useProgress } from './hooks/useProgress';

export default function App() {
  const [activeModule, setActiveModule] = useState<LearningModule>('alphabet');
  const [isProgressOpen, setIsProgressOpen] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);
  const workspaceRef = useRef<HTMLDivElement | null>(null);

  const {
    progress,
    markLetterPracticed,
    toggleMasteredWord,
    markWordBlended,
    recordGameWin,
    toggleSpeechSlow,
    toggleSoundEffects,
    resetProgress,
  } = useProgress();

  const handleNavigateModule = (mod: LearningModule) => {
    setActiveModule(mod);
    workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeModule={activeModule}
        onSelectModule={handleNavigateModule}
        onOpenProgress={() => setIsProgressOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Hero Split Banner */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span>منهج تأسيسي متكامل للأطفال (٤–٨ سنوات)</span>
                <span aria-hidden="true">·</span>
                <span>نطق صوتي واضح</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-tight [text-wrap:balance]">
                أسّس طفلك في الإنجليزية خطوة بخطوة من الحرف إلى القراءة
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                رحلة تعليمية تفاعلية تجمع بين التدريب على كتابة الحروف، وفهم الصوتيات ودمج الكلمات، وحفظ القاموس المصور، وألعاب الذكاء.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleNavigateModule('alphabet')}
                className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                ابدأ بتعلم الحروف
              </button>
              <button
                type="button"
                onClick={() => handleNavigateModule('phonics')}
                className="px-5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                جرّب معمل الصوتيات
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-100 border-t lg:border-t-0 lg:border-r border-slate-200 min-h-[220px]">
            {!heroImageError ? (
              <img
                src="/src/assets/images/hero_alphabet_garden_1795527757485.jpg"
                alt="كتاب قصص مفتوح مع مكعبات الحروف الإنجليزية وبومة صغيرة تقرأ"
                referrerPolicy="no-referrer"
                onError={() => setHeroImageError(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-sky-50 text-center">
                <BookOpen className="w-10 h-10 text-sky-600 mb-2" />
                <span className="font-english text-2xl font-bold text-sky-800">A B C</span>
                <span className="text-sm text-slate-600 mt-1">براعم الإنجليزية</span>
              </div>
            )}
          </div>
        </section>

        {/* 4-Column Learning Path & Live Progress Strip */}
        <section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="محاور التأسيس"
        >
          <button
            type="button"
            onClick={() => handleNavigateModule('alphabet')}
            className={`text-right p-4 rounded-xl border transition-colors cursor-pointer ${
              activeModule === 'alphabet'
                ? 'bg-white border-sky-500 ring-1 ring-sky-500/20'
                : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">01. الحروف والكتابة</span>
              <BookOpen className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-lg font-bold text-slate-900 mt-1.5 tabular-nums">
              {progress.practicedLetters.length} / 26 حرفاً
            </div>
            <div className="text-xs text-slate-600 mt-1">نطق الحروف وتتبع رسمها الصحيح</div>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateModule('phonics')}
            className={`text-right p-4 rounded-xl border transition-colors cursor-pointer ${
              activeModule === 'phonics'
                ? 'bg-white border-sky-500 ring-1 ring-sky-500/20'
                : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">02. معمل الصوتيات</span>
              <Mic className="w-4 h-4 text-rose-600" />
            </div>
            <div className="text-lg font-bold text-slate-900 mt-1.5 tabular-nums">
              {progress.blendedWords.length} كلمة مدمجة
            </div>
            <div className="text-xs text-slate-600 mt-1">تكوين وقراءة كلمات من 3 أحرف</div>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateModule('vocabulary')}
            className={`text-right p-4 rounded-xl border transition-colors cursor-pointer ${
              activeModule === 'vocabulary'
                ? 'bg-white border-sky-500 ring-1 ring-sky-500/20'
                : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">03. القاموس المصور</span>
              <Shapes className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-lg font-bold text-slate-900 mt-1.5 tabular-nums">
              {progress.masteredWords.length} كلمة محفوظة
            </div>
            <div className="text-xs text-slate-600 mt-1">الحيوانات، الفواكه، الألوان والأرقام</div>
          </button>

          <button
            type="button"
            onClick={() => handleNavigateModule('games')}
            className={`text-right p-4 rounded-xl border transition-colors cursor-pointer ${
              activeModule === 'games'
                ? 'bg-white border-sky-500 ring-1 ring-sky-500/20'
                : 'bg-white border-slate-200 hover:border-sky-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">04. ألعاب وتحديات</span>
              <Gamepad2 className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-lg font-bold text-slate-900 mt-1.5 flex items-center gap-1.5 tabular-nums">
              <span>{progress.stars} نجمة</span>
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
            </div>
            <div className="text-xs text-slate-600 mt-1">اختبارات استماع وتهجئة ومطابقة</div>
          </button>
        </section>

        {/* Active Learning Studio */}
        <div ref={workspaceRef} className="pt-2">
          {activeModule === 'alphabet' && (
            <AlphabetStudio
              practicedLetters={progress.practicedLetters}
              speechSlow={progress.speechSlow}
              soundEffects={progress.soundEffects}
              onMarkPracticed={markLetterPracticed}
              onToggleSpeechSlow={toggleSpeechSlow}
            />
          )}

          {activeModule === 'phonics' && (
            <PhonicsLab
              blendedWords={progress.blendedWords}
              speechSlow={progress.speechSlow}
              soundEffects={progress.soundEffects}
              onMarkBlended={markWordBlended}
            />
          )}

          {activeModule === 'vocabulary' && (
            <VocabularyStudio
              masteredWords={progress.masteredWords}
              speechSlow={progress.speechSlow}
              soundEffects={progress.soundEffects}
              onToggleMastered={toggleMasteredWord}
            />
          )}

          {activeModule === 'games' && (
            <GamesArena
              speechSlow={progress.speechSlow}
              soundEffects={progress.soundEffects}
              onRecordGameWin={recordGameWin}
            />
          )}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>براعم الإنجليزية · منصة تعليمية لتأسيس الأطفال</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsProgressOpen(true)}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              تقرير التقدم
            </button>
            <button
              type="button"
              onClick={toggleSpeechSlow}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {progress.speechSlow ? 'النطق البطيء مفعل' : 'النطق العادي مفعل'}
            </button>
          </div>
        </div>
      </footer>

      <ProgressModal
        isOpen={isProgressOpen}
        progress={progress}
        onClose={() => setIsProgressOpen(false)}
        onToggleSpeechSlow={toggleSpeechSlow}
        onToggleSoundEffects={toggleSoundEffects}
        onResetProgress={resetProgress}
      />
    </div>
  );
}
