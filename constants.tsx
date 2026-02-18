
import { Question, Category, Story } from './types';

export const CATEGORIES: Category[] = [
  { id: 'history', nameAr: 'تاريخ آل البيت', nameEn: 'Ahl al-Bayt History', icon: '🕌', color: 'bg-emerald-600' },
  { id: 'quran', nameAr: 'علوم القرآن', nameEn: 'Quranic Sciences', icon: '📖', color: 'bg-amber-600' },
  { id: 'tradition', nameAr: 'أدعية ومناسبات', nameEn: 'Supplications & Events', icon: '🌙', color: 'bg-indigo-600' },
  { id: 'fawazeer', nameAr: 'فوازير ذكاء', nameEn: 'Intelligence Riddles', icon: '💡', color: 'bg-rose-600' },
  { id: 'prophets', nameAr: 'قصص الأنبياء', nameEn: 'Stories of Prophets', icon: '🕋', color: 'bg-cyan-600' },
  { id: 'companions', nameAr: 'أصحاب الأئمة', nameEn: 'Companions of Imams', icon: '⚔️', color: 'bg-slate-600' },
  { id: 'hadith', nameAr: 'حديث العترة', nameEn: 'Hadith of the Progeny', icon: '📜', color: 'bg-orange-600' },
  { id: 'fiqh', nameAr: 'فقه الصيام', nameEn: 'Jurisprudence of Fasting', icon: '⚖️', color: 'bg-yellow-600' },
  { id: 'personalities', nameAr: 'شخصيات ولائية', nameEn: 'Loyal Personalities', icon: '👤', color: 'bg-sky-600' },
  { id: 'mosques', nameAr: 'عتبات ومقامات', nameEn: 'Shrines & Sanctuaries', icon: '🕌', color: 'bg-blue-600' },
];

export const CHILDREN_STORIES: Story[] = [
  // --- PROPHETS ---
  {
    id: 'p1', type: 'prophet', subjectId: 'adam', subjectNameAr: 'آدم (ع)', subjectNameEn: 'Adam',
    titleAr: 'أبو البشر وأول الأنبياء', titleEn: 'Father of Mankind',
    contentAr: 'خلقه الله من طين ونفخ فيه من روحه، أسكنه الجنة ثم هبط للأرض ليكون خليفة الله ومعمر الديار بالتوحيد.',
    contentEn: 'Created from clay, inhabited Paradise, then came to Earth as God\'s vicegerent to establish monotheism.',
    virtueAr: 'التوبة والعلم', virtueEn: 'Repentance',
    activityAr: 'تعلم 3 أسماء جديدة من مخلوقات الله.', activityEn: 'Learn 3 new names of Allah\'s creations.',
    illustration: '🌱', themeColor: 'emerald'
  },
  {
    id: 'p14', type: 'prophet', subjectId: 'musa', subjectNameAr: 'موسى (ع)', subjectNameEn: 'Musa',
    titleAr: 'كليم الله وهازم الجبابرة', titleEn: 'The Interlocutor',
    contentAr: 'وُلد في ظروف صعبة، رباه الله في بيت عدوه، ثم بعثه بالمعجزات (العصا واليد) ليحرر المؤمنين من ظلم فرعون.',
    contentEn: 'Raised in Pharaoh\'s palace, sent with miracles to liberate believers from tyranny.',
    virtueAr: 'الشجاعة والتوكل', virtueEn: 'Courage',
    activityAr: 'قل الحق في موقف صعب اليوم.', activityEn: 'Speak the truth in a difficult situation today.',
    illustration: '🦯', themeColor: 'cyan'
  },
  {
    id: 'p25', type: 'prophet', subjectId: 'muhammad', subjectNameAr: 'محمد (ص)', subjectNameEn: 'Muhammad',
    titleAr: 'خاتم الأنبياء ورحمة العالمين', titleEn: 'Seal of Prophets',
    contentAr: 'وُلد في مكة يتيم الأب، اشتهر بالصادق الأمين. نزل عليه القرآن وهو في غار حراء، ليغير وجه التاريخ بنور الإسلام ومكارم الأخلاق.',
    contentEn: 'Born in Mecca, known as the Truthful and Trustworthy. Received the Quran to guide mankind with mercy.',
    virtueAr: 'الخلق العظيم', virtueEn: 'Great Character',
    activityAr: 'صلِّ على محمد وآل محمد 100 مرة.', activityEn: 'Recite Salawat 100 times.',
    illustration: '🌟', themeColor: 'gold'
  },

  // --- AHL AL-BAYT (THE 14 INFALLIBLES & AL-ABBAS) ---
  {
    id: 'i1', type: 'ahl_albayt', subjectId: 'ali', subjectNameAr: 'علي بن أبي طالب (ع)', subjectNameEn: 'Ali bin Abi Talib',
    titleAr: 'أمير المؤمنين وسيف الله الغالب', titleEn: 'Commander of Believers',
    contentAr: 'وُلد في جوف الكعبة، أول من آمن من الرجال، وزوج الزهراء (ع). كان أعلم الناس بعد النبي وأشجعهم، عُرف بعدله وزهده وحبه للفقراء.',
    contentEn: 'Born inside the Kaaba, the first man to embrace Islam. Known for his justice, bravery, and knowledge.',
    virtueAr: 'العدالة والشجاعة', virtueEn: 'Justice',
    activityAr: 'ساعد جاراً محتاجاً اليوم.', activityEn: 'Help a neighbor in need today.',
    illustration: '⚔️', themeColor: 'blue'
  },
  {
    id: 'f1', type: 'ahl_albayt', subjectId: 'fatima', subjectNameAr: 'فاطمة الزهراء (ع)', subjectNameEn: 'Fatima Al-Zahra',
    titleAr: 'سيدة نساء العالمين وأم الأئمة', titleEn: 'The Radiant Lady',
    contentAr: 'ابنة النبي (ص) وأحب الخلق إليه. كانت تُسمى "أم أبيها" لرعايتها له. هي الكوثر الذي بارك الله فيه، ومن نسلها جاء الأئمة المعصومون.',
    contentEn: 'The Prophet\'s daughter and most beloved to him. The mother of the Imams and the symbol of purity.',
    virtueAr: 'العفة والصبر', virtueEn: 'Purity & Patience',
    activityAr: 'سبح تسبيح الزهراء (ع) بخشوع.', activityEn: 'Recite Tasbih Al-Zahra with devotion.',
    illustration: '🌸', themeColor: 'emerald'
  },
  {
    id: 'i2', type: 'ahl_albayt', subjectId: 'hassan', subjectNameAr: 'الحسن المجتبى (ع)', subjectNameEn: 'Al-Hassan',
    titleAr: 'كريم أهل البيت وريحانة الرسول', titleEn: 'The Generous One',
    contentAr: 'الإمام الثاني، سليل المجد والكرم. عُرف بحلمه الواسع وجوده الذي لا ينقطع. صالح معاوية لحقن دماء المسلمين والحفاظ على الدين.',
    contentEn: 'The 2nd Imam, known for his immense generosity and choosing peace to safeguard Islam.',
    virtueAr: 'الحلم والكرم', virtueEn: 'Generosity',
    activityAr: 'أطعم مسكيناً أو طائراً اليوم.', activityEn: 'Feed a needy person or a bird today.',
    illustration: '🍲', themeColor: 'green'
  },
  {
    id: 'i3', type: 'ahl_albayt', subjectId: 'hussain', subjectNameAr: 'الحسين الشهيد (ع)', subjectNameEn: 'Al-Hussain',
    titleAr: 'سيد الشهداء ونبراس الأحرار', titleEn: 'Master of Martyrs',
    contentAr: 'الإمام الثالث، صاحب واقعة كربلاء العظيمة. ضحى بكل ما يملك من أجل إحياء قيم الحق والحرية ورفض الظلم، فصار رمزاً لكل ثائر ومظلوم.',
    contentEn: 'The 3rd Imam who sacrificed everything in Karbala to preserve the truth and dignity of Islam.',
    virtueAr: 'الإباء والتضحية', virtueEn: 'Sacrifice',
    activityAr: 'اشرب الماء واذكر عطش الحسين (ع).', activityEn: 'Drink water and remember Hussain\'s thirst.',
    illustration: '🛡️', themeColor: 'rose'
  },
  {
    id: 'i4', type: 'ahl_albayt', subjectId: 'sajjad', subjectNameAr: 'علي السجاد (ع)', subjectNameEn: 'Ali Al-Sajjad',
    titleAr: 'زين العابدين وصاحب الصحيفة', titleEn: 'Ornament of Worshipers',
    contentAr: 'الإمام الرابع، شاهد مأساة كربلاء وحمل لواء الدعاء والعبادة. اشتهرت أدعيته في "الصحيفة السجادية" كمنهج تربوي وروحي عظيم.',
    contentEn: 'The 4th Imam, famous for his spiritual prayers in "Al-Sahifa al-Sajjadiyya".',
    virtueAr: 'العبادة والذكر', virtueEn: 'Devotion',
    activityAr: 'اقرأ دعاءً قصيراً من الصحيفة السجادية.', activityEn: 'Read a short prayer from Sahifa Sajjadiyya.',
    illustration: '📿', themeColor: 'indigo'
  },
  {
    id: 'i5', type: 'ahl_albayt', subjectId: 'baqir', subjectNameAr: 'محمد الباقر (ع)', subjectNameEn: 'Muhammad Al-Baqir',
    titleAr: 'باقر العلم وكاشف الحقائق', titleEn: 'Splitter of Knowledge',
    contentAr: 'الإمام الخامس، بقر العلم بَقراً (أي شقه واستخرجه). أسس نهضة علمية كبرى وجمع أحاديث جده النبي (ص) ونشر المعارف الإلهية.',
    contentEn: 'The 5th Imam who established a vast scientific movement and explained divine knowledge.',
    virtueAr: 'حب العلم والتعلم', virtueEn: 'Knowledge',
    activityAr: 'اقرأ عن إعجاز علمي في القرآن.', activityEn: 'Read about a scientific miracle in the Quran.',
    illustration: '📓', themeColor: 'orange'
  },
  {
    id: 'i6', type: 'ahl_albayt', subjectId: 'sadiq', subjectNameAr: 'جعفر الصادق (ع)', subjectNameEn: 'Ja\'far Al-Sadiq',
    titleAr: 'رئيس المذهب وصادق القول', titleEn: 'The Truthful Leader',
    contentAr: 'الإمام السادس، في عهده بلغت مدرسة أهل البيت ذروتها. تخرج على يديه 4000 عالم في شتى العلوم، ونُسب إليه المذهب الجعفري.',
    contentEn: 'The 6th Imam, his school graduated 4000 scholars in various fields of science and faith.',
    virtueAr: 'الصدق والأمانة', virtueEn: 'Truthfulness',
    activityAr: 'تعلم حديثاً واحداً من أحاديث الصادق (ع).', activityEn: 'Learn one Hadith from Imam Sadiq (as).',
    illustration: '📜', themeColor: 'amber'
  },
  {
    id: 'i7', type: 'ahl_albayt', subjectId: 'kadhim', subjectNameAr: 'موسى الكاظم (ع)', subjectNameEn: 'Musa Al-Kadhim',
    titleAr: 'باب الحوائج وكاظم الغيظ', titleEn: 'Restrainer of Anger',
    contentAr: 'الإمام السابع، قضى شطراً كبيراً من حياته في سجون الظالمين صابراً محتسباً. عُرف بكظمه للغيظ وحلمه العجيب وسخائه.',
    contentEn: 'The 7th Imam who spent much of his life in prison, known for his patience and controlling his anger.',
    virtueAr: 'الصبر والتحمل', virtueEn: 'Patience',
    activityAr: 'سامح من أزعجك اليوم لوجه الله.', activityEn: 'Forgive someone who bothered you today.',
    illustration: '🧘', themeColor: 'purple'
  },
  {
    id: 'i8', type: 'ahl_albayt', subjectId: 'ridha', subjectNameAr: 'علي الرضا (ع)', subjectNameEn: 'Ali Al-Ridha',
    titleAr: 'عالم آل محمد وضامن الجنان', titleEn: 'Scholar of Muhammad\'s Progeny',
    contentAr: 'الإمام الثامن، هاجر إلى خراسان ونشر علم آل البيت في بلاد فارس. اشتهر بمناظراته العلمية مع أصحاب الأديان الأخرى وأفحمهم.',
    contentEn: 'The 8th Imam, known for his scholarly debates with leaders of various religions.',
    virtueAr: 'الحوار والحكمة', virtueEn: 'Wisdom',
    activityAr: 'زُر مريضاً أو اتصل به لتطمئن عليه.', activityEn: 'Visit or call a sick person today.',
    illustration: '🦌', themeColor: 'yellow'
  },
  {
    id: 'i9', type: 'ahl_albayt', subjectId: 'jawad', subjectNameAr: 'محمد الجواد (ع)', subjectNameEn: 'Muhammad Al-Jawad',
    titleAr: 'باب المراد واليافع المعجز', titleEn: 'The Generous Child-Imam',
    contentAr: 'الإمام التاسع، تولى الإمامة وهو ابن سبع سنين. أثبت جدارته وعلمه اللدني أمام كبار الفقهاء، وكان يُلقب بالجواد لكثرة عطائه.',
    contentEn: 'The 9th Imam, took leadership at age 7, proving his divine knowledge to all scholars.',
    virtueAr: 'العطاء والتقوى', virtueEn: 'Generosity',
    activityAr: 'تبرع بجزء من مصروفك للفقراء.', activityEn: 'Donate part of your allowance to the poor.',
    illustration: '💡', themeColor: 'sky'
  },
  {
    id: 'i10', type: 'ahl_albayt', subjectId: 'hadi', subjectNameAr: 'علي الهادي (ع)', subjectNameEn: 'Ali Al-Hadi',
    titleAr: 'النقي الهادي والناصح الأمين', titleEn: 'The Pure Guide',
    contentAr: 'الإمام العاشر، عاش في سامراء تحت رقابة شديدة، لكنه ظل يوجه شيعته ويؤسس لنظام الوكلاء تحضيراً لغيبة حفيده المهدي (عج).',
    contentEn: 'The 10th Imam who guided his followers from Samarra under strict surveillance.',
    virtueAr: 'الثبات والنقاء', virtueEn: 'Steadfastness',
    activityAr: 'التزم بصلاتك في أول وقتها اليوم.', activityEn: 'Perform your prayers exactly on time today.',
    illustration: '🧭', themeColor: 'cyan'
  },
  {
    id: 'i11', type: 'ahl_albayt', subjectId: 'askari', subjectNameAr: 'الحسن العسكري (ع)', subjectNameEn: 'Al-Askari',
    titleAr: 'والد المهدي والممهد لظهوره', titleEn: 'Father of Al-Mahdi',
    contentAr: 'الإمام الحادي عشر، قضى حياته في عسكر سامراء. كان مثالاً للزهد والعبادة، ومهد الطريق لغيبة ابنه الإمام المهدي المنتظر.',
    contentEn: 'The 11th Imam, father of the Savior, spent his life in the military camp of Samarra.',
    virtueAr: 'السرية والترقب', virtueEn: 'Watchfulness',
    activityAr: 'رتب مكتبتك أو غرفتك استعداداً لضيف.', activityEn: 'Organize your room in preparation for a guest.',
    illustration: '🕌', themeColor: 'slate'
  },
  {
    id: 'i12', type: 'ahl_albayt', subjectId: 'mahdi', subjectNameAr: 'الحجة المهدي (عج)', subjectNameEn: 'Al-Mahdi',
    titleAr: 'منقذ البشرية وأمل المستضعفين', titleEn: 'The Awaited Savior',
    contentAr: 'الإمام الثاني عشر، هو حي غائب عن الأنظار بأمر الله. سيظهر في آخر الزمان ليملأ الأرض قسطاً وعدلاً كما مُلئت ظلماً وجوراً.',
    contentEn: 'The 12th Imam, the Savior who will appear to fill the world with justice and peace.',
    virtueAr: 'الأمل والانتظار', virtueEn: 'Hope',
    activityAr: 'اكتب رسالة شوق للإمام الحجة (عج).', activityEn: 'Write a letter of longing to Imam Mahdi.',
    illustration: '✨', themeColor: 'gold'
  },
  {
    id: 's1', type: 'ahl_albayt', subjectId: 'abbas', subjectNameAr: 'أبو الفضل العباس (ع)', subjectNameEn: 'Al-Abbas',
    titleAr: 'قمر بني هاشم وساقي العطاشى', titleEn: 'Moon of Bani Hashim',
    contentAr: 'ابن أمير المؤمنين (ع) وحامل لواء الحسين في كربلاء. ضُرب به المثل في الأخوة والوفاء حين رفض شرب الماء وأخوه الحسين عطشان.',
    contentEn: 'The brother of Hussain and his standard-bearer, known for supreme loyalty and bravery.',
    virtueAr: 'الوفاء والإيثار', virtueEn: 'Loyalty',
    activityAr: 'قدم كوب ماء بارد لوالديك بحب.', activityEn: 'Serve a cold glass of water to your parents.',
    illustration: '💧', themeColor: 'blue'
  }
];

export const INITIAL_QUESTIONS: Question[] = [
  { 
    id: 1, 
    category: 'history', 
    difficultyAr: 'سهل', 
    difficultyEn: 'Easy',
    textAr: 'في أي ليلة من ليالي شهر رمضان استُشهد أمير المؤمنين علي بن أبي طالب (ع)؟', 
    textEn: 'On which night of Ramadan was Imam Ali bin Abi Talib (as) martyred?',
    optionsAr: ['ليلة 17', 'ليلة 19', 'ليلة 21', 'ليلة 23'], 
    optionsEn: ['Night 17', 'Night 19', 'Night 21', 'Night 23'],
    correctAnswer: 2, 
    explanationAr: 'ضُرب الإمام (ع) في ليلة 19 واستُشهد في ليلة 21 من شهر رمضان.',
    explanationEn: 'Imam (as) was struck on the 19th night and martyred on the 21st of Ramadan.'
  }
];
