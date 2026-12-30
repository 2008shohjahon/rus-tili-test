// Helper: Massivni Fisher-Yates usulida tasodifiy aralashtirish
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ===== APP STATE & SUBJECTS =====
let currentSubject = 'russian'; // 'russian' | 'astronomy' | 'psychology' | 'world_history'
let astronomyQuizData = [];
let psychologyQuizData = [];
let worldHistoryQuizData = [];
let worldHistoryInputFormat = 'mixed'; // 'mixed' | 'written_only'

const defaultWorldHistoryQuestions = [
  {
    id: 1,
    cat: "Qadimgi dunyo tarixi",
    uz: "Qadimgi Misrni birlashtirib, birinchi sulolaga asos solgan hukmdor kim?",
    ru: "Qadimgi Misrni birlashtirib, birinchi sulolaga asos solgan hukmdor kim?",
    isWritten: false,
    acceptedAnswers: ["menes", "narmer"],
    explanation: "Miloddan avvalgi taxminan 3100-yilda Yuqori va Quyi Misrni birlashtirgan birinchi fir'avn Menes (Narmer) hisoblanadi.",
    options: [
      { uz: "Menes", ru: "Menes", isCorrect: true },
      { uz: "Tutanxamon", ru: "Tutanxamon", isCorrect: false },
      { uz: "Ramzes II", ru: "Ramzes II", isCorrect: false },
      { uz: "Xeops", ru: "Xeops", isCorrect: false }
    ]
  },
  {
    id: 2,
    cat: "Qadimgi dunyo tarixi",
    uz: "Miloddan avvalgi XVIII asrda Bobil davlatida mashhur qonunlar to'plamini tuzdirgan podshoh kim?",
    ru: "Miloddan avvalgi XVIII asrda Bobil davlatida mashhur qonunlar to'plamini tuzdirgan podshoh kim?",
    isWritten: false,
    acceptedAnswers: ["xammurapi", "hammurapi", "xammurapiy"],
    explanation: "Bobil podshohi Xammurapi (mil. avv. 1792–1750) tosh ustunga o'yib yozilgan qadimgi qonunlar majmuasini yaratgan.",
    options: [
      { uz: "Xammurapi", ru: "Xammurapi", isCorrect: true },
      { uz: "Navuxodonosor II", ru: "Navuxodonosor II", isCorrect: false },
      { uz: "Sargon I", ru: "Sargon I", isCorrect: false },
      { uz: "Ashshurbanipal", ru: "Ashshurbanipal", isCorrect: false }
    ]
  },
  {
    id: 3,
    cat: "Qadimgi dunyo tarixi",
    uz: "Qadimgi Yunonistonda ilk Olimpiada o'yinlari miloddan avvalgi nechanchi yilda o'tkazilgan?",
    ru: "Qadimgi Yunonistonda ilk Olimpiada o'yinlari miloddan avvalgi nechanchi yilda o'tkazilgan?",
    isWritten: false,
    acceptedAnswers: ["776", "mil avv 776", "m a 776", "776 yil"],
    explanation: "Birinchi qadimgi Olimpiada o'yinlari miloddan avvalgi 776-yilda Peloponnesdagi Olimpiya shahrida boshlangan.",
    options: [
      { uz: "776", ru: "776", isCorrect: true },
      { uz: "490", ru: "490", isCorrect: false },
      { uz: "509", ru: "509", isCorrect: false },
      { uz: "334", ru: "334", isCorrect: false }
    ]
  },
  {
    id: 4,
    cat: "Qadimgi dunyo tarixi",
    uz: "Rim Respublikasini tugatib, Rimga birinchi imperator bo'lgan shaxs kim?",
    ru: "Rim Respublikasini tugatib, Rimga birinchi imperator bo'lgan shaxs kim?",
    isWritten: false,
    acceptedAnswers: ["oktavian avgust", "avgust", "oktavian"],
    explanation: "Miloddan avvalgi 27-yilda Oktavian «Avgust» unvonini olib, Rim imperiyasining birinchi imperatoriga aylangan.",
    options: [
      { uz: "Oktavian Avgust", ru: "Oktavian Avgust", isCorrect: true },
      { uz: "Yuliy Sezar", ru: "Yuliy Sezar", isCorrect: false },
      { uz: "Mark Antoniy", ru: "Mark Antoniy", isCorrect: false },
      { uz: "Neron", ru: "Neron", isCorrect: false }
    ]
  },
  {
    id: 5,
    cat: "Qadimgi dunyo tarixi",
    uz: "Qadimgi Mesopotamiyada loy taxtachalarga yozilgan ilk yozuv turi qanday ataladi?",
    ru: "Qadimgi Mesopotamiyada loy taxtachalarga yozilgan ilk yozuv turi qanday ataladi?",
    isWritten: false,
    acceptedAnswers: ["mixxat", "mixxat yozuvi", "klinopis"],
    explanation: "Shumerlar ixtiro qilgan va uchi qiya qalam bilan ho'l loyga bosilgan belgilar mixxat yozuvi deb ataladi.",
    options: [
      { uz: "Mixxat", ru: "Mixxat", isCorrect: true },
      { uz: "Iyeroglif", ru: "Iyeroglif", isCorrect: false },
      { uz: "Runik yozuv", ru: "Runik yozuv", isCorrect: false },
      { uz: "Finikiya alifbosi", ru: "Finikiya alifbosi", isCorrect: false }
    ]
  },
  {
    id: 6,
    cat: "Qadimgi dunyo tarixi",
    uz: "Makedoniyalik Aleksandr miloddan avvalgi 331-yilda Gavgamela jangida qaysi davlat qo'shinini yenggan?",
    ru: "Makedoniyalik Aleksandr miloddan avvalgi 331-yilda Gavgamela jangida qaysi davlat qo'shinini yenggan?",
    isWritten: false,
    acceptedAnswers: ["axamoniylar davlati", "axamoniylar", "fors davlati", "forslar", "eron"],
    explanation: "Gavgamela jangida Aleksandr Makedonskiy Axamoniylar podshohi Doro III qo'shinini tor-mor etgan.",
    options: [
      { uz: "Axamoniylar davlati", ru: "Axamoniylar davlati", isCorrect: true },
      { uz: "Karfagen", ru: "Karfagen", isCorrect: false },
      { uz: "Parfiya", ru: "Parfiya", isCorrect: false },
      { uz: "Ossuriya", ru: "Ossuriya", isCorrect: false }
    ]
  },
  {
    id: 7,
    cat: "O'rta asrlar tarixi",
    uz: "G'arbiy Rim imperiyasi nechanchi yilda qulagan?",
    ru: "G'arbiy Rim imperiyasi nechanchi yilda qulagan?",
    isWritten: false,
    acceptedAnswers: ["476", "476 yil"],
    explanation: "476-yilda german sarkardasi Odoakr so'nggi G'arbiy Rim imperatori Romul Avgustulni taxtdan ag'dargan.",
    options: [
      { uz: "476", ru: "476", isCorrect: true },
      { uz: "395", ru: "395", isCorrect: false },
      { uz: "410", ru: "410", isCorrect: false },
      { uz: "527", ru: "527", isCorrect: false }
    ]
  },
  {
    id: 8,
    cat: "O'rta asrlar tarixi",
    uz: "800-yilda Rim papasi tomonidan «Imperator» deb toj kiydirilgan Franklar qiroli kim?",
    ru: "800-yilda Rim papasi tomonidan «Imperator» deb toj kiydirilgan Franklar qiroli kim?",
    isWritten: false,
    acceptedAnswers: ["buyuk karl", "karl buyuk", "karl"],
    explanation: "800-yil 25-dekabrda papa Lev III Franklar hukmdori Buyuk Karlga G'arb imperatori tojini kiydirgan.",
    options: [
      { uz: "Buyuk Karl", ru: "Buyuk Karl", isCorrect: true },
      { uz: "Xlodvig", ru: "Xlodvig", isCorrect: false },
      { uz: "Karl Martell", ru: "Karl Martell", isCorrect: false },
      { uz: "Otton I", ru: "Otton I", isCorrect: false }
    ]
  },
  {
    id: 9,
    cat: "O'rta asrlar tarixi",
    uz: "1215-yilda Angliyada qabul qilingan «Buyuk ozodlik xartiyasi» lotincha qanday ataladi?",
    ru: "1215-yilda Angliyada qabul qilingan «Buyuk ozodlik xartiyasi» lotincha qanday ataladi?",
    isWritten: false,
    acceptedAnswers: ["magna carta", "magna karta"],
    explanation: "Qirol Ioann (Yersiz Jon) 1215-yilda baronlar talabi bilan Magna Carta hujjatini imzolashga majbur bo'lgan.",
    options: [
      { uz: "Magna Carta", ru: "Magna Carta", isCorrect: true },
      { uz: "Habeas Corpus", ru: "Habeas Corpus", isCorrect: false },
      { uz: "Bill of Rights", ru: "Bill of Rights", isCorrect: false },
      { uz: "Lex Salica", ru: "Lex Salica", isCorrect: false }
    ]
  },
  {
    id: 10,
    cat: "O'rta asrlar tarixi",
    uz: "1453-yilda Konstantinopol shahrini egallab, Vizantiya imperiyasiga chek qo'ygan Usmonli sultoni kim?",
    ru: "1453-yilda Konstantinopol shahrini egallab, Vizantiya imperiyasiga chek qo'ygan Usmonli sultoni kim?",
    isWritten: false,
    acceptedAnswers: ["mehmed ii", "mehmed 2", "mexmed ii", "mexmed 2", "fotih mehmed", "mehmed fotih", "sulton mehmed ii"],
    explanation: "Usmonli sultoni Mehmed II Fotih 1453-yil 29-mayda Konstantinopolni zabt etib, shaharni imperiya poytaxtiga aylantirgan.",
    options: [
      { uz: "Mehmed II", ru: "Mehmed II", isCorrect: true },
      { uz: "Sulaymon Qonuniy", ru: "Sulaymon Qonuniy", isCorrect: false },
      { uz: "Boyazid I", ru: "Boyazid I", isCorrect: false },
      { uz: "Salim I", ru: "Salim I", isCorrect: false }
    ]
  },
  {
    id: 11,
    cat: "O'rta asrlar tarixi",
    uz: "XV asrda Yevropada harakatchan metal harflar bilan kitob bosish dastgohini ixtiro qilgan olmon ustasi kim?",
    ru: "XV asrda Yevropada harakatchan metal harflar bilan kitob bosish dastgohini ixtiro qilgan olmon ustasi kim?",
    isWritten: false,
    acceptedAnswers: ["iogann gutenberg", "gutenberg", "yogann gutenberg"],
    explanation: "Iogann Gutenberg 1440-yillarda Germaniyaning Mayns shahrida ilk bosmaxona dastgohini yaratgan.",
    options: [
      { uz: "Iogann Gutenberg", ru: "Iogann Gutenberg", isCorrect: true },
      { uz: "Leonardo da Vinchi", ru: "Leonardo da Vinchi", isCorrect: false },
      { uz: "Galileo Galiley", ru: "Galileo Galiley", isCorrect: false },
      { uz: "Nikolay Kopernik", ru: "Nikolay Kopernik", isCorrect: false }
    ]
  },
  {
    id: 12,
    cat: "O'rta asrlar tarixi",
    uz: "1337–1453-yillarda Yevropaning qaysi ikki qirolligi o'rtasida «Yuz yillik urush» bo'lib o'tgan?",
    ru: "1337–1453-yillarda Yevropaning qaysi ikki qirolligi o'rtasida «Yuz yillik urush» bo'lib o'tgan?",
    isWritten: false,
    acceptedAnswers: ["angliya va fransiya", "fransiya va angliya", "angliya fransiya"],
    explanation: "Yuz yillik urush Fransiya taxti va hududlari uchun Angliya hamda Fransiya qirolliklari o'rtasida kechgan.",
    options: [
      { uz: "Angliya va Fransiya", ru: "Angliya va Fransiya", isCorrect: true },
      { uz: "Ispaniya va Portugaliya", ru: "Ispaniya va Portugaliya", isCorrect: false },
      { uz: "Germaniya va Italiya", ru: "Germaniya va Italiya", isCorrect: false },
      { uz: "Polsha va Shvetsiya", ru: "Polsha va Shvetsiya", isCorrect: false }
    ]
  },
  {
    id: 13,
    cat: "Yangi davr tarixi",
    uz: "1492-yilda Ispaniya bayrog'i ostida Amerika qit'asiga yetib borgan dengizchi kim?",
    ru: "1492-yilda Ispaniya bayrog'i ostida Amerika qit'asiga yetib borgan dengizchi kim?",
    isWritten: false,
    acceptedAnswers: ["xristofor kolumb", "kolumb"],
    explanation: "Xristofor Kolumb 1492-yil 12-oktyabrda Bagama orollariga yetib borib, Yangi Dunyo kashfiyotini boshlab bergan.",
    options: [
      { uz: "Xristofor Kolumb", ru: "Xristofor Kolumb", isCorrect: true },
      { uz: "Vasko da Gama", ru: "Vasko da Gama", isCorrect: false },
      { uz: "Amerigo Vespuchchi", ru: "Amerigo Vespuchchi", isCorrect: false },
      { uz: "Bartolomeu Diash", ru: "Bartolomeu Diash", isCorrect: false }
    ]
  },
  {
    id: 14,
    cat: "Yangi davr tarixi",
    uz: "1517-yilda Germaniyada «95 tezis»ni e'lon qilib, Reformatsiya harakatini boshlagan ilohiyotchi kim?",
    ru: "1517-yilda Germaniyada «95 tezis»ni e'lon qilib, Reformatsiya harakatini boshlagan ilohiyotchi kim?",
    isWritten: false,
    acceptedAnswers: ["martin lyuter", "lyuter"],
    explanation: "Martin Lyuter 1517-yilda Vittenbergda indulgensiyalarga qarshi 95 tezisni e'lon qilgan.",
    options: [
      { uz: "Martin Lyuter", ru: "Martin Lyuter", isCorrect: true },
      { uz: "Jan Kalvin", ru: "Jan Kalvin", isCorrect: false },
      { uz: "Erazm Rotterdamskiy", ru: "Erazm Rotterdamskiy", isCorrect: false },
      { uz: "Tomas Myunser", ru: "Tomas Myunser", isCorrect: false }
    ]
  },
  {
    id: 15,
    cat: "Yangi davr tarixi",
    uz: "1776-yil 4-iyulda «Mustaqillik deklaratsiyasi»ni e'lon qilib tashkil topgan davlat qaysi?",
    ru: "1776-yil 4-iyulda «Mustaqillik deklaratsiyasi»ni e'lon qilib tashkil topgan davlat qaysi?",
    isWritten: false,
    acceptedAnswers: ["aqsh", "amerika qo'shma shtatlari", "amerika qoshma shtatlari"],
    explanation: "Shimoliy Amerikadagi 13 ta ingliz koloniyasi 1776-yil 4-iyulda AQSH mustaqilligini e'lon qilgan.",
    options: [
      { uz: "AQSH", ru: "AQSH", isCorrect: true },
      { uz: "Kanada", ru: "Kanada", isCorrect: false },
      { uz: "Meksika", ru: "Meksika", isCorrect: false },
      { uz: "Braziliya", ru: "Braziliya", isCorrect: false }
    ]
  },
  {
    id: 16,
    cat: "Yangi davr tarixi",
    uz: "1789-yil 14-iyulda Parijda qaysi qamoqxona-qal'aning olinishi Buyuk Fransuz inqilobining boshlanishi bo'ldi?",
    ru: "1789-yil 14-iyulda Parijda qaysi qamoqxona-qal'aning olinishi Buyuk Fransuz inqilobining boshlanishi bo'ldi?",
    isWritten: false,
    acceptedAnswers: ["bastiliya", "bastiliya qalasi", "bastiliya qal'asi"],
    explanation: "1789-yil 14-iyulda qo'zg'olonchilar qirollik hokimiyati ramzi bo'lgan Bastiliya qal'asini egallaganlar.",
    options: [
      { uz: "Bastiliya", ru: "Bastiliya", isCorrect: true },
      { uz: "Versal", ru: "Versal", isCorrect: false },
      { uz: "Luvr", ru: "Luvr", isCorrect: false },
      { uz: "Notr-Dam", ru: "Notr-Dam", isCorrect: false }
    ]
  },
  {
    id: 17,
    cat: "Yangi davr tarixi",
    uz: "XVIII asrning ikkinchi yarmida bug' mashinasini takomillashtirib, sanoat to'ntarishiga turtki bergan shotland ixtirochisi kim?",
    ru: "XVIII asrning ikkinchi yarmida bug' mashinasini takomillashtirib, sanoat to'ntarishiga turtki bergan shotland ixtirochisi kim?",
    isWritten: false,
    acceptedAnswers: ["jeyms uatt", "uatt", "james watt"],
    explanation: "Jeyms Uattning alohida kondensatorli bug' mashinasi fabrikalar va transportda inqilobiy o'zgarish yasagan.",
    options: [
      { uz: "Jeyms Uatt", ru: "Jeyms Uatt", isCorrect: true },
      { uz: "Jorj Stefenson", ru: "Jorj Stefenson", isCorrect: false },
      { uz: "Maykl Faradey", ru: "Maykl Faradey", isCorrect: false },
      { uz: "Isaak Nyuton", ru: "Isaak Nyuton", isCorrect: false }
    ]
  },
  {
    id: 18,
    cat: "Yangi davr tarixi",
    uz: "1815-yilda Napoleon Bonapart qaysi jangda yakuniy mag'lubiyatga uchragan?",
    ru: "1815-yilda Napoleon Bonapart qaysi jangda yakuniy mag'lubiyatga uchragan?",
    isWritten: false,
    acceptedAnswers: ["vaterloo", "vaterlo"],
    explanation: "1815-yil 18-iyunda Belgiyadagi Vaterloo jangida Vellington va Blyuxer qo'shinlari Napoleonni mag'lub etgan.",
    options: [
      { uz: "Vaterloo", ru: "Vaterloo", isCorrect: true },
      { uz: "Austerlits", ru: "Austerlits", isCorrect: false },
      { uz: "Borodino", ru: "Borodino", isCorrect: false },
      { uz: "Trafalgar", ru: "Trafalgar", isCorrect: false }
    ]
  },
  {
    id: 19,
    cat: "Eng yangi tarix",
    uz: "Birinchi jahon urushi nechanchi yilda boshlangan?",
    ru: "Birinchi jahon urushi nechanchi yilda boshlangan?",
    isWritten: false,
    acceptedAnswers: ["1914", "1914 yil"],
    explanation: "Birinchi jahon urushi 1914-yil 28-iyulda Avstriya-Vengriyaning Serbiyaga urush e'lon qilishi bilan boshlangan.",
    options: [
      { uz: "1914", ru: "1914", isCorrect: true },
      { uz: "1917", ru: "1917", isCorrect: false },
      { uz: "1918", ru: "1918", isCorrect: false },
      { uz: "1939", ru: "1939", isCorrect: false }
    ]
  },
  {
    id: 20,
    cat: "Eng yangi tarix",
    uz: "1919-yilda imzolangan qaysi shartnoma Germaniya bilan Birinchi jahon urushini rasman yakunladi?",
    ru: "1919-yilda imzolangan qaysi shartnoma Germaniya bilan Birinchi jahon urushini rasman yakunladi?",
    isWritten: false,
    acceptedAnswers: ["versal shartnomasi", "versal", "versal sulhi"],
    explanation: "1919-yil 28-iyunda Parij tinchlik konferensiyasi yakunida Versal tinchlik shartnomasi imzolangan.",
    options: [
      { uz: "Versal shartnomasi", ru: "Versal shartnomasi", isCorrect: true },
      { uz: "Brest sulhi", ru: "Brest sulhi", isCorrect: false },
      { uz: "Potsdam bitimi", ru: "Potsdam bitimi", isCorrect: false },
      { uz: "Vestfaliya sulhi", ru: "Vestfaliya sulhi", isCorrect: false }
    ]
  },
  {
    id: 21,
    cat: "Eng yangi tarix",
    uz: "Ikkinchi jahon urushi Yevropada nechanchi yilda boshlangan?",
    ru: "Ikkinchi jahon urushi Yevropada nechanchi yilda boshlangan?",
    isWritten: false,
    acceptedAnswers: ["1939", "1939 yil"],
    explanation: "1939-yil 1-sentyabrda Germaniyaning Polshaga hujumi bilan Ikkinchi jahon urushi boshlangan.",
    options: [
      { uz: "1939", ru: "1939", isCorrect: true },
      { uz: "1941", ru: "1941", isCorrect: false },
      { uz: "1936", ru: "1936", isCorrect: false },
      { uz: "1945", ru: "1945", isCorrect: false }
    ]
  },
  {
    id: 22,
    cat: "Eng yangi tarix",
    uz: "Ikkinchi jahon urushidan keyin 1945-yil 24-oktyabrda tashkil topgan xalqaro tinchlik tashkiloti qaysi?",
    ru: "Ikkinchi jahon urushidan keyin 1945-yil 24-oktyabrda tashkil topgan xalqaro tinchlik tashkiloti qaysi?",
    isWritten: false,
    acceptedAnswers: ["bmt", "birlashgan millatlar tashkiloti"],
    explanation: "Birlashgan Millatlar Tashkiloti (BMT) nizomi 1945-yil 24-oktyabrda kuchga kirgan.",
    options: [
      { uz: "BMT", ru: "BMT", isCorrect: true },
      { uz: "Millatlar Ligasi", ru: "Millatlar Ligasi", isCorrect: false },
      { uz: "YUNESKO", ru: "YUNESKO", isCorrect: false },
      { uz: "NATO", ru: "NATO", isCorrect: false }
    ]
  },
  {
    id: 23,
    cat: "Eng yangi tarix",
    uz: "1961-yil 12-aprelda insoniyat tarixida ilk bor kosmosga parvoz qilgan fazogir kim?",
    ru: "1961-yil 12-aprelda insoniyat tarixida ilk bor kosmosga parvoz qilgan fazogir kim?",
    isWritten: false,
    acceptedAnswers: ["yuriy gagarin", "gagarin"],
    explanation: "Yuriy Gagarin «Vostok-1» kosmik kemasida Yer atrofini 108 daqiqada aylanib chiqqan.",
    options: [
      { uz: "Yuriy Gagarin", ru: "Yuriy Gagarin", isCorrect: true },
      { uz: "Nil Armstrong", ru: "Nil Armstrong", isCorrect: false },
      { uz: "German Titov", ru: "German Titov", isCorrect: false },
      { uz: "Aleksey Leonov", ru: "Aleksey Leonov", isCorrect: false }
    ]
  },
  {
    id: 24,
    cat: "Eng yangi tarix",
    uz: "1989-yilda Sovuq urush tugashining ramzi sifatida qaysi shahardagi mashhur devor qulatilgan?",
    ru: "1989-yilda Sovuq urush tugashining ramzi sifatida qaysi shahardagi mashhur devor qulatilgan?",
    isWritten: false,
    acceptedAnswers: ["berlin", "berlin devori"],
    explanation: "1989-yil 9-noyabrda Berlin devorining qulashi Germaniyaning birlashishi va Sovuq urush yakunini boshlab bergan.",
    options: [
      { uz: "Berlin", ru: "Berlin", isCorrect: true },
      { uz: "Vena", ru: "Vena", isCorrect: false },
      { uz: "Praga", ru: "Praga", isCorrect: false },
      { uz: "Varshava", ru: "Varshava", isCorrect: false }
    ]
  },
  {
    id: 25,
    cat: "✍️ Yopiq savollar (Yozma)",
    uz: "Qadimgi Misr podshohlarining qabri sifatida qurilgan ulkan tosh inshootlar nima deb ataladi?",
    ru: "Qadimgi Misr podshohlarining qabri sifatida qurilgan ulkan tosh inshootlar nima deb ataladi?",
    isWritten: true,
    acceptedAnswers: ["piramida", "piramidalar", "ehrom", "ehromlar"],
    explanation: "Gizadagi Xeops, Xefren va Mikerin piramidalari Qadimgi Misr me'morchiligining eng yirik yodgorliklaridir.",
    options: [
      { uz: "Piramida", ru: "Piramida", isCorrect: true },
      { uz: "Zikkurat", ru: "Zikkurat", isCorrect: false },
      { uz: "Sfinks", ru: "Sfinks", isCorrect: false },
      { uz: "Obelisk", ru: "Obelisk", isCorrect: false }
    ]
  },
  {
    id: 26,
    cat: "✍️ Yopiq savollar (Yozma)",
    uz: "Qadimgi Rimda gladiatorlar jangi o'tkazilgan eng mashhur amfiteatr nomini yozing.",
    ru: "Qadimgi Rimda gladiatorlar jangi o'tkazilgan eng mashhur amfiteatr nomini yozing.",
    isWritten: true,
    acceptedAnswers: ["kolizey"],
    explanation: "Flaviy amfiteatri (Kolizey) milodiy 80-yilda Rimda ochilgan va 50 mingdan ortiq tomoshabinni sig'dirgan.",
    options: [
      { uz: "Kolizey", ru: "Kolizey", isCorrect: true },
      { uz: "Panteon", ru: "Panteon", isCorrect: false },
      { uz: "Akropol", ru: "Akropol", isCorrect: false },
      { uz: "Forum", ru: "Forum", isCorrect: false }
    ]
  },
  {
    id: 27,
    cat: "✍️ Yopiq savollar (Yozma)",
    uz: "Xitoydan O'rta Osiyo orqali O'rta yer dengizigacha cho'zilgan qadimgi savdo yo'li nima deb atalgan?",
    ru: "Xitoydan O'rta Osiyo orqali O'rta yer dengizigacha cho'zilgan qadimgi savdo yo'li nima deb atalgan?",
    isWritten: true,
    acceptedAnswers: ["buyuk ipak yo'li", "ipak yo'li", "buyuk ipak yoli", "ipak yoli"],
    explanation: "Miloddan avvalgi II asrda shakllangan Buyuk Ipak yo'li Sharq va G'arb sivilizatsiyalarini bog'lagan.",
    options: [
      { uz: "Buyuk Ipak yo'li", ru: "Buyuk Ipak yo'li", isCorrect: true },
      { uz: "Shoh yo'li", ru: "Shoh yo'li", isCorrect: false },
      { uz: "Ziravorlar yo'li", ru: "Ziravorlar yo'li", isCorrect: false },
      { uz: "Kehribar yo'li", ru: "Kehribar yo'li", isCorrect: false }
    ]
  },
  {
    id: 28,
    cat: "✍️ Yopiq savollar (Yozma)",
    uz: "XIV–XVI asrlarda Yevropada ilm-fan va san'atning Uyg'onish davri fransuzcha qanday ataladi?",
    ru: "XIV–XVI asrlarda Yevropada ilm-fan va san'atning Uyg'onish davri fransuzcha qanday ataladi?",
    isWritten: true,
    acceptedAnswers: ["renessans", "uyg'onish", "uygonish"],
    explanation: "Italiyadan boshlangan Renessans («qayta tug'ilish») davri antik madaniyat va gumanizmni qayta tiklagan.",
    options: [
      { uz: "Renessans", ru: "Renessans", isCorrect: true },
      { uz: "Ma'rifatparvarlik", ru: "Ma'rifatparvarlik", isCorrect: false },
      { uz: "Reformatsiya", ru: "Reformatsiya", isCorrect: false },
      { uz: "Barokko", ru: "Barokko", isCorrect: false }
    ]
  },
  {
    id: 29,
    cat: "✍️ Yopiq savollar (Yozma)",
    uz: "1519-yilda boshlangan dunyo bo'ylab birinchi dengiz sayohatiga rahbarlik qilgan portugal dengizchisi kim?",
    ru: "1519-yilda boshlangan dunyo bo'ylab birinchi dengiz sayohatiga rahbarlik qilgan portugal dengizchisi kim?",
    isWritten: true,
    acceptedAnswers: ["fernan magellan", "magellan"],
    explanation: "Fernan Magellan boshlagan ekspeditsiya (1519–1522) Yerning shar shaklida ekanini amalda isbotlagan.",
    options: [
      { uz: "Fernan Magellan", ru: "Fernan Magellan", isCorrect: true },
      { uz: "Jeyms Kuk", ru: "Jeyms Kuk", isCorrect: false },
      { uz: "Frensis Dreyk", ru: "Frensis Dreyk", isCorrect: false },
      { uz: "Marko Polo", ru: "Marko Polo", isCorrect: false }
    ]
  },
  {
    id: 30,
    cat: "✍️ Yopiq savollar (Yozma)",
    uz: "1991-yilda tarqalib ketgan va 15 ta mustaqil respublika paydo bo'lishiga olib kelgan ittifoq davlati qisqartma nomini yozing.",
    ru: "1991-yilda tarqalib ketgan va 15 ta mustaqil respublika paydo bo'lishiga olib kelgan ittifoq davlati qisqartma nomini yozing.",
    isWritten: true,
    acceptedAnswers: ["sssr", "sovet ittifoqi"],
    explanation: "1991-yil dekabr oyida SSSR rasman tugatilib, sobiq ittifoq respublikalari mustaqillikka erishgan.",
    options: [
      { uz: "SSSR", ru: "SSSR", isCorrect: true },
      { uz: "MDH", ru: "MDH", isCorrect: false },
      { uz: "Yugoslaviya", ru: "Yugoslaviya", isCorrect: false },
      { uz: "Chexoslovakiya", ru: "Chexoslovakiya", isCorrect: false }
    ]
  }
];

function isUzbekOnlySubject(subj) {
  return subj === 'astronomy' || subj === 'psychology' || subj === 'world_history';
}

function getActiveQuizData() {
  if (currentSubject === 'astronomy') return astronomyQuizData;
  if (currentSubject === 'psychology') return psychologyQuizData;
  if (currentSubject === 'world_history') return worldHistoryQuizData;
  return russianQuizData;
}

const letters = ['A', 'B', 'C', 'D'];
let filteredIndices = [];
let activeFilter = 'all';
let currentFilteredPos = 0;
let posByCat = {};
let userAnswers = {}; // { originalIdx: { selectedIdx: number, isCorrect: boolean } }
let mistakeSessionAnswers = {};
let showTranslations = true;
let instantMode = true;
let instantTimer = null;
let currentTheme = 'dark'; // 'light' | 'dark'
let isCatchingUpUnanswered = false;
let appMode = 'practice'; // 'practice' | 'exam' | 'dtm_mistakes' | 'practice_mistakes'
let practiceMistakes = [];
let dtmMistakes = [];
let lastDtmMistakes = [];
let examIndices = [];
let examAnswers = {};
let examTimer = null;
const EXAM_DURATION_SEC = 30 * 60;
let examSecondsLeft = EXAM_DURATION_SEC;
let examStartTimeMs = 0;
let examEndTimeMs = 0;
let isExamReviewMode = false;
let examCooldownTimer = null;

function getSafeUserStorageId(user) {
  if (!user || !user.name) return 'guest';
  return encodeURIComponent((user.email || user.name).trim().toLowerCase());
}

function getExamSessionKey(user, subj) {
  return `quiz_exam_session_v1_${subj || currentSubject || 'russian'}_${getSafeUserStorageId(user)}`;
}

function getActiveRouteKey(user) {
  return `quiz_active_route_v1_${getSafeUserStorageId(user)}`;
}

function saveActiveRoute(mode) {
  try {
    if (!currentUser) return;
    localStorage.setItem(getActiveRouteKey(currentUser), JSON.stringify({
      subject: currentSubject || 'russian',
      mode: mode || appMode || 'practice'
    }));
  } catch (e) {}
}

function clearActiveRoute() {
  try {
    if (!currentUser) return;
    localStorage.removeItem(getActiveRouteKey(currentUser));
  } catch (e) {}
}

function loadActiveRoute(user) {
  try {
    const raw = localStorage.getItem(getActiveRouteKey(user));
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveExamSession(extra = {}) {
  try {
    if (!examIndices || examIndices.length === 0) return;
    const key = getExamSessionKey(currentUser, currentSubject);
    const existing = loadExamSession(currentSubject);
    const payload = {
      subject: currentSubject,
      examIndices: examIndices,
      examAnswers: examAnswers || {},
      currentPos: currentFilteredPos || 0,
      startTimeMs: examStartTimeMs || Date.now(),
      endTimeMs: examEndTimeMs || (Date.now() + EXAM_DURATION_SEC * 1000),
      finished: (typeof extra.finished === 'boolean') ? extra.finished : !!(existing && existing.finished),
      result: (extra.result !== undefined) ? extra.result : (existing ? existing.result : null)
    };
    localStorage.setItem(key, JSON.stringify(payload));
  } catch (e) {}
}

function loadExamSession(subj) {
  try {
    const raw = localStorage.getItem(getExamSessionKey(currentUser, subj || currentSubject));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.examIndices) || parsed.examIndices.length === 0) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

function clearExamSession(subj) {
  try {
    localStorage.removeItem(getExamSessionKey(currentUser, subj || currentSubject));
  } catch (e) {}
}

// User Profile State
let currentUser = null; // { name, age, avatar, email, provider }

// DOM Elements
const authGate = document.getElementById('authGate');
const subjectHub = document.getElementById('subjectHub');
const appWrapper = document.getElementById('appWrapper');
const profileModal = document.getElementById('profileModal');
const userNameInput = document.getElementById('userNameInput');
const userAgeInput = document.getElementById('userAgeInput');
const userProfileChip = document.getElementById('userProfileChip');
const userAvatarBox = document.getElementById('userAvatarBox');
const userChipName = document.getElementById('userChipName');
const userChipAge = document.getElementById('userChipAge');

const hubUserName = document.getElementById('hubUserName');
const hubAvatarBox = document.getElementById('hubAvatarBox');
const hubWelcomeTitle = document.getElementById('hubWelcomeTitle');
const astroBadge = document.getElementById('astroBadge');

const modalAvatarBox = document.getElementById('modalAvatarBox');
const modalUserName = document.getElementById('modalUserName');
const modalStatActivity = document.getElementById('modalStatActivity');
const modalStatCorrect = document.getElementById('modalStatCorrect');
const modalStatXP = document.getElementById('modalStatXP');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const themeToggleBtn = document.getElementById('themeToggleBtn');

const qRu = document.getElementById('questionRu'), qUz = document.getElementById('questionUz');
const catTag = document.getElementById('catTag'), optCont = document.getElementById('optionsContainer');
const counterText = document.getElementById('counterText'), scoreText = document.getElementById('scoreText');
const progBar = document.getElementById('progressBar'), prevBtn = document.getElementById('prevBtn'), nextBtn = document.getElementById('nextBtn');
const jumpInput = document.getElementById('jumpInput'), totalCount = document.getElementById('totalCount');
const transBtn = document.getElementById('transBtn'), modeBtn = document.getElementById('modeBtn');
const catFilter = document.getElementById('catFilter');

// ===== TELEGRAM GATE MODAL LOGIC (30-savoldan so'ng) =====
const telegramGateModal = document.getElementById('telegramGateModal');

function isTelegramGatePassed() {
  if (!currentUser || !currentUser.name) return false;
  const userKey = 'quiz_tg_joined_' + encodeURIComponent((currentUser.email || currentUser.name).trim().toLowerCase());
  return localStorage.getItem(userKey) === 'true';
}

function openTelegramGateModal() {
  clearInstantTimer();
  if (telegramGateModal) {
    telegramGateModal.classList.remove('hidden');
  }
}

function closeTelegramGateModal() {
  if (telegramGateModal) {
    telegramGateModal.classList.add('hidden');
  }
}

let tgLinkClicked = false;

function onTelegramChannelClick() {
  tgLinkClicked = true;
  if (currentUser && currentUser.name) {
    const userKey = 'quiz_tg_joined_' + encodeURIComponent((currentUser.email || currentUser.name).trim().toLowerCase());
    localStorage.setItem(userKey, 'true');
  }
  localStorage.setItem('quiz_telegram_joined_v1', 'true');
}

// Foydalanuvchi saytga qaytishi bilanoq to'g'ridan-to'g'ri test oynasi ochiladi
function handleReturnFromTelegram() {
  if (!tgLinkClicked) return;
  tgLinkClicked = false;

  closeTelegramGateModal();

  // 30-savoldan to'g'ri 31-savolga o'tish
  if (currentFilteredPos === 29) {
    currentFilteredPos = 30;
  } else if (currentFilteredPos < filteredIndices.length - 1) {
    currentFilteredPos++;
  }
  loadQuestion();

  showTgToast();
}

window.addEventListener('visibilitychange', () => {
  if (!document.hidden && tgLinkClicked) {
    handleReturnFromTelegram();
  }
});

window.addEventListener('focus', () => {
  if (tgLinkClicked) {
    handleReturnFromTelegram();
  }
});

function confirmTelegramJoined() {
  handleReturnFromTelegram();
}

function showTgToast() {
  const toast = document.getElementById('tgToast');
  if (toast) {
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }
}

// Helper to auto-categorize questions if cat is not defined
function getQuestionCategory(q, idx) {
  if (q.cat) return q.cat;
  const num = idx + 1;
  if (num <= 25) return "Olmoshlar va Fonetika";
  if (num <= 60) return "Ot va Sifat (Rodlar)";
  if (num <= 100) return "Leksika va Grammatika";
  if (num <= 160) return "So'z turkumlari";
  if (num <= 215) return "Kelishiklar (Падежи)";
  if (num <= 248) return "Fe'llar va Zamonlar";
  if (num <= 265) return "O'zbekiston davlatchiligi va ramzlari";
  if (num <= 301) return "Leksikologiya va iboralar";
  if (num <= 315) return "Matn tahlili va mantiq";
  if (num <= 337) return "Geografiya va madaniyat";
  if (num <= 356) return "Informatika va texnologiya";
  if (num <= 375) return "Olimpiada o'yinlari va sport";
  if (num <= 395) return "Kasblar va mutaxassisliklar";
  if (num <= 425) return "Nutq uslublari va janrlar";
  if (num <= 440) return "O'zMU va fan tarixi";
  if (num <= 480) return "Gap bo'laklari (So'roqlar)";
  if (num <= 490) return "Sintaktik konstruksiyalar";
  if (num <= 499) return "G'afur G'ulom ijodi";
  if (num <= 529) return "Fan ta'riflari va atamalar";
  if (num <= 547) return "Buyuk allomalar va tarix";
  if (num <= 558) return "Aleksandr Pushkin ijodi";
  if (num <= 570) return "Otning son kategoriyasi";
  if (num <= 575) return "A. Fersman ijodi";
  if (num <= 585) return "Fe'l boshqaruvi va kelishiklar";
  if (num <= 594) return "Otlar va fe'llar jinsi";
  if (num <= 606) return "Yu. Bondarev ijodi";
  if (num <= 623) return "Sintaktik modellar";
  if (num <= 649) return "Nutq uslublari va matn tahlili";
  if (num <= 659) return "Kasblar: Ye. A. Klimov tasnifi";
  return "Ta'lim tizimi va oliy ta'lim";
}

function init() {
  loadAstronomyQuestions();
  loadPsychologyQuestions();
  loadWorldHistoryQuestions();
  initTheme();
  loadGlobalPreferences();
  checkDailyReset();
  
  if (typeof quizData === 'undefined' || !Array.isArray(quizData) || quizData.length === 0) {
    console.warn("quizData yuklanmadi");
    return;
  }

  // Ensure every question has an appropriate category
  quizData.forEach((q, i) => {
    if (!q.cat) q.cat = getQuestionCategory(q, i);
  });

  const hasUser = checkUserSession();
  if (hasUser) {
    activateTestApp();
  } else {
    lockTestApp();
    setTimeout(() => {
      initGoogleIdentityServices();
    }, 100);
  }
}

// ===== SCALE AI & GLANCE NON-REPEATING COSMIC PHYSICS FLOATING ENGINE =====
let cosmicCanvas = null;
let cosmicCtx = null;
let cosmicAnimId = null;
let cosmicEntities = [];
let cosmicStardust = [];
let cosmicDpr = 1;

// Matematik aperiodik irratsional koeffitsiyentlar (Oltin nisbat va ildizlar orqali takrorlanmas harakat)
const COSMIC_PHI = 1.618033988749895; // Golden ratio
const COSMIC_SQRT2 = 1.414213562373095;
const COSMIC_SQRT3 = 1.732050807568877;

function resizeCosmicCanvas() {
  if (!cosmicCanvas) return;
  cosmicDpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  cosmicCanvas.width = w * cosmicDpr;
  cosmicCanvas.height = h * cosmicDpr;
  cosmicCanvas.style.width = w + 'px';
  cosmicCanvas.style.height = h + 'px';
  if (cosmicCtx) {
    cosmicCtx.setTransform(cosmicDpr, 0, 0, cosmicDpr, 0, 0);
  }
}

function initCosmicPhysics() {
  cosmicCanvas = document.getElementById('cosmicPhysicsCanvas');
  if (!cosmicCanvas) return;
  cosmicCtx = cosmicCanvas.getContext('2d');
  
  window.removeEventListener('resize', resizeCosmicCanvas);
  window.addEventListener('resize', resizeCosmicCanvas, { passive: true });
  resizeCosmicCanvas();

  const w = window.innerWidth;
  const h = window.innerHeight;
  const scale = Math.max(0.68, Math.min(1.0, w / 1100));

  // 1. BESHTA KATTA KOSMIK TUMANLIK (Butun fonning 4 burchagi va markazini to'liq qamrab oluvchi neon sharlar)
  const blobs = [
    {
      type: 'blob',
      // Yuqori chap burchak va markaz bo'ylab suzuvchi Neon Cyber Pushti
      x: w * 0.15, y: h * 0.20,
      vx: 0.16, vy: -0.10,
      baseRadius: 330 * scale,
      c0: 'rgba(255, 42, 133, 0.48)', // Neon Cyber Pink
      c1: 'rgba(138, 43, 226, 0.32)', // Royal Purple
      c2: 'rgba(26, 115, 232, 0.12)', // Deep Blue
      freq: 0.00032, seedX: 1.45, seedY: 3.22,
      boundPad: 40
    },
    {
      type: 'blob',
      // Pastki o'ng burchak va yuqoriga suzuvchi Elektr Moviy / Cyan
      x: w * 0.85, y: h * 0.78,
      vx: -0.15, vy: 0.12,
      baseRadius: 360 * scale,
      c0: 'rgba(0, 229, 255, 0.48)', // Electric Cyan
      c1: 'rgba(0, 119, 255, 0.30)', // Azure
      c2: 'rgba(74, 0, 224, 0.14)',  // Deep Indigo
      freq: 0.00038, seedX: 5.82, seedY: 2.14,
      boundPad: 40
    },
    {
      type: 'blob',
      // Yuqori o'ng va markaz bo'ylab suzuvchi Olovrang Sunset Coral
      x: w * 0.75, y: h * 0.18,
      vx: 0.12, vy: 0.14,
      baseRadius: 290 * scale,
      c0: 'rgba(255, 77, 77, 0.42)', // Sunset Coral
      c1: 'rgba(225, 29, 72, 0.28)', // Magenta Flame
      c2: 'rgba(124, 58, 237, 0.10)',// Violet
      freq: 0.00035, seedX: 4.12, seedY: 6.89,
      boundPad: 40
    },
    {
      type: 'blob',
      // Pastki chap va o'rtaga suzuvchi Zumrad Neon Aqua
      x: w * 0.22, y: h * 0.82,
      vx: -0.14, vy: -0.14,
      baseRadius: 300 * scale,
      c0: 'rgba(0, 245, 160, 0.44)', // Aurora Mint / Aqua
      c1: 'rgba(0, 180, 216, 0.28)', // Cyan Sky
      c2: 'rgba(30, 27, 75, 0.10)',
      freq: 0.00041, seedX: 8.74, seedY: 4.31,
      boundPad: 40
    },
    {
      type: 'blob',
      // Butun markaz bo'ylab mayin to'lqinlanuvchi Kosmik Binafsha / Indigo
      x: w * 0.50, y: h * 0.50,
      vx: 0.10, vy: -0.09,
      baseRadius: 380 * scale,
      c0: 'rgba(168, 85, 247, 0.36)', // Nebula Purple
      c1: 'rgba(99, 102, 241, 0.22)', // Indigo Glow
      c2: 'rgba(6, 7, 13, 0.05)',
      freq: 0.00028, seedX: 3.33, seedY: 7.77,
      boundPad: 50
    }
  ];

  // 2. TO'RTTA SCALE AI 3D XROMATIK OYNA SHAKLLARI (Prismatic 3D Glass Lenses & Rings)
  const glassShapes = [
    {
      type: 'glass_disc', // Scale AI ning asosiy qalin 3D prizmatik linzasi (media_1791555449778 dagi kabi)
      x: w * 0.18, y: h * 0.45,
      vx: 0.12, vy: -0.08,
      radius: 175 * scale,
      thickness: 20 * scale, // 3D silindr qalinligi
      tilt: 0.44,
      angle: -0.60, rotSpeed: 0.0007,
      freq: 0.00026, seedX: 2.15, seedY: 6.42,
      lineWidth: 2.8,
      boundPad: 50
    },
    {
      type: 'glass_ring', // Scale AI o'ng tomonidagi katta xromatik gologramma halqa
      x: w * 0.84, y: h * 0.32,
      vx: -0.10, vy: 0.11,
      radius: 145 * scale,
      tilt: 0.38,
      angle: 0.50, rotSpeed: -0.0009,
      freq: 0.00030, seedX: 9.12, seedY: 1.48,
      lineWidth: 2.4,
      boundPad: 50
    },
    {
      type: 'glass_disc', // Pastki hududda suzuvchi ixcham prizmatik kristall linza
      x: w * 0.65, y: h * 0.84,
      vx: 0.09, vy: -0.11,
      radius: 120 * scale,
      thickness: 14 * scale,
      tilt: 0.48,
      angle: 0.80, rotSpeed: 0.0008,
      freq: 0.00034, seedX: 6.18, seedY: 5.33,
      lineWidth: 2.2,
      boundPad: 40
    },
    {
      type: 'glass_ring', // Yuqori markazda erkin suzuvchi xromatik oyna nuri
      x: w * 0.42, y: h * 0.14,
      vx: -0.08, vy: -0.09,
      radius: 105 * scale,
      tilt: 0.52,
      angle: -0.35, rotSpeed: -0.0007,
      freq: 0.00029, seedX: 4.88, seedY: 8.19,
      lineWidth: 2.0,
      boundPad: 40
    }
  ];

  cosmicEntities = [...blobs, ...glassShapes];

  // 3. KOSMIK YULDUZ VA CHANGLAR (32 ta mayin miltillovchi stardust zarralari)
  cosmicStardust = [];
  const starCount = 32;
  for (let i = 0; i < starCount; i++) {
    cosmicStardust.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.14,
      r: 0.8 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.0014 + Math.random() * 0.0018,
      color: (i % 3 === 0) ? '#00e5ff' : ((i % 3 === 1) ? '#ff2a85' : '#ffffff')
    });
  }
}

function startCosmicPhysics() {
  if (!cosmicCanvas || !cosmicCtx) {
    initCosmicPhysics();
  } else {
    resizeCosmicCanvas();
  }
  if (cosmicAnimId) cancelAnimationFrame(cosmicAnimId);

  let lastTime = performance.now();

  function step(now) {
    if (currentTheme !== 'dark') {
      if (cosmicCtx && cosmicCanvas) {
        cosmicCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05); // Barqaror vaqt qadami
    lastTime = now;
    const t = now * 0.001; // Soniya hisobida vaqt
    const W = window.innerWidth;
    const H = window.innerHeight;

    cosmicCtx.clearRect(0, 0, W, H);

    // 1. MAYIN KOSMIK YULDUZLAR (STARDUST)
    cosmicCtx.globalCompositeOperation = 'screen';
    for (let s = 0; s < cosmicStardust.length; s++) {
      const st = cosmicStardust[s];
      st.x += st.vx * dt * 60;
      st.y += st.vy * dt * 60;
      if (st.x < 0) st.x = W;
      if (st.x > W) st.x = 0;
      if (st.y < 0) st.y = H;
      if (st.y > H) st.y = 0;

      const alpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(now * st.pulseSpeed + st.phase));
      cosmicCtx.fillStyle = st.color;
      cosmicCtx.globalAlpha = alpha;
      cosmicCtx.beginPath();
      cosmicCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      cosmicCtx.fill();
    }
    cosmicCtx.globalAlpha = 1.0;

    // 2. KOSMIK TUMANLIKLAR VA SHAKLLAR HARAKATI
    const drag = Math.pow(0.992, dt * 60); // Silliq harakat uchun mayin suyuqlik ishqalanishi

    for (let i = 0; i < cosmicEntities.length; i++) {
      const p = cosmicEntities[i];

      // Aperiodik irratsional ko'p to'lqinli tortishish (Takrorlanmas trayektoriya)
      const f1 = p.freq * 1000;
      const f2 = f1 * COSMIC_PHI;
      const f3 = f1 * COSMIC_SQRT2;

      const forceX = (
        Math.sin(t * f1 + p.seedX) * 0.50 +
        Math.sin(t * f2 + p.seedX * 1.618) * 0.35 +
        Math.cos(t * f3 + p.seedX * 2.414) * 0.15
      ) * 0.022;

      const forceY = (
        Math.cos(t * f1 + p.seedY) * 0.50 +
        Math.sin(t * f2 + p.seedY * 1.618) * 0.35 +
        Math.sin(t * f3 + p.seedY * 2.414) * 0.15
      ) * 0.022;

      // Tezlikka mayin qo'shish va silliq tormozlanish
      p.vx = p.vx * drag + forceX * (dt * 60);
      p.vy = p.vy * drag + forceY * (dt * 60);

      // Butun ekran bo'ylab chekka hududlarga ham bemalol suzib borishi uchun mayin qaytish
      const pad = p.boundPad || 45;
      if (p.x < pad) {
        p.vx += (pad - p.x) * 0.0006 * (dt * 60);
      } else if (p.x > W - pad) {
        p.vx -= (p.x - (W - pad)) * 0.0006 * (dt * 60);
      }

      if (p.y < pad) {
        p.vy += (pad - p.y) * 0.0006 * (dt * 60);
      } else if (p.y > H - pad) {
        p.vy -= (p.y - (H - pad)) * 0.0006 * (dt * 60);
      }

      p.x += p.vx * dt * 60;
      p.y += p.vy * dt * 60;

      // Ekranning uzoq chetiga chiqsa uzluksiz aylanish (Seamless Toroidal Wrap)
      const wrapX = (p.radius || p.baseRadius || 200) + 120;
      const wrapY = (p.radius || p.baseRadius || 200) + 120;
      if (p.x < -wrapX) p.x = W + wrapX - 10;
      else if (p.x > W + wrapX) p.x = -wrapX + 10;
      if (p.y < -wrapY) p.y = H + wrapY - 10;
      else if (p.y > H + wrapY) p.y = -wrapY + 10;

      // === A) KOSMIK TUMANLIKLAR (Blobs) ===
      if (p.type === 'blob') {
        const rad = p.baseRadius + Math.sin(t * 0.72 + p.seedX) * 26;

        const grad = cosmicCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, Math.max(10, rad));
        grad.addColorStop(0, p.c0);
        grad.addColorStop(0.48, p.c1);
        grad.addColorStop(0.82, p.c2);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        cosmicCtx.fillStyle = grad;
        cosmicCtx.beginPath();
        cosmicCtx.arc(p.x, p.y, Math.max(10, rad), 0, Math.PI * 2);
        cosmicCtx.fill();
      }

      // === B) SCALE AI 3D PRIZMATIK OYNA LINZASI (Glass Disc with 3D Bevel) ===
      if (p.type === 'glass_disc') {
        p.angle += p.rotSpeed * dt * 60;

        cosmicCtx.save();
        cosmicCtx.translate(p.x, p.y);
        cosmicCtx.rotate(p.angle);

        const rx = p.radius;
        const ry = p.radius * p.tilt;
        const thick = p.thickness || 16;

        // 1. 3D silindr qalinlik devori (Pastki soya va qirra)
        const wallGrad = cosmicCtx.createLinearGradient(0, 0, 0, thick + ry);
        wallGrad.addColorStop(0, 'rgba(0, 229, 255, 0.25)');
        wallGrad.addColorStop(0.4, 'rgba(168, 85, 247, 0.35)');
        wallGrad.addColorStop(0.8, 'rgba(255, 42, 133, 0.20)');
        wallGrad.addColorStop(1, 'rgba(6, 7, 13, 0.60)');

        cosmicCtx.beginPath();
        cosmicCtx.ellipse(0, thick, rx, ry, 0, 0, Math.PI);
        cosmicCtx.lineTo(-rx, 0);
        cosmicCtx.ellipse(0, 0, rx, ry, 0, Math.PI, 0, true);
        cosmicCtx.closePath();
        cosmicCtx.fillStyle = wallGrad;
        cosmicCtx.fill();

        // 2. Ichki prizmatik oyna linzasi (Frosted glass sheen)
        const lensGrad = cosmicCtx.createRadialGradient(0, -ry * 0.2, 0, 0, 0, rx);
        lensGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
        lensGrad.addColorStop(0.45, 'rgba(0, 229, 255, 0.08)');
        lensGrad.addColorStop(0.75, 'rgba(168, 85, 247, 0.05)');
        lensGrad.addColorStop(1, 'rgba(0, 0, 0, 0.05)');

        cosmicCtx.beginPath();
        cosmicCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        cosmicCtx.fillStyle = lensGrad;
        cosmicCtx.fill();

        // 3. Kamalakdek yaltirovchi xromatik qirra (Prismatic rainbow rim)
        const rimGrad = cosmicCtx.createLinearGradient(-rx, -ry, rx, ry);
        rimGrad.addColorStop(0.00, '#00f5a0');
        rimGrad.addColorStop(0.28, '#00e5ff');
        rimGrad.addColorStop(0.55, '#a855f7');
        rimGrad.addColorStop(0.82, '#ff2a85');
        rimGrad.addColorStop(1.00, '#ff9f43');

        cosmicCtx.beginPath();
        cosmicCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        cosmicCtx.strokeStyle = rimGrad;
        cosmicCtx.lineWidth = p.lineWidth;
        cosmicCtx.shadowColor = '#00e5ff';
        cosmicCtx.shadowBlur = 16;
        cosmicCtx.stroke();

        // 4. Aylanuvchi yorqin oq nur aksi (Dynamic specular glint)
        const glintAngle = t * 0.55 + p.seedX;
        cosmicCtx.beginPath();
        cosmicCtx.ellipse(0, 0, rx, ry, 0, glintAngle, glintAngle + 0.65);
        cosmicCtx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        cosmicCtx.lineWidth = p.lineWidth * 0.9;
        cosmicCtx.shadowColor = '#ffffff';
        cosmicCtx.shadowBlur = 14;
        cosmicCtx.stroke();

        cosmicCtx.restore();
      }

      // === C) SCALE AI GOLOGRAMMA HALQASI (Glass Ring) ===
      if (p.type === 'glass_ring') {
        p.angle += p.rotSpeed * dt * 60;

        cosmicCtx.save();
        cosmicCtx.translate(p.x, p.y);
        cosmicCtx.rotate(p.angle);

        const rx = p.radius;
        const ry = p.radius * p.tilt;

        // Shaffof oyna nuri
        const innerGlow = cosmicCtx.createRadialGradient(0, 0, 0, 0, 0, rx);
        innerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
        innerGlow.addColorStop(0.6, 'rgba(0, 229, 255, 0.04)');
        innerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        cosmicCtx.beginPath();
        cosmicCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        cosmicCtx.fillStyle = innerGlow;
        cosmicCtx.fill();

        // Xromatik kamalak halqasi
        const ringGrad = cosmicCtx.createLinearGradient(-rx, -ry, rx, ry);
        ringGrad.addColorStop(0.0, '#00e5ff');
        ringGrad.addColorStop(0.35, '#3b82f6');
        ringGrad.addColorStop(0.70, '#ec4899');
        ringGrad.addColorStop(1.0, '#00f5a0');

        cosmicCtx.beginPath();
        cosmicCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        cosmicCtx.strokeStyle = ringGrad;
        cosmicCtx.lineWidth = p.lineWidth;
        cosmicCtx.shadowColor = '#00e5ff';
        cosmicCtx.shadowBlur = 18;
        cosmicCtx.stroke();

        // Oq nur jilosi
        const glintAngle = -t * 0.65 + p.seedY;
        cosmicCtx.beginPath();
        cosmicCtx.ellipse(0, 0, rx, ry, 0, glintAngle, glintAngle + 0.55);
        cosmicCtx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
        cosmicCtx.lineWidth = p.lineWidth * 0.85;
        cosmicCtx.shadowColor = '#ffffff';
        cosmicCtx.shadowBlur = 12;
        cosmicCtx.stroke();

        cosmicCtx.restore();
      }
    }

    cosmicAnimId = requestAnimationFrame(step);
  }

  cosmicAnimId = requestAnimationFrame(step);
}

function stopCosmicPhysics() {
  if (cosmicAnimId) {
    cancelAnimationFrame(cosmicAnimId);
    cosmicAnimId = null;
  }
  if (cosmicCtx && cosmicCanvas) {
    cosmicCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

// ===== THEME MANAGEMENT (TUNGI / KUNDUZGI MAVZU) =====
function initTheme() {
  let savedTheme = localStorage.getItem('quiz_theme_mode_v3');
  if (!savedTheme) {
    savedTheme = localStorage.getItem('quiz_theme_mode_v2') || 'dark';
  }
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  currentTheme = theme;
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
    if (typeof themeIcon !== 'undefined' && themeIcon) themeIcon.textContent = '🌙';
    if (typeof themeLabel !== 'undefined' && themeLabel) themeLabel.textContent = 'Tungi mavzu';
    if (typeof themeToggleBtn !== 'undefined' && themeToggleBtn) themeToggleBtn.innerHTML = '☀️ Kunduzgi';
    // Animatsiya fonlari foydalanuvchi talabiga binoan butunlay o'chirilgan
  } else {
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('dark');
    if (typeof themeIcon !== 'undefined' && themeIcon) themeIcon.textContent = '☀️';
    if (typeof themeLabel !== 'undefined' && themeLabel) themeLabel.textContent = 'Kunduzgi mavzu';
    if (typeof themeToggleBtn !== 'undefined' && themeToggleBtn) themeToggleBtn.innerHTML = '🌙 Tungi';
    // Animatsiya fonlari foydalanuvchi talabiga binoan butunlay o'chirilgan
  }
  localStorage.setItem('quiz_theme_mode_v3', theme);
  localStorage.setItem('quiz_theme_mode_v2', theme);
}

// ===== NASA TOP NAVIGATION BAR DROPDOWN LOGIC =====
function toggleNasaDropdown(btn) {
  const item = btn.closest('.portal-nav-item');
  if (!item) return;
  const wasOpen = item.classList.contains('open');
  closeAllNasaDropdowns();
  if (!wasOpen) {
    item.classList.add('open');
  }
}

function closeAllNasaDropdowns() {
  document.querySelectorAll('.portal-nav-item.open').forEach(el => el.classList.remove('open'));
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.portal-nav-item')) {
    closeAllNasaDropdowns();
  }
});

function handlePortalNav(action) {
  closeAllNasaDropdowns();
  if (action === 'math') {
    if (typeof selectSubject === 'function') selectSubject('matematika');
  } else if (action === 'physics') {
    if (typeof selectSubject === 'function') selectSubject('fizika');
  } else if (action === 'biology') {
    if (typeof selectSubject === 'function') selectSubject('biologiya');
  } else if (action === 'chemistry') {
    if (typeof selectSubject === 'function') selectSubject('kimyo');
  } else if (action === 'astro_apod' || action === 'astro_planets' || action === 'astro_stars' || action === 'astro_jwst') {
    if (typeof selectSubject === 'function') selectSubject('astronomiya');
  } else if (action === 'psychology' || action === 'psixologiya') {
    if (typeof selectSubject === 'function') selectSubject('psychology');
  } else if (action === 'it_ai_services' || action === 'it_prog' || action === 'it_ai' || action === 'it_security' || action === 'it_algorithms') {
    openAiServicesPage();
  } else {
    if (typeof showHub === 'function') showHub();
  }
}

function openAiServicesPage() {
  if (typeof closeAllNasaDropdowns === 'function') closeAllNasaDropdowns();
  document.body.classList.remove('in-test-view');
  const app = document.getElementById('appWrapper');
  const hub = document.getElementById('subjectHub');
  const histHub = document.getElementById('historyHub');
  const gate = document.getElementById('authGate');
  const aiPage = document.getElementById('aiServicesPage');
  const archPage = document.getElementById('archaeologyPage');
  if (app) app.classList.add('hidden');
  if (hub) hub.classList.add('hidden');
  if (histHub) histHub.classList.add('hidden');
  if (gate) gate.classList.add('hidden');
  if (archPage) archPage.classList.add('hidden');
  if (aiPage) {
    aiPage.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof initAiAssistant === 'function') initAiAssistant();
  }
}

function closeAiServicesPage() {
  const aiPage = document.getElementById('aiServicesPage');
  if (aiPage) aiPage.classList.add('hidden');
  if (typeof showHub === 'function') {
    showHub();
  } else {
    const hub = document.getElementById('subjectHub');
    if (hub) hub.classList.remove('hidden');
  }
}

function formatArchaeologyAnswer(ansText) {
  const txt = String(ansText || '').trim();
  if (!txt.includes('• ')) {
    return `<p class="arch-qa-a">${escapeHtmlSimple(txt)}</p>`;
  }
  const parts = txt.split(/\s*•\s+/).filter(Boolean);
  if (parts.length <= 1) {
    return `<p class="arch-qa-a">${escapeHtmlSimple(txt)}</p>`;
  }
  const lead = txt.startsWith('•') ? '' : `<p class="arch-qa-a">${escapeHtmlSimple(parts.shift())}</p>`;
  const bullets = `<ul class="arch-qa-bullets">${parts.map(p => `<li>${escapeHtmlSimple(p)}</li>`).join('')}</ul>`;
  return lead + bullets;
}

function renderArchaeologyQa(list, pageTitle = 'Arxeologiya') {
  const data = Array.isArray(list) ? list : (typeof archaeologyQaData !== 'undefined' ? archaeologyQaData : []);
  const canvas = document.getElementById('archaeologyCanvas');
  if (!canvas) return;
  const itemsHtml = data.map((item, idx) => {
    const qNum = item.num || (idx + 1);
    return `
      <article class="arch-qa-item">
        <h3 class="arch-qa-q"><span class="arch-qa-num">${qNum}.</span>${escapeHtmlSimple(item.q)}</h3>
        ${formatArchaeologyAnswer(item.a)}
      </article>
    `;
  }).join('');

  canvas.innerHTML = `
    <header class="arch-wiki-header">
      <h1 class="arch-wiki-title">${escapeHtmlSimple(pageTitle)}</h1>
      <div class="arch-wiki-sub">Yakuniy nazorat savol-javoblari • ${data.length} ta savol va javob</div>
    </header>
    <div class="arch-qa-list">${itemsHtml}</div>
  `;
}

function escapeHtmlSimple(str) {
  return String(str || '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function openArchaeologyPage(topicKey = 'arxeologiya') {
  if (typeof closeAllNasaDropdowns === 'function') closeAllNasaDropdowns();
  document.body.classList.remove('in-test-view');
  const app = document.getElementById('appWrapper');
  const hub = document.getElementById('subjectHub');
  const histHub = document.getElementById('historyHub');
  const gate = document.getElementById('authGate');
  const aiPage = document.getElementById('aiServicesPage');
  const archPage = document.getElementById('archaeologyPage');
  if (app) app.classList.add('hidden');
  if (hub) hub.classList.add('hidden');
  if (histHub) histHub.classList.add('hidden');
  if (gate) gate.classList.add('hidden');
  if (aiPage) aiPage.classList.add('hidden');
  if (archPage) {
    archPage.classList.remove('hidden');
    let list, title, readerTopic;
    if (topicKey === 'ozbekiston_tarixi') {
      list = (typeof uzbekistanHistoryQaData !== 'undefined') ? uzbekistanHistoryQaData : [];
      title = "O‘zbekiston tarixi (1-semestr)";
      readerTopic = 'ozbekiston_tarixi';
    } else if (topicKey === 'jahon_tarixi') {
      list = (typeof worldHistoryQaData !== 'undefined') ? worldHistoryQaData : [];
      title = "Jahon tarixi (Qadimgi Sharq)";
      readerTopic = 'jahon_tarixi';
    } else if (topicKey === 'tarixiy_geografiya') {
      list = [];
      title = "Tarixiy Geografiya";
      readerTopic = 'tarixiy_geografiya';
    } else {
      list = (typeof archaeologyQaData !== 'undefined') ? archaeologyQaData : [];
      title = "Arxeologiya";
      readerTopic = 'arxeologiya';
    }
    if (window.QaReader) {
      window.QaReader.mount(list, title, readerTopic);
    } else {
      renderArchaeologyQa(list, title);
    }
    const scroller = document.getElementById('archaeologyScrollContainer');
    if (scroller) scroller.scrollTop = 0;
  }
}

function closeArchaeologyPage() {
  if (window.QaReader) window.QaReader.unmount();
  const archPage = document.getElementById('archaeologyPage');
  if (archPage) archPage.classList.add('hidden');
  openHistoryHub();
}

function openHistoryHub() {
  if (appMode === 'exam' && !isExamReviewMode) {
    saveExamSession();
  }
  clearInterval(examTimer);
  clearInterval(examCooldownTimer);
  clearInstantTimer();
  isExamReviewMode = false;
  clearActiveRoute();
  if (typeof closeAllNasaDropdowns === 'function') closeAllNasaDropdowns();
  document.body.classList.remove('in-test-view');
  const app = document.getElementById('appWrapper');
  const hub = document.getElementById('subjectHub');
  const gate = document.getElementById('authGate');
  const aiPage = document.getElementById('aiServicesPage');
  const archPage = document.getElementById('archaeologyPage');
  const histHub = document.getElementById('historyHub');
  if (app) app.classList.add('hidden');
  if (hub) hub.classList.add('hidden');
  if (gate) gate.classList.add('hidden');
  if (aiPage) aiPage.classList.add('hidden');
  if (archPage) archPage.classList.add('hidden');
  if (histHub) {
    histHub.classList.remove('hidden');
    updateHubUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function closeHistoryHub() {
  const histHub = document.getElementById('historyHub');
  if (histHub) histHub.classList.add('hidden');
  showHub();
}

function selectHistorySubtopic(topicKey) {
  if (topicKey === 'jahon_tarixi' || topicKey === 'arxeologiya' || topicKey === 'ozbekiston_tarixi' || topicKey === 'tarixiy_geografiya') {
    openArchaeologyPage(topicKey);
    return;
  }
  const names = {
    jahon_tarixi: "Jahon tarixi",
    ozbekiston_tarixi: "O'zbekiston tarixi",
    tarixiy_geografiya: "Tarixiy Geografiya",
    arxeologiya: "Arxeologiya"
  };
  const title = names[topicKey] || "Tarix";
  showToastNotification(`${title} bo'limi tez orada testlar bilan to'ldiriladi!`);
}



function handlePortalSearch(query) {
  const q = (query || '').toLowerCase().trim();
  const histHub = document.getElementById('historyHub');
  const activeContainer = (histHub && !histHub.classList.contains('hidden')) ? histHub : document.getElementById('subjectHub');
  const cards = activeContainer ? activeContainer.querySelectorAll('.subject-card') : document.querySelectorAll('.subject-card');
  if (!cards.length) return;
  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    if (!q || text.includes(q)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

function toggleTheme() {
  const nextTheme = (currentTheme === 'dark') ? 'light' : 'dark';
  applyTheme(nextTheme);
}

// ===== STRICT USER AUTH GATE & HUB LOGIC =====
function checkUserSession() {
  try {
    const savedUser = localStorage.getItem('quiz_user_profile_v2');
    if (savedUser) {
      currentUser = JSON.parse(savedUser);
      if (currentUser && currentUser.name) {
        if (!currentUser.age) currentUser.age = 20;
        return true;
      }
    }
  } catch (e) {
    console.warn("Session check error:", e);
  }
  return false;
}

function lockTestApp() {
  document.body.classList.remove('in-test-view');
  userAnswers = {};
  currentFilteredPos = 0;
  authGate.classList.remove('hidden');
  subjectHub.classList.add('hidden');
  appWrapper.classList.add('hidden');
  const histHub = document.getElementById('historyHub');
  if (histHub) histHub.classList.add('hidden');
  const aiPage = document.getElementById('aiServicesPage');
  if (aiPage) aiPage.classList.add('hidden');
  const archPage = document.getElementById('archaeologyPage');
  if (archPage) archPage.classList.add('hidden');
  profileModal.classList.add('hidden');
  if (geminiApiModal) geminiApiModal.classList.add('hidden');

  const customBtn = document.getElementById('customGoogleSignInBtn');
  if (customBtn) customBtn.style.display = 'flex';
  initGoogleIdentityServices();

  // Saqlangan loginlar mavjud bo'lsa oxirgisini tayyorlab qo'yish
  if (typeof getSavedAccounts === 'function') {
    const accounts = getSavedAccounts();
    if (accounts.length > 0) {
      if (userNameInput) userNameInput.value = accounts[0].name;
      if (userAgeInput) userAgeInput.value = accounts[0].age;
    }
  }
}

function activateTestApp() {
  authGate.classList.add('hidden');
  renderUserProfileChip();
  updateHubUI();
  const route = loadActiveRoute(currentUser);
  if (route && route.subject) {
    if (route.mode === 'exam') {
      const sess = loadExamSession(route.subject);
      if (sess) {
        selectSubject(route.subject);
        switchMainMode('exam');
        return;
      }
    } else if (route.mode === 'practice') {
      selectSubject(route.subject);
      return;
    }
  }
  showHub();
}

function showHub() {
  document.body.classList.remove('in-test-view');
  appWrapper.classList.add('hidden');
  const histHub = document.getElementById('historyHub');
  if (histHub) histHub.classList.add('hidden');
  const aiPage = document.getElementById('aiServicesPage');
  if (aiPage) aiPage.classList.add('hidden');
  const archPage = document.getElementById('archaeologyPage');
  if (archPage) archPage.classList.add('hidden');
  subjectHub.classList.remove('hidden');
  updateHubUI();
}

function updateHubUI() {
  if (currentUser) {
    hubUserName.textContent = currentUser.name;
    const historyUserName = document.getElementById('historyUserName');
    const historyAvatarBox = document.getElementById('historyAvatarBox');
    if (historyUserName) historyUserName.textContent = currentUser.name;

    const welcomeEl = document.getElementById('hubWelcomeTitle');
    if (welcomeEl) {
      welcomeEl.innerHTML = `Xush kelibsiz, <span id="welcomeUserNameText"></span>! <span class="emoji-clean">👋</span>`;
      const nameSpan = document.getElementById('welcomeUserNameText');
      if (nameSpan) nameSpan.textContent = currentUser.name;
    }
    if (currentUser.avatar) {
      const avatarHtml = `<img src="${currentUser.avatar}" class="user-avatar-img" alt="Avatar">`;
      hubAvatarBox.innerHTML = avatarHtml;
      if (historyAvatarBox) historyAvatarBox.innerHTML = avatarHtml;
    } else {
      const initials = currentUser.name.slice(0, 1).toUpperCase();
      const initialsHtml = `<span class="user-avatar-initials">${initials}</span>`;
      hubAvatarBox.innerHTML = initialsHtml;
      if (historyAvatarBox) historyAvatarBox.innerHTML = initialsHtml;
    }
    syncNavProfileCircle();
  }

  if (astroBadge) {
    astroBadge.textContent = `${astronomyQuizData.length} ta savol`;
  }
  const psychBadge = document.getElementById('psychBadge');
  if (psychBadge) {
    psychBadge.textContent = `${psychologyQuizData.length} ta savol`;
  }
  const worldHistoryBadge = document.getElementById('worldHistoryBadge');
  if (worldHistoryBadge) {
    const whCount = (typeof worldHistoryQaData !== 'undefined') ? worldHistoryQaData.length : worldHistoryQuizData.length;
    worldHistoryBadge.textContent = `${whCount} ta savol`;
  }

  updateContinuePillUI();
}

function updateContinuePillUI() {
  const pillSubj = document.getElementById('continueSubjectName');
  const pillBadge = document.getElementById('continueProgressBadge');
  if (!pillBadge) return;

  const prog = getLastTestProgress();
  if (pillSubj) {
    pillSubj.textContent = prog.subjectTitle;
  }
  pillBadge.textContent = `${prog.currentNum}/${prog.total}`;
}

function getSubjectQuizData(subj) {
  if (subj === 'astronomy') return astronomyQuizData;
  if (subj === 'psychology') return psychologyQuizData;
  if (subj === 'world_history') return worldHistoryQuizData;
  return russianQuizData;
}

function getLastTestProgress() {
  let subj = localStorage.getItem('quiz_last_subject') || 'russian';
  const data = getSubjectQuizData(subj);
  let total = data.length;
  let pos = 0;
  let cat = 'all';

  if (currentUser) {
    const catKey = getUserCatKey(currentUser, subj);
    const savedCat = catKey ? localStorage.getItem(catKey) : null;
    if (savedCat && savedCat !== 'all' && data.some(q => questionMatchesFilter(q, savedCat))) {
      cat = savedCat;
      total = data.filter(q => questionMatchesFilter(q, cat)).length || total;
    }
    const mapKey = getUserCatPosMapKey(currentUser, subj);
    let restoredFromMap = false;
    if (mapKey) {
      try {
        const map = JSON.parse(localStorage.getItem(mapKey) || '{}');
        if (map && typeof map[cat] === 'number' && !isNaN(map[cat])) {
          pos = Math.max(0, map[cat]);
          restoredFromMap = true;
        }
      } catch (e) {}
    }
    if (!restoredFromMap) {
      const posKey = getUserPosKey(currentUser, subj);
      if (posKey) {
        const savedPos = localStorage.getItem(posKey);
        if (savedPos !== null) {
          pos = parseInt(savedPos, 10) || 0;
        }
      }
    }
  } else {
    const savedPos = localStorage.getItem('quiz_last_pos_v2');
    if (savedPos !== null) {
      pos = parseInt(savedPos, 10) || 0;
    }
  }

  let currentNum = Math.min(Math.max(pos + 1, 1), Math.max(total, 1));
  return {
    subject: subj,
    subjectTitle: subj === 'astronomy' ? 'Astronomiya' :
                  (subj === 'psychology') ? 'Psixologiya' :
                  (subj === 'world_history') ? 'Jahon tarixi' : 'Rus tili',
    cat: cat,
    currentNum: currentNum,
    total: total,
    pos: pos
  };
}

let isEnteringSubject = false;

function continueLastTest() {
  if (isEnteringSubject) return;
  const prog = getLastTestProgress();
  selectSubject(prog.subject, null, 'glassmorph');
}

function returnToHub() {
  if (appMode === 'exam' && !isExamReviewMode) {
    saveExamSession();
  } else if (appMode === 'practice') {
    saveState();
  }
  clearInterval(examTimer);
  clearInterval(examCooldownTimer);
  clearInstantTimer();
  isExamReviewMode = false;
  clearActiveRoute();
  showHub();
}

function updateNavTabsForSubject(subj) {
  const modesNav = document.getElementById('modesNav');
  if (!modesNav) return;
  const isAstro = (subj === 'astronomy' || subj === true);
  const isPsych = (subj === 'psychology');
  const isWorldHist = (subj === 'world_history');

  if (isAstro) {
    modesNav.innerHTML = `
      <div class="nav-sheen" id="navSheen"></div>
      <div class="fluid-pill style-raindrop" id="fluidPill"></div>

      <button type="button" class="mode-tab is-active active" id="tabPractice" onclick="switchMainMode('practice')">
        <span class="tab-text">🌌 Koinot testlari</span>
      </button>
      <button type="button" class="mode-tab" id="tabAstroPhoto" onclick="switchMainMode('astrophoto')">
        <span class="tab-text">📸 Astrofotografiya</span>
      </button>
      <button type="button" class="mode-tab" id="tabAstroNews" onclick="switchMainMode('astronews')">
        <span class="tab-text">📰 Yangiliklar</span>
      </button>
      <button type="button" class="mode-tab" id="tabAstroEvents" onclick="switchMainMode('astroevents')">
        <span class="tab-text">☄️ Hodisalar</span>
      </button>
    `;
  } else if (isPsych) {
    modesNav.innerHTML = `
      <div class="nav-sheen" id="navSheen"></div>
      <div class="fluid-pill style-raindrop" id="fluidPill"></div>

      <button type="button" class="mode-tab is-active active" id="tabPractice" onclick="switchMainMode('practice')">
        <span class="tab-text">🧠 Barcha testlar</span>
      </button>
      <button type="button" class="mode-tab" id="tabExam" onclick="switchMainMode('exam')">
        <span class="tab-text">⏱ Imtihon</span>
        <span class="tab-badge">50 ta</span>
      </button>
      <button type="button" class="mode-tab" id="tabDtmMistakes" onclick="switchMainMode('dtm_mistakes')">
        <span class="tab-text">🎯 Imtihon Xatolari</span>
        <span class="tab-badge" id="dtmMistakesBadge">${dtmMistakes.length}</span>
      </button>
      <button type="button" class="mode-tab" id="tabPracticeMistakes" onclick="switchMainMode('practice_mistakes')">
        <span class="tab-text">📝 Mashq xatolari</span>
        <span class="tab-badge" id="practiceMistakesBadge">${practiceMistakes.length}</span>
      </button>
    `;
  } else if (isWorldHist) {
    modesNav.innerHTML = `
      <div class="nav-sheen" id="navSheen"></div>
      <div class="fluid-pill style-raindrop" id="fluidPill"></div>

      <button type="button" class="mode-tab is-active active" id="tabPractice" onclick="switchMainMode('practice')">
        <span class="tab-text">🌍 Barcha testlar</span>
      </button>
      <button type="button" class="mode-tab" id="tabExam" onclick="switchMainMode('exam')">
        <span class="tab-text">⏱ Imtihon</span>
        <span class="tab-badge">50 ta</span>
      </button>
      <button type="button" class="mode-tab" id="tabDtmMistakes" onclick="switchMainMode('dtm_mistakes')">
        <span class="tab-text">🎯 Imtihon Xatolari</span>
        <span class="tab-badge" id="dtmMistakesBadge">${dtmMistakes.length}</span>
      </button>
      <button type="button" class="mode-tab" id="tabPracticeMistakes" onclick="switchMainMode('practice_mistakes')">
        <span class="tab-text">📝 Mashq xatolari</span>
        <span class="tab-badge" id="practiceMistakesBadge">${practiceMistakes.length}</span>
      </button>
    `;
  } else {
    modesNav.innerHTML = `
      <div class="nav-sheen" id="navSheen"></div>
      <div class="fluid-pill style-raindrop" id="fluidPill"></div>

      <button type="button" class="mode-tab is-active active" id="tabPractice" onclick="switchMainMode('practice')">
        <span class="tab-text">📚 Barcha testlar</span>
      </button>
      <button type="button" class="mode-tab" id="tabExam" onclick="switchMainMode('exam')">
        <span class="tab-text">⏱ Imtihon</span>
        <span class="tab-badge">50 ta</span>
      </button>
      <button type="button" class="mode-tab" id="tabDtmMistakes" onclick="switchMainMode('dtm_mistakes')">
        <span class="tab-text">🎯 Imtihon Xatolari</span>
        <span class="tab-badge" id="dtmMistakesBadge">${dtmMistakes.length}</span>
      </button>
      <button type="button" class="mode-tab" id="tabPracticeMistakes" onclick="switchMainMode('practice_mistakes')">
        <span class="tab-text">📝 Mashq xatolari</span>
        <span class="tab-badge" id="practiceMistakesBadge">${practiceMistakes.length}</span>
      </button>
    `;
  }

  if (typeof initFluidNavEvents === 'function') {
    initFluidNavEvents(true);
  }
  setTimeout(() => {
    if (typeof initFluidNavPosition === 'function') initFluidNavPosition();
  }, 40);
}

function selectSubject(subj, targetPos = null, withAeTransition = false) {
  if (isEnteringSubject) return;
  const histHub = document.getElementById('historyHub');
  if (histHub) histHub.classList.add('hidden');
  document.body.classList.add('in-test-view');
  currentSubject = subj;
  try { localStorage.setItem('quiz_last_subject', subj); } catch (e) {}
  const isAstro = (subj === 'astronomy');
  const isPsych = (subj === 'psychology');
  const isWorldHist = (subj === 'world_history');

  const btnReturnHistoryHub = document.getElementById('btnReturnHistoryHub');
  if (btnReturnHistoryHub) {
    btnReturnHistoryHub.classList.toggle('hidden', !isWorldHist);
  }

  // Gorizontal tablar ham Rus tili, ham Astronomiya bo'limi uchun faol
  const modesNav = document.getElementById('modesNav');
  if (modesNav) {
    modesNav.classList.remove('hidden');
  }

  loadUserState(currentUser, subj);
  updateNavTabsForSubject(subj);

  const btnGroup = document.getElementById('btnGroup');
  if (btnGroup) {
    btnGroup.style.display = 'flex';
  }

  if (transBtn) {
    transBtn.style.display = (isAstro || isPsych || isWorldHist) ? 'none' : 'inline-flex';
  }
  const mobileTransBtn = document.getElementById('mobileTransBtn');
  if (mobileTransBtn) {
    mobileTransBtn.classList.toggle('hidden', isAstro || isPsych || isWorldHist);
  }
  if (modeBtn) {
    modeBtn.style.display = isAstro ? 'none' : 'inline-flex';
  }

  const titleEl = document.getElementById('currentSubjectTitle');
  if (titleEl) {
    if (isAstro) {
      titleEl.innerHTML = '<span class="emoji-clean" style="margin-right:6px;">🌌</span> Astronomiya & Koinot';
    } else if (isPsych) {
      titleEl.innerHTML = '<span class="emoji-clean" style="margin-right:6px;">🧠</span> Umumiy psixologiya';
    } else if (isWorldHist) {
      titleEl.innerHTML = '<span class="emoji-clean" style="margin-right:6px;">🌍</span> Jahon tarixi';
    } else {
      titleEl.innerHTML = '<span class="emoji-clean" style="margin-right:6px;">📚</span> Rus tili';
    }
  }

  const hub = document.getElementById('subjectHub');
  const app = document.getElementById('appWrapper');

  // Agar After Effects animatsiyasi talab qilinsa (Rus tili yoki O'tgan testni davom ettirishda)
  if (withAeTransition && hub && !hub.classList.contains('hidden') && app) {
    isEnteringSubject = true;
    const isGlass = (withAeTransition === 'glassmorph');
    const animClass = isGlass ? 'ae-glass-enter' : 'ae-rus-enter';

    // 1. Hub'dan silliq, kinoga xos yengil siljish va so'nish (AE fade-out)
    hub.style.transition = 'opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1), transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)';
    hub.style.opacity = '0';
    hub.style.transform = 'scale(0.985)';

    setTimeout(() => {
      hub.classList.add('hidden');
      hub.style.opacity = '';
      hub.style.transform = '';
      hub.style.transition = '';

      // 2. Test konteynerini animatsiya sinfi bilan uyg'otish
      app.classList.remove('hidden');
      app.classList.add(animClass);

      populateCategories();
      switchMainMode('practice');

      if (targetPos !== null && targetPos !== undefined && filteredIndices && filteredIndices.length > 0) {
        currentFilteredPos = Math.min(Math.max(targetPos, 0), filteredIndices.length - 1);
        loadQuestion();
      }

      // Fluid pill boshlang'ich joylashuvi
      setTimeout(() => {
        if (typeof initFluidNavPosition === 'function') initFluidNavPosition();
      }, 50);

      // 3. 780ms dan so'ng animatsiya 100% tugaydi:
      // Sinf to'liq olib tashlanadi va interfeys 100% toza, subpiksel aniqlikda va chaqqon ishlaydi!
      setTimeout(() => {
        app.classList.remove('ae-glass-enter');
        app.classList.remove('ae-rus-enter');
        if (typeof initFluidNavPosition === 'function') initFluidNavPosition();
        isEnteringSubject = false;
      }, 780);
    }, 200);
    return;
  }

  // Odatiy to'g'ridan-to'g'ri o'tish (masalan Astronomiya yoki animatsiyasiz)
  if (hub) hub.classList.add('hidden');
  if (app) app.classList.remove('hidden');

  populateCategories();
  switchMainMode('practice');

  if (targetPos !== null && targetPos !== undefined && filteredIndices && filteredIndices.length > 0) {
    currentFilteredPos = Math.min(Math.max(targetPos, 0), filteredIndices.length - 1);
    loadQuestion();
  }

  setTimeout(() => {
    if (typeof initFluidNavPosition === 'function') initFluidNavPosition();
  }, 40);
}

function loadAstronomyQuestions() {
  try {
    const saved = localStorage.getItem('quiz_astronomy_data_v5');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // Avval keshda bo'lmagan yangi standart savollarni birlashtirish (saqlangan javob indekslari buzilmasligi uchun mavjudlarini qayta aralashtirmaymiz)
        const existingTexts = new Set(parsed.map(q => (q.uz || '').trim().toLowerCase()));
        let addedNew = false;
        defaultAstronomyQuestions.forEach(defQ => {
          if (!existingTexts.has((defQ.uz || '').trim().toLowerCase())) {
            parsed.push({
              ...defQ,
              options: shuffleArray((defQ.options || []).map(o => ({ ...o })))
            });
            addedNew = true;
          }
        });
        astronomyQuizData = parsed;
        if (addedNew) saveAstronomyQuestions();
        return;
      }
    }
  } catch (e) {}
  astronomyQuizData = defaultAstronomyQuestions.map(q => ({
    ...q,
    options: shuffleArray(q.options.map(o => ({ ...o })))
  }));
  saveAstronomyQuestions();
}

function saveAstronomyQuestions() {
  try {
    localStorage.setItem('quiz_astronomy_data_v5', JSON.stringify(astronomyQuizData));
  } catch (e) {}
}

function loadPsychologyQuestions() {
  try {
    const saved = localStorage.getItem('quiz_psychology_data_v1');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        psychologyQuizData = parsed;
        // Yangi qo'shilgan "Ilmiy-ta’limiy terminlar" savollarini mavjud saqlangan bazaga qo'shish
        if (typeof psychologyTermsQuestions !== 'undefined' && Array.isArray(psychologyTermsQuestions)) {
          const have = new Set(psychologyQuizData.map(q => q.id));
          const add = psychologyTermsQuestions.filter(q => !have.has(q.id));
          if (add.length) {
            psychologyQuizData = psychologyQuizData.concat(add.map(q => ({ ...q, options: q.options.map(o => ({ ...o })) })));
            savePsychologyQuestions();
          }
        }
        return;
      }
    }
  } catch (e) {}
  if (typeof defaultPsychologyQuestions !== 'undefined' && Array.isArray(defaultPsychologyQuestions)) {
    const _allPsy = (typeof psychologyTermsQuestions !== 'undefined' && Array.isArray(psychologyTermsQuestions))
      ? defaultPsychologyQuestions.concat(psychologyTermsQuestions) : defaultPsychologyQuestions;
    psychologyQuizData = _allPsy.map(q => ({
      ...q,
      options: shuffleArray(q.options.map(o => ({ ...o })))
    }));
    savePsychologyQuestions();
  }
}

function savePsychologyQuestions() {
  try {
    localStorage.setItem('quiz_psychology_data_v1', JSON.stringify(psychologyQuizData));
  } catch (e) {}
}

function loadWorldHistoryQuestions() {
  try {
    const saved = localStorage.getItem('quiz_world_history_data_v1');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        worldHistoryQuizData = parsed;
        return;
      }
    }
  } catch (e) {}
  worldHistoryQuizData = defaultWorldHistoryQuestions.map(q => ({
    ...q,
    options: shuffleArray(q.options.map(o => ({ ...o })))
  }));
  saveWorldHistoryQuestions();
}

function saveWorldHistoryQuestions() {
  try {
    localStorage.setItem('quiz_world_history_data_v1', JSON.stringify(worldHistoryQuizData));
  } catch (e) {}
}





// ===== SAQLANGAN HISOB-KITOB VA AVTO-TO'LDIRISH (AUTO-FILL) LOGIKASI =====
const SAVED_ACCOUNTS_KEY = 'quiz_saved_accounts_v1';

function getSavedAccounts() {
  try {
    const raw = localStorage.getItem(SAVED_ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return [];
}

function saveAccountCredentials(name, age, avatar = null) {
  if (!name || !age) return;
  const accounts = getSavedAccounts();
  const cleanName = name.trim();
  const cleanAge = parseInt(age, 10);
  
  // Eski bor bo'lsa yangilaymiz va birinchi o'ringa suramiz
  const existingIdx = accounts.findIndex(a => a.name.toLowerCase() === cleanName.toLowerCase());
  if (existingIdx !== -1) {
    accounts.splice(existingIdx, 1);
  }
  accounts.unshift({
    name: cleanName,
    age: cleanAge,
    avatar: avatar || null,
    lastLogin: Date.now()
  });
  
  if (accounts.length > 8) accounts.length = 8;
  try {
    localStorage.setItem(SAVED_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch (e) {}
}

function showSavedAccountsDropdown(field) {
  const accounts = getSavedAccounts();
  const dropdown = document.getElementById('savedAccountsDropdown');
  if (!dropdown) return;
  
  if (accounts.length === 0) {
    dropdown.classList.add('hidden');
    return;
  }
  
  renderSavedAccountsDropdown();
  dropdown.classList.remove('hidden');
}

function hideSavedAccountsDropdown() {
  const dropdown = document.getElementById('savedAccountsDropdown');
  if (dropdown) dropdown.classList.add('hidden');
}

function selectSavedAccount(name, age) {
  if (userNameInput) userNameInput.value = name;
  if (userAgeInput) userAgeInput.value = age;
  
  // Foydalanuvchi ko'rishi uchun visual pulse effekti
  if (userNameInput) {
    userNameInput.classList.add('autofill-applied');
    setTimeout(() => userNameInput.classList.remove('autofill-applied'), 600);
  }
  if (userAgeInput) {
    userAgeInput.classList.add('autofill-applied');
    setTimeout(() => userAgeInput.classList.remove('autofill-applied'), 600);
  }
  
  hideSavedAccountsDropdown();
}

function renderSavedAccountsDropdown() {
  const dropdown = document.getElementById('savedAccountsDropdown');
  if (!dropdown) return;
  const accounts = getSavedAccounts();
  
  if (accounts.length === 0) {
    dropdown.classList.add('hidden');
    return;
  }
  
  dropdown.innerHTML = `
    <div class="autofill-list">
      ${accounts.map(acc => {
        const initial = (acc.name || 'U').charAt(0).toUpperCase();
        const avatarHtml = acc.avatar 
          ? `<img src="${acc.avatar}" alt="${acc.name}">` 
          : `<span>${initial}</span>`;
        return `
          <div class="autofill-item" onclick="selectSavedAccount('${acc.name.replace(/'/g, "\\'")}', ${acc.age})">
            <div class="autofill-item-left">
              <div class="autofill-avatar">${avatarHtml}</div>
              <div class="autofill-info">
                <div class="autofill-name">${acc.name}</div>
                <div class="autofill-sub">${acc.age} yosh</div>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Tashqariga bosilganda dropdownni yopish
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('savedAccountsDropdown');
  if (!dropdown || dropdown.classList.contains('hidden')) return;
  const isInput = (e.target === userNameInput || e.target === userAgeInput);
  const isInside = dropdown.contains(e.target);
  if (!isInput && !isInside) {
    hideSavedAccountsDropdown();
  }
});

function handleManualProfileSubmit(e) {
  e.preventDefault();
  const name = userNameInput.value.trim();
  const age = parseInt(userAgeInput.value, 10);

  if (!name || isNaN(age) || age < 5 || age > 120) {
    alert("Iltimos, ismingiz va to'g'ri yoshingizni (5 dan 120 gacha) kiriting!");
    return;
  }

  // Saqlangan hisoblar bazasiga avtomatik qo'shish
  saveAccountCredentials(name, age);

  currentUser = {
    name: name,
    age: age,
    avatar: null,
    email: null,
    provider: 'manual'
  };

  saveUserProfile();
  activateTestApp();
}

// ===== GOOGLE IDENTITY SERVICES (GIS) INTEGRATION =====
const GOOGLE_CLIENT_ID_KEY = 'quiz_google_client_id_v2';
// Standart Client ID (Google Cloud Console'da ro'yxatdan o'tkazilgan rasmiy Client ID)
const DEFAULT_GOOGLE_CLIENT_ID = '527536359643-64ukr89tqmpa8nj0elgjjabuudi50eql.apps.googleusercontent.com';

function getGoogleClientId() {
  try {
    const saved = localStorage.getItem(GOOGLE_CLIENT_ID_KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch (e) {}
  return DEFAULT_GOOGLE_CLIENT_ID;
}

function parseJwt(token) {
  try {
    const parts = String(token || '').split('.');
    if (parts.length < 2) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const jsonPayload = decodeURIComponent(
      atob(padded)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("JWT dekodlashda xato:", e);
    return null;
  }
}

// Google GIS orqali avtorizatsiyadan o'tganda chaqiriladigan callback
function handleGoogleCredentialResponse(response) {
  if (!response || !response.credential) {
    alert("Google orqali kirishda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.");
    return;
  }

  const payload = parseJwt(response.credential);
  if (!payload || !payload.email) {
    alert("Google hisob ma'lumotlarini o'qishda xatolik yuz berdi.");
    return;
  }

  const gName = (payload.name || payload.given_name || payload.email.split('@')[0]).trim();
  const gEmail = payload.email.trim();
  const gAvatar = payload.picture || "https://lh3.googleusercontent.com/a/default-user=s96-c";
  const gAge = (currentUser && currentUser.age) ? currentUser.age : 20;

  currentUser = {
    name: gName,
    age: gAge,
    email: gEmail,
    avatar: gAvatar,
    provider: 'google',
    googleSub: payload.sub || null
  };

  saveUserProfile();
  if (typeof saveAccountCredentials === 'function') {
    saveAccountCredentials(gName, gAge, gAvatar);
  }
  closeGoogleSetupModal();
  activateTestApp();

  showToastNotification("Muvaffaqiyatli kirish");
}

let googleTokenClient = null;
let googleGisInitializedFor = null;
let googleInitRetryCount = 0;

function initGoogleIdentityServices(forceReinit = false) {
  if (typeof google === 'undefined' || !google.accounts) {
    if (googleInitRetryCount < 15) {
      googleInitRetryCount++;
      setTimeout(() => initGoogleIdentityServices(forceReinit), 400);
    }
    return;
  }

  const clientId = getGoogleClientId();

  // 1. Standart GIS One-Tap & renderButton sozlash
  if (google.accounts.id) {
    try {
      if (forceReinit || googleGisInitializedFor !== clientId) {
        google.accounts.id.initialize({
          client_id: clientId,
          callback: handleGoogleCredentialResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
          ux_mode: 'popup'
        });
        googleGisInitializedFor = clientId;
      }

      const gWrapper = document.getElementById('googleSignInBtnWrapper');
      const customBtn = document.getElementById('customGoogleSignInBtn');
      if (gWrapper && authGate && !authGate.classList.contains('hidden')) {
        const containerW = gWrapper.clientWidth || 300;
        const btnW = Math.min(320, Math.max(220, Math.floor(containerW)));
        gWrapper.innerHTML = '';
        google.accounts.id.renderButton(gWrapper, {
          theme: document.body.classList.contains('dark') ? 'filled_black' : 'outline',
          size: 'large',
          type: 'standard',
          shape: 'rectangular',
          text: 'continue_with',
          logo_alignment: 'left',
          width: btnW
        });
        if (customBtn) customBtn.style.display = 'none';
      }
    } catch (err) {
      console.warn("Google Identity Services sozlashda ogohlantirish:", err);
      const customBtn = document.getElementById('customGoogleSignInBtn');
      if (customBtn) customBtn.style.display = 'flex';
    }
  }

  // 2. OAuth2 Token Client sozlash (qayta kirish va popup orqali tezkor kirish uchun)
  if (google.accounts.oauth2 && (forceReinit || !googleTokenClient)) {
    try {
      googleTokenClient = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'email profile openid',
        error_callback: (err) => {
          console.warn("Google OAuth2 popup xatosi:", err);
          if (err && err.type === 'popup_failed_to_open') {
            alert("Brauzer Google oynasini blokladi. Iltimos, popup oynalarga ruxsat bering va qayta urinib ko'ring.");
          }
        },
        callback: async (tokenResponse) => {
          if (tokenResponse && tokenResponse.error) {
            console.warn("Google OAuth2 xatosi:", tokenResponse.error);
            alert("Google orqali kirishda xatolik: " + (tokenResponse.error_description || tokenResponse.error));
            return;
          }
          if (tokenResponse && tokenResponse.access_token) {
            try {
              const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
              });
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              const info = await res.json();
              if (info && (info.name || info.email)) {
                const gName = (info.name || info.given_name || (info.email ? info.email.split('@')[0] : 'Foydalanuvchi')).trim();
                const gAvatar = info.picture || "https://lh3.googleusercontent.com/a/default-user=s96-c";
                currentUser = {
                  name: gName,
                  age: 20,
                  email: (info.email || '').trim(),
                  avatar: gAvatar,
                  provider: 'google',
                  googleSub: info.sub || null
                };
                saveUserProfile();
                if (typeof saveAccountCredentials === 'function') {
                  saveAccountCredentials(gName, 20, gAvatar);
                }
                activateTestApp();
                showToastNotification("Muvaffaqiyatli kirish");
              }
            } catch (fetchErr) {
              console.warn("Google userinfo olishda xatolik:", fetchErr);
              alert("Google profil ma'lumotlarini yuklashda xatolik yuz berdi. Qaytadan urinib ko'ring.");
            }
          }
        }
      });
    } catch (oauthErr) {
      console.warn("Google OAuth2 token client sozlashda xatolik:", oauthErr);
    }
  }
}

function triggerGoogleSignIn() {
  if (googleTokenClient) {
    try {
      googleTokenClient.requestAccessToken({ prompt: 'select_account' });
      return;
    } catch (e) {
      console.warn("requestAccessToken xatosi:", e);
    }
  }

  if (typeof google !== 'undefined' && google.accounts && google.accounts.oauth2) {
    initGoogleIdentityServices(true);
    if (googleTokenClient) {
      googleTokenClient.requestAccessToken({ prompt: 'select_account' });
      return;
    }
  }

  if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
    try {
      initGoogleIdentityServices(true);
      google.accounts.id.prompt();
      return;
    } catch (e) {
      console.warn("Google prompt xatosi:", e);
    }
  }

  alert("Google xizmati yuklanmadi (internet yoki reklama bloklovchi to'sayotgan bo'lishi mumkin). Sahifani yangilab ko'ring yoki Ism + Yosh orqali kiring.");
}

function openGoogleSetupModal() {
  const modal = document.getElementById('googleSetupModal');
  const input = document.getElementById('googleClientIdInput');
  if (input) {
    input.value = getGoogleClientId();
  }
  if (modal) modal.classList.remove('hidden');
}

function closeGoogleSetupModal() {
  const modal = document.getElementById('googleSetupModal');
  if (modal) modal.classList.add('hidden');
}

function saveGoogleClientIdFromInput() {
  const input = document.getElementById('googleClientIdInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) {
    alert("Iltimos, haqiqiy Google Client ID kiriting!");
    return;
  }
  localStorage.setItem(GOOGLE_CLIENT_ID_KEY, val);
  alert("✅ Google Client ID saqlandi!");
  initGoogleIdentityServices();
}

function testGoogleSignInWithCurrentId() {
  saveGoogleClientIdFromInput();
  if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
    try {
      google.accounts.id.prompt((notification) => {
        if (notification.isNotDisplayed()) {
          alert(`Google One-Tap sababi: ${notification.getNotDisplayedReason ? notification.getNotDisplayedReason() : 'Noma\'lum'}.\n\nEslatma: Google Cloud Console da ushbu sayt domeni (Authorized JavaScript origins) qo'shilganligiga ishonch hosil qiling.`);
        }
      });
    } catch (e) {
      alert("Xato yuz berdi: " + e.message);
    }
  } else {
    alert("Google Identity kutubxonasi hali yuklanmadi. Sahifani qayta yuklab ko'ring.");
  }
}

function handleDirectGoogleLogin(e) {
  e.preventDefault();
  const nameInput = document.getElementById('directGName');
  const emailInput = document.getElementById('directGEmail');
  const ageInput = document.getElementById('directGAge');

  const gName = nameInput ? nameInput.value.trim() : '';
  const gEmail = emailInput ? emailInput.value.trim() : '';
  const gAge = ageInput ? parseInt(ageInput.value, 10) : 20;

  if (!gName || !gEmail) {
    alert("Iltimos, ism va Gmail manzilingizni kiriting!");
    return;
  }

  currentUser = {
    name: gName,
    age: (isNaN(gAge) || gAge < 5 || gAge > 120) ? 20 : gAge,
    email: gEmail,
    avatar: "https://lh3.googleusercontent.com/a/default-user=s96-c",
    provider: 'google'
  };

  saveUserProfile();
  closeGoogleSetupModal();
  activateTestApp();
  showToastNotification("Muvaffaqiyatli kirish");
}

function showToastNotification(msg) {
  const toast = document.getElementById('tgToast');
  if (toast) {
    toast.innerHTML = `<span>✅</span> <span>${msg}</span>`;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  } else {
    alert(msg);
  }
}

// ===== PROFILE STATS: DOIMIY FAOLLIK VA 24 SOATLIK KUNLIK REFRESH =====
const ONE_DAY_MS = 24 * 60 * 60 * 1000; // 24 soat = 86 400 000 ms

// 1. FAOLLIK: 24 soatlik yangilanish unga ta'sir qilmaydi, u DOIMIY to'planib boradi
let totalActiveSeconds = parseInt(localStorage.getItem('quiz_total_active_seconds_v1') || '0', 10);
if (isNaN(totalActiveSeconds) || totalActiveSeconds < 0) totalActiveSeconds = 0;

// 2. KUNLIK NATIJALAR: Har 24 soatda avtomatik 0 dan boshlanadi
let dailyCycleStartTime = parseInt(localStorage.getItem('quiz_daily_reset_start_time_v2') || '0', 10);
if (!dailyCycleStartTime) {
  dailyCycleStartTime = Date.now();
  try {
    localStorage.setItem('quiz_daily_reset_start_time_v2', dailyCycleStartTime.toString());
  } catch (e) {}
}

let dailyCorrectAnswers = parseInt(localStorage.getItem('quiz_daily_correct_v2') || '0', 10);
let dailyXP = parseInt(localStorage.getItem('quiz_daily_xp_v2') || '0', 10);

function checkDailyReset() {
  const now = Date.now();
  dailyCycleStartTime = parseInt(localStorage.getItem('quiz_daily_reset_start_time_v2') || '0', 10);
  if (!dailyCycleStartTime || (now - dailyCycleStartTime >= ONE_DAY_MS)) {
    // 24 soat to'ldi: Faqat To'g'ri javoblar va Ochkolar yangilanadi (Faollik esa doimiy qoladi!)
    resetDailyStats(now);
  }
}

function resetDailyStats(newStartTime = Date.now()) {
  dailyCycleStartTime = newStartTime;
  dailyCorrectAnswers = 0;
  dailyXP = 0;
  try {
    localStorage.setItem('quiz_daily_reset_start_time_v2', dailyCycleStartTime.toString());
    localStorage.setItem('quiz_daily_correct_v2', '0');
    localStorage.setItem('quiz_daily_xp_v2', '0');
  } catch (e) {}

  updateProfileStatsDisplay();
}

// Jonli sanab borish va 24 soatlik tsiklni nazorat qilish
setInterval(() => {
  checkDailyReset();
  if (!document.hidden) {
    // Faollik doimiy ravishda ortib boradi (24 soatlik yangilanish unga ta'sir qilmaydi)
    totalActiveSeconds++;
    if (totalActiveSeconds % 5 === 0) {
      try {
        localStorage.setItem('quiz_total_active_seconds_v1', totalActiveSeconds.toString());
      } catch (e) {}
    }
    updateProfileStatsDisplay();
  }
}, 1000);

function updateProfileStatsDisplay() {
  if (profileModal && !profileModal.classList.contains('hidden')) {
    const actEl = document.getElementById('modalStatActivity');
    if (actEl) actEl.textContent = formatActivityDuration(totalActiveSeconds);
    const corrEl = document.getElementById('modalStatCorrect');
    if (corrEl) corrEl.textContent = `${dailyCorrectAnswers} ta`;
    const xpEl = document.getElementById('modalStatXP');
    if (xpEl) xpEl.textContent = `${dailyXP} XP`;
  }
}

function formatActivityDuration(sec) {
  if (sec < 120) {
    return `${sec} s`;
  } else if (sec < 3600) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return s > 0 ? `${m} daq ${s} s` : `${m} daq`;
  } else {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    return `${h} soat ${m} daq`;
  }
}

function getCorrectAnswersCount() {
  checkDailyReset();
  return dailyCorrectAnswers;
}

function getUserXP() {
  checkDailyReset();
  return dailyXP;
}

function addXP(amount) {
  if (currentSubject === 'astronomy') return dailyXP;
  checkDailyReset();
  dailyXP += amount;
  try {
    localStorage.setItem('quiz_daily_xp_v2', dailyXP.toString());
  } catch (e) {}
  updateProfileStatsDisplay();
  return dailyXP;
}

function recordCorrectAnswer() {
  if (currentSubject === 'astronomy') return;
  checkDailyReset();
  dailyCorrectAnswers++;
  try {
    localStorage.setItem('quiz_daily_correct_v2', dailyCorrectAnswers.toString());
  } catch (e) {}
  addXP(25);
  updateProfileStatsDisplay();
}

// ===== AVATAR & NAME EDIT MODAL LOGIC =====
const AVAILABLE_AVATARS = [
  'avatars/avatar-1.png', 'avatars/avatar-2.png', 'avatars/avatar-3.png',
  'avatars/avatar-4.png', 'avatars/avatar-5.png', 'avatars/avatar-6.png',
  'avatars/avatar-7.png', 'avatars/avatar-8.png', 'avatars/avatar-9.png',
  'avatars/avatar-10.png', 'avatars/avatar-11.png', 'avatars/avatar-12.png',
  'avatars/avatar-13.png', 'avatars/avatar-14.png', 'avatars/avatar-15.png'
];

let selectedAvatarChoice = '';

function openEditProfileModal() {
  if (!currentUser) return;
  const modal = document.getElementById('editProfileModal');
  const nameInput = document.getElementById('editProfileNameInput');
  const grid = document.getElementById('avatarPickerGrid');

  if (nameInput) {
    nameInput.value = currentUser.name || '';
  }

  selectedAvatarChoice = currentUser.avatar || '';

  if (grid) {
    grid.innerHTML = '';
    AVAILABLE_AVATARS.forEach((avUrl, idx) => {
      const item = document.createElement('div');
      item.className = 'avatar-choice' + (selectedAvatarChoice === avUrl ? ' active' : '');
      item.title = `Avatar #${idx + 1}`;
      item.innerHTML = `<img src="${avUrl}" alt="Avatar ${idx + 1}">`;
      item.onclick = () => {
        selectedAvatarChoice = avUrl;
        document.querySelectorAll('.avatar-choice').forEach(el => el.classList.remove('active'));
        item.classList.add('active');
      };
      grid.appendChild(item);
    });
  }

  if (modal) modal.classList.remove('hidden');
}

function closeEditProfileModal() {
  const modal = document.getElementById('editProfileModal');
  if (modal) modal.classList.add('hidden');
}

function handleSaveProfileEdit(e) {
  if (e) e.preventDefault();
  if (!currentUser) return;

  const nameInput = document.getElementById('editProfileNameInput');
  const newName = nameInput ? nameInput.value.trim() : '';

  if (newName) {
    currentUser.name = newName;
  }

  if (selectedAvatarChoice) {
    currentUser.avatar = selectedAvatarChoice;
  }

  saveUserProfile();
  renderUserProfileChip();
  updateHubUI();
  openProfileModal();
  closeEditProfileModal();
  showToastNotification("Profil muvaffaqiyatli saqlandi");
}

function editProfileNamePrompt() {
  openEditProfileModal();
}

// ===== PROFILE MODAL LOGIC =====
function openProfileModal() {
  if (!currentUser) return;
  checkDailyReset();
  
  modalUserName.textContent = currentUser.name;

  const metaEl = document.getElementById('modalUserMeta');
  if (metaEl) {
    metaEl.innerHTML = '';
  }

  // Avatar in modal
  if (currentUser.avatar) {
    modalAvatarBox.innerHTML = `<img src="${currentUser.avatar}" class="profile-large-avatar" alt="Avatar">`;
  } else {
    const initials = (currentUser.name || "U").slice(0, 1).toUpperCase();
    modalAvatarBox.innerHTML = `<span class="profile-large-initials">${initials}</span>`;
  }

  updateProfileStatsDisplay();
  if (typeof refreshProfileMediaCount === 'function') refreshProfileMediaCount();
  if (typeof refreshProfileDocsCount === 'function') refreshProfileDocsCount();

  profileModal.classList.remove('hidden');
}

function closeProfileModal() {
  profileModal.classList.add('hidden');
}

function handleLogout() {
  if (confirm("Rostdan ham tizimdan chiqmoqchimisiz (Log out)?")) {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        google.accounts.id.disableAutoSelect();
      } catch (e) {}
    }
    currentUser = null;
    userAnswers = {};
    currentFilteredPos = 0;
    localStorage.removeItem('quiz_user_profile_v2');
    closeProfileModal();
    userNameInput.value = '';
    userAgeInput.value = '';
    lockTestApp();
    setTimeout(() => {
      initGoogleIdentityServices();
    }, 150);
  }
}

function syncNavProfileCircle() {
  const navBtn = document.getElementById('navProfileBtn');
  const navBox = document.getElementById('navProfileAvatarBox');
  if (!navBtn || !navBox) return;
  if (!currentUser) {
    navBtn.classList.add('hidden');
    return;
  }
  navBtn.classList.remove('hidden');
  if (currentUser.avatar) {
    navBox.innerHTML = `<img src="${currentUser.avatar}" class="user-avatar-img" alt="Avatar" onerror="this.parentElement.innerHTML='👤'">`;
  } else {
    const initials = (currentUser.name || 'F').slice(0, 1).toUpperCase();
    navBox.innerHTML = `<span class="user-avatar-initials">${initials}</span>`;
  }
}

function renderUserProfileChip() {
  if (!currentUser) return;
  userChipName.textContent = currentUser.name;
  userChipAge.textContent = `(${currentUser.age} yosh)`;

  if (currentUser.avatar) {
    userAvatarBox.innerHTML = `<img src="${currentUser.avatar}" class="user-avatar-img" alt="Avatar" onerror="this.parentElement.innerHTML='👤'">`;
  } else {
    const initials = currentUser.name.slice(0, 1).toUpperCase();
    userAvatarBox.innerHTML = `<span class="user-avatar-initials">${initials}</span>`;
  }
  syncNavProfileCircle();
}

function saveUserProfile() {
  try {
    localStorage.setItem('quiz_user_profile_v2', JSON.stringify(currentUser));
  } catch (e) {}
}

// ===== CATEGORIES & FILTERS =====
const CAT_GROUP_PREFIX = '__group__:';
const CAT_GROUP_SEP = ': ';
let mobileCatMenuGroup = null;
let _keepMobileCatOpen = false;

function parseCategory(rawCat) {
  const c = String(rawCat || 'Boshqa');
  const idx = c.indexOf(CAT_GROUP_SEP);
  if (idx > 0) {
    return {
      full: c,
      group: c.slice(0, idx).trim(),
      label: c.slice(idx + CAT_GROUP_SEP.length).trim()
    };
  }
  return { full: c, group: null, label: c };
}

function getCategoryDisplayName(rawCat) {
  return parseCategory(rawCat).label;
}

function getGroupFilterValue(groupName) {
  return CAT_GROUP_PREFIX + groupName;
}

function isGroupFilterValue(val) {
  return typeof val === 'string' && val.startsWith(CAT_GROUP_PREFIX);
}

function getGroupNameFromFilter(val) {
  return isGroupFilterValue(val) ? val.slice(CAT_GROUP_PREFIX.length) : null;
}

function getActiveGroupName(filterVal) {
  if (!filterVal || filterVal === 'all') return null;
  if (isGroupFilterValue(filterVal)) return getGroupNameFromFilter(filterVal);
  return parseCategory(filterVal).group;
}

function questionMatchesFilter(q, filterVal) {
  if (!filterVal || filterVal === 'all') return true;
  const cat = q.cat || 'Boshqa';
  if (isGroupFilterValue(filterVal)) {
    return parseCategory(cat).group === getGroupNameFromFilter(filterVal);
  }
  return cat === filterVal;
}

function buildCategoryTree(data) {
  const topCats = {};
  const groups = {};
  data.forEach(q => {
    const parsed = parseCategory(q.cat || 'Boshqa');
    if (parsed.group) {
      if (!groups[parsed.group]) groups[parsed.group] = { name: parsed.group, count: 0, items: {} };
      groups[parsed.group].count += 1;
      groups[parsed.group].items[parsed.full] = (groups[parsed.group].items[parsed.full] || 0) + 1;
    } else {
      topCats[parsed.full] = (topCats[parsed.full] || 0) + 1;
    }
  });
  const entries = [];
  Object.keys(topCats).forEach(cat => {
    entries.push({ type: 'cat', name: cat, value: cat, count: topCats[cat] });
  });
  Object.keys(groups).forEach(groupName => {
    const g = groups[groupName];
    const children = Object.keys(g.items).sort((a, b) =>
      getCategoryDisplayName(a).localeCompare(getCategoryDisplayName(b), 'uz')
    ).map(fullCat => ({
      type: 'cat',
      name: getCategoryDisplayName(fullCat),
      value: fullCat,
      count: g.items[fullCat]
    }));
    entries.push({
      type: 'group',
      name: groupName,
      value: getGroupFilterValue(groupName),
      count: g.count,
      children
    });
  });
  entries.sort((a, b) => {
    if (a.type !== b.type) return a.type === 'group' ? -1 : 1;
    return a.name.localeCompare(b.name, 'uz');
  });
  return { total: data.length, entries, groups };
}

function populateCategories() {
  const data = getActiveQuizData();
  const tree = buildCategoryTree(data);
  catFilter.innerHTML = '<option value="all">📁 Barcha mavzular (' + tree.total + ')</option>';
  tree.entries.forEach(entry => {
    if (entry.type === 'group') {
      const og = document.createElement('optgroup');
      og.label = `📁 ${entry.name} (${entry.count})`;
      const allOpt = document.createElement('option');
      allOpt.value = entry.value;
      allOpt.textContent = `Barchasi — ${entry.name} (${entry.count})`;
      og.appendChild(allOpt);
      entry.children.forEach(child => {
        const opt = document.createElement('option');
        opt.value = child.value;
        opt.textContent = `${child.name} (${child.count})`;
        og.appendChild(opt);
      });
      catFilter.appendChild(og);
    } else {
      const opt = document.createElement('option');
      opt.value = entry.value;
      opt.textContent = `${entry.name} (${entry.count})`;
      catFilter.appendChild(opt);
    }
  });
  if (mobileCatMenuGroup && !tree.groups[mobileCatMenuGroup]) {
    mobileCatMenuGroup = null;
  }
  renderMobileCatDropdown();
}

function renderMobileCatDropdown() {
  const dd = document.getElementById('mobileCatDropdown');
  if (!dd) return;
  const data = getActiveQuizData();
  const tree = buildCategoryTree(data);
  dd.innerHTML = '';

  if (mobileCatMenuGroup && tree.groups[mobileCatMenuGroup]) {
    const groupEntry = tree.entries.find(e => e.type === 'group' && e.name === mobileCatMenuGroup);
    if (groupEntry) {
      const header = document.createElement('div');
      header.className = 'mobile-cat-submenu-header';
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'mobile-cat-back-btn';
      backBtn.innerHTML = '← Orqaga';
      backBtn.onclick = (e) => {
        e.stopPropagation();
        mobileCatMenuGroup = null;
        renderMobileCatDropdown();
      };
      const title = document.createElement('span');
      title.className = 'mobile-cat-submenu-title';
      title.textContent = groupEntry.name;
      header.appendChild(backBtn);
      header.appendChild(title);
      dd.appendChild(header);

      const allItem = document.createElement('button');
      allItem.type = 'button';
      const isGroupAllActive = (activeFilter === groupEntry.value);
      allItem.className = 'mobile-cat-option mobile-cat-group-all' + (isGroupAllActive ? ' active' : '');
      allItem.innerHTML = `<span class="mobile-cat-name"></span><span class="mobile-cat-check">${isGroupAllActive ? '✓' : ''}</span>`;
      allItem.querySelector('.mobile-cat-name').textContent = `Barchasi (${groupEntry.count})`;
      allItem.onclick = (e) => {
        e.stopPropagation();
        closeMobileCategoryPicker();
        changeCategory(groupEntry.value);
      };
      dd.appendChild(allItem);

      groupEntry.children.forEach(child => {
        const item = document.createElement('button');
        item.type = 'button';
        const isActive = (child.value === activeFilter);
        item.className = 'mobile-cat-option' + (isActive ? ' active' : '');
        item.innerHTML = `<span class="mobile-cat-name"></span><span class="mobile-cat-check">${isActive ? '✓' : ''}</span>`;
        item.querySelector('.mobile-cat-name').textContent = `${child.name} (${child.count})`;
        item.onclick = (e) => {
          e.stopPropagation();
          closeMobileCategoryPicker();
          changeCategory(child.value);
        };
        dd.appendChild(item);
      });
      return;
    }
  }

  // Root menu
  const allRoot = document.createElement('button');
  allRoot.type = 'button';
  const isAllActive = (activeFilter === 'all');
  allRoot.className = 'mobile-cat-option' + (isAllActive ? ' active' : '');
  allRoot.innerHTML = `<span class="mobile-cat-name"></span><span class="mobile-cat-check">${isAllActive ? '✓' : ''}</span>`;
  allRoot.querySelector('.mobile-cat-name').textContent = `📁 Barcha mavzular (${tree.total})`;
  allRoot.onclick = (e) => {
    e.stopPropagation();
    closeMobileCategoryPicker();
    changeCategory('all');
  };
  dd.appendChild(allRoot);

  const activeGroup = getActiveGroupName(activeFilter);
  tree.entries.forEach(entry => {
    const item = document.createElement('button');
    item.type = 'button';
    if (entry.type === 'group') {
      const isGroupActive = (activeGroup === entry.name);
      item.className = 'mobile-cat-option mobile-cat-folder' + (isGroupActive ? ' active' : '');
      item.innerHTML = `<span class="mobile-cat-name"></span><span class="mobile-cat-arrow">›</span>`;
      item.querySelector('.mobile-cat-name').textContent = `📁 ${entry.name} (${entry.count})`;
      item.onclick = (e) => {
        e.stopPropagation();
        mobileCatMenuGroup = entry.name;
        changeCategory(entry.value, { keepDropdownOpen: true });
      };
    } else {
      const isActive = (entry.value === activeFilter);
      item.className = 'mobile-cat-option' + (isActive ? ' active' : '');
      item.innerHTML = `<span class="mobile-cat-name"></span><span class="mobile-cat-check">${isActive ? '✓' : ''}</span>`;
      item.querySelector('.mobile-cat-name').textContent = `${entry.name} (${entry.count})`;
      item.onclick = (e) => {
        e.stopPropagation();
        closeMobileCategoryPicker();
        changeCategory(entry.value);
      };
    }
    dd.appendChild(item);
  });
}

function toggleMobileCategoryPicker(e) {
  if (e) e.stopPropagation();
  if (window.innerWidth > 767 || appMode !== 'practice') return;
  const dd = document.getElementById('mobileCatDropdown');
  const tag = document.getElementById('catTag');
  if (!dd) return;
  const willOpen = dd.classList.contains('hidden');
  if (willOpen) {
    mobileCatMenuGroup = getActiveGroupName(activeFilter);
    renderMobileCatDropdown();
    dd.classList.remove('hidden');
    if (tag) tag.classList.add('is-open');
  } else {
    closeMobileCategoryPicker();
  }
}

function closeMobileCategoryPicker() {
  const dd = document.getElementById('mobileCatDropdown');
  const tag = document.getElementById('catTag');
  if (dd) dd.classList.add('hidden');
  if (tag) tag.classList.remove('is-open');
  mobileCatMenuGroup = null;
}

document.addEventListener('click', (e) => {
  const picker = document.getElementById('catTagPicker');
  if (picker && !picker.contains(e.target)) {
    closeMobileCategoryPicker();
  }
});

function applyFilter(cat, shouldShuffle = false) {
  const data = getActiveQuizData();
  activeFilter = cat;
  if (cat === 'all') {
    filteredIndices = data.map((_, i) => i);
  } else {
    filteredIndices = [];
    data.forEach((q, i) => {
      if (questionMatchesFilter(q, cat)) filteredIndices.push(i);
    });
  }
  if (shouldShuffle) {
    filteredIndices = shuffleArray(filteredIndices);
  }
  clearInstantTimer();
}

function changeCategory(cat, opts) {
  if (appMode === 'practice' && activeFilter) {
    posByCat[activeFilter] = currentFilteredPos;
  }
  applyFilter(cat);
  const savedCatPos = (posByCat && typeof posByCat[cat] === 'number' && !isNaN(posByCat[cat])) ? posByCat[cat] : 0;
  currentFilteredPos = filteredIndices.length > 0 ? Math.min(Math.max(savedCatPos, 0), filteredIndices.length - 1) : 0;
  if (catFilter) catFilter.value = cat;
  renderMobileCatDropdown();
  if (appMode === 'practice') saveState();
  const keepOpen = Boolean(opts && opts.keepDropdownOpen);
  if (keepOpen) _keepMobileCatOpen = true;
  loadQuestion();
  _keepMobileCatOpen = false;
}

function clearInstantTimer() {
  if (instantTimer) {
    clearTimeout(instantTimer);
    instantTimer = null;
  }
}

function setWorldHistoryInputFormat(fmt) {
  worldHistoryInputFormat = (fmt === 'written_only') ? 'written_only' : 'mixed';
  const mixedBtn = document.getElementById('qFormatMixedBtn');
  const writtenBtn = document.getElementById('qFormatWrittenOnlyBtn');
  if (mixedBtn) mixedBtn.classList.toggle('active', worldHistoryInputFormat === 'mixed');
  if (writtenBtn) writtenBtn.classList.toggle('active', worldHistoryInputFormat === 'written_only');
  loadQuestion();
}

function normalizeWrittenAnswer(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[’‘ʻʼ`´']/g, "'")
    .replace(/[-–—]/g, ' ')
    .replace(/[.,!?:;"()«»]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b(yil|yilda|yili|asr|asrda)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkWrittenAnswerMatch(userText, q) {
  const normUser = normalizeWrittenAnswer(userText);
  if (!normUser) return false;
  const normUserNoApos = normUser.replace(/'/g, '');

  const candidates = [];
  if (Array.isArray(q.acceptedAnswers)) {
    candidates.push(...q.acceptedAnswers);
  }
  const correctOpt = Array.isArray(q.options) ? q.options.find(o => o.isCorrect) : null;
  if (correctOpt) {
    if (correctOpt.uz) {
      candidates.push(correctOpt.uz);
      candidates.push(correctOpt.uz.replace(/\([^)]*\)/g, ''));
    }
    if (correctOpt.ru) {
      candidates.push(correctOpt.ru);
      candidates.push(correctOpt.ru.replace(/\([^)]*\)/g, ''));
    }
  }

  return candidates.some(cand => {
    const normCand = normalizeWrittenAnswer(cand);
    if (!normCand) return false;
    const normCandNoApos = normCand.replace(/'/g, '');
    return normUser === normCand || normUserNoApos === normCandNoApos;
  });
}

function findMatchingOptionIdx(userText, q) {
  const normUser = normalizeWrittenAnswer(userText);
  if (!normUser || !Array.isArray(q.options)) return -1;
  const normUserNoApos = normUser.replace(/'/g, '');
  return q.options.findIndex(opt => {
    const cands = [opt.uz, opt.ru].filter(Boolean);
    return cands.some(c => {
      const nc = normalizeWrittenAnswer(c);
      return nc && (nc === normUser || nc.replace(/'/g, '') === normUserNoApos);
    });
  });
}

function loadQuestion() {
  clearInstantTimer();
  feedbackBanner.className = 'feedback-banner';
  feedbackBanner.innerHTML = '';
  
  if (filteredIndices.length === 0) {
    const mobileQCounter = document.getElementById('mobileQCounter');
    if (mobileQCounter) mobileQCounter.textContent = 'Savol 0/0';
    qRu.textContent = 'Tanlangan bo\'limda savollar yo\'q.';
    qUz.textContent = '';
    optCont.innerHTML = '';
    optCont.classList.remove('is-written-only');
    const formatSwitch = document.getElementById('quizFormatSwitch');
    const writtenBox = document.getElementById('writtenAnswerBox');
    if (formatSwitch) formatSwitch.classList.add('hidden');
    if (writtenBox) {
      writtenBox.classList.add('hidden');
      writtenBox.classList.remove('is-primary-written');
    }
    return;
  }

  if (currentFilteredPos < 0 || currentFilteredPos >= filteredIndices.length) {
    currentFilteredPos = 0;
  }

  const origIdx = filteredIndices[currentFilteredPos];
  const q = getActiveQuizData()[origIdx];
  if (!q) {
    console.warn("Savol topilmadi: index", origIdx);
    return;
  }

  // Header & Meta
  counterText.textContent = `Savol: ${currentFilteredPos + 1} / ${filteredIndices.length}`;
  const mobileQCounter = document.getElementById('mobileQCounter');
  if (mobileQCounter) {
    mobileQCounter.textContent = `Savol ${currentFilteredPos + 1}/${filteredIndices.length}`;
  }
  totalCount.textContent = `/ ${filteredIndices.length}`;
  jumpInput.value = currentFilteredPos + 1;
  jumpInput.max = filteredIndices.length;

  const pct = ((currentFilteredPos + 1) / filteredIndices.length) * 100;
  progBar.style.width = pct + '%';

  if (appMode === 'practice') {
    saveState();
  } else if (appMode === 'exam' && !isExamReviewMode) {
    saveExamSession({ finished: false });
  }

  const isAstro = (currentSubject === 'astronomy');
  const isPsych = (currentSubject === 'psychology');
  const isWorldHist = (currentSubject === 'world_history');
  const isUzbekOnly = isUzbekOnlySubject(currentSubject);
  const cleanRu = (q.ru || '').replace(/^\d+[\.\)]\s*/, '');
  const cleanUz = (q.uz || '').replace(/^\d+[\.\)]\s*/, '');

  if (!_keepMobileCatOpen) closeMobileCategoryPicker();
  if (catTag) {
    catTag.classList.toggle('is-picker-enabled', appMode === 'practice');
  }
  if (appMode === 'exam') {
    if (isExamReviewMode) {
      catTag.textContent = `🔍 Tahlil #${currentFilteredPos + 1} / ${filteredIndices.length}`;
    } else {
      catTag.textContent = isAstro ? `Koinot Imtihon #${currentFilteredPos + 1}` :
                           (isPsych ? `Psixologiya Imtihon #${currentFilteredPos + 1}` :
                           (isWorldHist ? `Jahon tarixi Imtihon #${currentFilteredPos + 1}` : `Imtihon Savoli #${currentFilteredPos + 1}`));
    }
  } else if (appMode === 'dtm_mistakes') {
    catTag.textContent = `🎯 Imtihon Xatosi #${currentFilteredPos + 1} (${filteredIndices.length} tadan)`;
  } else if (appMode === 'practice_mistakes') {
    catTag.textContent = `📝 Mashq Xatosi #${currentFilteredPos + 1} (${filteredIndices.length} tadan)`;
  } else {
    catTag.textContent = q.cat ? getCategoryDisplayName(q.cat) : (isPsych ? 'Umumiy psixologiya' : (isWorldHist ? 'Jahon tarixi' : 'Umumiy'));
  }

  if (isUzbekOnly) {
    qRu.textContent = `${currentFilteredPos + 1}. ${cleanUz || cleanRu}`;
    qUz.textContent = '';
  } else {
    qRu.textContent = `${currentFilteredPos + 1}. ${cleanRu}`;
    qUz.textContent = cleanUz ? `${currentFilteredPos + 1}. ${cleanUz}` : '';
  }

  // Stats text
  updateStatsHeader();

  // Navigation button states (Natija tugmasi hech qachon 2 ta bo'lib chiqmasin)
  prevBtn.disabled = (currentFilteredPos === 0);
  const backToResultBtn = document.getElementById('backToResultBtn');
  if (appMode === 'exam') {
    const isLast = (currentFilteredPos === filteredIndices.length - 1);
    if (isExamReviewMode) {
      nextBtn.textContent = isLast ? 'Natijaga qaytish 📊' : 'Keyingi →';
      if (backToResultBtn) {
        if (!isLast) backToResultBtn.classList.remove('hidden');
        else backToResultBtn.classList.add('hidden');
      }
    } else {
      nextBtn.textContent = isLast ? 'Imtihonni topshirish 🏁' : 'Keyingi →';
      if (backToResultBtn) backToResultBtn.classList.add('hidden');
    }
  } else {
    const isLast = (currentFilteredPos === filteredIndices.length - 1);
    const unans = getUnansweredCount();
    const hasQuestions = filteredIndices.length > 0;
    if (isLast) {
      nextBtn.textContent = (unans === 0 && hasQuestions) ? "Natijani ko'rish 🏁" : "Yakunlash 🏁";
    } else {
      nextBtn.textContent = 'Keyingi →';
    }
    if (backToResultBtn) {
      if (hasQuestions && unans === 0 && !isLast) {
        backToResultBtn.classList.remove('hidden');
      } else {
        backToResultBtn.classList.add('hidden');
      }
    }
  }

  // Format switch & written answer box visibility
  const formatSwitch = document.getElementById('quizFormatSwitch');
  const mixedBtn = document.getElementById('qFormatMixedBtn');
  const writtenOnlyBtn = document.getElementById('qFormatWrittenOnlyBtn');
  const writtenBox = document.getElementById('writtenAnswerBox');
  const writtenInput = document.getElementById('writtenAnswerInput');
  const writtenBtn = document.getElementById('writtenSubmitBtn');
  const writtenHint = document.getElementById('writtenBoxHint');

  if (formatSwitch) formatSwitch.classList.toggle('hidden', !isWorldHist);
  if (mixedBtn) mixedBtn.classList.toggle('active', worldHistoryInputFormat === 'mixed');
  if (writtenOnlyBtn) writtenOnlyBtn.classList.toggle('active', worldHistoryInputFormat === 'written_only');
  if (writtenBox) writtenBox.classList.toggle('hidden', !isWorldHist);

  // Render options
  optCont.innerHTML = '';
  const isMistakeMode = (appMode === 'dtm_mistakes' || appMode === 'practice_mistakes');
  const prevAnswer = isMistakeMode ? mistakeSessionAnswers[origIdx] : userAnswers[origIdx];
  const isAlreadyAnswered = !!prevAnswer;
  const rawExamVal = examAnswers[origIdx];
  const examSelectedOpt = (typeof rawExamVal === 'number') ? rawExamVal :
                          (rawExamVal && typeof rawExamVal === 'object' && typeof rawExamVal.selectedIdx === 'number' ? rawExamVal.selectedIdx : undefined);
  const examWrittenText = (rawExamVal && typeof rawExamVal === 'object' && rawExamVal.writtenText) ? rawExamVal.writtenText : '';

  const hideOptionsForWritten = isWorldHist && (worldHistoryInputFormat === 'written_only' || !!q.isWritten);
  optCont.classList.toggle('is-written-only', hideOptionsForWritten);
  if (writtenBox) writtenBox.classList.toggle('is-primary-written', hideOptionsForWritten);

  if (hideOptionsForWritten) {
    optCont.innerHTML = `<div class="written-only-notice">🔒 <b>Yopiq savol:</b> Variantlar yashirilgan. Pastdagi maydonga javobni qo'lda yozib «${appMode === 'exam' ? 'Saqlash' : 'Tekshirish'}» tugmasini bosing.</div>`;
  } else {
    q.options.forEach((opt, optIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';

      if (isUzbekOnly) {
        const optText = opt.uz || opt.ru || '';
        btn.innerHTML = `
          <div class="option-inner">
            <span class="option-letter">${letters[optIdx]}</span>
            <div class="option-texts">
              <span class="ko-text-body">
                <span class="opt-ru" style="font-size:14.5px; font-weight:500;">${optText}</span>
              </span>
            </div>
          </div>
          <span class="status-icon"></span>
        `;
      } else {
        btn.innerHTML = `
          <div class="option-inner">
            <span class="option-letter">${letters[optIdx]}</span>
            <div class="option-texts">
              <span class="ko-text-body">
                <span class="opt-ru">${opt.ru}</span>
                <span class="opt-uz">${opt.uz || ''}</span>
              </span>
            </div>
          </div>
          <span class="status-icon"></span>
        `;
      }

      let isWrongSettled = false;
      if (appMode === 'exam') {
        if (isExamReviewMode) {
          btn.disabled = true;
          if (opt.isCorrect) {
            btn.classList.add('correct');
            btn.querySelector('.status-icon').textContent = '✓';
          }
          if (examSelectedOpt === optIdx && !opt.isCorrect) {
            btn.classList.add('wrong');
            btn.querySelector('.status-icon').textContent = '✕';
            isWrongSettled = true;
          }
        } else {
          if (examSelectedOpt === optIdx) {
            btn.classList.add('exam-selected');
            btn.querySelector('.status-icon').textContent = '●';
          }
          btn.onclick = () => handleSelectOption(btn, optIdx, q, origIdx);
        }
      } else {
        if (isAlreadyAnswered) {
          btn.disabled = true;
          if (opt.isCorrect) {
            btn.classList.add('correct');
            btn.querySelector('.status-icon').textContent = '✓';
          }
          if (prevAnswer.selectedIdx === optIdx && !opt.isCorrect) {
            btn.classList.add('wrong');
            btn.querySelector('.status-icon').textContent = '✕';
            isWrongSettled = true;
          }
        } else {
          btn.onclick = () => handleSelectOption(btn, optIdx, q, origIdx);
        }
      }

      optCont.appendChild(btn);
      if (isWrongSettled) {
        requestAnimationFrame(() => triggerWrongKnockout(btn, false));
      }
    });
  }

  // Sync written answer box state for Jahon tarixi
  if (isWorldHist && writtenBox && writtenInput && writtenBtn) {
    writtenBox.classList.remove('correct', 'wrong');
    if (appMode === 'exam' && !isExamReviewMode) {
      writtenInput.disabled = false;
      writtenBtn.disabled = false;
      writtenBtn.textContent = 'Saqlash ✓';
      if (examWrittenText) {
        writtenInput.value = examWrittenText;
        if (writtenHint) writtenHint.textContent = "✓ Yozma javob saqlangan (o'zgartirish mumkin)";
      } else if (examSelectedOpt !== undefined && examSelectedOpt >= 0 && q.options[examSelectedOpt]) {
        writtenInput.value = q.options[examSelectedOpt].uz || '';
        if (writtenHint) writtenHint.textContent = '✓ Variant tanlangan';
      } else {
        writtenInput.value = '';
        if (writtenHint) writtenHint.textContent = "Javobni yozib «Saqlash» yoki Enter'ni bosing";
      }
    } else if (appMode === 'exam' && isExamReviewMode) {
      writtenInput.disabled = true;
      writtenBtn.disabled = true;
      writtenBtn.textContent = 'Tekshirish ✓';
      const examIsCorrect = (rawExamVal && typeof rawExamVal === 'object' && typeof rawExamVal.isCorrect === 'boolean')
        ? rawExamVal.isCorrect
        : (examSelectedOpt !== undefined && q.options[examSelectedOpt] ? !!q.options[examSelectedOpt].isCorrect : false);
      const hasExamAns = rawExamVal !== undefined && rawExamVal !== null;
      writtenInput.value = examWrittenText || (examSelectedOpt !== undefined && q.options[examSelectedOpt] ? (q.options[examSelectedOpt].uz || '') : '');
      if (hasExamAns) {
        writtenBox.classList.add(examIsCorrect ? 'correct' : 'wrong');
        if (writtenHint) {
          const correctOptObj = q.options.find(o => o.isCorrect);
          writtenHint.textContent = examIsCorrect
            ? "✅ To'g'ri javob"
            : `❌ Noto'g'ri • To'g'ri javob: ${(correctOptObj && (correctOptObj.uz || correctOptObj.ru)) || ''}`;
        }
      } else if (writtenHint) {
        const correctOptObj = q.options.find(o => o.isCorrect);
        writtenHint.textContent = `Belgilanmadi • To'g'ri javob: ${(correctOptObj && (correctOptObj.uz || correctOptObj.ru)) || ''}`;
      }
    } else {
      writtenBtn.textContent = 'Tekshirish ✓';
      if (isAlreadyAnswered) {
        writtenInput.disabled = true;
        writtenBtn.disabled = true;
        writtenInput.value = prevAnswer.writtenText || (prevAnswer.selectedIdx >= 0 && q.options[prevAnswer.selectedIdx] ? (q.options[prevAnswer.selectedIdx].uz || '') : '');
        writtenBox.classList.add(prevAnswer.isCorrect ? 'correct' : 'wrong');
        if (writtenHint) {
          writtenHint.textContent = prevAnswer.isCorrect ? "✅ To'g'ri javob yozildi" : "❌ Noto'g'ri javob";
        }
      } else {
        writtenInput.disabled = false;
        writtenBtn.disabled = false;
        writtenInput.value = '';
        if (writtenHint) writtenHint.textContent = "Javobni yozib «Tekshirish» tugmasini yoki Enter'ni bosing";
      }
    }
  }

  if (appMode !== 'exam' && isAlreadyAnswered) {
    const correctOpt = q.options.find(o => o.isCorrect);
    showBanner(prevAnswer.isCorrect, correctOpt, q);
  } else {
    feedbackBanner.className = 'feedback-banner';
  }
}

function handleWrittenAnswerSubmit() {
  clearInstantTimer();
  if (filteredIndices.length === 0) return;
  const origIdx = filteredIndices[currentFilteredPos];
  const q = getActiveQuizData()[origIdx];
  if (!q) return;

  const writtenInput = document.getElementById('writtenAnswerInput');
  const writtenBtn = document.getElementById('writtenSubmitBtn');
  const writtenBox = document.getElementById('writtenAnswerBox');
  const writtenHint = document.getElementById('writtenBoxHint');
  if (!writtenInput) return;

  const rawText = (writtenInput.value || '').trim();
  if (!rawText) {
    writtenInput.focus();
    if (writtenHint) writtenHint.textContent = "⚠️ Avval javobni yozing!";
    return;
  }

  const isCorrect = checkWrittenAnswerMatch(rawText, q);
  const matchedOptIdx = isCorrect ? q.options.findIndex(o => o.isCorrect) : findMatchingOptionIdx(rawText, q);

  // 1. Imtihon rejimi
  if (appMode === 'exam') {
    if (isExamReviewMode) return;
    examAnswers[origIdx] = {
      writtenText: rawText,
      isCorrect: isCorrect,
      selectedIdx: matchedOptIdx
    };
    saveExamSession({ finished: false });
    const allBtns = optCont.querySelectorAll('.option');
    allBtns.forEach((b, i) => {
      b.classList.toggle('exam-selected', i === matchedOptIdx);
      const st = b.querySelector('.status-icon');
      if (st) st.textContent = (i === matchedOptIdx) ? '●' : '';
    });
    if (writtenHint) writtenHint.textContent = "✓ Yozma javob saqlangan";
    updateStatsHeader();
    return;
  }

  if (userAnswers[origIdx]) return;

  // 2. Mashq va xatolar rejimi
  userAnswers[origIdx] = {
    selectedIdx: matchedOptIdx,
    isCorrect: isCorrect,
    writtenText: rawText
  };
  saveState();

  if (appMode === 'dtm_mistakes') {
    if (isCorrect) {
      removeDtmMistake(origIdx);
      const p = lastDtmMistakes.indexOf(origIdx);
      if (p !== -1) lastDtmMistakes.splice(p, 1);
    }
  } else if (appMode === 'practice_mistakes') {
    if (isCorrect) {
      removePracticeMistake(origIdx);
    }
  } else {
    if (!isCorrect) {
      addPracticeMistake(origIdx);
    } else {
      removePracticeMistake(origIdx);
    }
  }

  const allBtns = optCont.querySelectorAll('.option');
  allBtns.forEach(b => b.disabled = true);
  writtenInput.disabled = true;
  if (writtenBtn) writtenBtn.disabled = true;
  if (writtenBox) {
    writtenBox.classList.remove('correct', 'wrong');
    writtenBox.classList.add(isCorrect ? 'correct' : 'wrong');
  }
  if (writtenHint) {
    writtenHint.textContent = isCorrect ? "✅ To'g'ri javob yozildi" : "❌ Noto'g'ri javob";
  }

  const correctIdx = q.options.findIndex(o => o.isCorrect);
  if (isCorrect) {
    if (correctIdx !== -1 && allBtns[correctIdx]) {
      allBtns[correctIdx].classList.add('correct');
      allBtns[correctIdx].querySelector('.status-icon').textContent = '✓';
    }
    showBanner(true, null, q);
    recordCorrectAnswer();
  } else {
    if (matchedOptIdx !== -1 && allBtns[matchedOptIdx]) {
      allBtns[matchedOptIdx].classList.add('wrong');
      allBtns[matchedOptIdx].querySelector('.status-icon').textContent = '✕';
      triggerWrongKnockout(allBtns[matchedOptIdx], true);
    }
    if (correctIdx !== -1 && allBtns[correctIdx]) {
      allBtns[correctIdx].classList.add('correct');
      allBtns[correctIdx].querySelector('.status-icon').textContent = '✓';
    }
    showBanner(false, q.options[correctIdx], q);
  }

  updateStatsHeader();

  const unansRemaining = getUnansweredCount();
  if (unansRemaining === 0) {
    isCatchingUpUnanswered = false;
    instantTimer = setTimeout(() => {
      showResult();
    }, isCorrect ? 900 : 1550);
    return;
  }

  if (isCatchingUpUnanswered && unansRemaining > 0) {
    const nextUnansPos = filteredIndices.findIndex(idx => !userAnswers[idx]);
    if (nextUnansPos !== -1) {
      instantTimer = setTimeout(() => {
        currentFilteredPos = nextUnansPos;
        loadQuestion();
      }, isCorrect ? 1000 : 1650);
      return;
    }
  }

  if (instantMode && currentSubject !== 'astronomy') {
    instantTimer = setTimeout(() => {
      if (currentFilteredPos < filteredIndices.length - 1) {
        currentFilteredPos++;
        loadQuestion();
      } else {
        showResult();
      }
    }, isCorrect ? 1300 : 1850);
  }
}

function triggerWrongKnockout(btn, animate = true) {
  if (!btn) return;
  const textBody = btn.querySelector('.ko-text-body');
  if (!textBody) return;

  btn.querySelectorAll('.ko-slash-side').forEach(el => el.remove());
  textBody.querySelectorAll('.ko-slash-mid, .ko-depth-layer').forEach(el => el.remove());
  textBody.classList.remove('ko-knockout', 'ko-settled');

  const optRect = btn.getBoundingClientRect();
  const textRect = textBody.getBoundingClientRect();
  if (optRect.width <= 0 || textRect.width <= 0) return;

  // Haqiqiy 3D matn qalinligi (7 ta chuqurlik qatlami — yiqilayotganda harfning eni/hajmi ko'rinadi)
  const isDark = document.body.classList.contains('dark');
  const lightPalette = ['#475569', '#526074', '#64748b', '#75859b', '#8796ab', '#94a3b8', '#a3b1c4'];
  const darkPalette  = ['#cbd5e1', '#94a3b8', '#7c8da3', '#64748b', '#4f5f75', '#3e4c61', '#334155'];
  const palette = isDark ? darkPalette : lightPalette;
  const ruEl = textBody.querySelector(':scope > .opt-ru');
  const uzEl = textBody.querySelector(':scope > .opt-uz');
  const layerFrag = document.createDocumentFragment();
  for (let z = 1; z <= palette.length; z++) {
    const layer = document.createElement('span');
    layer.className = 'ko-depth-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.setProperty('--ko-z', String(z));
    layer.style.setProperty('--ko-layer-color', palette[z - 1]);
    if (ruEl) layer.appendChild(ruEl.cloneNode(true));
    if (uzEl && uzEl.textContent.trim()) layer.appendChild(uzEl.cloneNode(true));
    layerFrag.appendChild(layer);
  }
  textBody.insertBefore(layerFrag, textBody.firstChild);

  const primaryText = ruEl || textBody;
  const primaryRect = primaryText.getBoundingClientRect();
  const lineY = primaryRect.top + primaryRect.height / 2;

  const leftStart = 0;
  const leftW = Math.max(0, textRect.left - optRect.left);
  const midW = Math.max(1, textRect.width);
  const rightStart = Math.max(0, textRect.right - optRect.left);
  const rightW = Math.max(0, optRect.right - textRect.right);
  const totalW = Math.max(1, leftW + midW + rightW);

  const totalSlashMs = 280;
  const d1 = Math.max(14, Math.round(totalSlashMs * (leftW / totalW)));
  const d2 = Math.max(22, Math.round(totalSlashMs * (midW / totalW)));
  const d3 = Math.max(14, Math.round(totalSlashMs * (rightW / totalW)));
  const koDelay = d1 + d2 + d3;

  const leftLine = document.createElement('span');
  leftLine.className = 'ko-slash-side ko-left';
  leftLine.style.top = (lineY - optRect.top - 0.75) + 'px';
  leftLine.style.left = leftStart + 'px';
  leftLine.style.width = leftW + 'px';

  const midLine = document.createElement('span');
  midLine.className = 'ko-slash-mid';
  midLine.style.top = (lineY - textRect.top - 0.75) + 'px';

  const rightLine = document.createElement('span');
  rightLine.className = 'ko-slash-side ko-right';
  rightLine.style.top = (lineY - optRect.top - 0.75) + 'px';
  rightLine.style.left = rightStart + 'px';
  rightLine.style.width = rightW + 'px';

  if (animate) {
    leftLine.style.setProperty('--ko-dur', d1 + 'ms');
    leftLine.style.setProperty('--ko-delay', '0ms');
    leftLine.style.setProperty('--ko-ko-delay', koDelay + 'ms');
    leftLine.classList.add('ko-severed');

    midLine.style.setProperty('--ko-dur', d2 + 'ms');
    midLine.style.setProperty('--ko-delay', d1 + 'ms');
    midLine.classList.add('ko-draw');

    rightLine.style.setProperty('--ko-dur', d3 + 'ms');
    rightLine.style.setProperty('--ko-delay', (d1 + d2) + 'ms');
    rightLine.style.setProperty('--ko-ko-delay', koDelay + 'ms');
    rightLine.classList.add('ko-severed');

    textBody.style.setProperty('--ko-ko-delay', koDelay + 'ms');
    textBody.classList.add('ko-knockout');
  } else {
    leftLine.classList.add('ko-settled');
    midLine.classList.add('ko-settled');
    rightLine.classList.add('ko-settled');
    textBody.classList.add('ko-settled');
  }

  btn.appendChild(leftLine);
  textBody.appendChild(midLine);
  btn.appendChild(rightLine);
}

function handleSelectOption(selectedBtn, optIdx, q, origIdx) {
  clearInstantTimer();
  const isWorldHist = (currentSubject === 'world_history');
  const writtenInput = document.getElementById('writtenAnswerInput');
  const writtenBtn = document.getElementById('writtenSubmitBtn');
  const writtenBox = document.getElementById('writtenAnswerBox');
  const writtenHint = document.getElementById('writtenBoxHint');

  // 1. IMTIHON REJIMI (Javob darhol ochilmaydi, faqat belgilanadi)
  if (appMode === 'exam') {
    if (isExamReviewMode) return;
    examAnswers[origIdx] = optIdx;
    saveExamSession({ finished: false });
    const allBtns = optCont.querySelectorAll('.option');
    allBtns.forEach((b, i) => {
      b.classList.toggle('exam-selected', i === optIdx);
      b.querySelector('.status-icon').textContent = (i === optIdx) ? '●' : '';
    });
    if (isWorldHist && writtenInput) {
      writtenInput.value = q.options[optIdx].uz || '';
      if (writtenHint) writtenHint.textContent = '✓ Variant tanlangan';
    }
    updateStatsHeader();
    return;
  }

  // 2. KLASSIK MASHQ VA XATOLAR REJIMI
  const isCorrect = q.options[optIdx].isCorrect;
  if (appMode === 'dtm_mistakes' || appMode === 'practice_mistakes') {
    mistakeSessionAnswers[origIdx] = { selectedIdx: optIdx, isCorrect: isCorrect };
  }
  userAnswers[origIdx] = { selectedIdx: optIdx, isCorrect: isCorrect };
  saveState();

  if (appMode === 'dtm_mistakes') {
    if (isCorrect) {
      removeDtmMistake(origIdx);
      const p = lastDtmMistakes.indexOf(origIdx);
      if (p !== -1) lastDtmMistakes.splice(p, 1);
    }
  } else if (appMode === 'practice_mistakes') {
    if (isCorrect) {
      removePracticeMistake(origIdx);
    }
  } else {
    // practice mode (Barcha testlar) - faqat Mashq xatolarini yangilaydi, DTM ga mutlaqo aralashmaydi!
    if (!isCorrect) {
      addPracticeMistake(origIdx);
    } else {
      removePracticeMistake(origIdx);
    }
  }

  const allBtns = optCont.querySelectorAll('.option');
  allBtns.forEach(b => b.disabled = true);

  if (isWorldHist && writtenBox && writtenInput && writtenBtn) {
    writtenInput.value = q.options[optIdx].uz || '';
    writtenInput.disabled = true;
    writtenBtn.disabled = true;
    writtenBox.classList.remove('correct', 'wrong');
    writtenBox.classList.add(isCorrect ? 'correct' : 'wrong');
    if (writtenHint) {
      writtenHint.textContent = isCorrect ? "✅ To'g'ri javob tanlandi" : "❌ Noto'g'ri javob";
    }
  }

  if (isCorrect) {
    selectedBtn.classList.add('correct');
    selectedBtn.querySelector('.status-icon').textContent = '✓';
    showBanner(true, null, q);
    recordCorrectAnswer();
  } else {
    selectedBtn.classList.add('wrong');
    selectedBtn.querySelector('.status-icon').textContent = '✕';
    triggerWrongKnockout(selectedBtn, true);
    const correctIdx = q.options.findIndex(o => o.isCorrect);
    if (correctIdx !== -1 && allBtns[correctIdx]) {
      allBtns[correctIdx].classList.add('correct');
      allBtns[correctIdx].querySelector('.status-icon').textContent = '✓';
    }
    showBanner(false, q.options[correctIdx], q);
  }

  updateStatsHeader();

  const unansRemaining = getUnansweredCount();

  // 1. Foydalanuvchi talabi: qoldirilgan savol yoki oxirgi savol ishlangan zahoti natijani avtomatik chiqarish
  if (unansRemaining === 0) {
    isCatchingUpUnanswered = false;
    instantTimer = setTimeout(() => {
      showResult();
    }, isCorrect ? 900 : 1550);
    return;
  }

  // 2. Agar foydalanuvchi qoldirilgan savollarni ishlashga yo'naltirilgan bo'lsa va yana javobsiz savol bo'lsa, avto yo'naltirish
  if (isCatchingUpUnanswered && unansRemaining > 0) {
    const nextUnansPos = filteredIndices.findIndex(idx => !userAnswers[idx]);
    if (nextUnansPos !== -1) {
      instantTimer = setTimeout(() => {
        currentFilteredPos = nextUnansPos;
        loadQuestion();
      }, isCorrect ? 1000 : 1650);
      return;
    }
  }

  // 3. Rus tili, Psixologiya yoki Jahon tarixida instantMode bo'lsa avtomatik keyingisiga o'tadi
  // (Astronomiyada oddiy holatda foydalanuvchi ilmiy isbotni xotirjam o'qishi uchun to'xtab turadi)
  if (instantMode && currentSubject !== 'astronomy') {
    instantTimer = setTimeout(() => {
      // 30-savol yakunlangach, faqat Rus tili fanida Telegram kanalga a'zo bo'lish oynasi ochiladi
      if (currentSubject === 'russian' && appMode === 'practice' && currentFilteredPos === 29 && !isTelegramGatePassed()) {
        openTelegramGateModal();
        return;
      }
      if (currentFilteredPos < filteredIndices.length - 1) {
        currentFilteredPos++;
        loadQuestion();
      } else {
        showResult();
      }
    }, isCorrect ? 1300 : 1850);
  }
}

function showBanner(isOk, correctOpt, q) {
  if (!feedbackBanner) return;
  feedbackBanner.className = 'feedback-banner';
  feedbackBanner.innerHTML = '';
}

function updateStatsHeader() {
  const practiceRestartInlineBtn = document.getElementById('practiceRestartInlineBtn');
  if (practiceRestartInlineBtn && appMode !== 'practice') {
    practiceRestartInlineBtn.classList.add('hidden');
  }
  if (appMode === 'exam') {
    const answeredCount = Object.keys(examAnswers).length;
    scoreText.textContent = `Belgilandi: ${answeredCount} / ${examIndices.length}`;
    return;
  }
  if (appMode === 'dtm_mistakes') {
    scoreText.textContent = `Qolgan DTM xatolari: ${dtmMistakes.length}`;
    return;
  }
  if (appMode === 'practice_mistakes') {
    scoreText.textContent = `Qolgan mashq xatolari: ${practiceMistakes.length}`;
    return;
  }
  let c = 0, w = 0;
  filteredIndices.forEach(idx => {
    if (userAnswers[idx]) {
      if (userAnswers[idx].isCorrect) c++;
      else w++;
    }
  });
  scoreText.textContent = `To'g'ri: ${c} | Xato: ${w}`;

  // Agar oxirgi savolda bo'lsa, yakunlash tugmasini darhol yangilash (faqat 1 ta Natija tugmasi)
  if (appMode !== 'exam') {
    const isLast = (currentFilteredPos === filteredIndices.length - 1);
    const unans = getUnansweredCount();
    const hasQuestions = filteredIndices.length > 0;
    if (isLast) {
      nextBtn.textContent = (unans === 0 && hasQuestions) ? "Natijani ko'rish 🏁" : "Yakunlash 🏁";
    }
    const backToResultBtn = document.getElementById('backToResultBtn');
    if (backToResultBtn) {
      if (hasQuestions && unans === 0 && !isLast) {
        backToResultBtn.classList.remove('hidden');
      } else {
        backToResultBtn.classList.add('hidden');
      }
    }
    const practiceRestartInlineBtn = document.getElementById('practiceRestartInlineBtn');
    if (practiceRestartInlineBtn) {
      practiceRestartInlineBtn.classList.toggle('hidden', !(appMode === 'practice' && hasQuestions && unans === 0));
    }
  }
}

function getUnansweredCount() {
  let unanswered = 0;
  filteredIndices.forEach(idx => {
    if (!userAnswers[idx]) unanswered++;
  });
  return unanswered;
}

function nextQuestion() {
  clearInstantTimer();

  // Imtihon va Imtihon tahlili rejimi
  if (appMode === 'exam') {
    if (isExamReviewMode) {
      if (currentFilteredPos === filteredIndices.length - 1) {
        openSavedExamResult();
        return;
      }
      currentFilteredPos++;
      loadQuestion();
      return;
    }
    if (currentFilteredPos === filteredIndices.length - 1) {
      finishExamPrompt();
      return;
    }
    currentFilteredPos++;
    loadQuestion();
    return;
  }

  // 1. 30-savoldan keyingi savolga o'tishdan oldin Telegram modal tekshiriladi (faqat Rus tili mashqida)
  if (currentSubject === 'russian' && appMode === 'practice' && currentFilteredPos === 29 && !isTelegramGatePassed()) {
    openTelegramGateModal();
    return;
  }

  // 2. Agar hali oxirgi savolga yetmagan bo'lsa, erkin keyingi savolga o'tadi
  if (currentFilteredPos < filteredIndices.length - 1) {
    currentFilteredPos++;
    loadQuestion();
    return;
  }

  // 3. Oxirgi savolda nechta ishlanganidan qat'i nazar o'yinni yakunlab natijani ko'rsatish mumkin
  showResult();
}

function prevQuestion() {
  clearInstantTimer();
  if (currentFilteredPos > 0) {
    currentFilteredPos--;
    loadQuestion();
  }
}

function jumpToQuestion(val) {
  clearInstantTimer();
  const n = parseInt(val, 10);
  // 30-savoldan yuqoriga sakrashdan oldin a'zolikni tekshirish (faqat Rus tili mashqida)
  if (currentSubject === 'russian' && appMode === 'practice' && n > 30 && !isTelegramGatePassed()) {
    openTelegramGateModal();
    return;
  }
  if (n >= 1 && n <= filteredIndices.length) {
    currentFilteredPos = n - 1;
    loadQuestion();
  }
}

function openBackToResult() {
  if (appMode === 'exam') {
    openSavedExamResult();
  } else {
    showResult();
  }
}

function showResult() {
  clearInstantTimer();
  isCatchingUpUnanswered = false;
  isExamReviewMode = false;

  quizCard.classList.add('hidden');
  resultCard.classList.remove('hidden');

  let c = 0, w = 0;
  const mistakes = [];

  filteredIndices.forEach(idx => {
    const ans = userAnswers[idx];
    const q = getActiveQuizData()[idx];
    if (ans) {
      if (ans.isCorrect) c++;
      else {
        w++;
        const userOptObj = (typeof ans.selectedIdx === 'number' && ans.selectedIdx >= 0 && q.options[ans.selectedIdx])
          ? q.options[ans.selectedIdx]
          : { uz: ans.writtenText || "(Javob yozildi)", ru: ans.writtenText || "(Javob yozildi)" };
        mistakes.push({
          q: q,
          userOpt: userOptObj,
          correctOpt: q.options.find(o => o.isCorrect)
        });
      }
    }
  });

  const total = filteredIndices.length;
  const answeredCount = c + w;
  const pct = answeredCount > 0 ? Math.round((c / answeredCount) * 100) : 0;

  if (currentUser) {
    document.getElementById('resUserName').textContent = currentUser.name;
  } else {
    document.getElementById('resUserName').textContent = "Foydalanuvchi";
  }

  document.getElementById('resultEmoji').textContent = answeredCount === 0 ? '📝' : (pct >= 85 ? '🏆' : pct >= 65 ? '🎉' : '📚');
  document.getElementById('resultScore').textContent = answeredCount > 0 ? `${pct}%` : `0%`;
  const baseLabel =
    pct >= 90 ? "A'lo natija! Zo'r bilim!" :
    pct >= 75 ? "Yaxshi natija! Mashqni davom eting." :
    pct >= 60 ? "Qoniqarli. Xatolar ustida ishlang." : "Ko'proq takrorlash kerak. Qayta urinib ko'ring!";
  document.getElementById('resultLabel').textContent =
    answeredCount === 0
      ? "Hali birorta savolga javob berilmadi."
      : (answeredCount < total ? `${baseLabel} (Ishlandi: ${answeredCount} / ${total})` : baseLabel);

  document.getElementById('resCorrect').textContent = c;
  document.getElementById('resWrong').textContent = w;
  document.getElementById('resTotal').textContent = total;

  const restartQuizBtn = document.getElementById('restartQuizBtn');
  if (restartQuizBtn) restartQuizBtn.classList.remove('hidden');

  const examReviewBtn = document.getElementById('examReviewBtn');
  if (examReviewBtn) examReviewBtn.classList.add('hidden');

  const closeExamResultBtn = document.getElementById('closeExamResultBtn');
  if (closeExamResultBtn) closeExamResultBtn.classList.add('hidden');

  const practiceMistakesBtn = document.getElementById('practiceMistakesBtn');
  if (practiceMistakesBtn) {
    if (practiceMistakes.length > 0) {
      practiceMistakesBtn.classList.remove('hidden');
      practiceMistakesBtn.textContent = `📝 Xatolar ustida ishlash (${practiceMistakes.length} ta)`;
      practiceMistakesBtn.onclick = () => switchMainMode('practice_mistakes');
    } else {
      practiceMistakesBtn.classList.add('hidden');
    }
  }

  const showMistakesBtn = document.getElementById('showMistakesBtn');
  if (showMistakesBtn) {
    showMistakesBtn.textContent = '👁 Xatolar tahlili';
  }
  document.getElementById('mistakesSection').classList.add('hidden');

  // Render mistakes list
  const mistakeList = document.getElementById('mistakeList');
  mistakeList.innerHTML = '';
  document.getElementById('mistakesCount').textContent = `(${mistakes.length} ta)`;

  if (mistakes.length === 0) {
    mistakeList.innerHTML = answeredCount === 0
      ? '<div style="color:var(--muted); font-weight:500;">Hali xato javoblar yo\'q.</div>'
      : '<div style="color:var(--correct-text); font-weight:500;">Barcha ishlangan savollarga to\'g\'ri javob berdingiz! 🌟</div>';
  } else {
    mistakes.forEach((m, idx) => {
      const isUzbekOnly = isUzbekOnlySubject(currentSubject);
      const cleanQ = isUzbekOnly ? ((m.q.uz || m.q.ru || '').replace(/^\d+[\.\)]\s*/, '')) : ((m.q.ru || '').replace(/^\d+[\.\)]\s*/, ''));
      const userText = isUzbekOnly ? (m.userOpt.uz || m.userOpt.ru || '') : `${m.userOpt.ru} ${m.userOpt.uz || ''}`;
      const correctText = isUzbekOnly ? (m.correctOpt.uz || m.correctOpt.ru || '') : `${m.correctOpt.ru} ${m.correctOpt.uz || ''}`;
      const item = document.createElement('div');
      item.className = 'mistake-item';
      item.innerHTML = `
        <div class="mistake-item-q">${idx + 1}. ${cleanQ}</div>
        <div class="mistake-user">Sizning javob: ✕ ${userText}</div>
        <div class="mistake-correct">To'g'ri javob: ✓ ${correctText}</div>
        ${m.q.explanation ? `<div style="font-size:12.5px; color:var(--muted); margin-top:6px; line-height:1.45; border-top:1px dashed var(--border); padding-top:5px;">💡 <b>Ilmiy isboti:</b> ${m.q.explanation}</div>` : ''}
      `;
      mistakeList.appendChild(item);
    });
  }
}

function toggleMistakesView() {
  const section = document.getElementById('mistakesSection');
  section.classList.toggle('hidden');
  const btn = document.getElementById('showMistakesBtn');
  if (btn) {
    btn.textContent = section.classList.contains('hidden') ? '👁 Xatolar tahlili' : '🔼 Xatolarni yashirish';
  }
}

function startMistakesModeFromResults() {
  if (appMode === 'exam') {
    startDtmSessionMistakesMode();
  } else {
    switchMainMode('practice_mistakes');
  }
}

function returnToReviewQuestions() {
  clearInstantTimer();
  isCatchingUpUnanswered = false;
  resultCard.classList.add('hidden');
  quizCard.classList.remove('hidden');
  currentFilteredPos = 0;
  loadQuestion();
}

function restartQuiz() {
  isExamReviewMode = false;
  if (appMode === 'exam') {
    const sess = loadExamSession(currentSubject);
    if (sess && sess.endTimeMs > Date.now()) {
      switchMainMode('exam');
      return;
    }
    clearExamSession(currentSubject);
    switchMainMode('exam');
    return;
  }
  if (appMode === 'dtm_mistakes') {
    startDtmMistakesMode();
    return;
  }
  if (appMode === 'practice_mistakes') {
    startPracticeMistakesMode();
    return;
  }
  if (appMode === 'practice') {
    filteredIndices.forEach(idx => {
      delete userAnswers[idx];
    });
    if (posByCat && activeFilter) {
      posByCat[activeFilter] = 0;
    }
    currentFilteredPos = 0;
    saveState();
  }
  returnToReviewQuestions();
}

function toggleTranslations() {
  showTranslations = !showTranslations;
  appWrapper.classList.toggle('hide-translations', !showTranslations);
  const label = showTranslations ? "👁 Tarjima" : "👁 Ko'rsat";
  if (transBtn) transBtn.textContent = label;
  const mobileTransBtn = document.getElementById('mobileTransBtn');
  if (mobileTransBtn) mobileTransBtn.textContent = label;
  localStorage.setItem('quiz_show_trans_v2', showTranslations);
}

function toggleMode() {
  clearInstantTimer();
  instantMode = !instantMode;
  modeBtn.textContent = instantMode ? '⚡ Darhol' : '✏️ Oddiy';
  modeBtn.classList.toggle('active', instantMode);
  localStorage.setItem('quiz_instant_mode_v2', instantMode);
}

// ===== ASOSIY REJIMLAR VA IMTIHON / XATOLAR MENEJERI =====
function switchMainMode(mode) {
  if (appMode === 'exam' && mode !== 'exam') {
    if (!isExamReviewMode) {
      saveExamSession();
    }
    clearInterval(examTimer);
    clearInterval(examCooldownTimer);
    isExamReviewMode = false;
  }

  appMode = mode;
  if (mode === 'exam' || mode === 'practice') {
    saveActiveRoute(mode);
  } else {
    clearActiveRoute();
  }

  const targetTab = (mode === 'practice') ? document.getElementById('tabPractice') :
                    (mode === 'exam') ? document.getElementById('tabExam') :
                    (mode === 'dtm_mistakes') ? document.getElementById('tabDtmMistakes') :
                    (mode === 'practice_mistakes') ? document.getElementById('tabPracticeMistakes') :
                    (mode === 'astrophoto') ? document.getElementById('tabAstroPhoto') :
                    (mode === 'astronews') ? document.getElementById('tabAstroNews') :
                    (mode === 'astroevents') ? document.getElementById('tabAstroEvents') : null;
  if (targetTab && typeof selectFluidTab === 'function') {
    selectFluidTab(targetTab);
  }

  const examStartCard = document.getElementById('examStartCard');
  const examHeaderBar = document.getElementById('examHeaderBar');
  const catFilter = document.getElementById('catFilter');
  const modeBtn = document.getElementById('modeBtn');
  const progWrap = document.querySelector('.progress-wrap');
  const photoSec = document.getElementById('astroPhotoSection');
  const newsSec = document.getElementById('astroNewsSection');
  const eventsSec = document.getElementById('astroEventsSection');

  resultCard.classList.add('hidden');
  clearInterval(examCooldownTimer);

  // Yangi astronomiya bo'limlari boshqaruvi
  if (photoSec) photoSec.classList.toggle('hidden', mode !== 'astrophoto');
  if (newsSec) newsSec.classList.toggle('hidden', mode !== 'astronews');
  if (eventsSec) eventsSec.classList.toggle('hidden', mode !== 'astroevents');

  const isAstroContentMode = (mode === 'astrophoto' || mode === 'astronews' || mode === 'astroevents');
  if (isAstroContentMode) {
    if (examHeaderBar) examHeaderBar.classList.add('hidden');
    if (examStartCard) examStartCard.classList.add('hidden');
    if (progWrap) progWrap.classList.add('hidden');
    if (quizCard) quizCard.classList.add('hidden');
    if (catFilter) catFilter.style.display = 'none';
    if (modeBtn) modeBtn.style.display = 'none';

    if (mode === 'astrophoto') {
      renderAstroPhotos();
    } else if (mode === 'astronews') {
      renderAstroNews();
      fetchLiveSpaceNews();
    } else if (mode === 'astroevents') {
      renderAstroEvents();
      fetchLiveIssPosition();
    }
    return;
  }

  if (mode === 'practice') {
    isExamReviewMode = false;
    if (examHeaderBar) examHeaderBar.classList.add('hidden');
    if (examStartCard) examStartCard.classList.add('hidden');
    if (progWrap) progWrap.classList.remove('hidden');
    quizCard.classList.remove('hidden');
    if (catFilter) catFilter.style.display = '';
    if (modeBtn) modeBtn.style.display = (currentSubject === 'astronomy') ? 'none' : 'inline-flex';
    loadUserState(currentUser, currentSubject);
    applyFilter(activeFilter || 'all');
    if (filteredIndices.length > 0) {
      currentFilteredPos = Math.min(Math.max(currentFilteredPos, 0), filteredIndices.length - 1);
    } else {
      currentFilteredPos = 0;
    }
    if (catFilter) catFilter.value = activeFilter || 'all';
    if (typeof renderMobileCatDropdown === 'function') renderMobileCatDropdown();
    loadQuestion();
  } else if (mode === 'exam') {
    isExamReviewMode = false;
    const isAstro = (currentSubject === 'astronomy');
    const isPsych = (currentSubject === 'psychology');
    const isWorldHist = (currentSubject === 'world_history');
    const examTitle = document.querySelector('#examStartCard h2');
    const examRule1 = document.querySelector('#examStartCard .exam-rule-item:first-child .rule-sub');
    const cooldownBox = document.getElementById('examCooldownBox');
    const beginBtn = document.getElementById('beginExamBtn');

    if (examTitle) {
      examTitle.textContent = "Imtihon Simulyatori";
    }
    if (examRule1) {
      if (isAstro) {
        examRule1.textContent = `Barcha ${astronomyQuizData.length} ta savollar bazasidan tanlab olinadi`;
      } else if (isPsych) {
        examRule1.textContent = `Barcha ${psychologyQuizData.length} ta savollar bazasidan tanlab olinadi`;
      } else if (isWorldHist) {
        examRule1.textContent = `Barcha ${worldHistoryQuizData.length} ta savollar bazasidan tanlab olinadi`;
      } else {
        examRule1.textContent = `Barcha ${russianQuizData.length} ta savollar bazasidan tanlab olinadi`;
      }
    }

    if (catFilter) catFilter.style.display = 'none';
    if (modeBtn) modeBtn.style.display = 'none';

    const sess = loadExamSession(currentSubject);
    const now = Date.now();

    // 1. Davom etayotgan tugallanmagan imtihon bo'lsa va vaqt hali tugamagan bo'lsa — darhol davom ettirish
    if (sess && !sess.finished && sess.endTimeMs > now) {
      examIndices = sess.examIndices;
      examAnswers = sess.examAnswers || {};
      examStartTimeMs = sess.startTimeMs || (sess.endTimeMs - EXAM_DURATION_SEC * 1000);
      examEndTimeMs = sess.endTimeMs;
      filteredIndices = examIndices;
      currentFilteredPos = Math.min(Math.max(sess.currentPos || 0, 0), examIndices.length - 1);

      if (examStartCard) examStartCard.classList.add('hidden');
      if (examHeaderBar) examHeaderBar.classList.remove('hidden');
      if (progWrap) progWrap.classList.remove('hidden');
      quizCard.classList.remove('hidden');

      startExamTimer();
      loadQuestion();
      return;
    }

    // 2. Sayt yopiq paytida davom etayotgan imtihon vaqti tugagan bo'lsa — avtomatik yakunlash
    if (sess && !sess.finished && sess.endTimeMs <= now) {
      examIndices = sess.examIndices;
      examAnswers = sess.examAnswers || {};
      examStartTimeMs = sess.startTimeMs || (sess.endTimeMs - EXAM_DURATION_SEC * 1000);
      examEndTimeMs = sess.endTimeMs;
      filteredIndices = examIndices;
      finishExam(true);
      return;
    }

    // 3. Vaqt tugamasidan oldin yakunlangan imtihon — vaqt tugaguncha yangi imtihon ochilmaydi
    if (sess && sess.finished && sess.endTimeMs > now) {
      examIndices = sess.examIndices;
      examAnswers = sess.examAnswers || {};
      examStartTimeMs = sess.startTimeMs;
      examEndTimeMs = sess.endTimeMs;

      clearInterval(examTimer);
      if (examHeaderBar) examHeaderBar.classList.add('hidden');
      if (progWrap) progWrap.classList.add('hidden');
      quizCard.classList.add('hidden');
      if (examStartCard) examStartCard.classList.remove('hidden');
      if (beginBtn) beginBtn.classList.add('hidden');
      if (cooldownBox) cooldownBox.classList.remove('hidden');

      startExamCooldownTick(sess.endTimeMs);
      return;
    }

    // 4. Vaqt allaqachon tugagan — yangi imtihon ochiladi
    if (sess && sess.finished && sess.endTimeMs <= now) {
      clearExamSession(currentSubject);
    }

    clearInterval(examTimer);
    if (examHeaderBar) examHeaderBar.classList.add('hidden');
    if (progWrap) progWrap.classList.add('hidden');
    quizCard.classList.add('hidden');
    if (examStartCard) examStartCard.classList.remove('hidden');
    if (cooldownBox) cooldownBox.classList.add('hidden');
    if (beginBtn) beginBtn.classList.remove('hidden');
  } else if (mode === 'dtm_mistakes') {
    isExamReviewMode = false;
    if (examHeaderBar) examHeaderBar.classList.add('hidden');
    if (examStartCard) examStartCard.classList.add('hidden');
    if (catFilter) catFilter.style.display = 'none';
    if (modeBtn) modeBtn.style.display = (currentSubject === 'astronomy') ? 'none' : 'inline-flex';
    startDtmMistakesMode();
  } else if (mode === 'practice_mistakes') {
    isExamReviewMode = false;
    if (examHeaderBar) examHeaderBar.classList.add('hidden');
    if (examStartCard) examStartCard.classList.add('hidden');
    if (catFilter) catFilter.style.display = 'none';
    if (modeBtn) modeBtn.style.display = (currentSubject === 'astronomy') ? 'none' : 'inline-flex';
    startPracticeMistakesMode();
  }
}

function startExamCooldownTick(endTimeMs) {
  clearInterval(examCooldownTimer);
  const digits = document.getElementById('examCooldownDigits');
  const cooldownBox = document.getElementById('examCooldownBox');
  const beginBtn = document.getElementById('beginExamBtn');

  function updateTick() {
    const left = Math.max(0, Math.ceil((endTimeMs - Date.now()) / 1000));
    const m = Math.floor(left / 60);
    const s = left % 60;
    if (digits) digits.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    if (left <= 0) {
      clearInterval(examCooldownTimer);
      clearExamSession(currentSubject);
      if (cooldownBox) cooldownBox.classList.add('hidden');
      if (beginBtn) beginBtn.classList.remove('hidden');
    }
  }
  updateTick();
  examCooldownTimer = setInterval(updateTick, 1000);
}

function beginExamSession() {
  const existing = loadExamSession(currentSubject);
  if (existing && existing.endTimeMs > Date.now()) {
    switchMainMode('exam');
    return;
  }
  const examStartCard = document.getElementById('examStartCard');
  const examHeaderBar = document.getElementById('examHeaderBar');
  const progWrap = document.querySelector('.progress-wrap');

  if (examStartCard) examStartCard.classList.add('hidden');
  if (examHeaderBar) examHeaderBar.classList.remove('hidden');
  if (progWrap) progWrap.classList.remove('hidden');
  quizCard.classList.remove('hidden');

  startNewExam();
}

// ===== IMTIHON LOGIKASI =====
function startNewExam() {
  clearInstantTimer();
  isExamReviewMode = false;
  examAnswers = {};

  // Tasodifiy 50 ta savol tanlash (Fisher-Yates)
  const data = getActiveQuizData();
  const allIndices = data.map((_, i) => i);
  for (let i = allIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allIndices[i], allIndices[j]] = [allIndices[j], allIndices[i]];
  }
  examIndices = allIndices.slice(0, Math.min(50, allIndices.length));
  filteredIndices = examIndices;
  currentFilteredPos = 0;

  examStartTimeMs = Date.now();
  examEndTimeMs = examStartTimeMs + EXAM_DURATION_SEC * 1000;
  saveExamSession({ finished: false, result: null });
  saveActiveRoute('exam');

  startExamTimer();
  loadQuestion();
}

function startExamTimer() {
  clearInterval(examTimer);
  if (!examEndTimeMs) {
    examEndTimeMs = Date.now() + EXAM_DURATION_SEC * 1000;
  }

  function tick() {
    examSecondsLeft = Math.max(0, Math.ceil((examEndTimeMs - Date.now()) / 1000));
    updateExamTimerDisplay();
    if (examSecondsLeft <= 0) {
      clearInterval(examTimer);
      alert("⏱ Vaqt tugadi! Imtihon natijalari hisoblanmoqda...");
      finishExam(true);
    }
  }

  tick();
  examTimer = setInterval(tick, 1000);
}

function updateExamTimerDisplay() {
  const digits = document.getElementById('examTimerDigits');
  const box = document.getElementById('examTimerBox');
  if (!digits) return;
  const m = Math.floor(examSecondsLeft / 60);
  const s = examSecondsLeft % 60;
  digits.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  
  if (box) {
    if (examSecondsLeft <= 300) {
      box.classList.add('timer-warning');
    } else {
      box.classList.remove('timer-warning');
    }
  }
}

function finishExamPrompt() {
  const total = examIndices.length;
  const firstUnansPos = examIndices.findIndex(idx => examAnswers[idx] === undefined || examAnswers[idx] === null);
  let answeredCount = 0;
  examIndices.forEach(idx => {
    if (examAnswers[idx] !== undefined && examAnswers[idx] !== null) answeredCount++;
  });
  const unanswered = total - answeredCount;
  if (unanswered > 0) {
    alert(`Imtihonni yakunlash uchun barcha ${total} ta savolga javob berishingiz shart!\nHali ${unanswered} ta savolga javob berilmadi.`);
    if (firstUnansPos !== -1) {
      currentFilteredPos = firstUnansPos;
      loadQuestion();
    }
    return;
  }
  if (confirm(`Barcha ${total} ta savolga javob berdingiz. Imtihonni yakunlab, natijalarni ko'rmoqchimisiz?`)) {
    finishExam(false);
  }
}

function computeExamEvaluation(indices, answers, recordMistakes = false) {
  let c = 0, w = 0, unanswered = 0;
  const mistakes = [];
  if (recordMistakes) lastDtmMistakes = [];
  const data = getActiveQuizData();

  indices.forEach(idx => {
    const q = data[idx];
    if (!q) return;
    const rawSel = answers[idx];
    if (rawSel !== undefined && rawSel !== null) {
      let isRight = false;
      let userOptObj = null;
      if (typeof rawSel === 'number') {
        userOptObj = q.options[rawSel];
        isRight = !!(userOptObj && userOptObj.isCorrect);
      } else if (typeof rawSel === 'object') {
        if (typeof rawSel.isCorrect === 'boolean') {
          isRight = rawSel.isCorrect;
        } else if (typeof rawSel.selectedIdx === 'number' && q.options[rawSel.selectedIdx]) {
          isRight = !!q.options[rawSel.selectedIdx].isCorrect;
        }
        userOptObj = (typeof rawSel.selectedIdx === 'number' && rawSel.selectedIdx >= 0 && q.options[rawSel.selectedIdx])
          ? q.options[rawSel.selectedIdx]
          : { uz: rawSel.writtenText || "(Javob yozildi)", ru: rawSel.writtenText || "(Javob yozildi)" };
      }

      if (isRight) {
        c++;
        if (recordMistakes) {
          removeDtmMistake(idx);
          recordCorrectAnswer();
        }
      } else {
        w++;
        if (recordMistakes) {
          addDtmMistake(idx);
          lastDtmMistakes.push(idx);
        }
        mistakes.push({
          q: q,
          userOpt: userOptObj || { ru: "(Xato javob)", uz: "(Xato javob)" },
          correctOpt: q.options.find(o => o.isCorrect)
        });
      }
    } else {
      unanswered++;
      mistakes.push({
        q: q,
        userOpt: { ru: "(Belgilanmadi)", uz: "" },
        correctOpt: q.options.find(o => o.isCorrect)
      });
    }
  });

  return { c, w, total: indices.length, mistakes, unanswered };
}

function finishExam(isAutoExpired = false) {
  clearInterval(examTimer);
  isExamReviewMode = false;

  const actualEnd = isAutoExpired ? examEndTimeMs : Math.min(Date.now(), examEndTimeMs || Date.now());
  const timeSpentSec = Math.min(EXAM_DURATION_SEC, Math.max(1, Math.round((actualEnd - (examStartTimeMs || actualEnd)) / 1000)));
  const m = Math.floor(timeSpentSec / 60);
  const s = timeSpentSec % 60;
  const timeSpentText = `${m} daqiqa ${s} soniya`;

  const evalRes = computeExamEvaluation(examIndices, examAnswers, true);
  saveExamSession({
    finished: true,
    result: { timeSpentText }
  });

  showExamResults(evalRes.c, evalRes.w, evalRes.total, timeSpentText, evalRes.mistakes, evalRes.unanswered);
}

function openSavedExamResult() {
  const sess = loadExamSession(currentSubject);
  if (!sess) return;
  examIndices = sess.examIndices;
  examAnswers = sess.examAnswers || {};
  examStartTimeMs = sess.startTimeMs;
  examEndTimeMs = sess.endTimeMs;
  isExamReviewMode = false;
  const evalRes = computeExamEvaluation(examIndices, examAnswers, false);
  const timeSpentText = (sess.result && sess.result.timeSpentText) ? sess.result.timeSpentText : '—';
  const examStartCard = document.getElementById('examStartCard');
  const examHeaderBar = document.getElementById('examHeaderBar');
  const progWrap = document.querySelector('.progress-wrap');
  if (examStartCard) examStartCard.classList.add('hidden');
  if (examHeaderBar) examHeaderBar.classList.add('hidden');
  if (progWrap) progWrap.classList.add('hidden');
  showExamResults(evalRes.c, evalRes.w, evalRes.total, timeSpentText, evalRes.mistakes, evalRes.unanswered);
}

function closeExamResultPanel() {
  isExamReviewMode = false;
  resultCard.classList.add('hidden');
  if (appMode === 'exam') {
    switchMainMode('exam');
  } else {
    quizCard.classList.remove('hidden');
  }
}

function startExamReviewMode() {
  const sess = loadExamSession(currentSubject);
  if (sess && Array.isArray(sess.examIndices) && sess.examIndices.length > 0) {
    examIndices = sess.examIndices;
    examAnswers = sess.examAnswers || {};
    examStartTimeMs = sess.startTimeMs;
    examEndTimeMs = sess.endTimeMs;
  }
  if (!examIndices || examIndices.length === 0) return;

  isExamReviewMode = true;
  appMode = 'exam';
  filteredIndices = [...examIndices];
  currentFilteredPos = 0;

  const examStartCard = document.getElementById('examStartCard');
  const examHeaderBar = document.getElementById('examHeaderBar');
  const progWrap = document.querySelector('.progress-wrap');
  if (examStartCard) examStartCard.classList.add('hidden');
  if (examHeaderBar) examHeaderBar.classList.add('hidden');
  if (progWrap) progWrap.classList.remove('hidden');
  resultCard.classList.add('hidden');
  quizCard.classList.remove('hidden');

  loadQuestion();
}

function showExamResults(c, w, total, timeSpentText, mistakes, unanswered) {
  clearInstantTimer();
  isExamReviewMode = false;
  const examHeaderBar = document.getElementById('examHeaderBar');
  const progWrap = document.querySelector('.progress-wrap');
  if (examHeaderBar) examHeaderBar.classList.add('hidden');
  if (progWrap) progWrap.classList.add('hidden');

  quizCard.classList.add('hidden');
  resultCard.classList.remove('hidden');

  const pct = total > 0 ? Math.round((c / total) * 100) : 0;

  if (currentUser) {
    document.getElementById('resUserName').textContent = `${currentUser.name} (Imtihon)`;
  } else {
    document.getElementById('resUserName').textContent = "Foydalanuvchi (Imtihon)";
  }

  document.getElementById('resultEmoji').textContent = pct >= 85 ? '🏆' : pct >= 65 ? '🎉' : '📚';
  document.getElementById('resultScore').textContent = `${c} / ${total} (${pct}%)`;
  document.getElementById('resultLabel').innerHTML = `
    <div style="font-size:13px; color:var(--muted); margin-top:5px;">⏱ Sarflangan vaqt: ${timeSpentText} ${unanswered > 0 ? `| Belgilanmagan: ${unanswered} ta` : ''}</div>
  `;

  document.getElementById('resCorrect').textContent = c;
  document.getElementById('resWrong').textContent = w;
  document.getElementById('resTotal').textContent = total;

  const isCooldownActive = examEndTimeMs > Date.now();
  const restartQuizBtn = document.getElementById('restartQuizBtn');
  if (restartQuizBtn) {
    restartQuizBtn.classList.toggle('hidden', isCooldownActive);
  }

  const examReviewBtn = document.getElementById('examReviewBtn');
  if (examReviewBtn) {
    examReviewBtn.classList.remove('hidden');
  }

  const closeExamResultBtn = document.getElementById('closeExamResultBtn');
  if (closeExamResultBtn) {
    closeExamResultBtn.classList.remove('hidden');
  }

  // Imtihon xatolarini alohida ishlash tugmasi
  const practiceMistakesBtn = document.getElementById('practiceMistakesBtn');
  if (practiceMistakesBtn) {
    const mistCount = lastDtmMistakes.length > 0 ? lastDtmMistakes.length : dtmMistakes.length;
    if (mistCount > 0) {
      practiceMistakesBtn.classList.remove('hidden');
      practiceMistakesBtn.textContent = `📝 Xatolar ustida ishlash (${mistCount} ta)`;
      practiceMistakesBtn.onclick = (lastDtmMistakes.length > 0) ? startDtmSessionMistakesMode : () => switchMainMode('dtm_mistakes');
    } else {
      practiceMistakesBtn.classList.add('hidden');
    }
  }

  const showMistakesBtn = document.getElementById('showMistakesBtn');
  if (showMistakesBtn) {
    showMistakesBtn.textContent = '👁 Xatolar tahlili';
  }
  document.getElementById('mistakesSection').classList.add('hidden');

  // Render mistakes list
  const mistakeList = document.getElementById('mistakeList');
  mistakeList.innerHTML = '';
  document.getElementById('mistakesCount').textContent = `(${mistakes.length} ta)`;

  if (mistakes.length === 0) {
    mistakeList.innerHTML = `<div style="color:var(--correct-text); font-weight:500;">Barcha ${total} ta savolga a'lo darajada to'g'ri javob berdingiz! 🌟</div>`;
  } else {
    mistakes.forEach((m, idx) => {
      const cleanQ = (m.q.uz || m.q.ru || '').replace(/^\d+[\.\)]\s*/, '');
      const item = document.createElement('div');
      item.className = 'mistake-item';
      item.innerHTML = `
        <div class="mistake-item-q">${idx + 1}. ${cleanQ}</div>
        <div class="mistake-user">Sizning javob: ✕ ${m.userOpt.uz || m.userOpt.ru || ''}</div>
        <div class="mistake-correct">To'g'ri javob: ✓ ${m.correctOpt.uz || m.correctOpt.ru || ''}</div>
        ${m.q.explanation ? `<div style="font-size:12.5px; color:var(--muted); margin-top:6px; line-height:1.45; border-top:1px dashed var(--border); padding-top:5px;">💡 <b>Ilmiy isboti:</b> ${m.q.explanation}</div>` : ''}
      `;
      mistakeList.appendChild(item);
    });
  }
}

window.addEventListener('beforeunload', () => {
  if (appMode === 'exam' && !isExamReviewMode && examEndTimeMs > Date.now()) {
    saveExamSession();
  } else if (appMode === 'practice') {
    saveState();
  }
});

// ===== XATOLAR USTIDA ISHLASH MENEJERI (DTM VA MASHQ BUTUNLAY ALOHIDA) =====
function getDtmMistakesKey(user) {
  const subj = currentSubject || 'russian';
  if (!user || !user.name) return 'quiz_dtm_mistakes_' + subj + '_guest';
  const safeId = encodeURIComponent((user.email || user.name).trim().toLowerCase());
  return 'quiz_dtm_mistakes_' + subj + '_' + safeId;
}

function getPracticeMistakesKey(user) {
  const subj = currentSubject || 'russian';
  if (!user || !user.name) return 'quiz_practice_mistakes_' + subj + '_guest';
  const safeId = encodeURIComponent((user.email || user.name).trim().toLowerCase());
  return 'quiz_practice_mistakes_' + subj + '_' + safeId;
}

function saveDtmMistakes() {
  try {
    const key = getDtmMistakesKey(currentUser);
    localStorage.setItem(key, JSON.stringify(dtmMistakes));
  } catch (e) {}
}

function savePracticeMistakes() {
  try {
    const key = getPracticeMistakesKey(currentUser);
    localStorage.setItem(key, JSON.stringify(practiceMistakes));
  } catch (e) {}
}

function loadAllMistakes() {
  const data = getActiveQuizData();
  // 1. DTM imtihoni xatolari
  try {
    const dtmKey = getDtmMistakesKey(currentUser);
    const dtmData = localStorage.getItem(dtmKey);
    dtmMistakes = dtmData ? JSON.parse(dtmData) : [];
    dtmMistakes = [...new Set(dtmMistakes)].filter(i => typeof i === 'number' && i >= 0 && i < data.length);
    saveDtmMistakes();
  } catch (e) {
    dtmMistakes = [];
  }

  // 2. Mashq xatolari (eski quiz_mistakes kalitidan ham ehtiyotkorlik bilan o'qish)
  try {
    const practiceKey = getPracticeMistakesKey(currentUser);
    let practiceData = localStorage.getItem(practiceKey);
    if (!practiceData && currentUser) {
      const oldKey = 'quiz_mistakes_' + encodeURIComponent((currentUser.email || currentUser.name).trim().toLowerCase());
      practiceData = localStorage.getItem(oldKey);
    }
    practiceMistakes = practiceData ? JSON.parse(practiceData) : [];
    practiceMistakes = [...new Set(practiceMistakes)].filter(i => {
      if (typeof i !== 'number' || i < 0 || i >= data.length) return false;
      if (userAnswers[i] && userAnswers[i].isCorrect) return false;
      return true;
    });
    savePracticeMistakes();
  } catch (e) {
    practiceMistakes = [];
  }

  updateMistakesBadges();
}

function addDtmMistake(idx) {
  if (!dtmMistakes.includes(idx)) {
    dtmMistakes.push(idx);
    saveDtmMistakes();
    updateMistakesBadges();
  }
}

function removeDtmMistake(idx) {
  const pos = dtmMistakes.indexOf(idx);
  if (pos !== -1) {
    dtmMistakes.splice(pos, 1);
    saveDtmMistakes();
    updateMistakesBadges();
  }
}

function addPracticeMistake(idx) {
  if (!practiceMistakes.includes(idx)) {
    practiceMistakes.push(idx);
    savePracticeMistakes();
    updateMistakesBadges();
  }
}

function removePracticeMistake(idx) {
  const pos = practiceMistakes.indexOf(idx);
  if (pos !== -1) {
    practiceMistakes.splice(pos, 1);
    savePracticeMistakes();
    updateMistakesBadges();
  }
}

function updateMistakesBadges() {
  const dtmBadge = document.getElementById('dtmMistakesBadge');
  if (dtmBadge) dtmBadge.textContent = dtmMistakes.length;
  const practiceBadge = document.getElementById('practiceMistakesBadge');
  if (practiceBadge) practiceBadge.textContent = practiceMistakes.length;
}

function startDtmMistakesMode() {
  clearInstantTimer();
  loadAllMistakes();
  if (dtmMistakes.length === 0) {
    alert("Sizda imtihonda qilingan xatolar yo'q 🎉\nImtihon topshirib, bilimingizni sinab ko'ring!");
    switchMainMode('exam');
    return;
  }
  appMode = 'dtm_mistakes';
  mistakeSessionAnswers = {};
  filteredIndices = [...dtmMistakes];
  currentFilteredPos = 0;

  const examHeaderBar = document.getElementById('examHeaderBar');
  const catFilter = document.getElementById('catFilter');
  const modeBtn = document.getElementById('modeBtn');
  const progWrap = document.querySelector('.progress-wrap');

  if (examHeaderBar) examHeaderBar.classList.add('hidden');
  if (catFilter) catFilter.style.display = 'none';
  if (modeBtn) modeBtn.style.display = (currentSubject === 'astronomy') ? 'none' : 'inline-flex';
  if (progWrap) progWrap.classList.remove('hidden');

  quizCard.classList.remove('hidden');
  resultCard.classList.add('hidden');
  loadQuestion();
}

function startDtmSessionMistakesMode() {
  clearInstantTimer();
  if (lastDtmMistakes.length === 0) {
    alert("Ushbu imtihonda hech qanday xato qilmadingiz! 🌟");
    return;
  }
  appMode = 'dtm_mistakes';
  mistakeSessionAnswers = {};
  filteredIndices = [...lastDtmMistakes];
  currentFilteredPos = 0;

  const examHeaderBar = document.getElementById('examHeaderBar');
  const catFilter = document.getElementById('catFilter');
  const modeBtn = document.getElementById('modeBtn');
  const progWrap = document.querySelector('.progress-wrap');

  if (examHeaderBar) examHeaderBar.classList.add('hidden');
  if (catFilter) catFilter.style.display = 'none';
  if (modeBtn) modeBtn.style.display = (currentSubject === 'astronomy') ? 'none' : 'inline-flex';
  if (progWrap) progWrap.classList.remove('hidden');

  quizCard.classList.remove('hidden');
  resultCard.classList.add('hidden');
  loadQuestion();
}

function startPracticeMistakesMode() {
  clearInstantTimer();
  loadAllMistakes();
  if (practiceMistakes.length === 0) {
    alert("Tabriklaymiz! «Barcha testlar» bo'limida sizda xatolar yo'q 🎉\nTestlarni ishlab bilimingizni mustahkamlang!");
    switchMainMode('practice');
    return;
  }
  appMode = 'practice_mistakes';
  mistakeSessionAnswers = {};
  filteredIndices = [...practiceMistakes];
  currentFilteredPos = 0;

  const examHeaderBar = document.getElementById('examHeaderBar');
  const catFilter = document.getElementById('catFilter');
  const modeBtn = document.getElementById('modeBtn');
  const progWrap = document.querySelector('.progress-wrap');

  if (examHeaderBar) examHeaderBar.classList.add('hidden');
  if (catFilter) catFilter.style.display = 'none';
  if (modeBtn) modeBtn.style.display = (currentSubject === 'astronomy') ? 'none' : 'inline-flex';
  if (progWrap) progWrap.classList.remove('hidden');

  quizCard.classList.remove('hidden');
  resultCard.classList.add('hidden');
  loadQuestion();
}

// Keyboard controls
document.addEventListener('keydown', e => {
  // Agar profil modali, media modali yoki login gate ochiq bo'lsa klaviatura buyruqlari ishlamasin
  const mediaModal = document.getElementById('mediaFolderModal');
  if (!authGate.classList.contains('hidden') || !profileModal.classList.contains('hidden') || (mediaModal && !mediaModal.classList.contains('hidden'))) return;
  if (document.activeElement === jumpInput) {
    if (e.key === 'Enter') jumpToQuestion(jumpInput.value);
    return;
  }
  if (document.activeElement && document.activeElement.id === 'writtenAnswerInput') {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const orig = filteredIndices[currentFilteredPos];
      if (appMode !== 'exam' && userAnswers[orig]) {
        nextQuestion();
      } else {
        handleWrittenAnswerSubmit();
      }
    }
    return;
  }

  const origIdx = filteredIndices[currentFilteredPos];
  const isAlreadyAnswered = (appMode === 'dtm_mistakes' || appMode === 'practice_mistakes')
    ? !!mistakeSessionAnswers[origIdx]
    : !!userAnswers[origIdx];

  if (isAlreadyAnswered) {
    if (e.key === 'ArrowRight' || e.key === 'Enter') nextQuestion();
    if (e.key === 'ArrowLeft') prevQuestion();
    return;
  }

  const map = { a: 0, b: 1, c: 2, d: 3, A: 0, B: 1, C: 2, D: 3 };
  if (map[e.key] !== undefined) {
    const btns = optCont.querySelectorAll('.option');
    if (btns[map[e.key]]) btns[map[e.key]].click();
  }
  if (e.key === 'ArrowRight') nextQuestion();
  if (e.key === 'ArrowLeft') prevQuestion();
});

// Storage
function getUserAnswersKey(user, subj = currentSubject) {
  const safeId = getSafeUserStorageId(user);
  const s = subj || 'russian';
  if (s === 'russian') {
    return 'quiz_answers_' + safeId;
  }
  return 'quiz_answers_' + s + '_' + safeId;
}

function getUserPosKey(user, subj = currentSubject) {
  const safeId = getSafeUserStorageId(user);
  const s = subj || 'russian';
  if (s === 'russian') {
    return 'quiz_pos_' + safeId;
  }
  return 'quiz_pos_' + s + '_' + safeId;
}

function getUserCatKey(user, subj = currentSubject) {
  const safeId = getSafeUserStorageId(user);
  const s = subj || 'russian';
  if (s === 'russian') {
    return 'quiz_cat_' + safeId;
  }
  return 'quiz_cat_' + s + '_' + safeId;
}

function getUserCatPosMapKey(user, subj = currentSubject) {
  const safeId = getSafeUserStorageId(user);
  const s = subj || 'russian';
  return 'quiz_cat_pos_' + s + '_' + safeId;
}

function saveState() {
  try {
    const subj = currentSubject || 'russian';
    const ansKey = getUserAnswersKey(currentUser, subj);
    if (ansKey) {
      localStorage.setItem(ansKey, JSON.stringify(userAnswers || {}));
    }
    if (appMode === 'practice') {
      const cat = activeFilter || 'all';
      if (!posByCat || typeof posByCat !== 'object') posByCat = {};
      posByCat[cat] = currentFilteredPos;

      const posKey = getUserPosKey(currentUser, subj);
      const catKey = getUserCatKey(currentUser, subj);
      const mapKey = getUserCatPosMapKey(currentUser, subj);
      if (posKey) localStorage.setItem(posKey, currentFilteredPos.toString());
      if (catKey) localStorage.setItem(catKey, cat);
      if (mapKey) localStorage.setItem(mapKey, JSON.stringify(posByCat));
      localStorage.setItem('quiz_last_pos_v2', currentFilteredPos.toString());
      localStorage.setItem('quiz_last_subject', subj);
    }
  } catch (err) {}
}

function loadUserState(user, subj = currentSubject) {
  const s = subj || currentSubject || 'russian';
  const data = getSubjectQuizData(s);
  userAnswers = {};
  currentFilteredPos = 0;
  activeFilter = 'all';
  posByCat = {};
  try {
    const ansKey = getUserAnswersKey(user, s);
    const posKey = getUserPosKey(user, s);
    const catKey = getUserCatKey(user, s);
    const mapKey = getUserCatPosMapKey(user, s);

    if (ansKey) {
      const savedAns = localStorage.getItem(ansKey);
      if (savedAns) {
        const parsed = JSON.parse(savedAns);
        if (parsed && typeof parsed === 'object') {
          Object.keys(parsed).forEach(k => {
            const idx = parseInt(k, 10);
            if (!isNaN(idx) && idx >= 0 && idx < data.length && parsed[k]) {
              userAnswers[idx] = parsed[k];
            }
          });
        }
      }
    }
    if (catKey) {
      const savedCat = localStorage.getItem(catKey);
      if (savedCat && savedCat !== 'all' && data.some(q => questionMatchesFilter(q, savedCat))) {
        activeFilter = savedCat;
      } else {
        activeFilter = 'all';
      }
    }
    if (mapKey) {
      const rawMap = localStorage.getItem(mapKey);
      if (rawMap) {
        const parsedMap = JSON.parse(rawMap);
        if (parsedMap && typeof parsedMap === 'object') posByCat = parsedMap;
      }
    }
    if (typeof posByCat[activeFilter] === 'number' && !isNaN(posByCat[activeFilter]) && posByCat[activeFilter] >= 0) {
      currentFilteredPos = posByCat[activeFilter];
    } else if (posKey) {
      const savedPos = localStorage.getItem(posKey);
      if (savedPos !== null) {
        const parsed = parseInt(savedPos, 10);
        if (!isNaN(parsed) && parsed >= 0) {
          currentFilteredPos = parsed;
        }
      }
    }
  } catch (err) {
    userAnswers = {};
    currentFilteredPos = 0;
    activeFilter = 'all';
    posByCat = {};
  }
  loadAllMistakes();
}

function loadGlobalPreferences() {
  try {
    const savedTrans = localStorage.getItem('quiz_show_trans_v2');
    if (savedTrans !== null) {
      showTranslations = (savedTrans === 'true');
      appWrapper.classList.toggle('hide-translations', !showTranslations);
      const label = showTranslations ? "👁 Tarjima" : "👁 Ko'rsat";
      if (transBtn) transBtn.textContent = label;
      const mobileTransBtn = document.getElementById('mobileTransBtn');
      if (mobileTransBtn) mobileTransBtn.textContent = label;
    }

    const savedMode = localStorage.getItem('quiz_instant_mode_v2');
    if (savedMode !== null) {
      instantMode = (savedMode === 'true');
      modeBtn.textContent = instantMode ? '⚡ Darhol' : '✏️ Oddiy';
      modeBtn.classList.toggle('active', instantMode);
    }
  } catch (err) {}
}

// ==========================================================================
// 🌊 1. YENGIL SUV TOMCHISI (APPLE SWIFT FLUID PHYSICS FOR HORIZONTAL TABS)
// Rus tili va Astronomiya bo'limlari gorizontal nav tablari uchun
// ==========================================================================
const raindropPhysics = {
  leadingStiffness: 290,
  leadingDamping: 24,
  trailingStiffness: 175,
  trailingDamping: 19,
  stretchMax: 0.16,
  lensMagnify: 0.16
};

class FluidSpring {
  constructor(val, stiffness = 290, damping = 24) {
    this.current = val;
    this.target = val;
    this.velocity = 0;
    this.stiffness = stiffness;
    this.damping = damping;
  }

  set(target, stiffness = this.stiffness, damping = this.damping) {
    this.target = target;
    this.stiffness = stiffness;
    this.damping = damping;
  }

  update(dt) {
    const safeDt = Math.min(dt, 0.032);
    const force = -this.stiffness * (this.current - this.target);
    const damp = -this.damping * this.velocity;
    
    this.velocity += (force + damp) * safeDt;
    this.current += this.velocity * safeDt;

    if (Math.abs(this.velocity) < 0.0008 && Math.abs(this.current - this.target) < 0.0008) {
      this.current = this.target;
      this.velocity = 0;
      return false;
    }
    return true;
  }
}

const fluidNavState = {
  leftEdge: new FluidSpring(0, 290, 24),
  rightEdge: new FluidSpring(0, 290, 24),
  sheenX: new FluidSpring(0, 280, 24),
  sheenY: new FluidSpring(0, 280, 24),
  rafId: null,
  lastTime: performance.now(),
  isHovering: false,
  currentTargetWidth: 100
};

function fluidNavLoop(now) {
  const dt = (now - fluidNavState.lastTime) / 1000;
  fluidNavState.lastTime = now;

  const moveL = fluidNavState.leftEdge.update(dt);
  const moveR = fluidNavState.rightEdge.update(dt);
  const moveSX = fluidNavState.sheenX.update(dt);
  const moveSY = fluidNavState.sheenY.update(dt);

  const nav = document.getElementById('modesNav');
  const pill = document.getElementById('fluidPill');
  if (!nav || !pill) return;

  const l = fluidNavState.leftEdge.current;
  const r = fluidNavState.rightEdge.current;
  const width = Math.max(r - l, 15);
  const dropletCenter = l + width / 2;

  // Hajm saqlanishi (Squash & Stretch)
  const stretchRatio = width / (fluidNavState.currentTargetWidth || 80);
  const scaleY = Math.max(1 - raindropPhysics.stretchMax, Math.min(1.15, 1 / Math.sqrt(stretchRatio)));

  pill.style.transform = `translate3d(${l.toFixed(2)}px, 0, 0) scaleY(${scaleY.toFixed(3)})`;
  pill.style.width = `${width.toFixed(2)}px`;

  nav.style.setProperty('--sheen-x', `${fluidNavState.sheenX.current.toFixed(1)}px`);
  nav.style.setProperty('--sheen-y', `${fluidNavState.sheenY.current.toFixed(1)}px`);

  // Matnning linza ostida bo'rtib chiqishi (Lens Magnification)
  const tabs = nav.querySelectorAll('.mode-tab');
  tabs.forEach(tab => {
    const textSpan = tab.querySelector('.tab-text');
    if (!textSpan) return;
    const tabCenter = tab.offsetLeft + tab.offsetWidth / 2;
    const dist = Math.abs(dropletCenter - tabCenter);
    const influenceRadius = tab.offsetWidth * 0.85;

    if (dist < influenceRadius) {
      const factor = 1 - dist / influenceRadius;
      const smooth = factor * factor * (3 - 2 * factor);
      const textScale = 1 + smooth * raindropPhysics.lensMagnify;
      const textTranslateY = -smooth * 1.5;
      
      textSpan.style.transform = `translate3d(0, ${textTranslateY.toFixed(2)}px, 0) scale(${textScale.toFixed(3)})`;
      textSpan.style.opacity = (0.7 + smooth * 0.3).toFixed(2);
    } else {
      textSpan.style.transform = 'translate3d(0, 0, 0) scale(1)';
      textSpan.style.opacity = (tab.classList.contains('active') || tab.classList.contains('is-active')) ? '1' : '0.65';
    }
  });

  if (moveL || moveR || moveSX || moveSY || fluidNavState.isHovering) {
    fluidNavState.rafId = requestAnimationFrame(fluidNavLoop);
  } else {
    fluidNavState.rafId = null;
  }
}

function wakeFluidNav() {
  if (!fluidNavState.rafId) {
    fluidNavState.lastTime = performance.now();
    fluidNavState.rafId = requestAnimationFrame(fluidNavLoop);
  }
}

function selectFluidTab(targetTab, immediate = false) {
  if (!targetTab) return;
  const nav = document.getElementById('modesNav');
  const pill = document.getElementById('fluidPill');
  if (!nav || !pill) return;

  const tabs = nav.querySelectorAll('.mode-tab');
  tabs.forEach(t => {
    t.classList.remove('active', 'is-active');
  });
  targetTab.classList.add('active', 'is-active');

  const navRect = nav.getBoundingClientRect();
  const tabRect = targetTab.getBoundingClientRect();

  const targetL = tabRect.left - navRect.left + nav.scrollLeft;
  const targetR = targetL + tabRect.width;
  fluidNavState.currentTargetWidth = tabRect.width;

  const currentCenter = (fluidNavState.leftEdge.current + fluidNavState.rightEdge.current) / 2;
  const targetCenter = (targetL + targetR) / 2;

  if (immediate) {
    fluidNavState.leftEdge.current = targetL;
    fluidNavState.leftEdge.target = targetL;
    fluidNavState.rightEdge.current = targetR;
    fluidNavState.rightEdge.target = targetR;

    pill.style.transform = `translate3d(${targetL.toFixed(2)}px, 0, 0) scaleY(1)`;
    pill.style.width = `${tabRect.width.toFixed(2)}px`;
    pill.style.opacity = '1';
    return;
  }

  // 1. Suv tomchisi (Apple Swift) dinamikasi: oldingi qirra tez yetadi, orqa qirra cho'zilib ergashadi
  if (targetCenter > currentCenter) {
    fluidNavState.rightEdge.set(targetR, raindropPhysics.leadingStiffness, raindropPhysics.leadingDamping);
    fluidNavState.leftEdge.set(targetL, raindropPhysics.trailingStiffness, raindropPhysics.trailingDamping);
  } else {
    fluidNavState.leftEdge.set(targetL, raindropPhysics.leadingStiffness, raindropPhysics.leadingDamping);
    fluidNavState.rightEdge.set(targetR, raindropPhysics.trailingStiffness, raindropPhysics.trailingDamping);
  }

  pill.style.opacity = '1';
  wakeFluidNav();
  try {
    targetTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  } catch (e) {}
}

function initFluidNavPosition() {
  const nav = document.getElementById('modesNav');
  if (!nav || nav.classList.contains('hidden') || nav.offsetParent === null) return;
  const activeTab = nav.querySelector('.mode-tab.active') || nav.querySelector('.mode-tab.is-active') || nav.querySelector('.mode-tab');
  if (activeTab) {
    selectFluidTab(activeTab, true);
  }
}

function initFluidNavEvents(rebind = false) {
  const nav = document.getElementById('modesNav');
  if (!nav) return;
  if (!rebind && nav._fluidEventsInitialized) return;
  nav._fluidEventsInitialized = true;

  const sheen = document.getElementById('navSheen');

  nav.onpointerenter = (e) => {
    const rect = nav.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    fluidNavState.sheenX.current = x;
    fluidNavState.sheenX.target = x;
    fluidNavState.sheenX.velocity = 0;
    fluidNavState.sheenY.current = y;
    fluidNavState.sheenY.target = y;
    fluidNavState.sheenY.velocity = 0;
    nav.style.setProperty('--sheen-x', `${x.toFixed(1)}px`);
    nav.style.setProperty('--sheen-y', `${y.toFixed(1)}px`);
    if (sheen) sheen.style.opacity = '1';
    fluidNavState.isHovering = true;
    wakeFluidNav();
  };

  nav.onpointermove = (e) => {
    const rect = nav.getBoundingClientRect();
    fluidNavState.sheenX.set(e.clientX - rect.left);
    fluidNavState.sheenY.set(e.clientY - rect.top);
    if (sheen) sheen.style.opacity = '1';
    fluidNavState.isHovering = true;
    wakeFluidNav();
  };

  nav.onpointerleave = () => {
    if (sheen) sheen.style.opacity = '0';
    fluidNavState.isHovering = false;
  };

  if (!nav._fluidScrollInitialized) {
    nav._fluidScrollInitialized = true;
    nav.addEventListener('scroll', () => {
      wakeFluidNav();
    }, { passive: true });
  }

  if (!window._fluidResizeInitialized) {
    window._fluidResizeInitialized = true;
    window.addEventListener('resize', () => {
      initFluidNavPosition();
    }, { passive: true });
  }
}

// ==========================================================================
// 🌐 KOSMIK TARJIMA VA TIL MOTORI (GTX WEB TRANSLATE & GEMINI BATCH ENGINE)
// Har qanday inglizcha kosmik sarlavha, yangilik va ilmiy izohlarni real vaqtda,
// tekinga, cheklovsiz (no limit) va kristaldek toza o'zbek tiliga o'giradi.
// ==========================================================================

const astroTranslationCache = new Map();

// Session storage dan avvalgi keshni yuklash (agar mavjud bo'lsa)
try {
  const savedCache = sessionStorage.getItem('astro_trans_cache_v1');
  if (savedCache) {
    const parsed = JSON.parse(savedCache);
    Object.keys(parsed).forEach(k => astroTranslationCache.set(k, parsed[k]));
  }
} catch (e) {}

function saveAstroTranslationCache() {
  try {
    if (astroTranslationCache.size > 0 && astroTranslationCache.size < 500) {
      const obj = {};
      astroTranslationCache.forEach((v, k) => { obj[k] = v; });
      sessionStorage.setItem('astro_trans_cache_v1', JSON.stringify(obj));
    }
  } catch (e) {}
}

// Astronomiya va koinotga oid maxsus ilmiy terminlar kengaytirilgan lug'ati
const ASTRONOMY_GLOSSARY = [
  { en: /\bStar-Forming Region\b/gi, uz: "Yulduzlar paydo bo'lish hududi" },
  { en: /\bGalaxy Cluster\b/gi, uz: "Galaktikalar to'dasi" },
  { en: /\bSupernova Remnant\b/gi, uz: "O'ta yangi yulduz qoldig'i" },
  { en: /\bPillars of Creation\b/gi, uz: "Yaratilish ustunlari" },
  { en: /\bDeep Field\b/gi, uz: "Chuqur Koinot Maydoni" },
  { en: /\bDeep Space\b/gi, uz: "Chuqur Koinot" },
  { en: /\bBlack Hole\b/gi, uz: "Qora tuynuk" },
  { en: /\bNeutron Star\b/gi, uz: "Neytron yulduz" },
  { en: /\bExoplanet\b/gi, uz: "Ekzosayyora" },
  { en: /\bSpacecraft\b/gi, uz: "Kosmik kema" },
  { en: /\bSolar Array\b/gi, uz: "Quyosh batareyasi" },
  { en: /\bSolar Arrays\b/gi, uz: "Quyosh panellari" },
  { en: /\bSolar Eclipse\b/gi, uz: "Quyosh tutilishi" },
  { en: /\bLunar Eclipse\b/gi, uz: "Oy tutilishi" },
  { en: /\bMeteor Shower\b/gi, uz: "Meteor yomg'iri" },
  { en: /\bMilky Way Core\b/gi, uz: "Somon yo'li markazi" },
  { en: /\bMilky Way\b/gi, uz: "Somon yo'li" },
  { en: /\bCarina Nebula\b/gi, uz: "Karina tumanligi" },
  { en: /\bOrion Nebula\b/gi, uz: "Orion tumanligi" },
  { en: /\bTarantula Nebula\b/gi, uz: "Tarantul tumanligi" },
  { en: /\bCrab Nebula\b/gi, uz: "Qisqichbaqasimon tumanlik" },
  { en: /\bEagle Nebula\b/gi, uz: "Burgut tumanligi" },
  { en: /\bSpiral Galaxy\b/gi, uz: "Spiral galaktika" },
  { en: /\bElliptical Galaxy\b/gi, uz: "Elliptik galaktika" },
  { en: /\bRing Nebula\b/gi, uz: "Halqa tumanligi" },
  { en: /\bHelix Nebula\b/gi, uz: "Geliks (Koinot Ko'zi) tumanligi" },
  { en: /\bHorsehead Nebula\b/gi, uz: "Ot boshi tumanligi" },
  { en: /\bButterfly Nebula\b/gi, uz: "Kapalak tumanligi" },
  { en: /\bBubble Nebula\b/gi, uz: "Pufak tumanligi" },
  { en: /\bCartwheel Galaxy\b/gi, uz: "Arava g'ildiragi galaktikasi" },
  { en: /\bSombrero Galaxy\b/gi, uz: "Sombrero galaktikasi" },
  { en: /\bWhirlpool Galaxy\b/gi, uz: "Girdob galaktikasi" },
  { en: /\bAndromeda Galaxy\b/gi, uz: "Andromeda galaktikasi" },
  { en: /\bCosmic Cliffs\b/gi, uz: "Kosmik qoyalar" },
  { en: /\bJames Webb Space Telescope\b/gi, uz: "James Webb kosmik teleskopi" },
  { en: /\bHubble Space Telescope\b/gi, uz: "Hubble kosmik teleskopi" },
  { en: /\bPlanetary Nebula\b/gi, uz: "Sayyoraviy tumanlik" },
  { en: /\bEmission Nebula\b/gi, uz: "Emissiya tumanligi" },
  { en: /\bReflection Nebula\b/gi, uz: "Aks etuvchi tumanlik" },
  { en: /\bDark Nebula\b/gi, uz: "Qorong'u tumanlik" },
  { en: /\bInterstellar Medium\b/gi, uz: "Yulduzlararo muhit" },
  { en: /\bGravitational Lensing\b/gi, uz: "Gravitatsion linzalanish" },
  { en: /\bNorthern Lights\b/gi, uz: "Shimoliy yog'du" },
  { en: /\bAurora Borealis\b/gi, uz: "Qutb yog'dusi" }
];

function applyAstroGlossary(text) {
  if (!text) return '';
  let res = text;
  ASTRONOMY_GLOSSARY.forEach(item => {
    res = res.replace(item.en, item.uz);
  });
  return res;
}

// Bitta matnni o'zbek tiliga xavfsiz tarjima qilish (Timeout va kesh himoyasi bilan)
async function translateTextToUz(text) {
  if (!text || typeof text !== 'string') return text || '';
  const trimmed = text.trim();
  if (!trimmed || trimmed.length <= 2) return trimmed;

  if (astroTranslationCache.has(trimmed)) {
    return astroTranslationCache.get(trimmed);
  }

  const directPolished = applyAstroGlossary(trimmed);

  try {
    const encoded = encodeURIComponent(trimmed);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=uz&dt=t&q=${encoded}`, {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data[0])) {
        let full = '';
        for (const seg of data[0]) {
          if (seg && seg[0]) full += seg[0];
        }
        if (full.trim()) {
          const polished = applyAstroGlossary(full.trim());
          astroTranslationCache.set(trimmed, polished);
          saveAstroTranslationCache();
          return polished;
        }
      }
    }
  } catch (err) {
    // Xatolikda yoki tarmoq to'xtaganda lug'at asosidagi jilo qaytariladi
  }
  return directPolished;
}

// Bir nechta matnlarni bir vaqtning o'zida tezkor (Batch) tarjima qilish (429 xatosidan to'liq himoyalangan)
async function translateBatchToUz(textsArray) {
  if (!Array.isArray(textsArray) || textsArray.length === 0) return [];

  const results = new Array(textsArray.length);
  const uncachedIndices = [];
  const uncachedTexts = [];

  textsArray.forEach((txt, idx) => {
    const trimmed = (txt || '').trim();
    if (!trimmed) {
      results[idx] = '';
    } else if (astroTranslationCache.has(trimmed)) {
      results[idx] = astroTranslationCache.get(trimmed);
    } else {
      uncachedIndices.push(idx);
      uncachedTexts.push(trimmed);
    }
  });

  if (uncachedTexts.length === 0) return results;

  // Agar matnlar 10 tagacha bo'lsa, xavfsiz token orqali bitta tezkor so'rov
  if (uncachedTexts.length <= 10) {
    try {
      const delimiter = "\n⟦X⟧\n";
      const combined = uncachedTexts.join(delimiter);
      const encoded = encodeURIComponent(combined);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5500);

      const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=uz&dt=t&q=${encoded}`, {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data[0])) {
          let full = '';
          for (const seg of data[0]) {
            if (seg && seg[0]) full += seg[0];
          }
          const parts = full.split(/\r?\n\s*⟦\s*X\s*⟧\s*\r?\n|\r?\n⟦X⟧\r?\n/i);
          if (parts.length === uncachedTexts.length) {
            parts.forEach((p, i) => {
              const orig = uncachedTexts[i];
              const trans = applyAstroGlossary(p.trim());
              astroTranslationCache.set(orig, trans);
              results[uncachedIndices[i]] = trans;
            });
            saveAstroTranslationCache();
            return results;
          }
        }
      }
    } catch (batchErr) {
      // Parallel oqimga xavfsiz o'tish
    }
  }

  // Zaxira: 40ms tanaffus bilan ketma-ket so'rov (Google 429 bloklashidan himoya)
  for (let i = 0; i < uncachedTexts.length; i++) {
    const txt = uncachedTexts[i];
    const trans = await translateTextToUz(txt);
    results[uncachedIndices[i]] = trans;
    if (i < uncachedTexts.length - 1) {
      await new Promise(r => setTimeout(r, 40));
    }
  }
  return results;
}

// ==========================================================================
// 🌌 ASTRONOMIYA 1: ASTROFOTOGRAFIYA (NASA CLOUD API — DINAMIK VA CHEKSIZ)
// Kodda birorta ham rasm saqlanmaydi: barchasi to'g'ridan-to'g'ri NASA ochiq
// bulutli serverlaridan jonli olinadi, cheksiz yuklanadi va 4K formatda ochiladi.
// ==========================================================================

const globalAstronomerShowcase = [
  // --- NASA / JWST / HUBBLE SHOH ASARLARI ---
  {
    id: 'astro_moon_apollo',
    title: 'To\'lin Oy va Kraterlarning Kristall Relyefi',
    telescope: 'NASA Apollo 11 & LRO',
    badge: 'Oy Relyefi • 4K',
    date: '1969-yil, 20-iyul',
    distance: '384 400 km',
    category: 'nasa official planets moon',
    desc: 'Yerning tabiiy yo\'ldoshi bo\'lgan Oy sirtidagi zarba kraterlari, toshli balandliklar va qadimiy vulqon bazaltlaridan iborat qorong\'u dengizlar manzarasi.',
    url: 'https://images-assets.nasa.gov/image/as11-44-6667/as11-44-6667~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/as11-44-6667/as11-44-6667~large.jpg'
  },
  {
    id: 'astro_jwst_carina',
    title: 'Karina Tumanligining Kosmik Qoyalari (NGC 3324)',
    telescope: 'James Webb (JWST)',
    badge: 'JWST • 4K',
    date: '2022-yil, 12-iyul',
    distance: '7 600 yorug\'lik yili',
    category: 'nasa official webb nebula',
    desc: 'James Webb kosmik teleskopi infraqizil kameralari ochib bergan yulduzlar tug\'ilish o\'chog\'i, gaz-chang devorlari va yangi paydo bo\'layotgan protoyulduzlar.',
    url: 'https://images-assets.nasa.gov/image/PIA25329/PIA25329~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25329/PIA25329~large.jpg'
  },
  {
    id: 'astro_pillars_creation',
    title: 'Yaratilish Ustunlari (Burgut Tumanligi M16)',
    telescope: 'James Webb (JWST)',
    badge: 'JWST • Ultra-HD',
    date: '2022-yil, 19-oktabr',
    distance: '6 500 yorug\'lik yili',
    category: 'nasa official webb nebula',
    desc: 'Burgut tumanligidagi zich sovuq molekulyar vodorod va kosmik changdan iborat, ichida yangi yosh yulduzlar shakllanayotgan afsonaviy ustunlar.',
    url: 'https://images-assets.nasa.gov/image/PIA25555/PIA25555~small.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25555/PIA25555~orig.jpg'
  },
  {
    id: 'astro_mars_perseverance',
    title: 'Mars Sayyorasining Jezero Krateri Relyefi',
    telescope: 'Perseverance Mars Rover',
    badge: 'NASA Mars • 4K',
    date: '2021-yil, 18-fevral',
    distance: '225 mln km',
    category: 'nasa official planets mars',
    desc: 'Qizil sayyoradagi qadimiy daryo deltasi bo\'lgan Jezero krateri, qizg\'ish chang bo\'ronlari va toshli cho\'l landshaftining panoramik ko\'rinishi.',
    url: 'https://images-assets.nasa.gov/image/PIA24836/PIA24836~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA24836/PIA24836~large.jpg'
  },
  {
    id: 'astro_jupiter_jwst',
    title: 'Yupiter Sayyorasi va Katta Qizil Dog\'',
    telescope: 'James Webb (JWST)',
    badge: 'JWST • Infraqizil 4K',
    date: '2022-yil, 22-avgust',
    distance: '778 mln km',
    category: 'nasa official webb planets jupiter',
    desc: 'Quyosh tizimining eng yirik gaz giganti Yupiter, uning turbulent oqimlari, yorqin qutb yog\'dulari va asrlar davomida aylanayotgan Katta Qizil Dog\' sikloni.',
    url: 'https://images-assets.nasa.gov/image/PIA25424/PIA25424~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25424/PIA25424~large.jpg'
  },
  {
    id: 'astro_andromeda_galaxy',
    title: 'Andromeda Spiral Galaktikasi (M31)',
    telescope: 'NASA Galex & Hubble',
    badge: 'Hubble • 4K Ultra-HD',
    date: '2015-yil, 5-yanvar',
    distance: '2.5 mln yorug\'lik yili',
    category: 'nasa official hubble galaxy',
    desc: 'Somon Yo\'lining eng yaqin yirik qo\'shnisi bo\'lib, 1 trilliondan ortiq yulduzlardan tashkil topgan ulkan spiral galaktika.',
    url: 'https://images-assets.nasa.gov/image/PIA15416/PIA15416~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA15416/PIA15416~large.jpg'
  },
  {
    id: 'astro_deep_field_jwst',
    title: 'SMACS 0723 — Koinotning Birinchi Chuqur Maydoni',
    telescope: 'James Webb (JWST)',
    badge: 'JWST • 4K',
    date: '2022-yil, 11-iyul',
    distance: '4.6 mlrd yorug\'lik yili',
    category: 'nasa official webb galaxy supernova',
    desc: 'Katta massali galaktikalar klasteri yaratgan gravitatsion linza tufayli 13 milliard yil avvalgi eng qadimgi galaktikalar nuri ko\'ringan chuqur koinot maydoni.',
    url: 'https://images-assets.nasa.gov/image/PIA25324/PIA25324~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25324/PIA25324~large.jpg'
  },
  {
    id: 'astro_orion_nebula',
    title: 'Orion Tumanligi (M42) — Yulduzlar Tug\'ilish Beshigi',
    telescope: 'Hubble & Spitzer',
    badge: 'Hubble • Ultra-HD',
    date: '2006-yil, 11-yanvar',
    distance: '1 344 yorug\'lik yili',
    category: 'nasa official hubble nebula',
    desc: 'Tungi osmonda oddiy ko\'z bilan ham ko\'rinadigan, minglab yangi yulduzlar va proto-sayyora disklari shakllanayotgan emissiya tumanligi.',
    url: 'https://images-assets.nasa.gov/image/PIA08093/PIA08093~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA08093/PIA08093~large.jpg'
  },
  {
    id: 'astro_tarantula_jwst',
    title: 'Tarantul Tumanligi (30 Doradus)',
    telescope: 'James Webb (JWST)',
    badge: 'JWST • 4K',
    date: '2022-yil, 6-sentabr',
    distance: '161 000 yorug\'lik yili',
    category: 'nasa official webb nebula',
    desc: 'Katta Magellan Buluti galaktikasida joylashgan eng yirik va eng issiq yulduzlar tug\'ilishi kuzatiladigan turbulent gaz hududi.',
    url: 'https://images-assets.nasa.gov/image/PIA25442/PIA25442~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25442/PIA25442~large.jpg'
  },
  {
    id: 'astro_cartwheel_galaxy',
    title: 'Arava G\'ildiragi Halqasimon Galaktikasi',
    telescope: 'James Webb (JWST)',
    badge: 'JWST • Ultra-HD',
    date: '2022-yil, 2-avgust',
    distance: '500 mln yorug\'lik yili',
    category: 'nasa official webb galaxy supernova',
    desc: 'Boshqa bir galaktika bilan yuqori tezlikda ro\'y bergan kosmik to\'qnashuv natijasida hosil bo\'lgan kamyob halqasimon to\'lqinli galaktika.',
    url: 'https://images-assets.nasa.gov/image/PIA25439/PIA25439~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25439/PIA25439~large.jpg'
  },
  {
    id: 'astro_ring_nebula',
    title: 'Janubiy Halqa Tumanligi (NGC 3132)',
    telescope: 'James Webb (JWST)',
    badge: 'JWST • 4K',
    date: '2022-yil, 12-iyul',
    distance: '2 500 yorug\'lik yili',
    category: 'nasa official webb nebula',
    desc: 'O\'layotgan markaziy yulduz tomonidan fazoga to\'lqin-to\'lqin qilib sochilgan yorqin gaz va chang qobig\'idan iborat planetar tumanlik.',
    url: 'https://images-assets.nasa.gov/image/PIA25325/PIA25325~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25325/PIA25325~large.jpg'
  },
  {
    id: 'astro_stephan_quintet',
    title: 'Stefan Kvinteti — Besh Galaktika Raqsi',
    telescope: 'James Webb (JWST)',
    badge: 'JWST • 4K',
    date: '2022-yil, 12-iyul',
    distance: '290 mln yorug\'lik yili',
    category: 'nasa official webb galaxy',
    desc: 'Pegas burjidagi beshta galaktikaning gravitatsion o\'zaro tortishuvi, to\'qnashuv zarba to\'lqinlari va yangi yulduzlar chaqnashi.',
    url: 'https://images-assets.nasa.gov/image/PIA25327/PIA25327~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25327/PIA25327~large.jpg'
  },
  {
    id: 'astro_phantom_galaxy',
    title: 'Fantom Spiral Galaktikasi (M74)',
    telescope: 'James Webb & Hubble',
    badge: 'JWST • 4K Ultra-HD',
    date: '2022-yil, 29-avgust',
    distance: '32 mln yorug\'lik yili',
    category: 'nasa official webb hubble galaxy',
    desc: 'Baliqlar yulduz turkumidagi deyarli mukammal spiral tarmoqlarga ega, markaziy yadrosidan tarqaluvchi chang va gaz yo\'llari yaqqol ko\'ringan galaktika.',
    url: 'https://images-assets.nasa.gov/image/PIA25440/PIA25440~medium.jpg',
    hdUrl: 'https://images-assets.nasa.gov/image/PIA25440/PIA25440~large.jpg'
  },

  // --- MUSTAQIL ASTROFOTOGRAFLAR VA YER TELESKOPLARI (VERIFIED 4K) ---
  {
    id: 'astro_milkyway_patagonia',
    title: 'Patagoniya Tungi Osmonda Somon Yo\'li Yadrosi',
    telescope: 'Mustaqil Astrofotograf • Sony A7IV + 14mm f/1.8',
    badge: 'Tungi Peyzaj • 4K',
    date: '2023-yil, 14-may',
    distance: '26 000 yorug\'lik yili',
    category: 'independent milky_way galaxy',
    desc: 'Janubiy Amerikaning Patagoniya tog\'lari uzra Somon Yo\'lining markaziy yadrosi va chang bulutlarining uzoq ekspozitsiyada olingan kristall tiniq panoramasi.',
    url: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_milkyway_desert_chile',
    title: 'Atakama Cho\'li Ustida Galaktik Daryo',
    telescope: 'Mustaqil Astrofotograf • Canon EOS R5 + 24mm f/1.4',
    badge: 'Atakama • Ultra-HD',
    date: '2023-yil, 20-iyun',
    distance: '26 000 yorug\'lik yili',
    category: 'independent milky_way galaxy',
    desc: 'Dunyoning eng quruq va yorug\'lik ifloslanishidan xoli Atakama cho\'lida millionlab yulduzlarning yagona daryo kabi cho\'zilgan nuri.',
    url: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_milkyway_dolomites',
    title: 'Dolomit Alp Qoyalari va Yulduzlar Sochmasi',
    telescope: 'Mustaqil Astrofotograf • Nikon Z7 II + 20mm',
    badge: 'Alp Osmomi • 4K',
    date: '2023-yil, 18-avgust',
    distance: '26 000 yorug\'lik yili',
    category: 'independent milky_way galaxy',
    desc: 'Italiya Dolomit tog\' cho\'qqilari ustida somon yo\'lining yorqin spiral tarmog\'i va millionlab sovuq yulduzlar galaktikasi.',
    url: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_milkyway_arch',
    title: 'Tungi Cho\'l Ustida Somon Yo\'li Ravog\'i',
    telescope: 'Mustaqil Astrofotograf • Sony FX3 + 12-24mm',
    badge: 'Galaktik Ravoq • 4K',
    date: '2023-yil, 12-iyul',
    distance: '26 000 yorug\'lik yili',
    category: 'independent milky_way galaxy',
    desc: 'Ufqdan ufqqa cho\'zilgan ulkan galaktik ravoq (Milky Way Arch) — 18 ta vertikal kadrlardan tikilgan 360 darajali tungi panorama.',
    url: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_milkyway_mountains',
    title: 'Qorli Cho\'qqilar va Koinot Yoritgichlari',
    telescope: 'Mustaqil Astrofotograf • Fujifilm GFX 100S',
    badge: 'Tungi Cho\'qqi • Ultra-HD',
    date: '2023-yil, 4-sentabr',
    distance: '25 000 yorug\'lik yili',
    category: 'independent milky_way galaxy',
    desc: 'Qor qoplagan tog\' tizmasi fonida koinotning sirli yulduz klasterlari va qorong\'u tumanliklarining uyg\'unligi.',
    url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_milkyway_reflections',
    title: 'Tog\' Ko\'lida Aks Etgan Galaktika',
    telescope: 'Mustaqil Astrofotograf • Canon 5D Mark IV + 16-35mm',
    badge: 'Ko\'zgu Aks • 4K',
    date: '2023-yil, 15-oktabr',
    distance: '26 000 yorug\'lik yili',
    category: 'independent milky_way galaxy',
    desc: 'Sokin suv yuzasida to\'liq aks etgan koinot nuri va Somon Yo\'li yadrosi — uzoq ekspozitsiyada olingan sokin tungi san\'at.',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_aurora_lofoten',
    title: 'Lofoten Qutb Yog\'dusi (Aurora Borealis)',
    telescope: 'Mustaqil Astrofotograf • Sony A7S III + 24mm f/1.4',
    badge: 'Qutb Yog\'dusi • 4K',
    date: '2024-yil, 10-yanvar',
    distance: '150 km balandlikda',
    category: 'independent aurora',
    desc: 'Norvegiyaning Lofoten orollari ustida Quyosh shamoli zaryadlangan zarrachalari Yer magnitosferasi bilan to\'qnashishi natijasida porlagan yashil-zumrad yog\'du.',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_aurora_norway_spiral',
    title: 'Tungi Osmonda Spiralsimon Qutb Yog\'dusi',
    telescope: 'Mustaqil Astrofotograf • Nikon D850 + 14-24mm',
    badge: 'Aurora Spiral • Ultra-HD',
    date: '2024-yil, 26-fevral',
    distance: '120-300 km',
    category: 'independent aurora',
    desc: 'Arktika osmonida geomagnit bo\'ron davrida hosil bo\'lgan kuchli spiralsimon korona va qutb chiroqlari raqsi.',
    url: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_aurora_iceland_green',
    title: 'Islandiya Muzliklari Uzra Zumrad Yog\'du',
    telescope: 'Mustaqil Astrofotograf • Canon EOS R6',
    badge: 'Islandiya • 4K',
    date: '2023-yil, 19-noyabr',
    distance: '100 km balandlikda',
    category: 'independent aurora',
    desc: 'Islandiyaning vulqonli muzliklari fonida atmosferadagi kislorod atomlari qo\'zg\'alishidan paydo bo\'lgan sof yashil spektrli qutb yog\'dusi.',
    url: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_moon_full_crater_tele',
    title: 'Teleskopda Olingan To\'lin Oy Relyefi va Kraterlari',
    telescope: 'Havaskor Teleskop • Celestron EdgeHD 11 + ZWO ASI294',
    badge: 'Oy Relyefi • 4K',
    date: '2023-yil, 29-sentabr',
    distance: '384 400 km',
    category: 'independent planets moon',
    desc: 'Tixo, Kopernik va Kepler zarba kraterlari, Oy dengizlari va regolit qatlami 2800mm fokusli teleskop yordamida ko\'p kadrli steking usulida olingan.',
    url: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_moon_crescent_dark',
    title: 'Hilol Oy va Kulrang Yer Yog\'dusi (Earthshine)',
    telescope: 'Havaskor Teleskop • Sky-Watcher Esprit 100ED',
    badge: 'Hilol Oy • Ultra-HD',
    date: '2023-yil, 16-oktabr',
    distance: '384 400 km',
    category: 'independent planets moon',
    desc: 'Yosh ingichka hilol oyning yoritilmagan qismiga Yer sayyorasidan aks etgan quyosh nuri (da Vinchi nuri) tushib, qorong\'u tomoni ham ko\'ringan ajoyib holat.',
    url: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_moon_clouds_macro',
    title: 'Tungi Bulutlar Otryadida Porlayotgan To\'lin Oy',
    telescope: 'Teleobyektiv • Sigma 150-600mm Contemporary',
    badge: 'Oy Makro • 4K',
    date: '2023-yil, 3-iyul',
    distance: '384 400 km',
    category: 'independent planets moon',
    desc: 'Tungi sirli kumush bulutlar orasidan baland ko\'tarilgan to\'lin oyning atmosfera qatlamlari orqali o\'tgan yumshoq diffuziyali nuri.',
    url: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_star_trails_circular',
    title: 'Qutb Yulduzi Atrofida Doiraviy Yulduz Yo\'llari',
    telescope: 'Mustaqil Astrofotograf • 4 soatlik Uzoq Ekspozitsiya',
    badge: 'Star Trails • 4K',
    date: '2023-yil, 21-avgust',
    distance: 'Yer O\'qi Harakati',
    category: 'independent star_trails',
    desc: 'Yer o\'z o\'qi atrofida aylanishi natijasida Shimoliy Qutb yulduzi (Polaris) atrofida konsentrik doiralar hosil qilgan 450 ta kadrning kompozitsiyasi.',
    url: 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_star_trails_mountain',
    title: 'Tog\' Cho\'qqisi Uzra Oqib O\'tuvchi Yulduz Chiziqlari',
    telescope: 'Mustaqil Astrofotograf • Sony A7III + Intervallometr',
    badge: 'Star Trails • Ultra-HD',
    date: '2023-yil, 11-sentabr',
    distance: 'Sutkalik Aylanish',
    category: 'independent star_trails',
    desc: 'Tog\' tizmasi uzra bir necha soat davomida osmondagi barcha yorqin yulduzlarning nur chiziqlari — koinot vaqtining vizual harakati.',
    url: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_deep_space_cosmos',
    title: 'Chuqur Koinot va Zangori Yulduzlar Maydoni',
    telescope: 'Apo Triplet Teleskop • Takahashi FSQ-106ED',
    badge: 'Chuqur Koinot • 4K',
    date: '2023-yil, 14-noyabr',
    distance: 'O\'n minglab y.y.',
    category: 'independent galaxy nebula',
    desc: 'Optik filtrlar orqali to\'plangan chuqur koinot maydoni — yulduzlar zichligi, molekulyar gaz tumanliklari va uzoq galaktikalar nuri.',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_space_cluster_nebula',
    title: 'Binafsharang Gaz-Chang Tumanligi va Yulduz To\'dasi',
    telescope: 'Havaskor Astrofotograf • William Optics GT81',
    badge: 'Emissiya • Ultra-HD',
    date: '2023-yil, 5-dekabr',
    distance: '4 200 yorug\'lik yili',
    category: 'independent nebula',
    desc: 'Ionlashgan vodorod (H-alpha) va kislorod (OIII) tor polasali filtrlari yordamida olingan qizg\'ish-binafsharang yulduzlararo gaz tumanligi.',
    url: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_andromeda_backyard_tele',
    title: 'Andromeda Galaktikasi (M31) — Havaskor Teleskop Surati',
    telescope: 'Havaskor Teleskop • Sky-Watcher Quattro 200P',
    badge: 'M31 Galaktika • 4K',
    date: '2023-yil, 22-oktabr',
    distance: '2.5 mln yorug\'lik yili',
    category: 'independent galaxy',
    desc: 'Shahar tashqarisidagi hovlida ekvatorial montirovka va 8 dyuymli reflektor teleskopi orqali 6 soatlik umumiy ekspozitsiyada olingan Andromeda diski.',
    url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_observatory_stargazing',
    title: 'Rasadxona Qupbasi va Yulduzlar Okeani',
    telescope: 'Mustaqil Astrofotograf • Canon EOS Ra Astrokamera',
    badge: 'Rasadxona • 4K',
    date: '2023-yil, 17-iyul',
    distance: 'Yer / Somon Yo\'li',
    category: 'independent milky_way galaxy',
    desc: 'Tog\' tepasidagi professional astronomik rasadxona ustida ochilgan tungi osmon gumbazi va galaktika yadrosining ulug\'vor manzarasi.',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_stellar_nursery',
    title: 'Kosmik Gaz Tumanligi va Yangi Yulduzlar Ziyosi',
    telescope: 'Havaskor Astrofotograf • Askar FRA600 Quintuplet',
    badge: 'Tumanlik • Ultra-HD',
    date: '2023-yil, 8-noyabr',
    distance: '5 500 yorug\'lik yili',
    category: 'independent nebula',
    desc: 'Kosmik chang va gazning gravitatsion qisqarishidan yangi porlayotgan yosh issiq yulduzlar to\'dasi va ularni o\'rab olgan tumanlik.',
    url: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_telescope_night_dome',
    title: 'Katta Teleskop Obyektivi va Koinot Chuqurligi',
    telescope: 'Mustaqil Astrofotograf • Nikon Z6 Astromod',
    badge: 'Astrofotograf • 4K',
    date: '2023-yil, 12-avgust',
    distance: 'Koinot Bo\'shlig\'i',
    category: 'independent milky_way',
    desc: 'Kuzatuv maydonida o\'rnatilgan astrofotografiya uskunasi koinotning eng qorong\'u sirlarini uzoq ekspozitsiyada tasvirga olmoqda.',
    url: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1507499739999-097706ad8914?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_night_starfield_blue',
    title: 'Zangori Koinot Ummoni va Yulduzlar Maydoni',
    telescope: 'Mustaqil Astrofotograf • Samyang 135mm f/2.0 ED',
    badge: 'Yulduzlar Maydoni • 4K',
    date: '2023-yil, 19-sentabr',
    distance: 'Minglab y.y.',
    category: 'independent galaxy',
    desc: 'Astrofotografiyaning afsonaviy 135mm linzasi orqali tasvirga olingan zich yulduzlar maydoni va yulduzlararo chang bulutlari.',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=2400&auto=format&fit=crop&q=95'
  },
  {
    id: 'astro_milkyway_lake_reflection',
    title: 'Katta Ko\'l va Somon Yo\'lining Sokin Panoramasi',
    telescope: 'Mustaqil Astrofotograf • Sony A7R IV + 16-35mm GM',
    badge: 'Somon Yo\'li • Ultra-HD',
    date: '2023-yil, 27-iyul',
    distance: '26 000 yorug\'lik yili',
    category: 'independent milky_way galaxy',
    desc: 'Shahar chiroqlaridan yuzlab kilometr olisdagi sokin ko\'l qirg\'og\'ida olingan, osmon va suv chegarasini yo\'qotgan tungi manzarasi.',
    url: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=1200&auto=format&fit=crop&q=85',
    hdUrl: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=2400&auto=format&fit=crop&q=95'
  }
];

// Har kuni sayt xotirasida saqlamasdan yangi tartib hosil qiluvchi xesh
function getDailySeed(topic = '') {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / 86400000);
  let hash = dayOfYear;
  for (let i = 0; i < topic.length; i++) hash = (hash * 31 + topic.charCodeAt(i)) & 0x7fffffff;
  return (hash % 16) + 1;
}

function getCuratedBatchForCategory(query = 'all', page = 1, pageSize = 12) {
  const q = (query || 'all').trim().toLowerCase();
  let filtered = [];

  if (q === 'all') {
    filtered = globalAstronomerShowcase;
  } else if (q === 'independent' || q === 'mustaqil' || q.includes('mustaqil')) {
    filtered = globalAstronomerShowcase.filter(p => p.category && p.category.includes('independent'));
  } else if (q.includes('webb') || q.includes('jwst')) {
    filtered = globalAstronomerShowcase.filter(p => (p.category && p.category.includes('webb')) || (p.telescope && p.telescope.toLowerCase().includes('webb')));
  } else if (q.includes('hubble')) {
    filtered = globalAstronomerShowcase.filter(p => (p.category && p.category.includes('hubble')) || (p.telescope && p.telescope.toLowerCase().includes('hubble')));
  } else if (q.includes('galaxy') || q.includes('galaktika')) {
    filtered = globalAstronomerShowcase.filter(p => (p.category && p.category.includes('galaxy')) || (p.title && p.title.toLowerCase().includes('galaktika')));
  } else if (q.includes('nebula') || q.includes('tumanlik')) {
    filtered = globalAstronomerShowcase.filter(p => (p.category && p.category.includes('nebula')) || (p.title && p.title.toLowerCase().includes('tumanlig')));
  } else if (q.includes('supernova') || q.includes('qora tuynuk')) {
    filtered = globalAstronomerShowcase.filter(p => (p.category && (p.category.includes('supernova') || p.category.includes('galaxy'))));
  } else if (q.includes('planet') || q.includes('sayyora') || q.includes('oy') || q.includes('mars') || q.includes('yupiter')) {
    filtered = globalAstronomerShowcase.filter(p => (p.category && (p.category.includes('planets') || p.category.includes('moon') || p.category.includes('mars') || p.category.includes('jupiter'))));
  } else {
    filtered = globalAstronomerShowcase.filter(p => {
      const hay = `${p.title} ${p.desc} ${p.telescope} ${p.badge} ${p.category}`.toLowerCase();
      return hay.includes(q);
    });
  }

  if (filtered.length === 0) return [];

  const startIndex = (page - 1) * pageSize;
  if (startIndex >= filtered.length) {
    const seed = getDailySeed(q) + page;
    return filtered.slice().sort((a, b) => {
      return ((a.id.charCodeAt(0) * seed) % 7) - ((b.id.charCodeAt(0) * seed) % 7);
    }).slice(0, pageSize);
  }
  return filtered.slice(startIndex, startIndex + pageSize);
}

function getDailyCuratedBatch() {
  return getCuratedBatchForCategory('all', 1, 12);
}

const astroCloudState = {
  query: 'all',
  page: 1,
  isLoading: false,
  hasMore: true,
  photos: [],
  totalHits: 0
};

// Qat'iy taqiq ro'yxati: Yangiliklar, majlislar, rahbarlar, texnik xodimlar, zavodlar, raketalar va matbuot butunlay chetlatiladi
const NASA_EXCLUDE_KEYWORDS = [
  'portrait', 'meeting', 'conference', 'ceremony', 'award', 'signing', 
  'administrator', 'deputy', 'director', 'press conference', 'headquarters',
  'patch', 'logo', 'diagram', 'chart', 'graph', 'suit test', 'personnel', 'audience',
  'briefing', 'interview', 'panel', 'speech', 'rocket', 'launch pad', 'rollout',
  'capsule', 'assembly', 'booster', 'crawler', 'hanger', 'hangar', 'ground test',
  'news release', 'press release', 'technicians', 'engineers', 'aircraft', 'airplane',
  'helicopter', 'runway', 'facility', 'building', 'press', 'crew', 'astronaut',
  'ksc', 'kennedy', 'marshall', 'jsc', 'goddard', 'glenn', 'stennis', 'ames',
  'langley', 'armstrong', 'visitor', 'exhibit', 'museum', 'display', 'model',
  'hardware', 'antenna', 'dish', 'satellite', 'station', 'iss', 'shuttle',
  'launch', 'liftoff', 'artemis', 'orion', 'sls', 'falcon', 'curator', 'standing',
  'pose', 'suit', 'team', 'worker', 'event', 'workshop', 'symposium', 'celebration',
  'anniversary', 'stamp', 'coin', 'artist concept', 'concept', 'schematic', 'table',
  'contract', 'vehicle', 'test stand', 'pad 39', 'bldg', 'laboratory', 'lab',
  'office', 'hall', 'room', 'auditorium', 'plaque', 'ribbon', 'bill nelson',
  'administrator', 'senator', 'congressman', 'politician', 'signing', 'handshake',
  'speaker', 'keynote', 'address', 'delivers', 'stage', 'presentation', 'presents',
  'student', 'consortium', 'program manager', 'deputy manager'
];

function isLegitSpacePhoto(item) {
  const d = item.data?.[0];
  const thumb = item.links?.[0]?.href;
  if (!d || !thumb) return false;

  // JSC va KSC markazlari asosan odamlar, majlislar va kosmodrom texnikasini suratga oladi
  if (d.center && ['JSC', 'KSC', 'HQ'].includes(d.center)) return false;

  const text = ((d.title || '') + ' ' + (d.description || '') + ' ' + (Array.isArray(d.keywords) ? d.keywords.join(' ') : '')).toLowerCase();
  
  // 1. Yangiliklar va yer texnikasini 100% chetlatish
  if (NASA_EXCLUDE_KEYWORDS.some(kw => text.includes(kw))) return false;

  // 2. Faqat haqiqiy kosmik va astronomik ob'ektlar (Pinterest astrofotografiya standarti)
  const ASTRO_POSITIVE_KEYWORDS = [
    'nebula', 'galaxy', 'star cluster', 'supernova', 'deep field', 'cosmic', 
    'telescope', 'hubble', 'webb', 'jwst', 'spitzer', 'chandra', 'astrophotography',
    'interstellar', 'planetary nebula', 'milky way', 'andromeda', 'carina', 
    'pillars of creation', 'tarantula', 'orion', 'black hole', 'pulsar', 'sombrero',
    'moon', 'lunar', 'crater', 'mars', 'perseverance', 'curiosity', 'jupiter', 
    'saturn', 'planet', 'solar system', 'aurora', 'meteor'
  ];
  return ASTRO_POSITIVE_KEYWORDS.some(kw => text.includes(kw));
}

// Rasmni takrorlanishdan (bir xil rasm turli nom bilan chiqishidan) qat'iy himoyalash
function getPhotoAssetKey(url) {
  if (!url) return '';
  const clean = url.split('?')[0].toLowerCase();
  const m = clean.match(/\/([^\/\~]+)(?:~[^\.]+)?\.[a-z0-9]+$/);
  return m && m[1] ? m[1] : clean;
}

function isDuplicatePhoto(photo, existingList) {
  if (!photo || !photo.url) return true;
  const key = getPhotoAssetKey(photo.url);
  const cleanTitle = (photo.title || '').trim().toLowerCase();
  return existingList.some(p => {
    if (p.id === photo.id) return true;
    if (p.url === photo.url) return true;
    if (key && getPhotoAssetKey(p.url) === key) return true;
    if (cleanTitle.length > 8 && (p.title || '').trim().toLowerCase() === cleanTitle) return true;
    return false;
  });
}

function parseNasaItem(item) {
  const d = item.data?.[0] || {};
  const links = item.links || [];
  
  const thumbLink = links.find(l => l.rel === 'preview') || links[0] || {};
  const thumbUrl = thumbLink.href || '';
  if (!thumbUrl) return null;

  // NASA taqdim etgan original havola (403 xatosidan xoli)
  const safeUrl = thumbUrl;
  const origLink = links.find(l => l.href && (l.href.includes('~large.') || l.href.includes('~orig.')));
  const hdUrl = origLink ? origLink.href : thumbUrl;

  const text = ((d.title || '') + ' ' + (d.description || '')).toLowerCase();
  let telescope = 'NASA Rasadxonasi';
  let distance = 'Chuqur Koinot';

  if (text.includes('webb') || text.includes('jwst')) telescope = 'James Webb (JWST)';
  else if (text.includes('hubble') || text.includes('hst')) telescope = 'Hubble Teleskopi';
  else if (text.includes('spitzer')) telescope = 'Spitzer Teleskopi';
  else if (text.includes('chandra')) telescope = 'Chandra X-Ray';
  else if (text.includes('perseverance') || text.includes('curiosity') || text.includes('mars')) telescope = 'NASA Mars Rover';
  else if (text.includes('lro') || text.includes('apollo') || text.includes('moon') || text.includes('lunar')) telescope = 'NASA Oy Missiyasi';
  else if (d.center) telescope = `NASA ${d.center}`;

  let badge = 'NASA Cloud • Ultra-HD';
  if (telescope.includes('James Webb')) badge = 'JWST • 4K';
  else if (telescope.includes('Hubble')) badge = 'Hubble Ultra-HD';
  else if (telescope.includes('Spitzer')) badge = 'Infraqizil Spektr';
  else if (telescope.includes('Oy')) badge = 'Oy Relyefi • 4K';
  else if (telescope.includes('Mars')) badge = 'Mars Landshafti • 4K';

  if (text.includes('moon') || text.includes('lunar') || text.includes('crater')) distance = '384 400 km';
  else if (text.includes('mars')) distance = '225 mln km';
  else if (text.includes('jupiter')) distance = '778 mln km';
  else if (text.includes('saturn')) distance = '1.4 mlrd km';
  else if (text.includes('sun') || text.includes('solar')) distance = '149.6 mln km';
  else if (text.includes('andromeda') || text.includes('galaxy') || text.includes('deep field')) distance = 'Millionlab y.y.';
  else if (text.includes('nebula')) distance = 'Minglab y.y.';

  let dateFormatted = 'Kosmik arxiv';
  if (d.date_created) {
    try {
      const dt = new Date(d.date_created);
      dateFormatted = dt.toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch(e) {
      dateFormatted = d.date_created.slice(0, 10);
    }
  }

  let cleanDesc = (d.description || d.title || "NASA bulutli arxiv tasviri.")
    .replace(/<[^>]*>?/gm, '')
    .slice(0, 180);
  if (cleanDesc.length >= 180) cleanDesc += '...';

  return {
    id: 'nasa_' + (d.nasa_id || Math.random().toString(36).substr(2, 9)),
    title: applyAstroGlossary(d.title || 'Koinot Tasviri'),
    telescope: telescope,
    badge: badge,
    date: dateFormatted,
    distance: distance,
    desc: applyAstroGlossary(cleanDesc),
    url: safeUrl,
    hdUrl: hdUrl
  };
}

// O'zbekcha qidiruv so'zlarini NASA API uchun inglizcha professional atamalarga o'girish
function mapUzToEnAstroQuery(q) {
  if (!q) return '';
  const lower = q.trim().toLowerCase();
  const directMap = {
    'oy': 'Moon surface lunar',
    'to\'lin oy': 'full moon surface',
    'tolin oy': 'full moon surface',
    'krater': 'moon crater lunar',
    'mars': 'Mars surface perseverance',
    'yupiter': 'Jupiter planet webb',
    'saturn': 'Saturn planet hubble',
    'quyosh': 'Sun solar dynamics observatory',
    'sayyora': 'planet solar system space',
    'sayyoralar': 'planets space',
    'planets': 'Moon surface Mars Jupiter Saturn planet',
    'galaktika': 'spiral galaxy hubble',
    'galaktikalar': 'galaxies deep field webb',
    'tumanlik': 'emission nebula space',
    'tumanliklar': 'nebula hubble webb',
    'qora tuynuk': 'black hole accretion disk space',
    'yulduz': 'star cluster hubble',
    'yulduzlar': 'starfield interstellar deep space',
    'somon yo\'li': 'Milky Way galaxy night sky',
    'somon yoli': 'Milky Way galaxy night sky',
    'andromeda': 'Andromeda galaxy M31 hubble',
    'orion': 'Orion nebula hubble M42',
    'karina': 'Carina nebula webb cosmic cliffs',
    'meteor': 'meteor shower night sky',
    'qutb yog\'dusi': 'aurora borealis space',
    'qutb yogdusi': 'aurora borealis space',
    'james webb': 'James Webb deep field nebula galaxy',
    'hubble': 'Hubble heritage nebula galaxy space',
    'galaxy': 'Hubble spiral galaxy cluster',
    'nebula': 'emission planetary nebula hubble',
    'supernova': 'supernova remnant pulsar space'
  };

  if (directMap[lower]) return directMap[lower];
  for (const k of Object.keys(directMap)) {
    if (lower.includes(k)) return directMap[k];
  }
  return q;
}

async function fetchAstroPhotosFromCloud(page = 1, isNewQuery = false) {
  if (astroCloudState.isLoading) return;
  astroCloudState.isLoading = true;

  const spinner = document.getElementById('astroCloudLoadingSpinner');
  const countEl = document.getElementById('astroPhotoCountText');
  const grid = document.getElementById('astroPhotoGrid');

  if (spinner) spinner.classList.remove('hidden');

  if (isNewQuery) {
    astroCloudState.page = 1;
    astroCloudState.photos = [];
    if (grid) {
      grid.innerHTML = `
        <div class="astro-masonry-col" id="astroCol0"></div>
        <div class="astro-masonry-col" id="astroCol1"></div>
      `;
    }
  }

  try {
    let validPhotos = [];

    // 1. Curated Masterpieces & Mustaqil Astrofotograflar to'plamidan birinchi navbatda tortib olish
    const curatedBatch = getCuratedBatchForCategory(astroCloudState.query, page, 10);
    for (const item of curatedBatch) {
      if (!isDuplicatePhoto(item, astroCloudState.photos) && !isDuplicatePhoto(item, validPhotos)) {
        validPhotos.push(item);
      }
    }

    // 2. Agar qidiruv faqat 'independent' bo'lmasa, NASA Cloud API dan chuqur kosmik ob'ektlarni qo'shish
    const qLower = (astroCloudState.query || '').trim().toLowerCase();
    const isPureIndependent = qLower === 'independent' || qLower === 'mustaqil';

    if (!isPureIndependent) {
      try {
        if (qLower === 'all') {
          const topics = [
            'Hubble deep sky nebula', 
            'James Webb galaxy deep field', 
            'planetary nebula space', 
            'supernova remnant chandra'
          ];
          const fetchPromises = topics.map(topic => {
            const startPage = getDailySeed(topic) + (page - 1);
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 4000);
            return fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(topic)}&media_type=image&page=${startPage}`, { signal: controller.signal })
              .then(res => { clearTimeout(timeout); return res.ok ? res.json() : null; })
              .catch(() => { clearTimeout(timeout); return null; });
          });

          const responses = await Promise.allSettled(fetchPromises);
          const perTopicPhotos = [];

          responses.forEach((r) => {
            if (r.status === 'fulfilled' && r.value) {
              const items = r.value.collection?.items || [];
              const topicValid = [];
              for (const item of items) {
                if (isLegitSpacePhoto(item)) {
                  const parsed = parseNasaItem(item);
                  if (parsed && !isDuplicatePhoto(parsed, astroCloudState.photos) && !isDuplicatePhoto(parsed, topicValid)) {
                    topicValid.push(parsed);
                  }
                }
              }
              perTopicPhotos.push(topicValid);
            }
          });

          const maxLen = Math.max(0, ...perTopicPhotos.map(p => p.length));
          for (let i = 0; i < maxLen; i++) {
            for (const list of perTopicPhotos) {
              if (list[i] && !isDuplicatePhoto(list[i], validPhotos) && !isDuplicatePhoto(list[i], astroCloudState.photos)) {
                validPhotos.push(list[i]);
              }
            }
          }
          astroCloudState.totalHits = 5000;
        } else {
          const queryTerm = mapUzToEnAstroQuery(astroCloudState.query);
          const startPage = page;
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 4500);
          const apiUrl = `https://images-api.nasa.gov/search?q=${encodeURIComponent(queryTerm)}&media_type=image&page=${startPage}`;
          const res = await fetch(apiUrl, { signal: controller.signal });
          clearTimeout(timeout);
          if (res.ok) {
            const json = await res.json();
            const items = json.collection?.items || [];
            astroCloudState.totalHits = json.collection?.metadata?.total_hits || 0;

            for (const item of items) {
              if (isLegitSpacePhoto(item)) {
                const parsed = parseNasaItem(item);
                if (parsed && !isDuplicatePhoto(parsed, astroCloudState.photos) && !isDuplicatePhoto(parsed, validPhotos)) {
                  validPhotos.push(parsed);
                }
              }
            }
          }
        }
      } catch (cloudErr) {
        // NASA API vaqtincha 403 yoki sekin bo'lsa ham boyitilgan galereyamiz to'xtovsiz ishlaydi
      }
    }

    if (validPhotos.length === 0 && astroCloudState.photos.length === 0) {
      if (grid) {
        grid.innerHTML = `
          <div class="astro-empty-cloud" style="grid-column: 1 / -1; width: 100%; text-align: center; padding: 60px 20px;">
            <div style="font-size: 38px; margin-bottom: 10px;">🌌</div>
            <h3 style="font-size: 17px; font-weight: 700; color: var(--text);">Suratlar topilmadi</h3>
            <p style="font-size: 13.5px; margin-top: 6px; color: var(--muted);">Boshqa kalit so'zni sinab ko'ring (masalan: Webb, Hubble, Galaktika, Somon Yo'li, Oy, Mars).</p>
          </div>
        `;
      }
      astroCloudState.hasMore = false;
    } else {
      if (validPhotos.length > 0) {
        // Har bir rasm sarlavhasi faqat o'zinikiga 100% mos tarjima qilinadi
        for (const p of validPhotos) {
          try {
            if (p.title && !p.id.startsWith('astro_')) {
              const trimmed = p.title.trim();
              if (astroTranslationCache.has(trimmed)) {
                p.title = astroTranslationCache.get(trimmed);
              } else if (/[a-zA-Z]{4,}/.test(trimmed)) {
                p.title = await translateTextToUz(trimmed);
              }
            }
          } catch (tErr) {}
        }
      }

      astroCloudState.photos.push(...validPhotos);
      astroCloudState.page = page;
      astroCloudState.hasMore = astroCloudState.photos.length < 180;

      if (validPhotos.length > 0) {
        renderPhotoCardsBatch(validPhotos, grid);
      }
    }

    if (countEl) {
      const totalStr = astroCloudState.totalHits > 0 ? ` / ${astroCloudState.totalHits.toLocaleString()} mavjud` : '';
      countEl.textContent = `Astrofotografiya (${astroCloudState.photos.length} ko'rsatilmoqda${totalStr})`;
    }

  } catch (err) {
    console.warn("Astrofotografiya yuklash xatoligi:", err);
  } finally {
    astroCloudState.isLoading = false;
    if (spinner) spinner.classList.add('hidden');
    setupAstroInfiniteScroll();
  }
}

// Pinterest 2-ustunli silliq taqsimot tizimi (sakrash va qaltirashlarni butunlay bartaraf etadi)
function renderPhotoCardsBatch(photos, grid) {
  const gridEl = grid || document.getElementById('astroPhotoGrid');
  if (!gridEl) return;

  let col0 = document.getElementById('astroCol0');
  let col1 = document.getElementById('astroCol1');

  if (!col0 || !col1) {
    gridEl.innerHTML = `
      <div class="astro-masonry-col" id="astroCol0"></div>
      <div class="astro-masonry-col" id="astroCol1"></div>
    `;
    col0 = document.getElementById('astroCol0');
    col1 = document.getElementById('astroCol1');
  }

  photos.forEach((photo, idx) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.onclick = () => openPhotoLightbox(photo);
    card.innerHTML = `
      <div class="photo-thumb-wrap">
        <img src="${photo.url}" alt="${photo.title}" class="photo-thumb" loading="lazy" onload="this.classList.add('loaded')" onerror="handlePhotoImgError(this)">
        <span class="photo-badge-top">${photo.badge}</span>
        <span class="photo-badge-zoom">🔍 4K</span>
        <div class="photo-overlay-bottom">
          <h4 class="photo-title">${photo.title}</h4>
          <div class="photo-meta-clean">
            <span>🔭 ${photo.telescope}</span>
            <span>📅 ${photo.date || 'Arxiv'}</span>
            ${photo.distance ? `<span>🌌 ${photo.distance}</span>` : ''}
          </div>
        </div>
      </div>
    `;

    // Pinterest masonry taqsimoti:
    // Dastlabki navbatda navbatma-navbat (0, 1), keyin esa bo'yi qisqaroq ustunga qo'shiladi
    if (col0.children.length === 0 && col1.children.length === 0) {
      if (idx % 2 === 0) col0.appendChild(card);
      else col1.appendChild(card);
    } else {
      const h0 = col0.scrollHeight || 0;
      const h1 = col1.scrollHeight || 0;
      if (h0 <= h1) {
        col0.appendChild(card);
      } else {
        col1.appendChild(card);
      }
    }
  });

  setupAstroInfiniteScroll();
}

function handlePhotoImgError(imgEl) {
  if (!imgEl) return;
  imgEl.onerror = null;
  const badSrc = imgEl.src;
  const card = imgEl.closest('.photo-card');
  if (card) {
    card.remove(); // Ochilmagan kartani toza olib tashlaydi — hech qachon bir xil rasm bilan almashtirmaydi!
  }
  if (astroCloudState && astroCloudState.photos) {
    astroCloudState.photos = astroCloudState.photos.filter(p => p.url !== badSrc && p.hdUrl !== badSrc);
  }
  if (currentLightboxPhotosList && currentLightboxPhotosList.length) {
    currentLightboxPhotosList = currentLightboxPhotosList.filter(p => p.url !== badSrc && p.hdUrl !== badSrc);
  }
}

// Cheksiz avtomatik yuklash (Foydalanuvchi hech qanday tugma bosishi shart emas)
let astroScrollObserver = null;
function setupAstroInfiniteScroll() {
  const sentinel = document.getElementById('astroInfiniteSentinel');
  if (!sentinel) return;

  if (astroScrollObserver) {
    astroScrollObserver.disconnect();
  }

  astroScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !astroCloudState.isLoading && astroCloudState.hasMore) {
        loadMoreAstroPhotosFromCloud();
      }
    });
  }, {
    rootMargin: '500px 0px 500px 0px',
    threshold: 0
  });

  astroScrollObserver.observe(sentinel);
}

// Zaxira: Sahifa pastiga yetganda avtomatik yuklash
window.addEventListener('scroll', () => {
  const photoSec = document.getElementById('astroPhotoSection');
  if (!photoSec || photoSec.classList.contains('hidden')) return;
  if (astroCloudState.isLoading || !astroCloudState.hasMore) return;

  const scrollBottom = window.innerHeight + window.scrollY;
  const docHeight = document.documentElement.scrollHeight;
  if (docHeight - scrollBottom < 600) {
    loadMoreAstroPhotosFromCloud();
  }
}, { passive: true });

function loadMoreAstroPhotosFromCloud() {
  if (astroCloudState.isLoading || !astroCloudState.hasMore) return;
  fetchAstroPhotosFromCloud(astroCloudState.page + 1, false);
}

function setAstroTopic(query, btnEl) {
  if (btnEl) {
    document.querySelectorAll('.astro-topic-pill').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
    try {
      btnEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    } catch(e) {}
  }
  const input = document.getElementById('astroCloudSearchInput');
  if (input) input.value = '';

  astroCloudState.query = query;
  fetchAstroPhotosFromCloud(1, true);
}

function executeAstroCloudSearch() {
  const input = document.getElementById('astroCloudSearchInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;

  document.querySelectorAll('.astro-topic-pill').forEach(b => b.classList.remove('active'));
  astroCloudState.query = val;
  fetchAstroPhotosFromCloud(1, true);
}

function handleAstroCloudSearchKey(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    executeAstroCloudSearch();
  }
}

function renderAstroPhotos() {
  if (astroCloudState.photos.length === 0) {
    fetchAstroPhotosFromCloud(1, true);
  }
  setupAstroInfiniteScroll();
}

// ===== TO'LIQ EKRAN RASMLAR TOMOSHA QILISH VA VARAQLASH (LIGHTBOX) =====
let currentLightboxIndex = 0;
let currentLightboxPhotosList = [];

function openPhotoLightbox(photo) {
  const modal = document.getElementById('photoLightboxModal');
  const img = document.getElementById('lightboxImg');
  if (!modal || !img) return;

  // 1. Orqa fon (sahifa) skrollini to'liq qotirib qo'yish
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';

  // 2. Foydalanish uchun barcha rasmlar ro'yxatini olamiz
  if (astroCloudState && astroCloudState.photos && astroCloudState.photos.length) {
    currentLightboxPhotosList = astroCloudState.photos;
  } else {
    currentLightboxPhotosList = [photo];
  }

  // 3. Tanlangan rasmning indeksini aniqlaymiz
  let idx = currentLightboxPhotosList.findIndex(p => p.url === photo.url || (p.id && p.id === photo.id));
  if (idx < 0) idx = 0;
  currentLightboxIndex = idx;

  renderLightboxCurrentPhoto();
  modal.classList.remove('hidden');
}

function renderLightboxCurrentPhoto() {
  const img = document.getElementById('lightboxImg');
  const counter = document.getElementById('lightboxCounter');
  if (!img || !currentLightboxPhotosList.length) return;

  const current = currentLightboxPhotosList[currentLightboxIndex];
  if (!current) return;

  const fullUrl = current.hdUrl || (current.url ? current.url.replace('~medium.', '~large.') : '');

  // Katta rasm topilmasa yoki xatolik bersa (404), avtomatik mavjud medium rasmga qaytarish
  img.onerror = () => {
    if (img.src !== current.url) {
      img.src = current.url;
    }
  };

  img.src = fullUrl || current.url;
  img.alt = current.title || "Kosmik rasm";

  if (counter) {
    counter.textContent = `${currentLightboxIndex + 1} / ${currentLightboxPhotosList.length}`;
  }

  // Rasmga tegishli aniq ilmiy ma'lumotlarni chiqarish
  const titleEl = document.getElementById('lightboxTitle');
  const teleEl = document.getElementById('lightboxTelescope');
  const dateEl = document.getElementById('lightboxDate');
  const distEl = document.getElementById('lightboxDistance');
  const descEl = document.getElementById('lightboxDesc');
  const dlBtn = document.getElementById('lightboxDownloadBtn');

  if (titleEl) titleEl.textContent = current.title || "Koinot Tasviri";
  if (teleEl) teleEl.textContent = `🔭 ${current.telescope || 'NASA'}`;
  if (dateEl) dateEl.textContent = `📅 ${current.date || 'Arxiv'}`;
  if (distEl) {
    if (current.distance) {
      distEl.textContent = `🌌 ${current.distance}`;
      distEl.style.display = 'inline-flex';
    } else {
      distEl.style.display = 'none';
    }
  }
  if (descEl) {
    if (current.desc) {
      descEl.textContent = current.desc;
      descEl.style.display = '-webkit-box';

      // Agar tavsifda inglizcha matn bo'lsa, fon rejimida to'liq o'zbekchaga o'girish
      if (/[a-zA-Z]{5,}/.test(current.desc) && !current._descTranslated) {
        (async () => {
          try {
            const cleanRaw = current.desc.replace(/\.\.\.$/, '');
            const uzDesc = await translateTextToUz(cleanRaw);
            if (uzDesc && uzDesc !== cleanRaw) {
              current.desc = uzDesc;
              current._descTranslated = true;
              if (currentLightboxPhotosList[currentLightboxIndex] === current) {
                descEl.textContent = uzDesc;
              }
            }
          } catch(e) {}
        })();
      }
    } else {
      descEl.style.display = 'none';
    }
  }
  if (dlBtn) {
    dlBtn.href = fullUrl || current.url;
  }

  // Keyingi va oldingi suratlarni oldindan keshga yuklab qo'yish (preloading)
  preloadAdjacentLightboxPhotos();
}

function preloadAdjacentLightboxPhotos() {
  if (!currentLightboxPhotosList || currentLightboxPhotosList.length <= 1) return;
  const nextIdx = (currentLightboxIndex + 1) % currentLightboxPhotosList.length;
  const prevIdx = (currentLightboxIndex - 1 + currentLightboxPhotosList.length) % currentLightboxPhotosList.length;

  const nextPhoto = currentLightboxPhotosList[nextIdx];
  const prevPhoto = currentLightboxPhotosList[prevIdx];

  if (nextPhoto) {
    const nextImg = new Image();
    nextImg.src = nextPhoto.hdUrl || (nextPhoto.url ? nextPhoto.url.replace('~medium.', '~large.') : '');
  }
  if (prevPhoto) {
    const prevImg = new Image();
    prevImg.src = prevPhoto.hdUrl || (prevPhoto.url ? prevPhoto.url.replace('~medium.', '~large.') : '');
  }
}

function nextPhotoLightbox(e) {
  if (e) e.stopPropagation();
  if (!currentLightboxPhotosList || currentLightboxPhotosList.length <= 1) return;
  currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxPhotosList.length;
  renderLightboxCurrentPhoto();
}

function prevPhotoLightbox(e) {
  if (e) e.stopPropagation();
  if (!currentLightboxPhotosList || currentLightboxPhotosList.length <= 1) return;
  currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxPhotosList.length) % currentLightboxPhotosList.length;
  renderLightboxCurrentPhoto();
}

function handleLightboxImageClick(e) {
  if (e) e.stopPropagation();
  const rect = e.currentTarget.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  // Rasmni o'ng tomoniga bosilsa keyingisiga, chap tomoniga bosilsa oldingisiga o'tadi
  if (clickX > rect.width / 2) {
    nextPhotoLightbox();
  } else {
    prevPhotoLightbox();
  }
}

function handleLightboxBackdropClick(e) {
  if (e.target.id === 'photoLightboxModal' || e.target.classList.contains('lightbox-pure-img-wrap')) {
    closePhotoLightbox();
  }
}

function closePhotoLightbox(e) {
  if (e) e.stopPropagation();
  const modal = document.getElementById('photoLightboxModal');
  if (modal) modal.classList.add('hidden');
  const img = document.getElementById('lightboxImg');
  if (img) img.src = '';

  // Orqa fon (sahifa) skrollini qayta tiklash
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
}

// Mishka g'ildiragi (Mouse Wheel) orqali rasmlarni varaqlash (orqa sahifa qimirlamaydi)
let lastLbWheelTime = 0;
window.addEventListener('wheel', (e) => {
  const modal = document.getElementById('photoLightboxModal');
  if (!modal || modal.classList.contains('hidden')) return;

  // Orqa sahifa skroll bo'lishini qat'iy to'xtatish
  e.preventDefault();

  const now = Date.now();
  if (now - lastLbWheelTime < 240) return;

  if (e.deltaY > 15 || e.deltaX > 15) {
    lastLbWheelTime = now;
    nextPhotoLightbox();
  } else if (e.deltaY < -15 || e.deltaX < -15) {
    lastLbWheelTime = now;
    prevPhotoLightbox();
  }
}, { passive: false });

// Telefonlar uchun barmoq bilan o'ngga/chapga surish (Touch Swipe)
let touchStartX = 0;
let touchStartY = 0;

window.addEventListener('touchstart', (e) => {
  const modal = document.getElementById('photoLightboxModal');
  if (!modal || modal.classList.contains('hidden')) return;
  if (e.touches && e.touches.length === 1) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }
}, { passive: true });

window.addEventListener('touchend', (e) => {
  const modal = document.getElementById('photoLightboxModal');
  if (!modal || modal.classList.contains('hidden')) return;
  if (e.changedTouches && e.changedTouches.length === 1) {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    // Gorizontal surish aniqlanganda (kamida 40px)
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      if (diffX < 0) {
        // Chapga surildi -> keyingi rasm
        nextPhotoLightbox();
      } else {
        // O'ngga surildi -> oldingi rasm
        prevPhotoLightbox();
      }
    }
  }
}, { passive: true });

// Klaviatura orqali o'tkazish (ArrowRight, ArrowLeft, Space, Escape, Backspace)
document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('photoLightboxModal');
  if (!modal || modal.classList.contains('hidden')) return;

  if (e.key === 'Escape') {
    closePhotoLightbox();
  } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
    e.preventDefault();
    nextPhotoLightbox();
  } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
    e.preventDefault();
    prevPhotoLightbox();
  }
});

// ==========================================================================
// 📰 ASTRONOMIYA 2: KOSMIK YANGILIKLAR (SPACEFLIGHT NEWS API & RESEACH)
// ==========================================================================
const defaultAstroNews = [
  {
    title: "James Webb koinotning ilk 300 million yiliga oid eng qadimgi galaktikani kashf etdi",
    source: "NASA / ESA / JWST Science",
    date: "Bugun",
    summary: "JADES-GS-z14-0 galaktikasi Katta Portlashdan atigi 290 million yil o'tib paydo bo'lgan bo'lib, uning yorqinligi va massasi zamonaviy kosmologik modellarni qayta ko'rib chiqishga undamoqda.",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    url: "https://www.nasa.gov/missions/webb/"
  },
  {
    title: "NASA Europa Clipper zondi Yupiterning muzli yo'ldoshiga tomon parvozni boshladi",
    source: "NASA JPL",
    date: "Ushbu oy",
    summary: "Yupiterning Yevropa yo'ldoshidagi qalin muz qatlami ostidagi ulkan global okeanda hayot uchun qulay sharoitlar mavjudligini o'rganuvchi eng yirik sayyora missiyasi.",
    img: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&auto=format&fit=crop&q=80",
    url: "https://www.nasa.gov/europa-clipper/"
  },
  {
    title: "Perseverance marsoxodi Jezero kraterida qadimgi organik molekulalar izlarini topdi",
    source: "NASA Mars Exploration",
    date: "Yaqinda",
    summary: "Qadimgi daryo deltasidan olingan tosh namunalari milliardlab yillar avval Marsda mikroorganizmlar mavjud bo'lgan bo'lishi mumkinligidan dalolat beruvchi kimyoviy birikmalarni saqlagan.",
    img: "https://images.unsplash.com/photo-1614728423169-3f65fd722b7e?w=800&auto=format&fit=crop&q=80",
    url: "https://mars.nasa.gov/perseverance/"
  },
  {
    title: "Somon Yo'li markazidagi Sagittarius A* qora tuynugining kuchli magnit maydonlari tasvirlandi",
    source: "Event Horizon Telescope (EHT)",
    date: "Ilmiy hisobot",
    summary: "EHT xalqaro radioteleskoplar tarmog'i galaktikamiz markazidagi 4 million quyosh massasiga ega qora tuynuk atrofidagi qutblangan yorug'lik va kuchli spiral magnit maydonlarini suratga oldi.",
    img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=800&auto=format&fit=crop&q=80",
    url: "https://eventhorizontelescope.org/"
  },
  {
    title: "SpaceX Starship: 120 metrlik super-raketa navbatdagi sinovda to'liq fazoga chiqdi",
    source: "SpaceX Mission Updates",
    date: "Kosmik sanoat",
    summary: "Odamzotni Oy va Marsga eltishga mo'ljallangan tarixdagi eng qudratli raketa tizimi muvaffaqiyatli orbitaga chiqib, qayta qo'nish texnologiyasini namoyish etdi.",
    img: "https://images.unsplash.com/photo-1517976487502-5f65f128e08d?w=800&auto=format&fit=crop&q=80",
    url: "https://www.spacex.com/launches/"
  },
  {
    title: "Astronomlar Yer o'lchamidagi yangi ekzosayyora atmosferasida suv bug'larini aniqladi",
    source: "Astrophysical Journal",
    date: "Ekzosayyoralashunoslik",
    summary: "Yashash zonasida aylanayotgan ekzosayyora spektri tahlil qilinganda suv molekulalari va bulut qatlamlari belgilari qayd etildi, bu koinotda hayot qidiruvida yangi sahifa ochmoqda.",
    img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&auto=format&fit=crop&q=80",
    url: "https://exoplanets.nasa.gov/"
  }
];

let astroNewsList = [...defaultAstroNews];

function renderAstroNews() {
  const grid = document.getElementById('astroNewsGrid');
  if (!grid) return;

  grid.innerHTML = '';
  astroNewsList.forEach(news => {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
      <div class="news-img-box">
        <img src="${news.img}" alt="${news.title}" class="news-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80'">
      </div>
      <div class="news-body">
        <div class="news-meta">
          <span>📡 ${news.source}</span>
          <span>•</span>
          <span>📅 ${news.date}</span>
        </div>
        <h4 class="news-title">${news.title}</h4>
        <p class="news-summary">${news.summary}</p>
        <div class="news-footer">
          <a href="${news.url}" target="_blank" rel="noopener" class="news-read-btn">
            <span>Batafsil o'qish</span> <span>↗</span>
          </a>
          <span style="font-size:11px; color:var(--muted);">Rasmiy Manba</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

async function fetchLiveSpaceNews() {
  const statusEl = document.getElementById('newsSyncStatus');
  if (statusEl) statusEl.textContent = "🔄 Spaceflight News API dan yangilanmoqda...";

  try {
    const res = await fetch('https://api.spaceflightnewsapi.net/v4/articles/?limit=6');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && Array.isArray(data.results) && data.results.length > 0) {
      if (statusEl) statusEl.textContent = "🔄 Kosmik yangiliklar o'zbek tiliga tarjima qilinmoqda...";

      const rawTitles = data.results.map(item => item.title || '');
      const rawSummaries = data.results.map(item => (item.summary || '').slice(0, 180));

      const [transTitles, transSummaries] = await Promise.all([
        translateBatchToUz(rawTitles),
        translateBatchToUz(rawSummaries)
      ]);

      astroNewsList = data.results.map((item, idx) => ({
        title: (transTitles && transTitles[idx]) ? transTitles[idx] : item.title,
        source: item.news_site || 'Kosmik Tadqiqotlar',
        date: item.published_at ? new Date(item.published_at).toLocaleDateString('uz-UZ', { year: 'numeric', month: 'short', day: 'numeric' }) : 'Bugun',
        summary: (transSummaries && transSummaries[idx]) ? (transSummaries[idx] + (transSummaries[idx].endsWith('...') ? '' : '...')) : (item.summary ? (item.summary.slice(0, 160) + '...') : "Batafsil yangilik rasmiy maqolada keltirilgan."),
        img: item.image_url || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
        url: item.url || '#'
      }));
      renderAstroNews();
      if (statusEl) statusEl.textContent = "✅ Jonli yangiliklar o'zbek tilida yangilandi (" + new Date().toLocaleTimeString('uz-UZ', {hour:'2-digit', minute:'2-digit'}) + ")";
      return;
    }
  } catch (err) {
    console.warn("Space news API xatosi:", err);
    if (statusEl) statusEl.textContent = "ℹ️ Zaxiradagi ilmiy yangiliklar faol";
  }
}

// ==========================================================================
// ☄️ ASTRONOMIYA 3: ASTRONOMIK HODISALAR (CALENDAR & LIVE ISS TRACKER)
// ==========================================================================
const defaultAstroEvents = [
  {
    month: "Avgust",
    day: "12-13",
    year: "2026",
    title: "Perseid meteor yomg'iri (Yilning eng yorqin yulduz uchishi)",
    visibility: "O'zbekiston bo'ylab ko'rinadi",
    desc: "Svift-Tattl kometasi changi qoldirgan meteor oqimi. Soatiga 80 dan 100 tagacha «otiluvchi yulduzlar» atmosferada yonib, ajoyib tomoshani hosil qiladi.",
    tip: "Kuzatish maslahati: Shahar chiroqlaridan uzoqda, tun yarmidan keyin shimoliy-sharqiy ufqqa qarang."
  },
  {
    month: "Sentabr",
    day: "21",
    year: "2026",
    title: "Saturn sayyorasining Buyuk Qarama-qarshiligi (Opposition)",
    visibility: "Oddiy teleskopda halqalari ko'rinadi",
    desc: "Saturn Yerdan eng qisqa masofada bo'lib, Quyosh nurlarida maksimal darajada yorqin porlaydi. Uning mashhur halqalari va eng katta yo'ldoshi Titan aniq ko'rinadi.",
    tip: "Kuzatish maslahati: Kichik durbin yoki teleskop yordamida Saturn halqalarini tomosha qilish uchun eng yaxshi tun."
  },
  {
    month: "Oktabr",
    day: "21-22",
    year: "2026",
    title: "Orionid meteor oqimi (Galley kometasi merosi)",
    visibility: "Tungi osmonda ko'rinadi",
    desc: "Mashhur Galley kometasi qoldirgan zarrachalar. Ushbu meteorlar soatiga 66 km tezlikda harakatlanadi va ortidan uzoq vaqt porlovchi yashil izlar qoldiradi.",
    tip: "Kuzatish maslahati: Orion yulduz turkumi atrofida, yarim tundan to tong otguncha kuzating."
  },
  {
    month: "Dekabr",
    day: "13-14",
    year: "2026",
    title: "Geminid meteor yomg'iri (Yilning eng qudratli oqimi)",
    visibility: "Yalang'och ko'z bilan ko'rinadi",
    desc: "Fayton (3200 Phaethon) asteroidi tomonidan yuzaga keladigan kuchli meteor yomg'iri. Soatiga 120 dan ortiq yorqin va sekin harakatlanuvchi rang-barang meteorlar tushadi.",
    tip: "Kuzatish maslahati: Yilning eng intensiv meteor oqimi, tungi soat 02:00 atrofida maksimal cho'qqiga yetadi."
  },
  {
    month: "Fevral",
    day: "17",
    year: "2026",
    title: "Halqasimon Quyosh tutilishi (Ring of Fire)",
    visibility: "Maxsus filtr bilan",
    desc: "Oy Yerga uzoqroq masofada bo'lib, Quyosh diskini to'liq to'sa olmaydi va uning chetlarida «Olovli halqa» hosil bo'ladi.",
    tip: "Kuzatish maslahati: Quyosh tutilishini FAQAT maxsus ISO sertifikatli himoya ko'zoynagi bilan kuzating!"
  },
  {
    month: "Mart",
    day: "03",
    year: "2026",
    title: "To'liq Oy tutilishi («Qonli Oy» hodisasi)",
    visibility: "Oddiy ko'zda to'liq ko'rinadi",
    desc: "Oy to'liq Yer soyasiga (umbra) kiradi. Yer atmosferasi orqali qaytgan qizil spektr nurlari tufayli Oy qon-qizil rangga burkanadi.",
    tip: "Kuzatish maslahati: Durbin yoki optik qurilmalarsiz ham shahar ichidan juda yaxshi ko'rinadi."
  }
];

function renderAstroEvents() {
  const list = document.getElementById('astroEventsList');
  if (!list) return;

  list.innerHTML = '';
  defaultAstroEvents.forEach(ev => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <div class="event-date-box">
        <span class="event-month">${ev.month}</span>
        <span class="event-day">${ev.day}</span>
        <span class="event-year">${ev.year}</span>
      </div>
      <div class="event-details">
        <div class="event-title-row">
          <h4 class="event-title">${ev.title}</h4>
          <span class="event-vis-tag">${ev.visibility}</span>
        </div>
        <p class="event-desc">${ev.desc}</p>
        <div class="event-tip">
          <span>💡</span> <span>${ev.tip}</span>
        </div>
      </div>
    `;
    list.appendChild(card);
  });
}

async function fetchLiveIssPosition() {
  const coordsText = document.getElementById('issCoordsText');
  const badge = document.getElementById('issStatusBadge');
  if (!coordsText) return;

  coordsText.innerHTML = "🛰 Xalqaro Kosmik Stansiyaga jonli so'rov yuborilmoqda...";

  try {
    const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const lat = Number(data.latitude).toFixed(2);
    const lon = Number(data.longitude).toFixed(2);
    const alt = Math.round(data.altitude);
    const vel = Math.round(data.velocity);
    const vis = data.visibility || 'daylight';
    
    coordsText.innerHTML = `<b>Balandlik:</b> ${alt.toLocaleString()} km &nbsp;|&nbsp; <b>Tezlik:</b> ${vel.toLocaleString()} km/soat &nbsp;|&nbsp; <b>Kenglik:</b> ${lat}° &nbsp;|&nbsp; <b>Uzunlik:</b> ${lon}°`;
    if (badge) {
      badge.textContent = `● Jonli Aloqa Faol (${vis === 'daylight' ? '☀️ Kunduzgi hudud' : '🌙 Tungi hudud'})`;
      badge.style.background = '#ecfdf5';
      badge.style.color = '#059669';
    }
  } catch (err) {
    coordsText.innerHTML = "<b>Balandlik:</b> ~420 km &nbsp;|&nbsp; <b>Tezlik:</b> ~27,600 km/soat &nbsp;|&nbsp; <b>Koordinata:</b> 41.31° N, 69.24° E (O'zbekiston ustida)";
    if (badge) {
      badge.textContent = "● Kesh ma'lumotlari";
      badge.style.background = '#fef3c7';
      badge.style.color = '#b45309';
    }
  }
}

// ============================================================
// PROFIL MEDIA PAPKASI (50 MB GACHA VIDEO: SUPABASE BULUT + LOKAL INDEXEDDB)
// ============================================================
const MEDIA_MAX_BYTES = 50 * 1024 * 1024; // 50 MB qat'iy cheklov
const MEDIA_SB_CFG_KEY = 'quiz_media_supabase_cfg_v1';
const MEDIA_IDB_NAME = 'quiz_profile_media_db_v1';
const MEDIA_IDB_STORE = 'videos';

// Agar barcha qurilmalarda avtomatik ishlashi uchun Supabase kalitlari berilsa shu yerga qo'yiladi:
const DEFAULT_SUPABASE_URL = 'https://akypyeqbawczestjkfio.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_OnQyMs_ith_o--rzdOqBbA_Cp3MYXzr';
const DEFAULT_SUPABASE_BUCKET = 'profile-media';

let mediaActiveObjectUrls = [];

function buildSupabaseHeaders(anonKey, extra = {}) {
  const headers = { 'apikey': anonKey, ...extra };
  // Eski JWT (eyJ...) kalitlarda Bearer yuboriladi; yangi sb_publishable_ kalitlarda faqat apikey yetarli
  if (anonKey && anonKey.split('.').length === 3) {
    headers['Authorization'] = `Bearer ${anonKey}`;
  }
  return headers;
}

function getMediaSupabaseConfig() {
  try {
    const raw = localStorage.getItem(MEDIA_SB_CFG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.url && parsed.anonKey) {
        return {
          url: parsed.url.replace(/\/+$/, ''),
          anonKey: parsed.anonKey.trim(),
          bucket: (parsed.bucket || DEFAULT_SUPABASE_BUCKET).trim()
        };
      }
    }
  } catch (e) {}
  if (DEFAULT_SUPABASE_URL && DEFAULT_SUPABASE_ANON_KEY) {
    return {
      url: DEFAULT_SUPABASE_URL.replace(/\/+$/, ''),
      anonKey: DEFAULT_SUPABASE_ANON_KEY.trim(),
      bucket: DEFAULT_SUPABASE_BUCKET
    };
  }
  return null;
}

function getMediaUserFolder() {
  const idRaw = (currentUser && (currentUser.email || currentUser.name)) ? (currentUser.email || currentUser.name) : 'guest';
  return idRaw.trim().toLowerCase().replace(/[^a-z0-9._-]+/g, '_') || 'guest';
}

function formatMediaBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function sanitizeMediaFileName(name) {
  const clean = (name || 'video.mp4').replace(/[^a-zA-Z0-9._-]+/g, '_');
  return clean.slice(-80);
}

function extractDisplayFileName(storedName) {
  return String(storedName || 'video.mp4').replace(/^\d{10,}_/, '');
}

function escapeMediaHtml(str) {
  return String(str || '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

// --- IndexedDB (Lokal zaxira xotira) ---
function openMediaIdb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(MEDIA_IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(MEDIA_IDB_STORE)) {
        const store = db.createObjectStore(MEDIA_IDB_STORE, { keyPath: 'id' });
        store.createIndex('userFolder', 'userFolder', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbSaveVideo(record) {
  const db = await openMediaIdb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_IDB_STORE, 'readwrite');
    tx.objectStore(MEDIA_IDB_STORE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbListVideos(userFolder) {
  const db = await openMediaIdb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_IDB_STORE, 'readonly');
    const idx = tx.objectStore(MEDIA_IDB_STORE).index('userFolder');
    const req = idx.getAll(userFolder);
    req.onsuccess = () => {
      const rows = (req.result || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      resolve(rows);
    };
    req.onerror = () => reject(req.error);
  });
}

async function idbDeleteVideo(id) {
  const db = await openMediaIdb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MEDIA_IDB_STORE, 'readwrite');
    tx.objectStore(MEDIA_IDB_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// --- Audio / Video aniqlash yordamchi funksiyalari ---
const MEDIA_AUDIO_EXTS = new Set(['mp3', 'wav', 'ogg', 'oga', 'm4a', 'aac', 'flac', 'opus', 'wma', 'weba', 'amr']);
const MEDIA_VIDEO_EXTS = new Set(['mp4', 'mov', 'mkv', 'avi', 'm4v', '3gp', 'ogv', 'webm']);

function getMediaFileExt(name) {
  const parts = String(name || '').split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
}

function detectMediaKind(name, mimeType, expectedKind) {
  const mime = String(mimeType || '').toLowerCase();
  const ext = getMediaFileExt(name);
  if (mime.startsWith('audio/')) return 'audio';
  if (mime.startsWith('video/')) {
    if (ext === 'webm' && expectedKind === 'audio') return 'audio';
    return 'video';
  }
  if (MEDIA_AUDIO_EXTS.has(ext)) return 'audio';
  if (ext === 'webm') return expectedKind === 'audio' ? 'audio' : 'video';
  if (MEDIA_VIDEO_EXTS.has(ext)) return 'video';
  return null;
}

function getMediaContentType(file, mediaKind) {
  if (file && file.type && (file.type.startsWith('audio/') || file.type.startsWith('video/'))) {
    return file.type;
  }
  const ext = getMediaFileExt(file && file.name);
  const mimeMap = {
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    ogg: 'audio/ogg',
    oga: 'audio/ogg',
    m4a: 'audio/mp4',
    aac: 'audio/aac',
    flac: 'audio/flac',
    opus: 'audio/opus',
    wma: 'audio/x-ms-wma',
    weba: 'audio/webm',
    amr: 'audio/amr',
    mp4: 'video/mp4',
    mov: 'video/quicktime',
    mkv: 'video/x-matroska',
    avi: 'video/x-msvideo',
    m4v: 'video/x-m4v',
    '3gp': 'video/3gpp',
    ogv: 'video/ogg',
    webm: mediaKind === 'audio' ? 'audio/webm' : 'video/webm'
  };
  if (mimeMap[ext]) return mimeMap[ext];
  return mediaKind === 'audio' ? 'audio/mpeg' : 'video/mp4';
}

// --- Supabase Storage REST API ---
function uploadVideoToSupabase(cfg, file, onProgress, contentType) {
  return new Promise((resolve, reject) => {
    const folder = getMediaUserFolder();
    const objectName = `${Date.now()}_${sanitizeMediaFileName(file.name)}`;
    const fullPath = `${folder}/${objectName}`;
    const encodedPath = fullPath.split('/').map(encodeURIComponent).join('/');
    const endpoint = `${cfg.url}/storage/v1/object/${encodeURIComponent(cfg.bucket)}/${encodedPath}`;
    const resolvedType = contentType || getMediaContentType(file, detectMediaKind(file.name, file.type) || 'video');

    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint, true);
    const hdrs = buildSupabaseHeaders(cfg.anonKey, {
      'Content-Type': resolvedType,
      'x-upsert': 'true'
    });
    Object.keys(hdrs).forEach(k => xhr.setRequestHeader(k, hdrs[k]));

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && typeof onProgress === 'function') {
        onProgress(Math.round((ev.loaded / ev.total) * 100));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve({ fullPath, objectName });
      } else {
        let msg = `HTTP ${xhr.status}`;
        try {
          const errJson = JSON.parse(xhr.responseText);
          msg = errJson.message || errJson.error || msg;
        } catch (e) {}
        reject(new Error(msg));
      }
    };
    xhr.onerror = () => reject(new Error("Tarmoq xatosi (Supabase bilan bog'lanib bo'lmadi)"));
    xhr.send(file);
  });
}

async function listVideosFromSupabase(cfg) {
  const folder = getMediaUserFolder();
  const endpoint = `${cfg.url}/storage/v1/object/list/${encodeURIComponent(cfg.bucket)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: buildSupabaseHeaders(cfg.anonKey, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      prefix: folder,
      limit: 100,
      offset: 0,
      sortBy: { column: 'created_at', order: 'desc' }
    })
  });
  if (!res.ok) {
    throw new Error(`Supabase ro'yxat xatosi (HTTP ${res.status})`);
  }
  const items = await res.json();
  if (!Array.isArray(items)) return [];
  return items
    .filter(item => item && item.name && !item.name.startsWith('.') && item.name !== 'docs' && item.id !== null)
    .map(item => {
      const fullPath = `${folder}/${item.name}`;
      const encodedPath = fullPath.split('/').map(encodeURIComponent).join('/');
      const publicUrl = `${cfg.url}/storage/v1/object/public/${encodeURIComponent(cfg.bucket)}/${encodedPath}`;
      const displayName = extractDisplayFileName(item.name);
      const mime = (item.metadata && item.metadata.mimetype) ? item.metadata.mimetype : '';
      const mediaKind = detectMediaKind(displayName, mime) || 'video';
      return {
        id: fullPath,
        isCloud: true,
        mediaKind,
        name: displayName,
        size: (item.metadata && item.metadata.size) ? item.metadata.size : 0,
        createdAt: item.created_at ? new Date(item.created_at).getTime() : Date.now(),
        streamUrl: publicUrl,
        downloadUrl: `${publicUrl}?download=${encodeURIComponent(displayName)}`
      };
    });
}

async function deleteVideoFromSupabase(cfg, fullPath) {
  const encodedPath = fullPath.split('/').map(encodeURIComponent).join('/');
  const endpoint = `${cfg.url}/storage/v1/object/${encodeURIComponent(cfg.bucket)}/${encodedPath}`;
  const res = await fetch(endpoint, {
    method: 'DELETE',
    headers: buildSupabaseHeaders(cfg.anonKey)
  });
  if (!res.ok) {
    throw new Error(`O'chirish xatosi (HTTP ${res.status})`);
  }
}

// --- UI boshqaruvi ---
function revokeMediaObjectUrls() {
  mediaActiveObjectUrls.forEach(u => {
    try { URL.revokeObjectURL(u); } catch (e) {}
  });
  mediaActiveObjectUrls = [];
}

function updateMediaStorageBadge() {
  const badge = document.getElementById('mediaStorageBadge');
  const cfg = getMediaSupabaseConfig();
  if (!badge) return;
  if (cfg) {
    badge.textContent = '☁️ Bulut ulangan';
    badge.classList.add('is-cloud');
  } else {
    badge.textContent = '💾 Lokal xotira';
    badge.classList.remove('is-cloud');
  }
}

function openMediaFolderModal() {
  if (!currentUser) return;
  closeProfileModal();
  const modal = document.getElementById('mediaFolderModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  updateMediaStorageBadge();
  initMediaDragAndDrop();
  renderMediaVideoList();
}

function closeMediaFolderModal() {
  const modal = document.getElementById('mediaFolderModal');
  if (modal) modal.classList.add('hidden');
  revokeMediaObjectUrls();
  refreshProfileMediaCount();
}

function initMediaDragAndDrop() {
  const zone = document.getElementById('mediaUploadZone');
  if (!zone || zone._dndReady) return;
  zone._dndReady = true;
  ['dragenter', 'dragover'].forEach(evName => {
    zone.addEventListener(evName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.add('drag-over');
    });
  });
  ['dragleave', 'drop'].forEach(evName => {
    zone.addEventListener(evName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.remove('drag-over');
    });
  });
  zone.addEventListener('drop', (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) processMediaVideoUpload(file);
  });
}

function handleMediaVideoSelected(event) {
  const input = event.target;
  const file = input && input.files && input.files[0];
  if (file) {
    processMediaVideoUpload(file, 'video');
  }
  if (input) input.value = '';
}

function handleMediaAudioSelected(event) {
  const input = event.target;
  const file = input && input.files && input.files[0];
  if (file) {
    processMediaVideoUpload(file, 'audio');
  }
  if (input) input.value = '';
}

async function processMediaVideoUpload(file, expectedKind) {
  const mediaKind = detectMediaKind(file.name, file.type, expectedKind);
  if (!mediaKind) {
    alert("⚠️ Faqat video (MP4, WebM, MOV va b.) yoki audio (MP3, WAV, OGG, M4A, AAC, FLAC, OPUS) fayl yuklash mumkin!");
    return;
  }
  if (expectedKind === 'audio' && mediaKind !== 'audio') {
    alert("⚠️ Iltimos, faqat audio fayl tanlang (MP3, WAV, OGG, M4A, AAC, FLAC, OPUS)!");
    return;
  }
  if (expectedKind === 'video' && mediaKind !== 'video') {
    alert("⚠️ Iltimos, faqat video fayl tanlang (MP4, WebM, MOV va boshqalar)!");
    return;
  }
  const isAudio = mediaKind === 'audio';
  const kindLabel = isAudio ? 'Audio' : 'Video';
  if (file.size > MEDIA_MAX_BYTES) {
    alert(`⚠️ ${kindLabel} hajmi ${formatMediaBytes(file.size)} — ruxsat etilgan maksimal chegaradan (50 MB) katta!`);
    return;
  }

  const contentType = getMediaContentType(file, mediaKind);
  const progWrap = document.getElementById('mediaUploadProgressWrap');
  const progBarEl = document.getElementById('mediaUploadProgressBar');
  const progPctEl = document.getElementById('mediaUploadPercent');
  const progTxtEl = document.getElementById('mediaUploadStatusText');

  const setProgress = (pct, label) => {
    if (progWrap) progWrap.classList.remove('hidden');
    if (progBarEl) progBarEl.style.width = `${pct}%`;
    if (progPctEl) progPctEl.textContent = `${pct}%`;
    if (progTxtEl && label) progTxtEl.textContent = label;
  };

  const cfg = getMediaSupabaseConfig();
  try {
    if (cfg) {
      setProgress(5, `☁️ Bulutga yuklanmoqda: ${file.name}`);
      await uploadVideoToSupabase(cfg, file, (pct) => {
        setProgress(pct, `☁️ Bulutga yuklanmoqda: ${file.name}`);
      }, contentType);
      setProgress(100, "✅ Bulutga muvaffaqiyatli yuklandi!");
      showToastNotification(`${kindLabel} bulutga yuklandi! Mobil qurilmada ham ko'rinadi.`);
    } else {
      setProgress(35, `💾 Profilga saqlanmoqda: ${file.name}`);
      await idbSaveVideo({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        userFolder: getMediaUserFolder(),
        name: file.name,
        type: contentType,
        mediaKind,
        size: file.size,
        createdAt: Date.now(),
        blob: file
      });
      setProgress(100, "✅ Profil Media papkasiga saqlab qo'yildi!");
      showToastNotification(`${kindLabel} Media papkasiga saqlandi!`);
    }
    setTimeout(() => {
      if (progWrap) progWrap.classList.add('hidden');
    }, 1400);
    await renderMediaVideoList();
  } catch (err) {
    console.error("Media upload error:", err);
    if (progWrap) progWrap.classList.add('hidden');
    alert(`❌ ${kindLabel} yuklashda xatolik: ${err.message || err}`);
  }
}

async function fetchUserMediaVideos() {
  const cfg = getMediaSupabaseConfig();
  if (cfg) {
    return await listVideosFromSupabase(cfg);
  }
  const rows = await idbListVideos(getMediaUserFolder());
  return rows.map(row => {
    const objUrl = URL.createObjectURL(row.blob);
    mediaActiveObjectUrls.push(objUrl);
    return {
      id: row.id,
      isCloud: false,
      mediaKind: row.mediaKind || detectMediaKind(row.name, row.type) || 'video',
      name: row.name,
      size: row.size,
      createdAt: row.createdAt,
      streamUrl: objUrl,
      downloadUrl: objUrl
    };
  });
}

async function refreshProfileMediaCount() {
  const pill = document.getElementById('profileMediaCount');
  if (!pill) return;
  try {
    const cfg = getMediaSupabaseConfig();
    let count = 0;
    if (cfg) {
      const list = await listVideosFromSupabase(cfg);
      count = list.length;
    } else {
      const rows = await idbListVideos(getMediaUserFolder());
      count = rows.length;
    }
    pill.textContent = `${count} ta`;
  } catch (e) {
    pill.textContent = '0 ta';
  }
}

async function renderMediaVideoList() {
  const listEl = document.getElementById('mediaVideoList');
  const totalEl = document.getElementById('mediaTotalSizeLabel');
  if (!listEl) return;

  revokeMediaObjectUrls();
  listEl.innerHTML = '<div class="media-empty-state">⏳ Media fayllar yuklanmoqda...</div>';

  try {
    const items = await fetchUserMediaVideos();
    const totalBytes = items.reduce((acc, v) => acc + (v.size || 0), 0);
    const audioCount = items.filter(v => v.mediaKind === 'audio').length;
    const videoCount = items.length - audioCount;
    if (totalEl) {
      totalEl.textContent = items.length > 0
        ? `${videoCount} ta video, ${audioCount} ta audio (${formatMediaBytes(totalBytes)})`
        : '0 ta fayl';
    }
    const pill = document.getElementById('profileMediaCount');
    if (pill) pill.textContent = `${items.length} ta`;

    if (items.length === 0) {
      listEl.innerHTML = '<div class="media-empty-state">📁 Media papkasi hozircha bo\'sh. Yuqoridan 50 MB gacha video yoki audio yuklang!</div>';
      return;
    }

    listEl.innerHTML = '';
    items.forEach(v => {
      const isAudio = v.mediaKind === 'audio';
      const card = document.createElement('div');
      card.className = 'media-video-card';
      const dateStr = new Date(v.createdAt).toLocaleDateString('uz-UZ', {
        day: '2-digit', month: '2-digit', year: 'numeric'
      });
      const safeName = escapeMediaHtml(v.name);
      const sizeStr = v.size ? formatMediaBytes(v.size) : '';
      const playerHtml = isAudio
        ? `<div class="media-audio-wrap">
             <span class="media-audio-badge">🎵 Audio</span>
             <audio class="media-audio-player" controls preload="metadata" src="${v.streamUrl}"></audio>
           </div>`
        : `<video class="media-video-player" controls playsinline preload="metadata" src="${v.streamUrl}"></video>`;

      card.innerHTML = `
        ${playerHtml}
        <div class="media-video-footer">
          <div class="media-video-info">
            <div class="media-video-name" title="${safeName}">${safeName}</div>
            <div class="media-video-meta">${sizeStr ? sizeStr + ' • ' : ''}${dateStr}${v.isCloud ? ' • ☁️ Bulut' : ' • 💾 Lokal'}</div>
          </div>
          <div class="media-card-actions">
            <a class="media-btn-download" href="${v.downloadUrl}" download="${safeName}">⬇️ Yuklab olish</a>
            <button type="button" class="media-btn-delete">🗑 O'chirish</button>
          </div>
        </div>
      `;
      const delBtn = card.querySelector('.media-btn-delete');
      if (delBtn) {
        delBtn.onclick = () => deleteMediaVideoItem(v);
      }
      listEl.appendChild(card);
    });
  } catch (err) {
    console.error("Media list error:", err);
    listEl.innerHTML = `<div class="media-empty-state">⚠️ Media fayllarni yuklashda xatolik: ${escapeMediaHtml(err.message || err)}</div>`;
  }
}

async function deleteMediaVideoItem(video) {
  const isAudio = video && video.mediaKind === 'audio';
  const promptText = isAudio
    ? `"${video.name}" audiosini o'chirmoqchimisiz?`
    : `"${video.name}" videosini o'chirmoqchimisiz?`;
  if (!confirm(promptText)) return;
  try {
    const cfg = getMediaSupabaseConfig();
    if (video.isCloud && cfg) {
      await deleteVideoFromSupabase(cfg, video.id);
    } else {
      await idbDeleteVideo(video.id);
    }
    showToastNotification(isAudio ? "Audio o'chirildi." : "Video o'chirildi.");
    await renderMediaVideoList();
  } catch (err) {
    alert(`❌ O'chirishda xatolik: ${err.message || err}`);
  }
}

// ============================================================
// PROFIL HUJJATLAR PAPKASI (PDF, DOCX, XLSX, PPTX, TXT VA BOSHQA HUJJATLAR)
// ============================================================
const DOCS_MAX_BYTES = 50 * 1024 * 1024; // 50 MB
const DOCS_IDB_NAME = 'quiz_profile_docs_db_v1';
const DOCS_IDB_STORE = 'docs';
let docsActiveObjectUrls = [];

function getDocsUserFolder() {
  return `${getMediaUserFolder()}/docs`;
}

function getDocFileExtension(name) {
  const parts = String(name || '').split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
}

function getDocFileIcon(name) {
  const ext = getDocFileExtension(name);
  if (ext === 'pdf') return '📕';
  if (ext === 'doc' || ext === 'docx' || ext === 'odt' || ext === 'rtf') return '📘';
  if (ext === 'xls' || ext === 'xlsx' || ext === 'csv' || ext === 'ods') return '📗';
  if (ext === 'ppt' || ext === 'pptx' || ext === 'odp') return '📙';
  if (ext === 'zip' || ext === 'rar' || ext === '7z') return '🗜️';
  if (ext === 'txt' || ext === 'md') return '📝';
  return '📄';
}

function isAllowedDocumentFile(file) {
  if (!file) return false;
  if (file.type && (file.type.startsWith('video/') || file.type.startsWith('audio/'))) return false;
  const ext = getDocFileExtension(file.name);
  const blockedExts = new Set(['mp4', 'mov', 'avi', 'mkv', 'webm', 'mp3', 'wav', 'exe', 'bat', 'sh']);
  if (blockedExts.has(ext)) return false;
  return true;
}

function openDocsIdb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DOCS_IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(DOCS_IDB_STORE)) {
        const store = db.createObjectStore(DOCS_IDB_STORE, { keyPath: 'id' });
        store.createIndex('userFolder', 'userFolder', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbSaveDoc(record) {
  const db = await openDocsIdb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DOCS_IDB_STORE, 'readwrite');
    tx.objectStore(DOCS_IDB_STORE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbListDocs(userFolder) {
  const db = await openDocsIdb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DOCS_IDB_STORE, 'readonly');
    const idx = tx.objectStore(DOCS_IDB_STORE).index('userFolder');
    const req = idx.getAll(userFolder);
    req.onsuccess = () => {
      const rows = (req.result || []).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      resolve(rows);
    };
    req.onerror = () => reject(req.error);
  });
}

async function idbDeleteDoc(id) {
  const db = await openDocsIdb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DOCS_IDB_STORE, 'readwrite');
    tx.objectStore(DOCS_IDB_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function uploadDocToSupabase(cfg, file, onProgress) {
  return new Promise((resolve, reject) => {
    const folder = getDocsUserFolder();
    const objectName = `${Date.now()}_${sanitizeMediaFileName(file.name || 'document')}`;
    const fullPath = `${folder}/${objectName}`;
    const encodedPath = fullPath.split('/').map(encodeURIComponent).join('/');
    const endpoint = `${cfg.url}/storage/v1/object/${encodeURIComponent(cfg.bucket)}/${encodedPath}`;

    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint, true);
    const hdrs = buildSupabaseHeaders(cfg.anonKey, {
      'Content-Type': file.type || 'application/octet-stream',
      'x-upsert': 'true'
    });
    Object.keys(hdrs).forEach(k => xhr.setRequestHeader(k, hdrs[k]));

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && typeof onProgress === 'function') {
        onProgress(Math.round((ev.loaded / ev.total) * 100));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve({ fullPath, objectName });
      } else {
        let msg = `HTTP ${xhr.status}`;
        try {
          const errJson = JSON.parse(xhr.responseText);
          msg = errJson.message || errJson.error || msg;
        } catch (e) {}
        reject(new Error(msg));
      }
    };
    xhr.onerror = () => reject(new Error("Tarmoq xatosi (Supabase bilan bog'lanib bo'lmadi)"));
    xhr.send(file);
  });
}

async function listDocsFromSupabase(cfg) {
  const folder = getDocsUserFolder();
  const endpoint = `${cfg.url}/storage/v1/object/list/${encodeURIComponent(cfg.bucket)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: buildSupabaseHeaders(cfg.anonKey, { 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      prefix: folder,
      limit: 100,
      offset: 0,
      sortBy: { column: 'created_at', order: 'desc' }
    })
  });
  if (!res.ok) {
    throw new Error(`Supabase ro'yxat xatosi (HTTP ${res.status})`);
  }
  const items = await res.json();
  if (!Array.isArray(items)) return [];
  return items
    .filter(item => item && item.name && !item.name.startsWith('.') && item.id !== null)
    .map(item => {
      const fullPath = `${folder}/${item.name}`;
      const encodedPath = fullPath.split('/').map(encodeURIComponent).join('/');
      const publicUrl = `${cfg.url}/storage/v1/object/public/${encodeURIComponent(cfg.bucket)}/${encodedPath}`;
      const displayName = extractDisplayFileName(item.name);
      return {
        id: fullPath,
        isCloud: true,
        name: displayName,
        size: (item.metadata && item.metadata.size) ? item.metadata.size : 0,
        createdAt: item.created_at ? new Date(item.created_at).getTime() : Date.now(),
        viewUrl: publicUrl,
        downloadUrl: `${publicUrl}?download=${encodeURIComponent(displayName)}`
      };
    });
}

function revokeDocsObjectUrls() {
  docsActiveObjectUrls.forEach(u => {
    try { URL.revokeObjectURL(u); } catch (e) {}
  });
  docsActiveObjectUrls = [];
}

function updateDocsStorageBadge() {
  const badge = document.getElementById('docsStorageBadge');
  const cfg = getMediaSupabaseConfig();
  if (!badge) return;
  if (cfg) {
    badge.textContent = '☁️ Bulut ulangan';
    badge.classList.add('is-cloud');
  } else {
    badge.textContent = '💾 Lokal xotira';
    badge.classList.remove('is-cloud');
  }
}

function openDocsFolderModal() {
  if (!currentUser) return;
  closeProfileModal();
  const modal = document.getElementById('docsFolderModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  updateDocsStorageBadge();
  initDocsDragAndDrop();
  renderDocsFileList();
}

function closeDocsFolderModal() {
  const modal = document.getElementById('docsFolderModal');
  if (modal) modal.classList.add('hidden');
  revokeDocsObjectUrls();
  refreshProfileDocsCount();
}

function initDocsDragAndDrop() {
  const zone = document.getElementById('docsUploadZone');
  if (!zone || zone._dndReady) return;
  zone._dndReady = true;
  ['dragenter', 'dragover'].forEach(evName => {
    zone.addEventListener(evName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.add('drag-over');
    });
  });
  ['dragleave', 'drop'].forEach(evName => {
    zone.addEventListener(evName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.remove('drag-over');
    });
  });
  zone.addEventListener('drop', (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) processDocFileUpload(file);
  });
}

function handleDocFileSelected(event) {
  const input = event.target;
  const file = input && input.files && input.files[0];
  if (file) {
    processDocFileUpload(file);
  }
  if (input) input.value = '';
}

async function processDocFileUpload(file) {
  if (!isAllowedDocumentFile(file)) {
    alert("⚠️ Iltimos, hujjat faylini tanlang (PDF, DOC, DOCX, XLSX, PPTX, TXT va boshqalar)!");
    return;
  }
  if (file.size > DOCS_MAX_BYTES) {
    alert(`⚠️ Hujjat hajmi ${formatMediaBytes(file.size)} — ruxsat etilgan maksimal chegaradan (50 MB) katta!`);
    return;
  }

  const progWrap = document.getElementById('docsUploadProgressWrap');
  const progBarEl = document.getElementById('docsUploadProgressBar');
  const progPctEl = document.getElementById('docsUploadPercent');
  const progTxtEl = document.getElementById('docsUploadStatusText');

  const setProgress = (pct, label) => {
    if (progWrap) progWrap.classList.remove('hidden');
    if (progBarEl) progBarEl.style.width = `${pct}%`;
    if (progPctEl) progPctEl.textContent = `${pct}%`;
    if (progTxtEl && label) progTxtEl.textContent = label;
  };

  const cfg = getMediaSupabaseConfig();
  try {
    if (cfg) {
      setProgress(5, `☁️ Bulutga yuklanmoqda: ${file.name}`);
      await uploadDocToSupabase(cfg, file, (pct) => {
        setProgress(pct, `☁️ Bulutga yuklanmoqda: ${file.name}`);
      });
      setProgress(100, "✅ Hujjat bulutga muvaffaqiyatli yuklandi!");
      showToastNotification("Hujjat bulutga yuklandi! Mobil qurilmada ham ko'rinadi.");
    } else {
      setProgress(35, `💾 Profilga saqlanmoqda: ${file.name}`);
      await idbSaveDoc({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        userFolder: getDocsUserFolder(),
        name: file.name,
        type: file.type || 'application/octet-stream',
        size: file.size,
        createdAt: Date.now(),
        blob: file
      });
      setProgress(100, "✅ Hujjatlar papkasiga saqlab qo'yildi!");
      showToastNotification("Hujjat saqlandi!");
    }
    setTimeout(() => {
      if (progWrap) progWrap.classList.add('hidden');
    }, 1400);
    await renderDocsFileList();
  } catch (err) {
    console.error("Docs upload error:", err);
    if (progWrap) progWrap.classList.add('hidden');
    alert(`❌ Hujjat yuklashda xatolik: ${err.message || err}`);
  }
}

async function fetchUserDocs() {
  const cfg = getMediaSupabaseConfig();
  if (cfg) {
    return await listDocsFromSupabase(cfg);
  }
  const rows = await idbListDocs(getDocsUserFolder());
  return rows.map(row => {
    const objUrl = URL.createObjectURL(row.blob);
    docsActiveObjectUrls.push(objUrl);
    return {
      id: row.id,
      isCloud: false,
      name: row.name,
      size: row.size,
      createdAt: row.createdAt,
      viewUrl: objUrl,
      downloadUrl: objUrl
    };
  });
}

async function refreshProfileDocsCount() {
  const pill = document.getElementById('profileDocsCount');
  if (!pill) return;
  try {
    const cfg = getMediaSupabaseConfig();
    let count = 0;
    if (cfg) {
      const list = await listDocsFromSupabase(cfg);
      count = list.length;
    } else {
      const rows = await idbListDocs(getDocsUserFolder());
      count = rows.length;
    }
    pill.textContent = `${count} ta`;
  } catch (e) {
    pill.textContent = '0 ta';
  }
}

async function renderDocsFileList() {
  const listEl = document.getElementById('docsFileList');
  const totalEl = document.getElementById('docsTotalSizeLabel');
  if (!listEl) return;

  revokeDocsObjectUrls();
  listEl.innerHTML = '<div class="media-empty-state">⏳ Hujjatlar yuklanmoqda...</div>';

  try {
    const docs = await fetchUserDocs();
    const totalBytes = docs.reduce((acc, d) => acc + (d.size || 0), 0);
    if (totalEl) {
      totalEl.textContent = docs.length > 0
        ? `${docs.length} ta hujjat (${formatMediaBytes(totalBytes)})`
        : '0 ta hujjat';
    }
    const pill = document.getElementById('profileDocsCount');
    if (pill) pill.textContent = `${docs.length} ta`;

    if (docs.length === 0) {
      listEl.innerHTML = '<div class="media-empty-state">📄 Hujjatlar papkasi hozircha bo\'sh. Yuqoridan PDF, DOCX yoki boshqa hujjat yuklang!</div>';
      return;
    }

    listEl.innerHTML = '';
    docs.forEach(d => {
      const card = document.createElement('div');
      card.className = 'media-video-card';
      const dateStr = new Date(d.createdAt).toLocaleDateString('uz-UZ', {
        day: '2-digit', month: '2-digit', year: 'numeric'
      });
      const safeName = escapeMediaHtml(d.name);
      const sizeStr = d.size ? formatMediaBytes(d.size) : '';
      const ext = getDocFileExtension(d.name);
      const icon = getDocFileIcon(d.name);
      const extPill = ext ? `<span class="doc-ext-pill">${escapeMediaHtml(ext)}</span>` : '';
      card.innerHTML = `
        <div class="doc-item-row">
          <div class="doc-item-left">
            <span class="doc-type-icon">${icon}</span>
            <div class="media-video-info">
              <div class="media-video-name" title="${safeName}">${safeName}</div>
              <div class="media-video-meta">${extPill}${sizeStr ? sizeStr + ' • ' : ''}${dateStr}${d.isCloud ? ' • ☁️ Bulut' : ' • 💾 Lokal'}</div>
            </div>
          </div>
          <div class="media-card-actions">
            <a class="doc-btn-open" href="${d.viewUrl}" target="_blank" rel="noopener noreferrer">👁 Ochish</a>
            <a class="media-btn-download" href="${d.downloadUrl}" download="${safeName}">⬇️ Yuklab olish</a>
            <button type="button" class="media-btn-delete">🗑 O'chirish</button>
          </div>
        </div>
      `;
      const delBtn = card.querySelector('.media-btn-delete');
      if (delBtn) {
        delBtn.onclick = () => deleteDocFileItem(d);
      }
      listEl.appendChild(card);
    });
  } catch (err) {
    console.error("Docs list error:", err);
    listEl.innerHTML = `<div class="media-empty-state">⚠️ Hujjatlarni yuklashda xatolik: ${escapeMediaHtml(err.message || err)}</div>`;
  }
}

async function deleteDocFileItem(doc) {
  if (!confirm(`"${doc.name}" hujjatini o'chirmoqchimisiz?`)) return;
  try {
    const cfg = getMediaSupabaseConfig();
    if (doc.isCloud && cfg) {
      await deleteVideoFromSupabase(cfg, doc.id);
    } else {
      await idbDeleteDoc(doc.id);
    }
    showToastNotification("Hujjat o'chirildi.");
    await renderDocsFileList();
  } catch (err) {
    alert(`❌ O'chirishda xatolik: ${err.message || err}`);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  init();
  initFluidNavEvents();
  setTimeout(() => {
    initFluidNavPosition();
    initGoogleIdentityServices();
  }, 100);
});

window.addEventListener('load', () => {
  initGoogleIdentityServices();
});
