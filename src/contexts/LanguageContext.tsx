import { createContext, useContext, useState, useEffect } from "react";

export type Lang = "en" | "ar";

export const translations = {
  en: {
    // Navbar
    nav: {
      kingdom: "Kingdom",
      powers: "Powers",
      characters: "Characters",
      story: "Story",
      battle: "Battle",
      enterKingdom: "Enter Kingdom",
    },
    // Loading
    loading: {
      label: "% UNLEASHING MAGIC",
    },
    // Hero
    hero: {
      eyebrow: "The Boy With No Magic",
      heading1: "SURPASS",
      heading2: "YOUR LIMITS",
      sub: "In a world where magic is everything, Asta will prove that never giving up is the greatest magic of all. Witness the rise of the Wizard King.",
      ctaPrimary: "Enter The Kingdom",
      ctaSecondary: "Watch Trailer",
      stats: [
        { label: "Episodes", value: "170+" },
        { label: "Arcs", value: "13" },
        { label: "Magic Knights", value: "9" },
      ],
    },
    // Powers
    powers: {
      eyebrow: "Grimoire Arcana",
      heading: "MAGIC POWERS",
      sub: "In the Clover Kingdom, your grimoire defines your destiny. Each magic type is a signature of the soul.",
      items: [
        {
          name: "Anti-Magic",
          user: "Asta",
          description:
            "The power to negate all magic. Born from grimoire of the devil, it cuts through any spell.",
        },
        {
          name: "Wind Magic",
          user: "Yuno",
          description:
            "Manipulates wind with graceful precision. Bonded with the Wind Spirit Sylph, his power rivals the Wizard King.",
        },
        {
          name: "Water Magic",
          user: "Noelle Silva",
          description:
            "Royalty of the House Silva. Commands torrential waters and forms impenetrable sea armor.",
        },
        {
          name: "Dark Magic",
          user: "Yami Sukehiro",
          description:
            "Darkness that absorbs all light. The captain of the Black Bulls cuts through dimensions.",
        },
        {
          name: "Sword Magic",
          user: "Magna Swing",
          description:
            "Blades of pure mana, conjured at will. Every swing a slash of concentrated power.",
        },
        {
          name: "Fire Magic",
          user: "Fuegoleon Vermillion",
          description:
            "The royal flames of House Vermillion. Bonded with the Fire Spirit Salamander.",
        },
      ],
    },
    // Characters
    characters: {
      eyebrow: "Magic Knights",
      heading: "CHARACTERS",
      sub: "Warriors forged in battle. Each one a legend in the making.",
      items: [
        {
          title: "The Black Wizard",
          magic: "Anti-Magic",
          rank: "Magic Knight — Black Bulls",
          description:
            "Born with zero mana in a world where magic is everything, Asta's unbreakable will and raw physical power lead him to surpass every limit placed before him.",
        },
        {
          title: "The Wind Prince",
          magic: "Wind + Star Magic",
          rank: "Magic Knight — Golden Dawn",
          description:
            "A rare four-leaf clover grimoire holder, Yuno wields wind with breathtaking elegance. Asta's rival and the crown prince of the Spade Kingdom.",
        },
        {
          title: "The Sea Empress",
          magic: "Water Magic",
          rank: "Magic Knight — Black Bulls",
          description:
            "Silva royal who was told she'd never control her power. She proved them all wrong, mastering sea-splitting armor and earning her place among the kingdom's strongest.",
        },
        {
          title: "The Dark Captain",
          magic: "Dark Magic",
          rank: "Captain — Black Bulls",
          description:
            "The gruff, borderline-terrifying captain who sees potential in everyone the kingdom discards. His dark magic cuts through even the most absolute spells.",
        },
      ],
    },
    // Timeline
    timeline: {
      eyebrow: "The Journey",
      heading: "STORY ARCS",
      sub: "From a nobody from Hage village to a legend who shook the foundations of the Clover Kingdom.",
      items: [
        {
          arc: "Arc I",
          title: "The Clover Kingdom",
          description:
            "Asta and Yuno, two orphans from Hage village, dream of becoming the Wizard King. Their grimoire ceremony changes everything.",
          episode: "Episodes 1–3",
        },
        {
          arc: "Arc II",
          title: "Enter the Magic Knights",
          description:
            "The Magic Knights Entrance Exam. Asta shocks all nine captains and is chosen by Yami for the Black Bulls. The squad's chaos begins.",
          episode: "Episodes 4–13",
        },
        {
          arc: "Arc III",
          title: "Dungeon Expedition",
          description:
            "Deep beneath the earth, Black Bulls and Golden Dawn clash with the Diamond Kingdom's mages over an ancient dungeon's treasures.",
          episode: "Episodes 14–28",
        },
        {
          arc: "Arc IV",
          title: "Royal Capital Crisis",
          description:
            "The Eye of the Midnight Sun wages an all-out assault on the capital. Asta's anti-magic proves invaluable against the elf-transformed knights.",
          episode: "Episodes 29–50",
        },
        {
          arc: "Arc V",
          title: "Seabed Temple",
          description:
            "A hidden temple beneath the ocean. Against the Sea Temple's priest and his disciples, Asta masters his grimoire's second sword.",
          episode: "Episodes 51–74",
        },
        {
          arc: "Arc VI",
          title: "Witches Forest",
          description:
            "The Witch Queen's domain. Asta gains the ability to distribute his anti-magic, and a dark deal is struck with the ruler of the forest.",
          episode: "Episodes 75–100",
        },
        {
          arc: "Arc VII",
          title: "Royal Knights Arc",
          description:
            "A tournament to select the Royal Knights. Asta, Yuno, and the best knights clash in a high-stakes magical bracket.",
          episode: "Episodes 101–132",
        },
        {
          arc: "Arc VIII",
          title: "Elf Reincarnation",
          description:
            "The Midnight Sun's true plan unfolds — the massacre of humanity. Asta taps into his devil power for the first time to save the kingdom.",
          episode: "Episodes 133–158",
        },
      ],
    },
    // Battle
    battle: {
      eyebrow: "Legendary Clashes",
      heading: "BATTLE SHOWCASE",
      sub: "Moments that define a generation. Fights where limits weren't broken — they were erased.",
      signatureBattle: "Signature Battle",
      items: [
        {
          title: "Asta vs. Ladros",
          subtitle: "The Limit Breaker",
          description:
            "In the heart of the Witches Forest, Asta awakens the Black Asta form and dismantles Ladros's explosive magic in a clash that defies all natural law.",
        },
        {
          title: "Yami vs. Dante",
          subtitle: "Beyond His Limits",
          description:
            "Captain Yami, pushed past every boundary of dark magic, faces Dante Zogratis of the Dark Triad. A battle of captains and devils that shakes the Black Bulls' base.",
        },
        {
          title: "Asta vs. Lucifero",
          subtitle: "Anti-Magic vs. The King of Devils",
          description:
            "The culmination of Asta's journey. Anti-magic against the supreme devil of the underworld. Every strike a declaration: power is not something you are born with — it's something you earn.",
        },
      ],
    },
    // Quote
    quote: {
      eyebrow: "Words of Power",
      text: "There's no such thing as fate. You can change the future.",
      attribution: "— Asta, Black Clover",
    },
    // Footer
    footer: {
      tagline:
        "The story of Asta — a boy born without magic in a world ruled by it. His grimoire: unbreakable will.",
      navigate: "Navigate",
      enterKingdom: "Enter the Kingdom",
      newsletterSub: "Join the legion of Magic Knights. Stay updated on every arc.",
      emailPlaceholder: "your@email.com",
      joinBtn: "Join",
      copyright:
        "© {year} Black Clover. Fan site. Not affiliated with Yuki Tabata or Shueisha.",
      privacy: "Privacy",
      terms: "Terms",
      online: "Online",
    },
  },
  ar: {
    nav: {
      kingdom: "المملكة",
      powers: "القوى",
      characters: "الشخصيات",
      story: "القصة",
      battle: "المعركة",
      enterKingdom: "ادخل المملكة",
    },
    loading: {
      label: "% إطلاق السحر",
    },
    hero: {
      eyebrow: "الولد بلا سحر",
      heading1: "تجاوز",
      heading2: "حدودك",
      sub: "في عالم يحكمه السحر، سيثبت آستا أن الإرادة الحديدية هي أعظم سحر على الإطلاق. اشهد صعود ملك السحر.",
      ctaPrimary: "ادخل المملكة",
      ctaSecondary: "شاهد المقدمة",
      stats: [
        { label: "حلقة", value: "170+" },
        { label: "قوس", value: "13" },
        { label: "فرسان السحر", value: "9" },
      ],
    },
    powers: {
      eyebrow: "أركانا الكتاب",
      heading: "قوى السحر",
      sub: "في مملكة الأوراق الثلاثة، كتابك يحدد مصيرك. كل نوع من السحر هو بصمة الروح.",
      items: [
        {
          name: "مضادة للسحر",
          user: "آستا",
          description:
            "القدرة على إلغاء أي سحر. مستمدة من كتاب الشيطان، تخترق أي تعويذة في الوجود.",
        },
        {
          name: "سحر الريح",
          user: "يونو",
          description:
            "يتحكم في الريح بدقة رشيقة. مرتبط بروح الريح سيلف، وقوته تضاهي ملك السحر.",
        },
        {
          name: "سحر الماء",
          user: "نويل سيلفا",
          description:
            "أميرة آل سيلفا. تسيطر على مياه جارفة وتشكّل درعاً مائياً لا يُخترق.",
        },
        {
          name: "سحر الظلام",
          user: "يامي سوكيهيرو",
          description:
            "ظلام يمتص النور كله. قائد الثيران السود يشقّ أبعاد الزمان بضربة واحدة.",
        },
        {
          name: "سحر السيف",
          user: "ماغنا سوينغ",
          description:
            "نصال من الطاقة الخالصة تُستدعى بالإرادة. كل ضربة شريحة من القوة المركّزة.",
        },
        {
          name: "سحر النار",
          user: "فويغوليون فيرميليون",
          description:
            "ألسنة اللهب الملكية لآل فيرميليون. مرتبط بروح النار سلامندر.",
        },
      ],
    },
    characters: {
      eyebrow: "فرسان السحر",
      heading: "الشخصيات",
      sub: "محاربون صُقلوا في معارك لا تُحصى. كلٌّ منهم أسطورة في طور الصنع.",
      items: [
        {
          title: "الساحر الأسود",
          magic: "مضادة للسحر",
          rank: "فارس سحر — الثيران السود",
          description:
            "وُلد بلا طاقة سحرية في عالم يحكمه السحر، لكن إرادته الصلبة وقوته الجسدية الخام قادتاه إلى تجاوز كل حد وُضع أمامه.",
        },
        {
          title: "أمير الريح",
          magic: "سحر الريح + النجوم",
          rank: "فارس سحر — فجر الذهب",
          description:
            "حامل كتاب نفير أوراق نادر، يشهر يونو سحر الريح بأناقة مذهلة. منافس آستا الأبدي وأمير مملكة الأسبادة التاجي.",
        },
        {
          title: "إمبراطورة البحر",
          magic: "سحر الماء",
          rank: "فارسة سحر — الثيران السود",
          description:
            "أميرة آل سيلفا قيل لها إنها لن تتحكم بسحرها أبداً. أثبتت خطأهم جميعاً وأتقنت الدرع البحري لتتبوأ مكانها بين أقوى فرسان المملكة.",
        },
        {
          title: "القائد الأسود",
          magic: "سحر الظلام",
          rank: "قائد — الثيران السود",
          description:
            "القائد الفظ المرعب الذي يرى الإمكانية فيمن تخلّت عنهم المملكة. سحره المظلم يشقّ حتى أشد التعاويذ مطلقيةً.",
        },
      ],
    },
    timeline: {
      eyebrow: "الرحلة",
      heading: "أقواس القصة",
      sub: "من مجهول قرية هاج إلى أسطورة هزّت أركان مملكة الأوراق الثلاثة.",
      items: [
        {
          arc: "القوس الأول",
          title: "مملكة الأوراق الثلاثة",
          description:
            "آستا ويونو، يتيمان من قرية هاج، يحلمان بأن يصبحا ملكَي السحر. احتفالية الكتاب تغير كل شيء.",
          episode: "الحلقات 1–3",
        },
        {
          arc: "القوس الثاني",
          title: "دخول فرسان السحر",
          description:
            "امتحان قبول فرسان السحر. يصدم آستا التسعة قادة ويختاره يامي للثيران السود. تبدأ فوضى الفرقة.",
          episode: "الحلقات 4–13",
        },
        {
          arc: "القوس الثالث",
          title: "استكشاف الزنزانة",
          description:
            "في أعماق الأرض، يصطدم الثيران السود وفجر الذهب بسحرة مملكة الماس على كنوز زنزانة قديمة.",
          episode: "الحلقات 14–28",
        },
        {
          arc: "القوس الرابع",
          title: "أزمة العاصمة الملكية",
          description:
            "عين الشمس المنتصف الليلي تشنّ هجوماً شاملاً على العاصمة. يثبت سحر آستا المضاد قيمته ضد الفرسان المتحولين إلى جان.",
          episode: "الحلقات 29–50",
        },
        {
          arc: "القوس الخامس",
          title: "معبد قاع البحر",
          description:
            "معبد خفي تحت المحيط. ضد كاهن المعبد البحري، يتقن آستا السيف الثاني في كتابه.",
          episode: "الحلقات 51–74",
        },
        {
          arc: "القوس السادس",
          title: "غابة السحرات",
          description:
            "مملكة ملكة السحرات. يكتسب آستا القدرة على توزيع طاقته المضادة، وتُعقد صفقة مع حاكمة الغابة.",
          episode: "الحلقات 75–100",
        },
        {
          arc: "القوس السابع",
          title: "قوس فرسان الملوك",
          description:
            "بطولة لاختيار فرسان الملوك. آستا ويونو وأفضل الفرسان يتصادمون في مباراة سحرية مصيرية.",
          episode: "الحلقات 101–132",
        },
        {
          arc: "القوس الثامن",
          title: "تجسيد الجان",
          description:
            "تنكشف الخطة الحقيقية لعين الشمس — إبادة البشر. يستدعي آستا قوة شيطانه للمرة الأولى لإنقاذ المملكة.",
          episode: "الحلقات 133–158",
        },
      ],
    },
    battle: {
      eyebrow: "المواجهات الأسطورية",
      heading: "عرض المعارك",
      sub: "لحظات تحدّد جيلاً. معارك لم تُكسر فيها الحدود — بل مُحيت.",
      signatureBattle: "معركة أسطورية",
      items: [
        {
          title: "آستا ضد لادروس",
          subtitle: "كاسر الحدود",
          description:
            "في قلب غابة السحرات، يوقظ آستا شكل آستا الأسود ويهزم سحر لادروس الانفجاري في مواجهة تتحدى قوانين الطبيعة.",
        },
        {
          title: "يامي ضد دانتي",
          subtitle: "ما وراء حدوده",
          description:
            "القائد يامي، مدفوعاً إلى ما وراء كل حد في سحر الظلام، يواجه دانتي زوغراتيس من الثلاثي المظلم. معركة تهزّ قاعدة الثيران السود.",
        },
        {
          title: "آستا ضد لوسيفيرو",
          subtitle: "مضادة للسحر ضد ملك الشياطين",
          description:
            "ذروة رحلة آستا. الطاقة المضادة في مواجهة أعلى شيطان في العالم السفلي. كل ضربة إعلان: القوة ليست شيئاً تولد به — بل شيء تكتسبه.",
        },
      ],
    },
    quote: {
      eyebrow: "كلمات القوة",
      text: "لا يوجد شيء اسمه القدر. يمكنك تغيير المستقبل.",
      attribution: "— آستا، البرسيم الأسود",
    },
    footer: {
      tagline:
        "قصة آستا — ولد وُلد بلا سحر في عالم تحكمه السحرة. كتابه الوحيد: إرادة لا تُكسر.",
      navigate: "التنقل",
      enterKingdom: "ادخل المملكة",
      newsletterSub: "انضم إلى فيلق فرسان السحر. ابقَ على اطلاع بكل قوس.",
      emailPlaceholder: "بريدك@الإلكتروني.com",
      joinBtn: "انضم",
      copyright:
        "© {year} البرسيم الأسود. موقع معجبين. غير مرتبط بيوكي تاباتا أو شويشا.",
      privacy: "الخصوصية",
      terms: "الشروط",
      online: "متصل",
    },
  },
} as const;

export type Translations = typeof translations.en;

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  const isRTL = lang === "ar";

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  const t = translations[lang] as Translations;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
