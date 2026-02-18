
import React, { useState, useMemo } from 'react';
import { Story, Language } from '../types';
import { CHILDREN_STORIES } from '../constants';

interface StorySectionProps {
  language: Language;
  onBack: () => void;
}

export const StorySection: React.FC<StorySectionProps> = ({ language, onBack }) => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [activeTab, setActiveTab] = useState<'prophet' | 'ahl_albayt'>('prophet');
  const isAr = language === 'ar';

  const t = {
    ar: {
      title: 'بستان الحكايات الملكي',
      desc: 'عِبَر وقصص للأجيال الصاعدة',
      tabProphets: 'أنبياء الله (ع)',
      tabAhlAlBayt: 'أهل البيت (ع)',
      chooseSubject: 'اختر الشخصية المباركة:',
      read: 'اقرأ السيرة',
      virtue: 'الحكمة المستفادة',
      activity: 'النشاط المقترح',
      finish: 'تم إنهاء السيرة - عودة للمجلس',
      backToSubjects: 'رجوع للقائمة'
    },
    en: {
      title: 'Royal Tales Garden',
      desc: 'Lessons for young generations',
      tabProphets: 'The Prophets (as)',
      tabAhlAlBayt: 'Ahl al-Bayt (as)',
      chooseSubject: 'Choose a Blessed Figure:',
      read: 'Read Biography',
      virtue: 'Moral Lesson',
      activity: 'Activity',
      finish: 'Finished - Back to Main Menu',
      backToSubjects: 'Back to List'
    }
  }[isAr ? 'ar' : 'en'];

  const subjects = useMemo(() => {
    const map = new Map<string, { id: string, nameAr: string, nameEn: string, icon: string, color: string }>();
    CHILDREN_STORIES.filter(s => s.type === activeTab).forEach(s => {
      if (!map.has(s.subjectId)) {
        map.set(s.subjectId, {
          id: s.subjectId,
          nameAr: s.subjectNameAr,
          nameEn: s.subjectNameEn,
          icon: s.illustration,
          color: s.themeColor
        });
      }
    });
    return Array.from(map.values());
  }, [activeTab]);

  const storiesForSubject = useMemo(() => {
    return CHILDREN_STORIES.filter(s => s.subjectId === selectedSubject);
  }, [selectedSubject]);

  const handleStepBack = () => {
    if (selectedStory) setSelectedStory(null);
    else if (selectedSubject) setSelectedSubject(null);
    else onBack();
  };

  return (
    <div className={`animate-in fade-in zoom-in-95 duration-1000 ${isAr ? 'text-right' : 'text-left'}`}>
      {/* Garden Header */}
      <div className="flex justify-between items-center mb-12 px-2">
        <div>
          <h2 className="text-3xl md:text-5xl font-black golden-text mb-3">{t.title}</h2>
          <p className="text-teal-400 font-bold uppercase tracking-widest text-xs md:text-sm">{t.desc}</p>
        </div>
        <button onClick={handleStepBack} className="w-12 h-12 md:w-14 md:h-14 glass-card rounded-2xl flex items-center justify-center hover:bg-white/10 transition-all border-white/10">
          <span className={`text-xl md:text-2xl ${isAr ? '' : 'rotate-180'}`}>↩</span>
        </button>
      </div>

      {!selectedSubject ? (
        <>
          {/* Main Tabs */}
          <div className="flex gap-4 md:gap-6 mb-12">
            <button 
              onClick={() => setActiveTab('prophet')}
              className={`flex-1 py-6 md:py-8 rounded-3xl md:rounded-[2.5rem] border-2 font-black text-lg md:text-2xl transition-all shadow-xl flex flex-col items-center gap-2 md:gap-3 ${activeTab === 'prophet' ? 'bg-amber-500 border-amber-400 text-emerald-950 scale-105' : 'bg-white/5 border-white/10 text-white/40'}`}
            >
              <span className="text-3xl md:text-4xl">🕋</span> {t.tabProphets}
            </button>
            <button 
              onClick={() => setActiveTab('ahl_albayt')}
              className={`flex-1 py-6 md:py-8 rounded-3xl md:rounded-[2.5rem] border-2 font-black text-lg md:text-2xl transition-all shadow-xl flex flex-col items-center gap-2 md:gap-3 ${activeTab === 'ahl_albayt' ? 'bg-emerald-600 border-emerald-400 text-white scale-105' : 'bg-white/5 border-white/10 text-white/40'}`}
            >
              <span className="text-3xl md:text-4xl">🕌</span> {t.tabAhlAlBayt}
            </button>
          </div>

          <h3 className="text-xl md:text-2xl font-black mb-8 px-4 opacity-70">{t.chooseSubject}</h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 px-2 scroll-hide overflow-y-auto max-h-[60vh] pb-10">
            {subjects.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setSelectedSubject(sub.id)}
                className="group p-6 md:p-8 glass-card rounded-3xl md:rounded-[3rem] border-2 border-white/5 hover:border-amber-500/50 transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center gap-4"
              >
                <div className="text-5xl md:text-7xl group-hover:scale-110 transition-transform duration-500">{sub.icon}</div>
                <span className="text-sm md:text-lg font-black golden-text group-hover:text-white">{isAr ? sub.nameAr : sub.nameEn}</span>
              </button>
            ))}
          </div>
        </>
      ) : !selectedStory ? (
        <div className="animate-in slide-in-from-bottom-10 duration-700">
          <div className="flex items-center gap-4 mb-10 px-4">
            <button onClick={() => setSelectedSubject(null)} className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-xs font-black hover:bg-white/10">
              {isAr ? '←' : '→'} {t.backToSubjects}
            </button>
            <h3 className="text-2xl md:text-3xl font-black golden-text">
               {isAr ? subjects.find(s=>s.id===selectedSubject)?.nameAr : subjects.find(s=>s.id===selectedSubject)?.nameEn}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {storiesForSubject.map((story) => (
              <button
                key={story.id}
                onClick={() => setSelectedStory(story)}
                className="group p-8 md:p-10 glass-card rounded-[3rem] md:rounded-[3.5rem] border-2 border-white/5 hover:border-amber-500/50 transition-all text-center relative overflow-hidden"
              >
                <div className="text-6xl md:text-7xl mb-6 transform group-hover:scale-110 transition-transform">{story.illustration}</div>
                <h4 className="text-xl md:text-2xl font-black golden-text mb-4">{isAr ? story.titleAr : story.titleEn}</h4>
                <div className="bg-amber-500/10 text-amber-500 py-3 rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest">{t.read}</div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Reading Experience */
        <div className="animate-in zoom-in-95 duration-1000">
          <div className="glass-card rounded-3xl md:rounded-[4rem] border-2 border-amber-500/20 p-6 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5 islamic-pattern text-9xl">📖</div>
            
            <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center lg:items-start">
              <div className="w-48 h-48 md:w-80 md:h-80 flex items-center justify-center text-[6rem] md:text-[10rem] glass-card rounded-[2.5rem] md:rounded-[4rem] border-amber-500/30 shadow-2xl animate-pulse">
                {selectedStory.illustration}
              </div>
              
              <div className="flex-1 space-y-6 md:space-y-8">
                <div>
                  <span className="px-5 py-2 bg-amber-500/20 text-amber-400 rounded-full text-xs font-black border border-amber-500/30 uppercase tracking-[0.2em] mb-4 inline-block">
                    {isAr ? selectedStory.subjectNameAr : selectedStory.subjectNameEn}
                  </span>
                  <h3 className="text-3xl md:text-6xl font-black golden-text leading-tight drop-shadow-lg">
                    {isAr ? selectedStory.titleAr : selectedStory.titleEn}
                  </h3>
                </div>

                <div className="bg-black/20 p-6 md:p-10 rounded-2xl md:rounded-[3.5rem] border border-white/5 shadow-inner">
                  <p className="text-xl md:text-3xl leading-[1.6] font-medium text-white/90 font-amiri">
                    {isAr ? selectedStory.contentAr : selectedStory.contentEn}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <div className="p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] bg-emerald-500/10 border-2 border-emerald-500/20">
                    <h5 className="text-emerald-400 font-black text-lg md:text-xl mb-4 flex items-center gap-2">🌟 {t.virtue}</h5>
                    <p className="text-xl md:text-2xl font-bold">{isAr ? selectedStory.virtueAr : selectedStory.virtueEn}</p>
                  </div>
                  <div className="p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] bg-amber-500/10 border-2 border-amber-500/20">
                    <h5 className="text-amber-400 font-black text-lg md:text-xl mb-4 flex items-center gap-2">🎨 {t.activity}</h5>
                    <p className="text-base md:text-lg text-amber-100/70 font-medium italic">{isAr ? selectedStory.activityAr : selectedStory.activityEn}</p>
                  </div>
                </div>

                <button 
                  onClick={onBack}
                  className="w-full py-6 md:py-8 mt-6 md:mt-10 bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-500 hover:to-amber-700 text-emerald-950 text-xl md:text-3xl font-black rounded-3xl md:rounded-[3rem] border-2 border-amber-400/50 shadow-2xl transition-all hover:scale-[1.02] flex items-center justify-center gap-4 md:gap-6"
                >
                  <span className="animate-bounce">✅</span>
                  {t.finish}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
