export interface ExampleWord {
  word: string;
  arabic: string;
  illustrationKey: string;
}

export interface LetterEntry {
  letter: string;
  lower: string;
  isVowel: boolean;
  phonicsLabel: string;
  arabicSoundHint: string;
  speakCue: string;
  words: ExampleWord[];
}

export const ALPHABET_CURRICULUM: LetterEntry[] = [
  {
    letter: 'A',
    lower: 'a',
    isVowel: true,
    phonicsLabel: '/æ/',
    arabicSoundHint: 'يُنطق كفتحة واسعة خفيفة: أَ (مثل أَبل)',
    speakCue: 'A. ah. apple',
    words: [
      { word: 'Apple', arabic: 'تفاحة', illustrationKey: 'apple' },
      { word: 'Ant', arabic: 'نملة', illustrationKey: 'ant' },
      { word: 'Alligator', arabic: 'تمساح', illustrationKey: 'alligator' },
    ],
  },
  {
    letter: 'B',
    lower: 'b',
    isVowel: false,
    phonicsLabel: '/b/',
    arabicSoundHint: 'يُنطق مثل الباء مع ضم الشفتين برفق: بْ',
    speakCue: 'B. buh. ball',
    words: [
      { word: 'Ball', arabic: 'كرة', illustrationKey: 'ball' },
      { word: 'Bear', arabic: 'دب', illustrationKey: 'bear' },
      { word: 'Book', arabic: 'كتاب', illustrationKey: 'book' },
    ],
  },
  {
    letter: 'C',
    lower: 'c',
    isVowel: false,
    phonicsLabel: '/k/',
    arabicSoundHint: 'يُنطق غالباً مثل الكاف: كْ (مثل كات)',
    speakCue: 'C. kuh. cat',
    words: [
      { word: 'Cat', arabic: 'قطة', illustrationKey: 'cat' },
      { word: 'Car', arabic: 'سيارة', illustrationKey: 'car' },
      { word: 'Cake', arabic: 'كعكة', illustrationKey: 'cake' },
    ],
  },
  {
    letter: 'D',
    lower: 'd',
    isVowel: false,
    phonicsLabel: '/d/',
    arabicSoundHint: 'يُنطق مثل الدال الواضحة: دْ',
    speakCue: 'D. duh. dog',
    words: [
      { word: 'Dog', arabic: 'كلب', illustrationKey: 'dog' },
      { word: 'Duck', arabic: 'بطة', illustrationKey: 'duck' },
      { word: 'Door', arabic: 'باب', illustrationKey: 'door' },
    ],
  },
  {
    letter: 'E',
    lower: 'e',
    isVowel: true,
    phonicsLabel: '/ɛ/',
    arabicSoundHint: 'يُنطق ككسرة خفيفة ومفتوحة: إِ (مثل إِج)',
    speakCue: 'E. eh. egg',
    words: [
      { word: 'Egg', arabic: 'بيضة', illustrationKey: 'egg' },
      { word: 'Elephant', arabic: 'فيل', illustrationKey: 'elephant' },
      { word: 'Eye', arabic: 'عين', illustrationKey: 'eye' },
    ],
  },
  {
    letter: 'F',
    lower: 'f',
    isVowel: false,
    phonicsLabel: '/f/',
    arabicSoundHint: 'يُنطق مثل الفاء مع إخراج هواء لطيف: فْ',
    speakCue: 'F. fuh. fish',
    words: [
      { word: 'Fish', arabic: 'سمكة', illustrationKey: 'fish' },
      { word: 'Frog', arabic: 'ضفدع', illustrationKey: 'frog' },
      { word: 'Flower', arabic: 'زهرة', illustrationKey: 'flower' },
    ],
  },
  {
    letter: 'G',
    lower: 'g',
    isVowel: false,
    phonicsLabel: '/g/',
    arabicSoundHint: 'يُنطق مثل الجيم المصرية القوية: جْ',
    speakCue: 'G. guh. goat',
    words: [
      { word: 'Goat', arabic: 'ماعز', illustrationKey: 'goat' },
      { word: 'Grapes', arabic: 'عنب', illustrationKey: 'grapes' },
      { word: 'Gift', arabic: 'هدية', illustrationKey: 'gift' },
    ],
  },
  {
    letter: 'H',
    lower: 'h',
    isVowel: false,
    phonicsLabel: '/h/',
    arabicSoundHint: 'يُنطق مثل الهاء الخفيفة من الحلق: هـْ',
    speakCue: 'H. huh. hat',
    words: [
      { word: 'Hat', arabic: 'قبعة', illustrationKey: 'hat' },
      { word: 'House', arabic: 'منزل', illustrationKey: 'house' },
      { word: 'Hand', arabic: 'يد', illustrationKey: 'hand' },
    ],
  },
  {
    letter: 'I',
    lower: 'i',
    isVowel: true,
    phonicsLabel: '/ɪ/',
    arabicSoundHint: 'يُنطق ككسرة قصيرة وسريعة: إِ (مثل إِنك)',
    speakCue: 'I. ih. igloo',
    words: [
      { word: 'Igloo', arabic: 'كوخ جليدي', illustrationKey: 'igloo' },
      { word: 'Ice cream', arabic: 'آيس كريم', illustrationKey: 'icecream' },
      { word: 'Ink', arabic: 'حبر', illustrationKey: 'ink' },
    ],
  },
  {
    letter: 'J',
    lower: 'j',
    isVowel: false,
    phonicsLabel: '/dʒ/',
    arabicSoundHint: 'يُنطق مثل الجيم المعطشة: دْجْ (مثل جام)',
    speakCue: 'J. juh. jam',
    words: [
      { word: 'Jam', arabic: 'مربى', illustrationKey: 'jam' },
      { word: 'Jar', arabic: 'برطمان', illustrationKey: 'jar' },
      { word: 'Juice', arabic: 'عصير', illustrationKey: 'juice' },
    ],
  },
  {
    letter: 'K',
    lower: 'k',
    isVowel: false,
    phonicsLabel: '/k/',
    arabicSoundHint: 'يُنطق مثل الكاف الصافية: كْ',
    speakCue: 'K. kuh. kite',
    words: [
      { word: 'Kite', arabic: 'طائرة ورقية', illustrationKey: 'kite' },
      { word: 'Key', arabic: 'مفتاح', illustrationKey: 'key' },
      { word: 'King', arabic: 'ملك', illustrationKey: 'king' },
    ],
  },
  {
    letter: 'L',
    lower: 'l',
    isVowel: false,
    phonicsLabel: '/l/',
    arabicSoundHint: 'يُنطق مثل اللام برفع طرف اللسان: لْ',
    speakCue: 'L. luh. lion',
    words: [
      { word: 'Lion', arabic: 'أسد', illustrationKey: 'lion' },
      { word: 'Leaf', arabic: 'ورقة شجر', illustrationKey: 'leaf' },
      { word: 'Lamp', arabic: 'مصباح', illustrationKey: 'lamp' },
    ],
  },
  {
    letter: 'M',
    lower: 'm',
    isVowel: false,
    phonicsLabel: '/m/',
    arabicSoundHint: 'يُنطق مثل الميم بإطباق الشفتين: مْ',
    speakCue: 'M. muh. moon',
    words: [
      { word: 'Moon', arabic: 'قمر', illustrationKey: 'moon' },
      { word: 'Milk', arabic: 'حليب', illustrationKey: 'milk' },
      { word: 'Monkey', arabic: 'قرد', illustrationKey: 'monkey' },
    ],
  },
  {
    letter: 'N',
    lower: 'n',
    isVowel: false,
    phonicsLabel: '/n/',
    arabicSoundHint: 'يُنطق مثل النون الواضحة: نْ',
    speakCue: 'N. nuh. nest',
    words: [
      { word: 'Nest', arabic: 'عش', illustrationKey: 'nest' },
      { word: 'Nose', arabic: 'أنف', illustrationKey: 'nose' },
      { word: 'Net', arabic: 'شبكة', illustrationKey: 'net' },
    ],
  },
  {
    letter: 'O',
    lower: 'o',
    isVowel: true,
    phonicsLabel: '/ɒ/',
    arabicSoundHint: 'يُنطق كضمة مفتوحة مع استدارة الفم: أو',
    speakCue: 'O. ah. orange',
    words: [
      { word: 'Orange', arabic: 'برتقالة', illustrationKey: 'orange' },
      { word: 'Owl', arabic: 'بومة', illustrationKey: 'owl' },
      { word: 'Octopus', arabic: 'أخطبوط', illustrationKey: 'octopus' },
    ],
  },
  {
    letter: 'P',
    lower: 'p',
    isVowel: false,
    phonicsLabel: '/p/',
    arabicSoundHint: 'يُنطق بإخراج هواء قوي من الشفتين: پْ',
    speakCue: 'P. puh. pen',
    words: [
      { word: 'Pen', arabic: 'قلم جاف', illustrationKey: 'pen' },
      { word: 'Pig', arabic: 'خنزير صغير', illustrationKey: 'pig' },
      { word: 'Pizza', arabic: 'بيتزا', illustrationKey: 'pizza' },
    ],
  },
  {
    letter: 'Q',
    lower: 'q',
    isVowel: false,
    phonicsLabel: '/kw/',
    arabicSoundHint: 'يأتي مع u دائماً ويُنطق: كوْ (مثل كوين)',
    speakCue: 'Q. kwuh. queen',
    words: [
      { word: 'Queen', arabic: 'ملكة', illustrationKey: 'queen' },
      { word: 'Quilt', arabic: 'لحاف', illustrationKey: 'quilt' },
      { word: 'Quiet', arabic: 'هادئ', illustrationKey: 'quiet' },
    ],
  },
  {
    letter: 'R',
    lower: 'r',
    isVowel: false,
    phonicsLabel: '/r/',
    arabicSoundHint: 'يُنطق بلف اللسان للخلف دون لمس السقف: رْ',
    speakCue: 'R. ruh. rabbit',
    words: [
      { word: 'Rabbit', arabic: 'أرنب', illustrationKey: 'rabbit' },
      { word: 'Rain', arabic: 'مطر', illustrationKey: 'rain' },
      { word: 'Robot', arabic: 'روبوت', illustrationKey: 'robot' },
    ],
  },
  {
    letter: 'S',
    lower: 's',
    isVowel: false,
    phonicsLabel: '/s/',
    arabicSoundHint: 'يُنطق مثل السين الصافية: سْ',
    speakCue: 'S. suh. sun',
    words: [
      { word: 'Sun', arabic: 'شمس', illustrationKey: 'sun' },
      { word: 'Star', arabic: 'نجمة', illustrationKey: 'star' },
      { word: 'Snake', arabic: 'ثعبان', illustrationKey: 'snake' },
    ],
  },
  {
    letter: 'T',
    lower: 't',
    isVowel: false,
    phonicsLabel: '/t/',
    arabicSoundHint: 'يُنطق مثل التاء مع همس هوائي لطيف: تْ',
    speakCue: 'T. tuh. tree',
    words: [
      { word: 'Tree', arabic: 'شجرة', illustrationKey: 'tree' },
      { word: 'Tiger', arabic: 'نمر', illustrationKey: 'tiger' },
      { word: 'Train', arabic: 'قطار', illustrationKey: 'train' },
    ],
  },
  {
    letter: 'U',
    lower: 'u',
    isVowel: true,
    phonicsLabel: '/ʌ/',
    arabicSoundHint: 'يُنطق كفتحة قصيرة عميقة: أَ (مثل أَب)',
    speakCue: 'U. uh. umbrella',
    words: [
      { word: 'Umbrella', arabic: 'مظلة', illustrationKey: 'umbrella' },
      { word: 'Up', arabic: 'أعلى', illustrationKey: 'up' },
      { word: 'Cup', arabic: 'كوب', illustrationKey: 'cup' },
    ],
  },
  {
    letter: 'V',
    lower: 'v',
    isVowel: false,
    phonicsLabel: '/v/',
    arabicSoundHint: 'مثل الفاء مع اهتزاز الأحبال الصوتية: ڤْ',
    speakCue: 'V. vuh. van',
    words: [
      { word: 'Van', arabic: 'شاحنة صغيرة', illustrationKey: 'van' },
      { word: 'Vase', arabic: 'مزهرية', illustrationKey: 'vase' },
      { word: 'Violin', arabic: 'كمان', illustrationKey: 'violin' },
    ],
  },
  {
    letter: 'W',
    lower: 'w',
    isVowel: false,
    phonicsLabel: '/w/',
    arabicSoundHint: 'يُنطق مثل الواو بضم الشفتين: وْ',
    speakCue: 'W. wuh. water',
    words: [
      { word: 'Water', arabic: 'ماء', illustrationKey: 'water' },
      { word: 'Whale', arabic: 'حوت', illustrationKey: 'whale' },
      { word: 'Window', arabic: 'نافذة', illustrationKey: 'window' },
    ],
  },
  {
    letter: 'X',
    lower: 'x',
    isVowel: false,
    phonicsLabel: '/ks/',
    arabicSoundHint: 'يُنطق مثل حرفي كاف وسين معاً: كْسْ',
    speakCue: 'X. ks. box',
    words: [
      { word: 'Box', arabic: 'صندوق', illustrationKey: 'box' },
      { word: 'Fox', arabic: 'ثعلب', illustrationKey: 'fox' },
      { word: 'Six', arabic: 'ستة', illustrationKey: 'six' },
    ],
  },
  {
    letter: 'Y',
    lower: 'y',
    isVowel: false,
    phonicsLabel: '/j/',
    arabicSoundHint: 'يُنطق في أول الكلمة مثل الياء: يْ',
    speakCue: 'Y. yuh. yellow',
    words: [
      { word: 'Yellow', arabic: 'أصفر', illustrationKey: 'yellow' },
      { word: 'Yo-yo', arabic: 'يويو', illustrationKey: 'yoyo' },
      { word: 'Yak', arabic: 'ثور التبت', illustrationKey: 'yak' },
    ],
  },
  {
    letter: 'Z',
    lower: 'z',
    isVowel: false,
    phonicsLabel: '/z/',
    arabicSoundHint: 'يُنطق مثل الزاي الواضحة: زْ',
    speakCue: 'Z. zuh. zebra',
    words: [
      { word: 'Zebra', arabic: 'حمار وحشي', illustrationKey: 'zebra' },
      { word: 'Zoo', arabic: 'حديقة حيوان', illustrationKey: 'zoo' },
      { word: 'Zero', arabic: 'صفر', illustrationKey: 'zero' },
    ],
  },
];

export interface ShortVowelInfo {
  letter: string;
  phonetic: string;
  arabicTip: string;
  exampleWord: string;
  exampleArabic: string;
  speakCue: string;
}

export const SHORT_VOWELS: ShortVowelInfo[] = [
  {
    letter: 'a',
    phonetic: '/æ/',
    arabicTip: 'فم مفتوح للأمام (آ خفيفة)',
    exampleWord: 'cat',
    exampleArabic: 'قطة',
    speakCue: 'ah, cat',
  },
  {
    letter: 'e',
    phonetic: '/ɛ/',
    arabicTip: 'ابتسامة خفيفة مع كسرة قصيرة',
    exampleWord: 'bed',
    exampleArabic: 'سرير',
    speakCue: 'eh, bed',
  },
  {
    letter: 'i',
    phonetic: '/ɪ/',
    arabicTip: 'كسرة سريعة خاطفة',
    exampleWord: 'pig',
    exampleArabic: 'خنزير صغير',
    speakCue: 'ih, pig',
  },
  {
    letter: 'o',
    phonetic: '/ɒ/',
    arabicTip: 'فم دائري مفتوح (أو)',
    exampleWord: 'dog',
    exampleArabic: 'كلب',
    speakCue: 'ah, dog',
  },
  {
    letter: 'u',
    phonetic: '/ʌ/',
    arabicTip: 'فتحة عميقة قصيرة (أَ)',
    exampleWord: 'sun',
    exampleArabic: 'شمس',
    speakCue: 'uh, sun',
  },
];

export interface CvcWord {
  onset: string;
  vowel: string;
  coda: string;
  word: string;
  arabic: string;
  illustrationKey: string;
}

export interface CvcFamily {
  id: string;
  label: string;
  vowel: string;
  coda: string;
  words: CvcWord[];
}

export const CVC_FAMILIES: CvcFamily[] = [
  {
    id: 'at',
    label: '-at',
    vowel: 'a',
    coda: 't',
    words: [
      { onset: 'c', vowel: 'a', coda: 't', word: 'cat', arabic: 'قطة', illustrationKey: 'cat' },
      { onset: 'h', vowel: 'a', coda: 't', word: 'hat', arabic: 'قبعة', illustrationKey: 'hat' },
      { onset: 'b', vowel: 'a', coda: 't', word: 'bat', arabic: 'مضرب / خفاش', illustrationKey: 'bat' },
      { onset: 'm', vowel: 'a', coda: 't', word: 'mat', arabic: 'سجادة صغيرة', illustrationKey: 'mat' },
      { onset: 'r', vowel: 'a', coda: 't', word: 'rat', arabic: 'فأر', illustrationKey: 'rat' },
    ],
  },
  {
    id: 'an',
    label: '-an',
    vowel: 'a',
    coda: 'n',
    words: [
      { onset: 'c', vowel: 'a', coda: 'n', word: 'can', arabic: 'علبة', illustrationKey: 'can' },
      { onset: 'f', vowel: 'a', coda: 'n', word: 'fan', arabic: 'مروحة', illustrationKey: 'fan' },
      { onset: 'm', vowel: 'a', coda: 'n', word: 'man', arabic: 'رجل', illustrationKey: 'man' },
      { onset: 'p', vowel: 'a', coda: 'n', word: 'pan', arabic: 'مقلاة', illustrationKey: 'pan' },
      { onset: 'v', vowel: 'a', coda: 'n', word: 'van', arabic: 'شاحنة', illustrationKey: 'van' },
    ],
  },
  {
    id: 'ed',
    label: '-ed / -en',
    vowel: 'e',
    coda: 'd',
    words: [
      { onset: 'b', vowel: 'e', coda: 'd', word: 'bed', arabic: 'سرير', illustrationKey: 'bed' },
      { onset: 'r', vowel: 'e', coda: 'd', word: 'red', arabic: 'أحمر', illustrationKey: 'red' },
      { onset: 'p', vowel: 'e', coda: 'n', word: 'pen', arabic: 'قلم', illustrationKey: 'pen' },
      { onset: 'h', vowel: 'e', coda: 'n', word: 'hen', arabic: 'دجاجة', illustrationKey: 'hen' },
      { onset: 't', vowel: 'e', coda: 'n', word: 'ten', arabic: 'عشرة (١٠)', illustrationKey: 'ten' },
    ],
  },
  {
    id: 'ig',
    label: '-ig / -in',
    vowel: 'i',
    coda: 'g',
    words: [
      { onset: 'p', vowel: 'i', coda: 'g', word: 'pig', arabic: 'خنزير صغير', illustrationKey: 'pig' },
      { onset: 'b', vowel: 'i', coda: 'g', word: 'big', arabic: 'كبير', illustrationKey: 'big' },
      { onset: 'd', vowel: 'i', coda: 'g', word: 'dig', arabic: 'يحفر', illustrationKey: 'dig' },
      { onset: 'b', vowel: 'i', coda: 'n', word: 'bin', arabic: 'سلة', illustrationKey: 'bin' },
      { onset: 'p', vowel: 'i', coda: 'n', word: 'pin', arabic: 'دبوس', illustrationKey: 'pin' },
    ],
  },
  {
    id: 'og',
    label: '-og / -ot',
    vowel: 'o',
    coda: 'g',
    words: [
      { onset: 'd', vowel: 'o', coda: 'g', word: 'dog', arabic: 'كلب', illustrationKey: 'dog' },
      { onset: 'f', vowel: 'o', coda: 'g', word: 'frog', arabic: 'ضفدع', illustrationKey: 'frog' },
      { onset: 'l', vowel: 'o', coda: 'g', word: 'log', arabic: 'جذع شجرة', illustrationKey: 'log' },
      { onset: 'h', vowel: 'o', coda: 't', word: 'hot', arabic: 'حار', illustrationKey: 'hot' },
      { onset: 'p', vowel: 'o', coda: 't', word: 'pot', arabic: 'إناء', illustrationKey: 'pot' },
    ],
  },
  {
    id: 'un',
    label: '-un / -ug',
    vowel: 'u',
    coda: 'n',
    words: [
      { onset: 's', vowel: 'u', coda: 'n', word: 'sun', arabic: 'شمس', illustrationKey: 'sun' },
      { onset: 'r', vowel: 'u', coda: 'n', word: 'run', arabic: 'يجري', illustrationKey: 'run' },
      { onset: 'b', vowel: 'u', coda: 'g', word: 'bug', arabic: 'حشرة لطيفة', illustrationKey: 'bug' },
      { onset: 'm', vowel: 'u', coda: 'g', word: 'mug', arabic: 'كوب كبير', illustrationKey: 'cup' },
      { onset: 'r', vowel: 'u', coda: 'g', word: 'rug', arabic: 'سجادة', illustrationKey: 'mat' },
    ],
  },
];

export interface VocabItem {
  word: string;
  arabic: string;
  phoneticHint: string;
  illustrationKey: string;
  colorHex?: string;
  numberValue?: number;
}

export interface VocabCategory {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  items: VocabItem[];
}

export const VOCABULARY_CATEGORIES: VocabCategory[] = [
  {
    id: 'animals',
    titleAr: 'الحيوانات',
    titleEn: 'Animals',
    subtitleAr: 'أسماء الحيوانات الأليفة وحيوانات الغابة',
    items: [
      { word: 'Cat', arabic: 'قطة', phoneticHint: 'كات', illustrationKey: 'cat' },
      { word: 'Dog', arabic: 'كلب', phoneticHint: 'دوج', illustrationKey: 'dog' },
      { word: 'Lion', arabic: 'أسد', phoneticHint: 'لايون', illustrationKey: 'lion' },
      { word: 'Elephant', arabic: 'فيل', phoneticHint: 'إليفانت', illustrationKey: 'elephant' },
      { word: 'Duck', arabic: 'بطة', phoneticHint: 'داك', illustrationKey: 'duck' },
      { word: 'Rabbit', arabic: 'أرنب', phoneticHint: 'رابيت', illustrationKey: 'rabbit' },
      { word: 'Fish', arabic: 'سمكة', phoneticHint: 'فيش', illustrationKey: 'fish' },
      { word: 'Owl', arabic: 'بومة', phoneticHint: 'أول', illustrationKey: 'owl' },
    ],
  },
  {
    id: 'food',
    titleAr: 'الفواكه والطعام',
    titleEn: 'Fruits & Food',
    subtitleAr: 'كلمات الطعام اليومي الصحية والمحببة للأطفال',
    items: [
      { word: 'Apple', arabic: 'تفاحة', phoneticHint: 'أَبل', illustrationKey: 'apple' },
      { word: 'Banana', arabic: 'موزة', phoneticHint: 'بانانا', illustrationKey: 'banana' },
      { word: 'Orange', arabic: 'برتقالة', phoneticHint: 'أورنج', illustrationKey: 'orange' },
      { word: 'Grapes', arabic: 'عنب', phoneticHint: 'جريبس', illustrationKey: 'grapes' },
      { word: 'Milk', arabic: 'حليب', phoneticHint: 'ميلك', illustrationKey: 'milk' },
      { word: 'Egg', arabic: 'بيضة', phoneticHint: 'إج', illustrationKey: 'egg' },
      { word: 'Cake', arabic: 'كعكة', phoneticHint: 'كيك', illustrationKey: 'cake' },
      { word: 'Water', arabic: 'ماء', phoneticHint: 'ووتر', illustrationKey: 'water' },
    ],
  },
  {
    id: 'colors',
    titleAr: 'الألوان والأشكال',
    titleEn: 'Colors & Shapes',
    subtitleAr: 'الألوان الأساسية والأشكال الهندسية الأولى',
    items: [
      { word: 'Red', arabic: 'أحمر', phoneticHint: 'ريد', illustrationKey: 'color', colorHex: '#E11D48' },
      { word: 'Blue', arabic: 'أزرق', phoneticHint: 'بلو', illustrationKey: 'color', colorHex: '#0284C7' },
      { word: 'Green', arabic: 'أخضر', phoneticHint: 'جرين', illustrationKey: 'color', colorHex: '#059669' },
      { word: 'Yellow', arabic: 'أصفر', phoneticHint: 'يلو', illustrationKey: 'color', colorHex: '#EAB308' },
      { word: 'Circle', arabic: 'دائرة', phoneticHint: 'سيركل', illustrationKey: 'circle' },
      { word: 'Square', arabic: 'مربع', phoneticHint: 'سكوير', illustrationKey: 'square' },
      { word: 'Triangle', arabic: 'مثلث', phoneticHint: 'ترايانجل', illustrationKey: 'triangle' },
      { word: 'Star', arabic: 'نجمة', phoneticHint: 'ستار', illustrationKey: 'star' },
    ],
  },
  {
    id: 'numbers',
    titleAr: 'الأرقام ١–١٠',
    titleEn: 'Numbers 1–10',
    subtitleAr: 'تعلم العد بالإنجليزية مع التمثيل البصري',
    items: [
      { word: 'One', arabic: 'واحد', phoneticHint: 'وان', illustrationKey: 'number', numberValue: 1 },
      { word: 'Two', arabic: 'اثنان', phoneticHint: 'تو', illustrationKey: 'number', numberValue: 2 },
      { word: 'Three', arabic: 'ثلاثة', phoneticHint: 'ثري', illustrationKey: 'number', numberValue: 3 },
      { word: 'Four', arabic: 'أربعة', phoneticHint: 'فور', illustrationKey: 'number', numberValue: 4 },
      { word: 'Five', arabic: 'خمسة', phoneticHint: 'فايف', illustrationKey: 'number', numberValue: 5 },
      { word: 'Six', arabic: 'ستة', phoneticHint: 'سيكس', illustrationKey: 'number', numberValue: 6 },
      { word: 'Seven', arabic: 'سبعة', phoneticHint: 'سيفن', illustrationKey: 'number', numberValue: 7 },
      { word: 'Eight', arabic: 'ثمانية', phoneticHint: 'إيت', illustrationKey: 'number', numberValue: 8 },
      { word: 'Nine', arabic: 'تسعة', phoneticHint: 'ناين', illustrationKey: 'number', numberValue: 9 },
      { word: 'Ten', arabic: 'عشرة', phoneticHint: 'تين', illustrationKey: 'number', numberValue: 10 },
    ],
  },
  {
    id: 'school',
    titleAr: 'المدرسة والبيت',
    titleEn: 'School & Home',
    subtitleAr: 'أدوات التعلم والأشياء المحيطة بالطفل',
    items: [
      { word: 'Book', arabic: 'كتاب', phoneticHint: 'بوك', illustrationKey: 'book' },
      { word: 'Pen', arabic: 'قلم', phoneticHint: 'بين', illustrationKey: 'pen' },
      { word: 'House', arabic: 'منزل', phoneticHint: 'هاوس', illustrationKey: 'house' },
      { word: 'Bed', arabic: 'سرير', phoneticHint: 'بيد', illustrationKey: 'bed' },
      { word: 'Car', arabic: 'سيارة', phoneticHint: 'كار', illustrationKey: 'car' },
      { word: 'Sun', arabic: 'شمس', phoneticHint: 'صن', illustrationKey: 'sun' },
      { word: 'Moon', arabic: 'قمر', phoneticHint: 'مون', illustrationKey: 'moon' },
      { word: 'Tree', arabic: 'شجرة', phoneticHint: 'تري', illustrationKey: 'tree' },
    ],
  },
];
