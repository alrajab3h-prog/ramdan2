
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Question, Lifelines, Language } from './types';
import { CATEGORIES, INITIAL_QUESTIONS } from './constants';
import { Lantern } from './components/Lantern';
import { Crescent } from './components/Crescent';
import { AppLogo } from './components/AppLogo';
import { QuizCard } from './components/QuizCard';
import { StorySection } from './components/StorySection';
import { getRamadanFact, generateQuestionsBatch } from './services/geminiService';

const translations: Record<string, any> = {
  ar: { 
    title: 'المجلس الرمضاني', 
    club: 'جمعية الإمام الحسين عليه السلام القرآنية', 
    highScore: 'أعلى رصيد:', 
    factTitle: 'نفحة رمضانية', 
    gates: 'أبواب المعرفة', 
    storiesCorner: 'بستان الحكايات', 
    storiesCornerDesc: 'سير المعصومين والأنبياء للأجيال ✨', 
    loading: 'نستحضر البركات...', 
    back: 'رجوع', 
    backToMenu: 'الرئيسية', 
    playAgain: 'تحدٍ جديد'
  },
  en: { 
    title: 'Ramadan Council', 
    club: 'Imam Hussain (as) Association', 
    highScore: 'High Score:', 
    factTitle: 'Ramadan Insight', 
    gates: 'Knowledge Gates', 
    storiesCorner: 'Tales Garden', 
    storiesCornerDesc: 'Lives of Infallibles & Prophets ✨', 
    loading: 'Loading vibes...', 
    back: 'Back', 
    backToMenu: 'Home', 
    playAgain: 'New Try'
  }
};

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ar');
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isTimerPaused, setIsTimerPaused] = useState(false);
  const [dailyFact, setDailyFact] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [lifelines, setLifelines] = useState<Lifelines>({ skip: 1, fiftyFifty: 1, extraTime: 1 });

  const timerRef = useRef<number | null>(null);
  const t = translations[language] || translations['en'];

  useEffect(() => {
    if (gameState === GameState.PLAYING && !isTimerPaused && !loading) {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleNextQuestion(false);
            return 15;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [gameState, isTimerPaused, loading]);

  useEffect(() => {
    const saved = localStorage.getItem('ramadan_high_score');
    if (saved) setHighScore(parseInt(saved));
    
    // Safe fetch with fallback
    getRamadanFact(language)
      .then(setDailyFact)
      .catch(() => setDailyFact(language === 'ar' ? "رمضان شهر القرآن." : "Ramadan is the month of Quran."));
  }, [language]);

  const startGame = useCallback(async (catId: string) => {
    setLoading(true);
    const targetCount = catId === 'all' ? 15 : 10;
    const cat = CATEGORIES.find(c => c.id === catId);
    
    try {
      const aiQuestions = await generateQuestionsBatch(
        cat?.nameAr || 'ثقافة عامة', 
        cat?.nameEn || 'General Knowledge', 
        targetCount
      );
      if (aiQuestions && aiQuestions.length > 0) {
        setCurrentQuestions(aiQuestions);
      } else {
        setCurrentQuestions(INITIAL_QUESTIONS.slice(0, targetCount));
      }
    } catch (err) {
      console.error("Quiz Start Error:", err);
      setCurrentQuestions(INITIAL_QUESTIONS.slice(0, targetCount));
    }

    setCurrentIndex(0);
    setScore(0);
    setTimeLeft(15);
    setIsTimerPaused(false);
    setLifelines({ skip: 1, fiftyFifty: 1, extraTime: 1 });
    setGameState(GameState.PLAYING);
    setLoading(false);
  }, [language]);

  const handleNextQuestion = useCallback((isCorrect: boolean) => {
    setScore(prev => {
      const newScore = isCorrect ? prev + 25 + timeLeft : prev;
      if (currentIndex === currentQuestions.length - 1) {
        if (newScore > highScore) {
          setHighScore(newScore);
          localStorage.setItem('ramadan_high_score', newScore.toString());
        }
        setGameState(GameState.SUMMARY);
      }
      return newScore;
    });

    if (currentIndex < currentQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setTimeLeft(15);
      setIsTimerPaused(false);
    }
  }, [currentIndex, currentQuestions.length, timeLeft, highScore]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <Lantern className="w-32 h-32 md:w-40 md:h-40 mb-8 floating animate-pulse" />
        <h2 className="text-2xl md:text-3xl font-black golden-text mb-2">{t.loading}</h2>
      </div>
    );
  }

  return (
    <div className={`min-h-screen w-full px-4 md:px-8 py-6 transition-all duration-700 ${language === 'ar' ? 'rtl' : 'ltr'}`} style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
      <div className="max-w-6xl mx-auto relative z-10">
        
        <header className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex items-center gap-4">
            <AppLogo className="w-16 h-16 md:w-20 md:h-20" />
            <div>
              <h1 className="text-2xl md:text-4xl font-black golden-text leading-tight">{t.title}</h1>
              <p className="text-amber-400/60 font-bold text-[9px] md:text-[10px] tracking-wider uppercase">{t.club}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="glass-card px-4 py-2 md:px-6 md:py-3 rounded-xl flex flex-col items-center">
              <span className="text-[8px] md:text-[9px] font-black opacity-50 uppercase">{t.highScore}</span>
              <span className="text-lg md:text-2xl font-black golden-text">{highScore}</span>
            </div>
            <button 
              onClick={() => setLanguage(l => l === 'ar' ? 'en' : 'ar')}
              className="w-10 h-10 md:w-12 md:h-12 glass-card rounded-xl flex items-center justify-center font-black hover:scale-105 active:scale-95 transition-transform"
            >
              {language === 'ar' ? 'EN' : 'ع'}
            </button>
          </div>
        </header>

        {gameState === GameState.MENU && (
          <div className="space-y-12 animate-in fade-in duration-700">
            <div className="glass-card p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border-emerald-500/30 text-center relative overflow-hidden">
              <h3 className="text-emerald-400 font-black mb-4 flex items-center justify-center gap-2">
                ✨ {t.factTitle}
              </h3>
              <p className="text-lg md:text-2xl font-amiri italic leading-relaxed text-white/90">
                {dailyFact}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <h2 className="text-xl md:text-2xl font-black flex items-center gap-4">
                   <span className="w-6 h-1 bg-amber-500 rounded-full"></span> {t.gates}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => startGame(cat.id)}
                      className="group p-5 glass-card rounded-2xl md:rounded-3xl border-2 border-white/5 hover:border-amber-500/50 transition-all hover:-translate-y-1 flex flex-col items-center text-center gap-3"
                    >
                      <div className="text-3xl md:text-4xl">{cat.icon}</div>
                      <span className="font-black text-[10px] md:text-sm golden-text">{language === 'ar' ? cat.nameAr : cat.nameEn}</span>
                    </button>
                  ))}
                  <button 
                    onClick={() => startGame('all')}
                    className="p-5 glass-card rounded-2xl md:rounded-3xl border-2 border-dashed border-amber-500/30 hover:border-amber-500 flex flex-col items-center justify-center gap-1 text-amber-500 hover:bg-amber-500/10 transition-all"
                  >
                    <div className="text-2xl">✨</div>
                    <span className="font-black text-[10px] md:text-sm">تحدي متنوع</span>
                  </button>
                </div>
              </div>

              <div className="space-y-8">
                <button
                  onClick={() => setGameState(GameState.STORIES)}
                  className="w-full p-8 rounded-[2.5rem] bg-gradient-to-br from-emerald-950 to-black border border-amber-500/40 hover:scale-[1.02] active:scale-98 transition-transform text-center"
                >
                  <div className="text-5xl mb-4">📖</div>
                  <h3 className="text-xl font-black golden-text mb-1">{t.storiesCorner}</h3>
                  <p className="text-white/40 text-[10px] font-bold">{t.storiesCornerDesc}</p>
                </button>
                <div className="flex justify-center py-6 opacity-30">
                  <Crescent className="w-24 h-24 md:w-32 md:h-32 floating" />
                </div>
              </div>
            </div>
          </div>
        )}

        {gameState === GameState.PLAYING && currentQuestions[currentIndex] && (
          <div className="max-w-4xl mx-auto">
             <QuizCard 
              question={currentQuestions[currentIndex]}
              onAnswer={(correct) => {
                setIsTimerPaused(true);
                setTimeout(() => handleNextQuestion(correct), 1200);
              }}
              timeLeft={timeLeft}
              lifelines={lifelines}
              useLifeline={(type) => {
                if (lifelines[type] > 0) {
                  if (type === 'extraTime') setTimeLeft(prev => Math.min(prev + 15, 30));
                  setLifelines(l => ({ ...l, [type]: l[type] - 1 }));
                }
              }}
              language={language}
            />
            <div className="mt-8 flex justify-between items-center px-4">
               <button onClick={() => setGameState(GameState.MENU)} className="text-white/40 hover:text-white font-black text-xs uppercase tracking-widest flex items-center gap-2">
                 <span>{language === 'ar' ? '←' : '→'}</span> {t.back}
               </button>
               <div className="text-amber-500/40 font-black text-xs uppercase">
                  {currentIndex + 1} / {currentQuestions.length}
               </div>
            </div>
          </div>
        )}

        {gameState === GameState.SUMMARY && (
          <div className="max-w-2xl mx-auto glass-card p-10 md:p-12 rounded-[3rem] text-center border-amber-500/40 animate-in zoom-in-95 duration-700">
             <div className="text-7xl mb-6">🎖️</div>
             <h2 className="text-3xl md:text-5xl font-black golden-text mb-4">أحسنت القول</h2>
             <div className="bg-white/5 p-8 rounded-2xl mb-8 flex flex-col items-center">
                <span className="text-[10px] uppercase font-black opacity-40 mb-1">رصيدكم النهائي</span>
                <span className="text-5xl font-black golden-text">{score}</span>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setGameState(GameState.MENU)} className="py-5 bg-amber-500 text-emerald-950 font-black rounded-2xl text-lg hover:bg-amber-400 active:scale-95 transition-all shadow-xl">
                  {t.backToMenu}
                </button>
                <button onClick={() => startGame('all')} className="py-5 bg-white/5 text-white font-black rounded-2xl text-lg border border-white/10 hover:bg-white/10 active:scale-95 transition-all">
                  {t.playAgain}
                </button>
             </div>
          </div>
        )}

        {gameState === GameState.STORIES && (
          <StorySection 
            language={language}
            onBack={() => setGameState(GameState.MENU)}
          />
        )}

      </div>
      
      <footer className="mt-16 py-8 text-center opacity-30 text-[9px] font-black uppercase tracking-widest border-t border-white/5">
         جميع الحقوق محفوظة © ٢٠٢٥ - المجلس الرمضاني
      </footer>
    </div>
  );
};

export default App;
