/* Umumiy psixologiya fanidan to'liq testlar bazasi (338 ta savol) */
const defaultPsychologyQuestions = [
  {
    "id": 1,
    "origNum": 1,
    "uz": "Laboratoriya tajribasi qayerda o‘tkaziladi?",
    "ru": "Laboratoriya tajribasi qayerda o‘tkaziladi?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Laboratoriyada",
        "ru": "Laboratoriyada",
        "isCorrect": true
      },
      {
        "uz": "Tabiatda",
        "ru": "Tabiatda",
        "isCorrect": false
      },
      {
        "uz": "Dalada",
        "ru": "Dalada",
        "isCorrect": false
      },
      {
        "uz": "Ko‘chada",
        "ru": "Ko‘chada",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 2,
    "origNum": 2,
    "uz": "Insonning intellektual xatti-harakati ya’ni xulq-atvori qanday aktdan iborat?",
    "ru": "Insonning intellektual xatti-harakati ya’ni xulq-atvori qanday aktdan iborat?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Aql-idrok",
        "ru": "Aql-idrok",
        "isCorrect": true
      },
      {
        "uz": "Mas’uliyat",
        "ru": "Mas’uliyat",
        "isCorrect": false
      },
      {
        "uz": "Imon",
        "ru": "Imon",
        "isCorrect": false
      },
      {
        "uz": "Tuyg‘u",
        "ru": "Tuyg‘u",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 3,
    "origNum": 3,
    "uz": "Analizatorlarning roli qanday?",
    "ru": "Analizatorlarning roli qanday?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Tahlil va sintez",
        "ru": "Tahlil va sintez",
        "isCorrect": true
      },
      {
        "uz": "Qabul qilish",
        "ru": "Qabul qilish",
        "isCorrect": false
      },
      {
        "uz": "Infektsiyani yuqtirish",
        "ru": "Infektsiyani yuqtirish",
        "isCorrect": false
      },
      {
        "uz": "Tekshirish",
        "ru": "Tekshirish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 4,
    "origNum": 4,
    "uz": "Idrokning mazmuni nimalar bilan aniqlanadi?",
    "ru": "Idrokning mazmuni nimalar bilan aniqlanadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Vazifa, motiv",
        "ru": "Vazifa, motiv",
        "isCorrect": true
      },
      {
        "uz": "Maqsad",
        "ru": "Maqsad",
        "isCorrect": false
      },
      {
        "uz": "Ehtiyoj",
        "ru": "Ehtiyoj",
        "isCorrect": false
      },
      {
        "uz": "Intilish",
        "ru": "Intilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 5,
    "origNum": 5,
    "uz": "Tashqi dunyo inson ongiga qanday kanallar orqali kirib boradi?",
    "ru": "Tashqi dunyo inson ongiga qanday kanallar orqali kirib boradi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sezgi organlari",
        "ru": "Sezgi organlari",
        "isCorrect": true
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      },
      {
        "uz": "Ko‘z",
        "ru": "Ko‘z",
        "isCorrect": false
      },
      {
        "uz": "Nervlar",
        "ru": "Nervlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 6,
    "origNum": 6,
    "uz": "Analizator nechta qism iborat?",
    "ru": "Analizator nechta qism iborat?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "3",
        "ru": "3",
        "isCorrect": true
      },
      {
        "uz": "1",
        "ru": "1",
        "isCorrect": false
      },
      {
        "uz": "2",
        "ru": "2",
        "isCorrect": false
      },
      {
        "uz": "5",
        "ru": "5",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 7,
    "origNum": 7,
    "uz": "Moddiy muhitning tanaga ta’siri natijasi nima deb ataladi?",
    "ru": "Moddiy muhitning tanaga ta’siri natijasi nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": true
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Aql",
        "ru": "Aql",
        "isCorrect": false
      },
      {
        "uz": "Orzu",
        "ru": "Orzu",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 8,
    "origNum": 8,
    "uz": "Tilning eng muhim funktsiyalaridan biri?",
    "ru": "Tilning eng muhim funktsiyalaridan biri?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Asosiy aloqa vositasi",
        "ru": "Asosiy aloqa vositasi",
        "isCorrect": true
      },
      {
        "uz": "Munosabat",
        "ru": "Munosabat",
        "isCorrect": false
      },
      {
        "uz": "Nutq",
        "ru": "Nutq",
        "isCorrect": false
      },
      {
        "uz": "O‘qish",
        "ru": "O‘qish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 9,
    "origNum": 9,
    "uz": "Idrok jarayoni nima orqali amalga oshiriladi?",
    "ru": "Idrok jarayoni nima orqali amalga oshiriladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Analizatorlar",
        "ru": "Analizatorlar",
        "isCorrect": true
      },
      {
        "uz": "Intuitsiya",
        "ru": "Intuitsiya",
        "isCorrect": false
      },
      {
        "uz": "Tafakkur",
        "ru": "Tafakkur",
        "isCorrect": false
      },
      {
        "uz": "Nutq",
        "ru": "Nutq",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 10,
    "origNum": 10,
    "uz": "Stimulning bitta analizatorga ta’siri tufayli boshqa analizatorga xos hissiyotning paydo bo‘lishi nima deyiladi?",
    "ru": "Stimulning bitta analizatorga ta’siri tufayli boshqa analizatorga xos hissiyotning paydo bo‘lishi nima deyiladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sinesteziya",
        "ru": "Sinesteziya",
        "isCorrect": true
      },
      {
        "uz": "Moslashuv",
        "ru": "Moslashuv",
        "isCorrect": false
      },
      {
        "uz": "Harakat",
        "ru": "Harakat",
        "isCorrect": false
      },
      {
        "uz": "Ko‘zgu",
        "ru": "Ko‘zgu",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 11,
    "origNum": 11,
    "uz": "Narsalar va hodisalarni yaxlit tasvir sifatida aks ettiriradigan psixik jarayonni aniqlang.",
    "ru": "Narsalar va hodisalarni yaxlit tasvir sifatida aks ettiriradigan psixik jarayonni aniqlang.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": true
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      },
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 12,
    "origNum": 12,
    "uz": "Stimul ta’sirida sezgi organlarining sezgirligini o‘zgarishi qanday nomlanadi?",
    "ru": "Stimul ta’sirida sezgi organlarining sezgirligini o‘zgarishi qanday nomlanadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Moslashuv",
        "ru": "Moslashuv",
        "isCorrect": true
      },
      {
        "uz": "Sinesteziya",
        "ru": "Sinesteziya",
        "isCorrect": false
      },
      {
        "uz": "Sensibilizatsiya",
        "ru": "Sensibilizatsiya",
        "isCorrect": false
      },
      {
        "uz": "Sezuvchanlik",
        "ru": "Sezuvchanlik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 13,
    "origNum": 13,
    "uz": "Idrok shakllari qaysi qatorda to’g’ri ko’rsatilgan?",
    "ru": "Idrok shakllari qaysi qatorda to’g’ri ko’rsatilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Harakat, fazo-makon, vaqt",
        "ru": "Harakat, fazo-makon, vaqt",
        "isCorrect": true
      },
      {
        "uz": "Yaxlitlik, tuzilmaviylik, konstantlik",
        "ru": "Yaxlitlik, tuzilmaviylik, konstantlik",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyoriy, ixtiyorsiz, ixtiyoriydan keyingi",
        "ru": "Ixtiyoriy, ixtiyorsiz, ixtiyoriydan keyingi",
        "isCorrect": false
      },
      {
        "uz": "Produktiv va reproduktiv",
        "ru": "Produktiv va reproduktiv",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 14,
    "origNum": 14,
    "uz": "Subyektni idrok etish nimaga bog‘liq?",
    "ru": "Subyektni idrok etish nimaga bog‘liq?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Tajribaga",
        "ru": "Tajribaga",
        "isCorrect": true
      },
      {
        "uz": "Atrof-muhitga",
        "ru": "Atrof-muhitga",
        "isCorrect": false
      },
      {
        "uz": "Emotsional holatga",
        "ru": "Emotsional holatga",
        "isCorrect": false
      },
      {
        "uz": "Tafakkur",
        "ru": "Tafakkur",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 15,
    "origNum": 15,
    "uz": "Idrok insonning aqliy hayoti mazmuniga va shaxsning o‘ziga xos xususiyatlariga bog‘liqligi qanday nomlanadi?",
    "ru": "Idrok insonning aqliy hayoti mazmuniga va shaxsning o‘ziga xos xususiyatlariga bog‘liqligi qanday nomlanadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Appersepsiya",
        "ru": "Appersepsiya",
        "isCorrect": true
      },
      {
        "uz": "Temperament",
        "ru": "Temperament",
        "isCorrect": false
      },
      {
        "uz": "Xarakter",
        "ru": "Xarakter",
        "isCorrect": false
      },
      {
        "uz": "Gipperbolizatsiya",
        "ru": "Gipperbolizatsiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 16,
    "origNum": 16,
    "uz": "Intervyu, anketa, hujjatlarni o‘rganish usullari qaysi usullar(metodlar) guruhiga kiradi?",
    "ru": "Intervyu, anketa, hujjatlarni o‘rganish usullari qaysi usullar(metodlar) guruhiga kiradi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Yordamchi",
        "ru": "Yordamchi",
        "isCorrect": true
      },
      {
        "uz": "Asosiy",
        "ru": "Asosiy",
        "isCorrect": false
      },
      {
        "uz": "Umumiy",
        "ru": "Umumiy",
        "isCorrect": false
      },
      {
        "uz": "Xususiy",
        "ru": "Xususiy",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 17,
    "origNum": 17,
    "uz": "Temperament, xarakter, qobiliyat qanday tipologik xususiyatlarga ega?",
    "ru": "Temperament, xarakter, qobiliyat qanday tipologik xususiyatlarga ega?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Individual",
        "ru": "Individual",
        "isCorrect": true
      },
      {
        "uz": "Shaxsiy",
        "ru": "Shaxsiy",
        "isCorrect": false
      },
      {
        "uz": "Tipologik",
        "ru": "Tipologik",
        "isCorrect": false
      },
      {
        "uz": "Fiziologik",
        "ru": "Fiziologik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 18,
    "origNum": 18,
    "uz": "Asosiy usullarga qanday usullar kiradi?",
    "ru": "Asosiy usullarga qanday usullar kiradi?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Kuzatish va tajriba",
        "ru": "Kuzatish va tajriba",
        "isCorrect": true
      },
      {
        "uz": "Savolnoma",
        "ru": "Savolnoma",
        "isCorrect": false
      },
      {
        "uz": "Suhbat",
        "ru": "Suhbat",
        "isCorrect": false
      },
      {
        "uz": "Sinov",
        "ru": "Sinov",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 19,
    "origNum": 19,
    "uz": "Eksperimental usul turini belgilang?",
    "ru": "Eksperimental usul turini belgilang?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Laboratoriya",
        "ru": "Laboratoriya",
        "isCorrect": true
      },
      {
        "uz": "Sotsiometriya",
        "ru": "Sotsiometriya",
        "isCorrect": false
      },
      {
        "uz": "Aqliy qobiliyat testi",
        "ru": "Aqliy qobiliyat testi",
        "isCorrect": false
      },
      {
        "uz": "Suhbat",
        "ru": "Suhbat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 20,
    "origNum": 20,
    "uz": "Umumiy maqsadlar asosida birgalikdagi faoliyatni amalga oshiradigan odamlar guruhining nomi nima?",
    "ru": "Umumiy maqsadlar asosida birgalikdagi faoliyatni amalga oshiradigan odamlar guruhining nomi nima?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Jamoa",
        "ru": "Jamoa",
        "isCorrect": true
      },
      {
        "uz": "Guruh",
        "ru": "Guruh",
        "isCorrect": false
      },
      {
        "uz": "To‘da",
        "ru": "To‘da",
        "isCorrect": false
      },
      {
        "uz": "Mahalla",
        "ru": "Mahalla",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 21,
    "origNum": 21,
    "uz": "Odamning ongida ilgaridan bor bo‘lgan vaqtli aloqalarning qaytadan tiklanishi va bir-biri bilan yangicha qo‘shilishi orqali narsa va hodisalarning yangi obrazlarini hosil qilish nima deb ataladi?",
    "ru": "Odamning ongida ilgaridan bor bo‘lgan vaqtli aloqalarning qaytadan tiklanishi va bir-biri bilan yangicha qo‘shilishi orqali narsa va hodisalarning yangi obrazlarini hosil qilish nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Xayol",
        "ru": "Xayol",
        "isCorrect": true
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "His qilish",
        "ru": "His qilish",
        "isCorrect": false
      },
      {
        "uz": "Tafakkur",
        "ru": "Tafakkur",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 22,
    "origNum": 22,
    "uz": "……….. deganda - oliy darajadagi materiyaning (miyaning)xususiyati tushunilib, u ob’ektiv borliqni aks ettirilishida namoyon bo‘ladi. Nuqtalar o‘rnini to‘ldiring.",
    "ru": "……….. deganda - oliy darajadagi materiyaning (miyaning)xususiyati tushunilib, u ob’ektiv borliqni aks ettirilishida namoyon bo‘ladi. Nuqtalar o‘rnini to‘ldiring.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Psixika",
        "ru": "Psixika",
        "isCorrect": true
      },
      {
        "uz": "Mahorat",
        "ru": "Mahorat",
        "isCorrect": false
      },
      {
        "uz": "Aql-idrok",
        "ru": "Aql-idrok",
        "isCorrect": false
      },
      {
        "uz": "Instinkt",
        "ru": "Instinkt",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 23,
    "origNum": 23,
    "uz": "………... - aqliy faoliyatning atrof-muhit ob’ektlari va hodisalariga yo‘naltirilganligi. Nuqtalar o‘rnini to‘ldiring.",
    "ru": "………... - aqliy faoliyatning atrof-muhit ob’ektlari va hodisalariga yo‘naltirilganligi. Nuqtalar o‘rnini to‘ldiring.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": true
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": false
      },
      {
        "uz": "Tasavvur",
        "ru": "Tasavvur",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 24,
    "origNum": 24,
    "uz": "Diqqatning o‘zgarishi qancha davom etadi?",
    "ru": "Diqqatning o‘zgarishi qancha davom etadi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "3-12 soniya",
        "ru": "3-12 soniya",
        "isCorrect": true
      },
      {
        "uz": "10 soniya",
        "ru": "10 soniya",
        "isCorrect": false
      },
      {
        "uz": "1,5-2,5 soniya",
        "ru": "1,5-2,5 soniya",
        "isCorrect": false
      },
      {
        "uz": "1 soniya",
        "ru": "1 soniya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 25,
    "origNum": 25,
    "uz": "Maktabgacha yoshdagi bolalarda e'tiborni rivojlantirish uchun qanday faoliyat muhim hisoblanadi?",
    "ru": "Maktabgacha yoshdagi bolalarda e'tiborni rivojlantirish uchun qanday faoliyat muhim hisoblanadi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "O‘yin",
        "ru": "O‘yin",
        "isCorrect": true
      },
      {
        "uz": "Uyqu",
        "ru": "Uyqu",
        "isCorrect": false
      },
      {
        "uz": "Sport",
        "ru": "Sport",
        "isCorrect": false
      },
      {
        "uz": "Mehnat",
        "ru": "Mehnat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 26,
    "origNum": 26,
    "uz": "Belgilarning o‘ziga xos tizimi?",
    "ru": "Belgilarning o‘ziga xos tizimi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Til",
        "ru": "Til",
        "isCorrect": true
      },
      {
        "uz": "Fikrlash",
        "ru": "Fikrlash",
        "isCorrect": false
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      },
      {
        "uz": "Nutq",
        "ru": "Nutq",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 27,
    "origNum": 27,
    "uz": "Murakkab faoliyatni muvaffaqiyatli, mustaqil va o‘ziga xos tarzda bajarishga imkon beradigan qobiliyat tizimi nima deb ataladi?",
    "ru": "Murakkab faoliyatni muvaffaqiyatli, mustaqil va o‘ziga xos tarzda bajarishga imkon beradigan qobiliyat tizimi nima deb ataladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Iste'dod",
        "ru": "Iste'dod",
        "isCorrect": true
      },
      {
        "uz": "Qiziqish",
        "ru": "Qiziqish",
        "isCorrect": false
      },
      {
        "uz": "Qobiliyat",
        "ru": "Qobiliyat",
        "isCorrect": false
      },
      {
        "uz": "Iqtidorlilik",
        "ru": "Iqtidorlilik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 28,
    "origNum": 28,
    "uz": "Iste'dodlarning uyg‘onishi nimaga bog‘liq?",
    "ru": "Iste'dodlarning uyg‘onishi nimaga bog‘liq?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Ijtimoiy sharoitlar",
        "ru": "Ijtimoiy sharoitlar",
        "isCorrect": true
      },
      {
        "uz": "Qobiliyat",
        "ru": "Qobiliyat",
        "isCorrect": false
      },
      {
        "uz": "Irsiyat",
        "ru": "Irsiyat",
        "isCorrect": false
      },
      {
        "uz": "Genlar",
        "ru": "Genlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 29,
    "origNum": 29,
    "uz": "Ob’ektlar va hodisalarni ular orasidagi o‘xshashlik va farqlarning xususiyatlarini topishda qaysi tafakkur operatsiyasi ishtirok etadi?",
    "ru": "Ob’ektlar va hodisalarni ular orasidagi o‘xshashlik va farqlarning xususiyatlarini topishda qaysi tafakkur operatsiyasi ishtirok etadi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Taqqoslash",
        "ru": "Taqqoslash",
        "isCorrect": true
      },
      {
        "uz": "Umumlashtirish",
        "ru": "Umumlashtirish",
        "isCorrect": false
      },
      {
        "uz": "Abstraktsiya",
        "ru": "Abstraktsiya",
        "isCorrect": false
      },
      {
        "uz": "Konkretlashtirish",
        "ru": "Konkretlashtirish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 30,
    "origNum": 30,
    "uz": "Qobiliyatli bolalar qaysi sinflarda o‘qiydilar?",
    "ru": "Qobiliyatli bolalar qaysi sinflarda o‘qiydilar?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Iqtidorli bolalar sinifida",
        "ru": "Iqtidorli bolalar sinifida",
        "isCorrect": true
      },
      {
        "uz": "Maxsus bolalar sinfida",
        "ru": "Maxsus bolalar sinfida",
        "isCorrect": false
      },
      {
        "uz": "Oddiy sinifda",
        "ru": "Oddiy sinifda",
        "isCorrect": false
      },
      {
        "uz": "Yordam berish sinifida",
        "ru": "Yordam berish sinifida",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 31,
    "origNum": 31,
    "uz": "Iqtidor yuzaga chiqishida asosiy ahamiyat kasb etuvchi omil nima)",
    "ru": "Iqtidor yuzaga chiqishida asosiy ahamiyat kasb etuvchi omil nima)",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Mos faoliyat",
        "ru": "Mos faoliyat",
        "isCorrect": true
      },
      {
        "uz": "Iste’dod",
        "ru": "Iste’dod",
        "isCorrect": false
      },
      {
        "uz": "Tarbiya",
        "ru": "Tarbiya",
        "isCorrect": false
      },
      {
        "uz": "Ta’lim",
        "ru": "Ta’lim",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 32,
    "origNum": 32,
    "uz": "Inson qobiliyatlarini rivojlantirishda muhim omil nima?",
    "ru": "Inson qobiliyatlarini rivojlantirishda muhim omil nima?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Qiziqish",
        "ru": "Qiziqish",
        "isCorrect": true
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      },
      {
        "uz": "Ehtiyoj",
        "ru": "Ehtiyoj",
        "isCorrect": false
      },
      {
        "uz": "Maqsad",
        "ru": "Maqsad",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 33,
    "origNum": 33,
    "uz": "Vakillik, fantaziya, orzu, istak-bu tushunchalar qanday tasavvur turiga kiradi?",
    "ru": "Vakillik, fantaziya, orzu, istak-bu tushunchalar qanday tasavvur turiga kiradi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Passiv",
        "ru": "Passiv",
        "isCorrect": true
      },
      {
        "uz": "Ob’ektiv",
        "ru": "Ob’ektiv",
        "isCorrect": false
      },
      {
        "uz": "Ijodiy",
        "ru": "Ijodiy",
        "isCorrect": false
      },
      {
        "uz": "Qayta yaratish",
        "ru": "Qayta yaratish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 34,
    "origNum": 34,
    "uz": "Kuzatish va eksperiment usuli qaysi usullar(metodlar) guruhiga kiradi?",
    "ru": "Kuzatish va eksperiment usuli qaysi usullar(metodlar) guruhiga kiradi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Asosiy",
        "ru": "Asosiy",
        "isCorrect": true
      },
      {
        "uz": "Yordamchi",
        "ru": "Yordamchi",
        "isCorrect": false
      },
      {
        "uz": "Umumiy",
        "ru": "Umumiy",
        "isCorrect": false
      },
      {
        "uz": "Xususiy",
        "ru": "Xususiy",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 35,
    "origNum": 35,
    "uz": "Biz ilgari idrok qilgan, boshdan kechirgan va bajargan ishlarimizni yodda saqlash, keyinchalik ularni eslash yoki xotirlash jarayoni nima deb ataladi?",
    "ru": "Biz ilgari idrok qilgan, boshdan kechirgan va bajargan ishlarimizni yodda saqlash, keyinchalik ularni eslash yoki xotirlash jarayoni nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": true
      },
      {
        "uz": "Fikrlash",
        "ru": "Fikrlash",
        "isCorrect": false
      },
      {
        "uz": "Nutq",
        "ru": "Nutq",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 36,
    "origNum": 36,
    "uz": "Ma’lum inson uchun biror yangilikni so‘z orqali ta’riflash yoki uni shartli ravishda aks ettirish (chizma, notali yozuv va boshqalar) ga tayangan holda tasavvur qilish qanday xayol deb ataladi?",
    "ru": "Ma’lum inson uchun biror yangilikni so‘z orqali ta’riflash yoki uni shartli ravishda aks ettirish (chizma, notali yozuv va boshqalar) ga tayangan holda tasavvur qilish qanday xayol deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Yaratuvchi xayol",
        "ru": "Yaratuvchi xayol",
        "isCorrect": true
      },
      {
        "uz": "Ijodiy xayol",
        "ru": "Ijodiy xayol",
        "isCorrect": false
      },
      {
        "uz": "Yashirin xayol",
        "ru": "Yashirin xayol",
        "isCorrect": false
      },
      {
        "uz": "Faol idrok",
        "ru": "Faol idrok",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 37,
    "origNum": 37,
    "uz": "Ayrim belgilarni ta’kidlash orqali obrazlar yaratish nima deb ataladi?",
    "ru": "Ayrim belgilarni ta’kidlash orqali obrazlar yaratish nima deb ataladi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Urg‘u berish",
        "ru": "Urg‘u berish",
        "isCorrect": true
      },
      {
        "uz": "Giperbolizatsiya",
        "ru": "Giperbolizatsiya",
        "isCorrect": false
      },
      {
        "uz": "Agglyutinatsiya",
        "ru": "Agglyutinatsiya",
        "isCorrect": false
      },
      {
        "uz": "To‘g‘ri javob yo‘q",
        "ru": "To‘g‘ri javob yo‘q",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 38,
    "origNum": 38,
    "uz": "Yangi tasvirlarni yaratadigan tasavvur turi?",
    "ru": "Yangi tasvirlarni yaratadigan tasavvur turi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Ijodiy",
        "ru": "Ijodiy",
        "isCorrect": true
      },
      {
        "uz": "Faol",
        "ru": "Faol",
        "isCorrect": false
      },
      {
        "uz": "Passiv",
        "ru": "Passiv",
        "isCorrect": false
      },
      {
        "uz": "Orzu",
        "ru": "Orzu",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 39,
    "origNum": 39,
    "uz": "Agglyutinatsiya so‘zining ma’nosi nima?",
    "ru": "Agglyutinatsiya so‘zining ma’nosi nima?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Yelimlash",
        "ru": "Yelimlash",
        "isCorrect": true
      },
      {
        "uz": "Ajratish",
        "ru": "Ajratish",
        "isCorrect": false
      },
      {
        "uz": "Kattalashtirish",
        "ru": "Kattalashtirish",
        "isCorrect": false
      },
      {
        "uz": "Urg‘u berish",
        "ru": "Urg‘u berish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 40,
    "origNum": 40,
    "uz": "Tabiiy tajriba qanday sharoitlarda amalga oshiriladi?",
    "ru": "Tabiiy tajriba qanday sharoitlarda amalga oshiriladi?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Tabiiy sharoitda",
        "ru": "Tabiiy sharoitda",
        "isCorrect": true
      },
      {
        "uz": "Dalada",
        "ru": "Dalada",
        "isCorrect": false
      },
      {
        "uz": "Laboratoriyada",
        "ru": "Laboratoriyada",
        "isCorrect": false
      },
      {
        "uz": "Auditoriyada",
        "ru": "Auditoriyada",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 41,
    "origNum": 41,
    "uz": "Insonni ta’lim olishga nima undaydi?",
    "ru": "Insonni ta’lim olishga nima undaydi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Bilimga olishga ehtiyoj",
        "ru": "Bilimga olishga ehtiyoj",
        "isCorrect": true
      },
      {
        "uz": "Vazifa",
        "ru": "Vazifa",
        "isCorrect": false
      },
      {
        "uz": "Motiv",
        "ru": "Motiv",
        "isCorrect": false
      },
      {
        "uz": "Maqsad",
        "ru": "Maqsad",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 42,
    "origNum": 42,
    "uz": "Maxsus usullar yordamida maxsus sharoitlarda olib boriladigan tadqiqot usuli?",
    "ru": "Maxsus usullar yordamida maxsus sharoitlarda olib boriladigan tadqiqot usuli?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Tajriba",
        "ru": "Tajriba",
        "isCorrect": true
      },
      {
        "uz": "Kuzatuv",
        "ru": "Kuzatuv",
        "isCorrect": false
      },
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": false
      },
      {
        "uz": "Sinov",
        "ru": "Sinov",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 43,
    "origNum": 43,
    "uz": "Psixologiya fan sifatida qachon mustaqil fanga aylangan?",
    "ru": "Psixologiya fan sifatida qachon mustaqil fanga aylangan?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "1860 yilda",
        "ru": "1860 yilda",
        "isCorrect": true
      },
      {
        "uz": "1800 yilda",
        "ru": "1800 yilda",
        "isCorrect": false
      },
      {
        "uz": "1200 yilda",
        "ru": "1200 yilda",
        "isCorrect": false
      },
      {
        "uz": "1900 yil",
        "ru": "1900 yil",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 44,
    "origNum": 44,
    "uz": "Tibbiyot psixologiyasi fani nimani o‘rganadi?",
    "ru": "Tibbiyot psixologiyasi fani nimani o‘rganadi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Vrach faoliyati va bemor xulq-atvorining psixologik jihatlarini",
        "ru": "Vrach faoliyati va bemor xulq-atvorining psixologik jihatlarini",
        "isCorrect": true
      },
      {
        "uz": "Bemorning psixoemotsional holatini",
        "ru": "Bemorning psixoemotsional holatini",
        "isCorrect": false
      },
      {
        "uz": "Tibbiyot hodimlarinig psixikasini",
        "ru": "Tibbiyot hodimlarinig psixikasini",
        "isCorrect": false
      },
      {
        "uz": "Uzoq muddat kasallangan bemorlar psixologiyasini",
        "ru": "Uzoq muddat kasallangan bemorlar psixologiyasini",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 45,
    "origNum": 45,
    "uz": "Yuridik psixologiya fani nimani o‘rganadi?",
    "ru": "Yuridik psixologiya fani nimani o‘rganadi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Jinoiy jarayon ishtirokchilarining xulq-atvori psixik xususiyatlarini o‘rganadi",
        "ru": "Jinoiy jarayon ishtirokchilarining xulq-atvori psixik xususiyatlarini o‘rganadi",
        "isCorrect": true
      },
      {
        "uz": "Jinoyatchilarning qilgan jinoyat motivini",
        "ru": "Jinoyatchilarning qilgan jinoyat motivini",
        "isCorrect": false
      },
      {
        "uz": "Jinoyatchilarni psixologiyasini",
        "ru": "Jinoyatchilarni psixologiyasini",
        "isCorrect": false
      },
      {
        "uz": "Qonunga qarshi ish ko‘rgan yuridik hodimlar psixologiyasini",
        "ru": "Qonunga qarshi ish ko‘rgan yuridik hodimlar psixologiyasini",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 46,
    "origNum": 46,
    "uz": "Harbiy psixologiya nimani o‘rganadi?",
    "ru": "Harbiy psixologiya nimani o‘rganadi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Harbiy harakat sharoitidagi xulq-atvorni, boshliqlar va xodimlarning psixologik xususiyatlarini",
        "ru": "Harbiy harakat sharoitidagi xulq-atvorni, boshliqlar va xodimlarning psixologik xususiyatlarini",
        "isCorrect": true
      },
      {
        "uz": "Harbiy soha xodimlarning psixologik xususiyatlarini",
        "ru": "Harbiy soha xodimlarning psixologik xususiyatlarini",
        "isCorrect": false
      },
      {
        "uz": "Harbiy taktning psixologik jihatini",
        "ru": "Harbiy taktning psixologik jihatini",
        "isCorrect": false
      },
      {
        "uz": "Askarlarning psixofiziologik tayyorgarligini",
        "ru": "Askarlarning psixofiziologik tayyorgarligini",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 47,
    "origNum": 47,
    "uz": "Sport psixologiyasi fani nimani o‘rganadi?",
    "ru": "Sport psixologiyasi fani nimani o‘rganadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Sportchilar shaxsi va faoliyatining psixologik xususiyatlarini",
        "ru": "Sportchilar shaxsi va faoliyatining psixologik xususiyatlarini",
        "isCorrect": true
      },
      {
        "uz": "Yosh psixologiyasi va turli yoshdagi kishilarning psixik jarayonlarini",
        "ru": "Yosh psixologiyasi va turli yoshdagi kishilarning psixik jarayonlarini",
        "isCorrect": false
      },
      {
        "uz": "Sportchilarga psixologik maslahat va motivatsiya berishni",
        "ru": "Sportchilarga psixologik maslahat va motivatsiya berishni",
        "isCorrect": false
      },
      {
        "uz": "Sportchilarni musobaqaga tayyorgarligini",
        "ru": "Sportchilarni musobaqaga tayyorgarligini",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 48,
    "origNum": 48,
    "uz": "Qiyosiy psixologiya fani nimani o‘rganadi?",
    "ru": "Qiyosiy psixologiya fani nimani o‘rganadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Hayvon va odam psixikasi qiyoslanadi, ularning farq va o‘xshashlik tomonlari aniqlanadi",
        "ru": "Hayvon va odam psixikasi qiyoslanadi, ularning farq va o‘xshashlik tomonlari aniqlanadi",
        "isCorrect": true
      },
      {
        "uz": "Siyosiy, iqtisodiy bilimlarni aniqlaydi",
        "ru": "Siyosiy, iqtisodiy bilimlarni aniqlaydi",
        "isCorrect": false
      },
      {
        "uz": "Shaxs taraqqiyotiga ta’sir etuvchi omillarni aniqlash",
        "ru": "Shaxs taraqqiyotiga ta’sir etuvchi omillarni aniqlash",
        "isCorrect": false
      },
      {
        "uz": "Ta’lim va tarbiya jarayonini o‘rganadi",
        "ru": "Ta’lim va tarbiya jarayonini o‘rganadi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 49,
    "origNum": 49,
    "uz": "Psixik jarayonlarni aniqlang?",
    "ru": "Psixik jarayonlarni aniqlang?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sezgi, idrok, tafakkur, xayol, xotira",
        "ru": "Sezgi, idrok, tafakkur, xayol, xotira",
        "isCorrect": true
      },
      {
        "uz": "Kayfiyat, ruhlanish, ehtiros",
        "ru": "Kayfiyat, ruhlanish, ehtiros",
        "isCorrect": false
      },
      {
        "uz": "Temperament, xarakter, qobiliyat",
        "ru": "Temperament, xarakter, qobiliyat",
        "isCorrect": false
      },
      {
        "uz": "Hissiyot, psixik holat, diqqat",
        "ru": "Hissiyot, psixik holat, diqqat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 50,
    "origNum": 50,
    "uz": "Ixtiyoriydan so‘nggi diqqat tushunchasini kim joriy qilgan?",
    "ru": "Ixtiyoriydan so‘nggi diqqat tushunchasini kim joriy qilgan?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "N.F.Dobrinin",
        "ru": "N.F.Dobrinin",
        "isCorrect": true
      },
      {
        "uz": "A.V.Petrovskiy",
        "ru": "A.V.Petrovskiy",
        "isCorrect": false
      },
      {
        "uz": "K. D. Ushinskiy",
        "ru": "K. D. Ushinskiy",
        "isCorrect": false
      },
      {
        "uz": "P. Pavlov",
        "ru": "P. Pavlov",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 51,
    "origNum": 51,
    "uz": "Ixtiyoriy diqqatni tarbiyalashda nima katta ahamiyatga ega?",
    "ru": "Ixtiyoriy diqqatni tarbiyalashda nima katta ahamiyatga ega?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "O‘quv faoliyati",
        "ru": "O‘quv faoliyati",
        "isCorrect": true
      },
      {
        "uz": "Tajriba",
        "ru": "Tajriba",
        "isCorrect": false
      },
      {
        "uz": "Tashqi muhit",
        "ru": "Tashqi muhit",
        "isCorrect": false
      },
      {
        "uz": "Instinkt va qobiliyat",
        "ru": "Instinkt va qobiliyat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 52,
    "origNum": 52,
    "uz": "Kishining anglashilgan niyatlari va maqsadlaridan mustasno tarzda hosil bo‘ladigan va qo‘llab-quvvatlanadigan diqqat turi qaysi?",
    "ru": "Kishining anglashilgan niyatlari va maqsadlaridan mustasno tarzda hosil bo‘ladigan va qo‘llab-quvvatlanadigan diqqat turi qaysi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Ixtiyorsiz diqqat",
        "ru": "Ixtiyorsiz diqqat",
        "isCorrect": true
      },
      {
        "uz": "Ixtiyoriy diqqat",
        "ru": "Ixtiyoriy diqqat",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyoriydan so‘nggi diqqat",
        "ru": "Ixtiyoriydan so‘nggi diqqat",
        "isCorrect": false
      },
      {
        "uz": "Sensor diqqat",
        "ru": "Sensor diqqat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 53,
    "origNum": 53,
    "uz": "Idrok so‘zining lug‘aviy ma’nosi nima?",
    "ru": "Idrok so‘zining lug‘aviy ma’nosi nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Lot. Qabul qilish",
        "ru": "Lot. Qabul qilish",
        "isCorrect": true
      },
      {
        "uz": "Rus. Yaqqol ko‘rinish",
        "ru": "Rus. Yaqqol ko‘rinish",
        "isCorrect": false
      },
      {
        "uz": "Lot. Yanglishish",
        "ru": "Lot. Yanglishish",
        "isCorrect": false
      },
      {
        "uz": "Frans. O‘ziga tortish",
        "ru": "Frans. O‘ziga tortish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 54,
    "origNum": 54,
    "uz": "Bir vaqtning o‘zida ikkita yoki bir nechta ob’ektga diqqat qaratish, ular bilan harakatlarni bajarish yoki ularni kuzatish nima deyiladi?",
    "ru": "Bir vaqtning o‘zida ikkita yoki bir nechta ob’ektga diqqat qaratish, ular bilan harakatlarni bajarish yoki ularni kuzatish nima deyiladi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Diqqatni taqsimlash",
        "ru": "Diqqatni taqsimlash",
        "isCorrect": true
      },
      {
        "uz": "Diqqat hajmi",
        "ru": "Diqqat hajmi",
        "isCorrect": false
      },
      {
        "uz": "Diqqatni almashtirish",
        "ru": "Diqqatni almashtirish",
        "isCorrect": false
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 55,
    "origNum": 55,
    "uz": "Illyuziya nima?",
    "ru": "Illyuziya nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Hissiy a’zolarimizga bevosita ta’sir etib turgan narsa va hodisalarning noto‘g‘ri, yanglish, xato idrok qilishdan iborat bilish jarayonining fenomenal holatidir",
        "ru": "Hissiy a’zolarimizga bevosita ta’sir etib turgan narsa va hodisalarning noto‘g‘ri, yanglish, xato idrok qilishdan iborat bilish jarayonining fenomenal holatidir",
        "isCorrect": true
      },
      {
        "uz": "Qo‘zg‘alish jarayonlarining sust harakati",
        "ru": "Qo‘zg‘alish jarayonlarining sust harakati",
        "isCorrect": false
      },
      {
        "uz": "Biosfera va noosferadagi harakatlarni idrok qilish",
        "ru": "Biosfera va noosferadagi harakatlarni idrok qilish",
        "isCorrect": false
      },
      {
        "uz": "Fazoni idrok qilish",
        "ru": "Fazoni idrok qilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 56,
    "origNum": 56,
    "uz": "Gallyutsinatsiya nima?",
    "ru": "Gallyutsinatsiya nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Narsa va hodisalarning sezgi analizatorlariga bevosita ta’sir etmasdan inson ongida turli obrazlarning xayolan paydo bo‘lishidan iborat idrokning fenomenal holati",
        "ru": "Narsa va hodisalarning sezgi analizatorlariga bevosita ta’sir etmasdan inson ongida turli obrazlarning xayolan paydo bo‘lishidan iborat idrokning fenomenal holati",
        "isCorrect": true
      },
      {
        "uz": "Inson tomonidan vaqtni idrok etish",
        "ru": "Inson tomonidan vaqtni idrok etish",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning ehtiyoji, motivatsiyasi, qiziqishlari va intilishiga mos vaqt birligini idrok etish",
        "ru": "Shaxsning ehtiyoji, motivatsiyasi, qiziqishlari va intilishiga mos vaqt birligini idrok etish",
        "isCorrect": false
      },
      {
        "uz": "Idrokning muayyan shakllarga ajratilib tadqiq qilinishi",
        "ru": "Idrokning muayyan shakllarga ajratilib tadqiq qilinishi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 57,
    "origNum": 57,
    "uz": "Fazoni idrok qilish nimalarni o‘z ichiga oladi?",
    "ru": "Fazoni idrok qilish nimalarni o‘z ichiga oladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ob’ektlarning shakli, hajmi, o‘zaro joylashuvi, sathi, olisligi, yo‘nalishlarni idrok etilishi",
        "ru": "Ob’ektlarning shakli, hajmi, o‘zaro joylashuvi, sathi, olisligi, yo‘nalishlarni idrok etilishi",
        "isCorrect": true
      },
      {
        "uz": "Muvaqqat nerv bog‘lanishlar",
        "ru": "Muvaqqat nerv bog‘lanishlar",
        "isCorrect": false
      },
      {
        "uz": "Shartli reflekslar",
        "ru": "Shartli reflekslar",
        "isCorrect": false
      },
      {
        "uz": "Distant retseptorlar",
        "ru": "Distant retseptorlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 58,
    "origNum": 58,
    "uz": "Vaqtni idrok qilish qaysi qatorda to‘g‘ri keltirilgan?",
    "ru": "Vaqtni idrok qilish qaysi qatorda to‘g‘ri keltirilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Voqelikdagi hodisalarning ob’ektiv ravishda davomiyligini, tezligini, izchilligini aks ettirish",
        "ru": "Voqelikdagi hodisalarning ob’ektiv ravishda davomiyligini, tezligini, izchilligini aks ettirish",
        "isCorrect": true
      },
      {
        "uz": "Materiyaning asosiy hayot kechirishi shakllaridan biri",
        "ru": "Materiyaning asosiy hayot kechirishi shakllaridan biri",
        "isCorrect": false
      },
      {
        "uz": "Ritmning idrok etilishi",
        "ru": "Ritmning idrok etilishi",
        "isCorrect": false
      },
      {
        "uz": "Ob’ektlarning o‘zaro joylashuvi sathi, yo‘nalishlari",
        "ru": "Ob’ektlarning o‘zaro joylashuvi sathi, yo‘nalishlari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 59,
    "origNum": 59,
    "uz": "Аnkеtа mеtоdi nimani o‘rganadi?",
    "ru": "Аnkеtа mеtоdi nimani o‘rganadi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Kishilаr psixikаsini оmmаviy so‘rоq аsоsidа o‘rgаniladi",
        "ru": "Kishilаr psixikаsini оmmаviy so‘rоq аsоsidа o‘rgаniladi",
        "isCorrect": true
      },
      {
        "uz": "Shаxsning аqliy o‘sishini, qоbiliyatini, irоdаviy sifаtlаri vа bоshqа psixik xususiyatlаrini stаndаrt mаsаlа, tоpshiriq, misоl yoki jumbоqlаr orqali tekshiriladi",
        "ru": "Shаxsning аqliy o‘sishini, qоbiliyatini, irоdаviy sifаtlаri vа bоshqа psixik xususiyatlаrini stаndаrt mаsаlа, tоpshiriq, misоl yoki jumbоqlаr orqali tekshiriladi",
        "isCorrect": false
      },
      {
        "uz": "Bu mеtоd kichik guruh а‘zоlаri o‘rtаsidаgi bеvоsitа emоsiоnаl munоsаbаtlаrni o‘rgаnish vа ulаrning dаrаjаsini o‘lchаshdа qo‘llаnilаdi",
        "ru": "Bu mеtоd kichik guruh а‘zоlаri o‘rtаsidаgi bеvоsitа emоsiоnаl munоsаbаtlаrni o‘rgаnish vа ulаrning dаrаjаsini o‘lchаshdа qo‘llаnilаdi",
        "isCorrect": false
      },
      {
        "uz": "Fikrlash tarzi va mental qobiliyatlari orqali o‘rganiladi",
        "ru": "Fikrlash tarzi va mental qobiliyatlari orqali o‘rganiladi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 60,
    "origNum": 60,
    "uz": "Ijtimoiylashuv jarayonining manbasini aniqlang?",
    "ru": "Ijtimoiylashuv jarayonining manbasini aniqlang?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Muloqot va hamkorlikdagi faoliyat jarayonidagi odamlarning ta’siri",
        "ru": "Muloqot va hamkorlikdagi faoliyat jarayonidagi odamlarning ta’siri",
        "isCorrect": true
      },
      {
        "uz": "Mehnat faoliyati ta’siri",
        "ru": "Mehnat faoliyati ta’siri",
        "isCorrect": false
      },
      {
        "uz": "Boshqa insonlar ta’siri",
        "ru": "Boshqa insonlar ta’siri",
        "isCorrect": false
      },
      {
        "uz": "Inson manfaatlarining hurmat qilinishi jarayoni ta’siri",
        "ru": "Inson manfaatlarining hurmat qilinishi jarayoni ta’siri",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 61,
    "origNum": 61,
    "uz": "Ijtimoiy institutlar bu ……..?",
    "ru": "Ijtimoiy institutlar bu ……..?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Ta’lim va tarbiya tizimi; oiladan boshlab, to oliy oquv yurtlari va undan yuqori pog‘onalardagi ta’lim olishga imkon beruvchi maskanlar, mehnat jamoalari",
        "ru": "Ta’lim va tarbiya tizimi; oiladan boshlab, to oliy oquv yurtlari va undan yuqori pog‘onalardagi ta’lim olishga imkon beruvchi maskanlar, mehnat jamoalari",
        "isCorrect": true
      },
      {
        "uz": "Bu o‘rinda ham rasmiy, ham norasmiy sharoitlarda odamlarning bir-birlari bilan muloqoti, muomala maromlari nazarda tutiladi",
        "ru": "Bu o‘rinda ham rasmiy, ham norasmiy sharoitlarda odamlarning bir-birlari bilan muloqoti, muomala maromlari nazarda tutiladi",
        "isCorrect": false
      },
      {
        "uz": "Bu jarayon psixik funksiyalarning shakllanishi va dastlabki ijtimoiy xulq normalarining namoyon bo‘lishi bilan parallel ravishda kechadi",
        "ru": "Bu jarayon psixik funksiyalarning shakllanishi va dastlabki ijtimoiy xulq normalarining namoyon bo‘lishi bilan parallel ravishda kechadi",
        "isCorrect": false
      },
      {
        "uz": "O‘zgalar ustidan cheksiz hukmron bo‘lishga intilish, odamlarni qo‘rqitish, ular ustidan zo‘ravonlikni namoyon etish",
        "ru": "O‘zgalar ustidan cheksiz hukmron bo‘lishga intilish, odamlarni qo‘rqitish, ular ustidan zo‘ravonlikni namoyon etish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 62,
    "origNum": 62,
    "uz": "Muloqot va hamkorlik faoliyatidagi odamlarning ta’siri deganda nimani tushunasiz?",
    "ru": "Muloqot va hamkorlik faoliyatidagi odamlarning ta’siri deganda nimani tushunasiz?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Bu o‘rinda ham rasmiy, ham norasmiy sharoitlarda odamlarning bir-birlari bilan muloqoti, muomala maromlari nazarda tutiladi",
        "ru": "Bu o‘rinda ham rasmiy, ham norasmiy sharoitlarda odamlarning bir-birlari bilan muloqoti, muomala maromlari nazarda tutiladi",
        "isCorrect": true
      },
      {
        "uz": "Bu jarayon psixik funksiyalarning shakllanishi va dastlabki ijtimoiy xulq normalarining namoyon bo‘lishi tushuniladi",
        "ru": "Bu jarayon psixik funksiyalarning shakllanishi va dastlabki ijtimoiy xulq normalarining namoyon bo‘lishi tushuniladi",
        "isCorrect": false
      },
      {
        "uz": "Ta’lim va tarbiya tizimi, mehnat jamoalari nazarda tutiladi",
        "ru": "Ta’lim va tarbiya tizimi, mehnat jamoalari nazarda tutiladi",
        "isCorrect": false
      },
      {
        "uz": "O‘zgalar ustidan cheksiz hukmron bo‘lishga intilish tushuniladi",
        "ru": "O‘zgalar ustidan cheksiz hukmron bo‘lishga intilish tushuniladi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 63,
    "origNum": 63,
    "uz": "Harakat xotirasi bu…?",
    "ru": "Harakat xotirasi bu…?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Turli harakatlarni esda saqlash, esga tushurish va esda olib qolish",
        "ru": "Turli harakatlarni esda saqlash, esga tushurish va esda olib qolish",
        "isCorrect": true
      },
      {
        "uz": "Turli faoliyatlarni xarakatsiz eslab qolish",
        "ru": "Turli faoliyatlarni xarakatsiz eslab qolish",
        "isCorrect": false
      },
      {
        "uz": "Tovushlarni, hidlarni esda saqlash",
        "ru": "Tovushlarni, hidlarni esda saqlash",
        "isCorrect": false
      },
      {
        "uz": "His tuyg‘uga asoslangan xotira",
        "ru": "His tuyg‘uga asoslangan xotira",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 64,
    "origNum": 64,
    "uz": "Ontogenez so‘zining ma’nosi nima?",
    "ru": "Ontogenez so‘zining ma’nosi nima?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Yunoncha, ontos-mavjud, jon, zot, genezis-kelib chiqish, paydo bo‘lish",
        "ru": "Yunoncha, ontos-mavjud, jon, zot, genezis-kelib chiqish, paydo bo‘lish",
        "isCorrect": true
      },
      {
        "uz": "Yunoncha, ontos mavjudot, genezis – irsiyat",
        "ru": "Yunoncha, ontos mavjudot, genezis – irsiyat",
        "isCorrect": false
      },
      {
        "uz": "Inglizcha, ontos - borliq, genezis – ta’limot",
        "ru": "Inglizcha, ontos - borliq, genezis – ta’limot",
        "isCorrect": false
      },
      {
        "uz": "Inglizcha, ontos – jon, genezis – ta’limot",
        "ru": "Inglizcha, ontos – jon, genezis – ta’limot",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 65,
    "origNum": 65,
    "uz": "Refleks tushunchasi dastlab fanga kim tomonidan kiritilgan?",
    "ru": "Refleks tushunchasi dastlab fanga kim tomonidan kiritilgan?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "I.P.Pavlov",
        "ru": "I.P.Pavlov",
        "isCorrect": true
      },
      {
        "uz": "I.M.Sechinov",
        "ru": "I.M.Sechinov",
        "isCorrect": false
      },
      {
        "uz": "R.Dekart",
        "ru": "R.Dekart",
        "isCorrect": false
      },
      {
        "uz": "J.Piaje",
        "ru": "J.Piaje",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 66,
    "origNum": 66,
    "uz": "Instiktlar qaysi yo‘l bilan hosil qilinadi?",
    "ru": "Instiktlar qaysi yo‘l bilan hosil qilinadi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Irsiyat",
        "ru": "Irsiyat",
        "isCorrect": true
      },
      {
        "uz": "Mashq qilish",
        "ru": "Mashq qilish",
        "isCorrect": false
      },
      {
        "uz": "Faoliyat asosida",
        "ru": "Faoliyat asosida",
        "isCorrect": false
      },
      {
        "uz": "Ko‘nikma asosida",
        "ru": "Ko‘nikma asosida",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 67,
    "origNum": 67,
    "uz": "Shaxsning tajribasini yodlash, saqlash va keyinchalik takrorlash...bu?",
    "ru": "Shaxsning tajribasini yodlash, saqlash va keyinchalik takrorlash...bu?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": true
      },
      {
        "uz": "Tafakkur",
        "ru": "Tafakkur",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 68,
    "origNum": 68,
    "uz": "Odamdagi maqsadga muvofiq harakatlarning amalga oshirilishi va avtomatlashuvi nima deb ataladi?",
    "ru": "Odamdagi maqsadga muvofiq harakatlarning amalga oshirilishi va avtomatlashuvi nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Malaka",
        "ru": "Malaka",
        "isCorrect": true
      },
      {
        "uz": "Interiorizasiya",
        "ru": "Interiorizasiya",
        "isCorrect": false
      },
      {
        "uz": "Sa’i –harakat",
        "ru": "Sa’i –harakat",
        "isCorrect": false
      },
      {
        "uz": "Eksteriorizatsiya",
        "ru": "Eksteriorizatsiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 69,
    "origNum": 69,
    "uz": "Shaxs faolligi deganda nimani tushuniladi?",
    "ru": "Shaxs faolligi deganda nimani tushuniladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Odamning atrofdagi tashqi muhitga ko‘rsatadigan faol ta’siri.",
        "ru": "Odamning atrofdagi tashqi muhitga ko‘rsatadigan faol ta’siri.",
        "isCorrect": true
      },
      {
        "uz": "Tashqi muhit bilan aloqasi.",
        "ru": "Tashqi muhit bilan aloqasi.",
        "isCorrect": false
      },
      {
        "uz": "Tevarak atrofdagi olam bilan munosabatda bo‘ladi.",
        "ru": "Tevarak atrofdagi olam bilan munosabatda bo‘ladi.",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning qiziqishlari va ehtiyojlarida aks etadi.",
        "ru": "Shaxsning qiziqishlari va ehtiyojlarida aks etadi.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 70,
    "origNum": 70,
    "uz": "Hozirgi zamon psixologiyasida shaxs faolligi manbai, zarurati nima deb ataladi?",
    "ru": "Hozirgi zamon psixologiyasida shaxs faolligi manbai, zarurati nima deb ataladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Ehtiyoj",
        "ru": "Ehtiyoj",
        "isCorrect": true
      },
      {
        "uz": "Qiziqish",
        "ru": "Qiziqish",
        "isCorrect": false
      },
      {
        "uz": "Ishtiyoq",
        "ru": "Ishtiyoq",
        "isCorrect": false
      },
      {
        "uz": "Temperament",
        "ru": "Temperament",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 71,
    "origNum": 71,
    "uz": "Qaysi qatorda diqqat tushunchasiga to‘g‘ri ta’rif berilgan?",
    "ru": "Qaysi qatorda diqqat tushunchasiga to‘g‘ri ta’rif berilgan?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Ongimizning muayyan obyektga yo‘naltirilishi va to‘planishidan iborat psixik jarayon",
        "ru": "Ongimizning muayyan obyektga yo‘naltirilishi va to‘planishidan iborat psixik jarayon",
        "isCorrect": true
      },
      {
        "uz": "Ma’lum obyektga uzoq vaqt davomida muttasil qaratilishi",
        "ru": "Ma’lum obyektga uzoq vaqt davomida muttasil qaratilishi",
        "isCorrect": false
      },
      {
        "uz": "Bir vaqtda bir necha obyektga yoki faoliyatga taqsimlanishi",
        "ru": "Bir vaqtda bir necha obyektga yoki faoliyatga taqsimlanishi",
        "isCorrect": false
      },
      {
        "uz": "Markaziy nerv tizimining vaqtincha hukmron qismi bo‘lib, boshqa qismlar faoliyatini tormozlaydi",
        "ru": "Markaziy nerv tizimining vaqtincha hukmron qismi bo‘lib, boshqa qismlar faoliyatini tormozlaydi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 72,
    "origNum": 72,
    "uz": "Dominanta tushunchasini fanga kiritgan olim qaysi qatorda ko‘rsatilgan?",
    "ru": "Dominanta tushunchasini fanga kiritgan olim qaysi qatorda ko‘rsatilgan?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "A.A. Uxtomskiy",
        "ru": "A.A. Uxtomskiy",
        "isCorrect": true
      },
      {
        "uz": "A.R.Luriya",
        "ru": "A.R.Luriya",
        "isCorrect": false
      },
      {
        "uz": "I.M.Sechenov",
        "ru": "I.M.Sechenov",
        "isCorrect": false
      },
      {
        "uz": "P.Y.Galperin",
        "ru": "P.Y.Galperin",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 73,
    "origNum": 73,
    "uz": "Agar diqqatimiz faqat bitta obyektga qaratilsa u nima deb ataladi?",
    "ru": "Agar diqqatimiz faqat bitta obyektga qaratilsa u nima deb ataladi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Diqqatning konsentratsiyasi",
        "ru": "Diqqatning konsentratsiyasi",
        "isCorrect": true
      },
      {
        "uz": "Diqqatning bo‘linuvchanligi",
        "ru": "Diqqatning bo‘linuvchanligi",
        "isCorrect": false
      },
      {
        "uz": "Diqqatning ko‘lami",
        "ru": "Diqqatning ko‘lami",
        "isCorrect": false
      },
      {
        "uz": "Diqqatning taqsimlanganligi",
        "ru": "Diqqatning taqsimlanganligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 74,
    "origNum": 74,
    "uz": "Kishining psixologik xususiyatlarini maxsus tuzilgan savollarni o‘z ichiga savolnomalar yordamida o‘rganish bu - … metodi?",
    "ru": "Kishining psixologik xususiyatlarini maxsus tuzilgan savollarni o‘z ichiga savolnomalar yordamida o‘rganish bu - … metodi?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": true
      },
      {
        "uz": "Kuzatish",
        "ru": "Kuzatish",
        "isCorrect": false
      },
      {
        "uz": "Eksperiment",
        "ru": "Eksperiment",
        "isCorrect": false
      },
      {
        "uz": "Sotsiometriya",
        "ru": "Sotsiometriya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 75,
    "origNum": 75,
    "uz": "Uyushgan va uyushmagan ijtimoiy guruhlardagi shaxslararo tasir jarayonida paydo bo‘ladigan psixologik hodisalarni o‘rganadigan fan sohasini toping?",
    "ru": "Uyushgan va uyushmagan ijtimoiy guruhlardagi shaxslararo tasir jarayonida paydo bo‘ladigan psixologik hodisalarni o‘rganadigan fan sohasini toping?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Ijtimoiy psixologiya",
        "ru": "Ijtimoiy psixologiya",
        "isCorrect": true
      },
      {
        "uz": "Din psixologiyasi",
        "ru": "Din psixologiyasi",
        "isCorrect": false
      },
      {
        "uz": "Shaxs psixologiyasi",
        "ru": "Shaxs psixologiyasi",
        "isCorrect": false
      },
      {
        "uz": "Instinktiv psixologiyasi",
        "ru": "Instinktiv psixologiyasi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 76,
    "origNum": 76,
    "uz": "Psixoanaliz nazariyasi asoschisi kim?",
    "ru": "Psixoanaliz nazariyasi asoschisi kim?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Z.Freyd",
        "ru": "Z.Freyd",
        "isCorrect": true
      },
      {
        "uz": "E.Torndayk",
        "ru": "E.Torndayk",
        "isCorrect": false
      },
      {
        "uz": "D.Uotson",
        "ru": "D.Uotson",
        "isCorrect": false
      },
      {
        "uz": "G.Leybnis",
        "ru": "G.Leybnis",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 77,
    "origNum": 77,
    "uz": "Har qanday irodaviy harakat nimadan boshlanadi?",
    "ru": "Har qanday irodaviy harakat nimadan boshlanadi?",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "Maqsadni belgilab, anglashdan",
        "ru": "Maqsadni belgilab, anglashdan",
        "isCorrect": true
      },
      {
        "uz": "Qo‘rqoqlikni yengishdan",
        "ru": "Qo‘rqoqlikni yengishdan",
        "isCorrect": false
      },
      {
        "uz": "Mexanik aktlarni bajarishdan",
        "ru": "Mexanik aktlarni bajarishdan",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyorsiz harakatlardan",
        "ru": "Ixtiyorsiz harakatlardan",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 78,
    "origNum": 78,
    "uz": "Shaxs faolligining manbai nima?",
    "ru": "Shaxs faolligining manbai nima?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Uning turli- tuman ehtiyojlari",
        "ru": "Uning turli- tuman ehtiyojlari",
        "isCorrect": true
      },
      {
        "uz": "Shartli va shartsiz reflekslar",
        "ru": "Shartli va shartsiz reflekslar",
        "isCorrect": false
      },
      {
        "uz": "Xarakter xususiyatlari",
        "ru": "Xarakter xususiyatlari",
        "isCorrect": false
      },
      {
        "uz": "Tabiiy kuchlar, ya’ni quyosh nuri, elektron- magnit to‘lqinlar har xil kimyoviy reaksiyalar",
        "ru": "Tabiiy kuchlar, ya’ni quyosh nuri, elektron- magnit to‘lqinlar har xil kimyoviy reaksiyalar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 79,
    "origNum": 79,
    "uz": "Qaysi psixologik yo‘nalish inson va hayvonlar xulq-atvori qonuniyatlari muammolarini o‘rganish bilan shug‘ullanadi?",
    "ru": "Qaysi psixologik yo‘nalish inson va hayvonlar xulq-atvori qonuniyatlari muammolarini o‘rganish bilan shug‘ullanadi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Bixeviorizm",
        "ru": "Bixeviorizm",
        "isCorrect": true
      },
      {
        "uz": "Psixoanaliz",
        "ru": "Psixoanaliz",
        "isCorrect": false
      },
      {
        "uz": "Kognitivizm",
        "ru": "Kognitivizm",
        "isCorrect": false
      },
      {
        "uz": "Interaksionizm",
        "ru": "Interaksionizm",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 80,
    "origNum": 80,
    "uz": "So‘z va nutq orqali ko‘rsatadigan ta’siri nima deb ataladi?",
    "ru": "So‘z va nutq orqali ko‘rsatadigan ta’siri nima deb ataladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Verbal ta’sir",
        "ru": "Verbal ta’sir",
        "isCorrect": true
      },
      {
        "uz": "Noverbal ta’sir",
        "ru": "Noverbal ta’sir",
        "isCorrect": false
      },
      {
        "uz": "Lingvistik ta’sir",
        "ru": "Lingvistik ta’sir",
        "isCorrect": false
      },
      {
        "uz": "Paralingvistik ta’sir",
        "ru": "Paralingvistik ta’sir",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 81,
    "origNum": 81,
    "uz": "Muloqotning shaxslararo axborotlar, bilimlar, g‘oyalar, fikrlar almashinuvi jarayoni sifatidagi vazifalari nima tashkil etadi?",
    "ru": "Muloqotning shaxslararo axborotlar, bilimlar, g‘oyalar, fikrlar almashinuvi jarayoni sifatidagi vazifalari nima tashkil etadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Kommunikativ tomon",
        "ru": "Kommunikativ tomon",
        "isCorrect": true
      },
      {
        "uz": "Perseptiv tomon",
        "ru": "Perseptiv tomon",
        "isCorrect": false
      },
      {
        "uz": "Interaktiv tomon",
        "ru": "Interaktiv tomon",
        "isCorrect": false
      },
      {
        "uz": "Noverbal kommunikatsiya",
        "ru": "Noverbal kommunikatsiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 82,
    "origNum": 82,
    "uz": "Tug‘ma yo‘l bilan, tayyor holda beriladigan, tirik mavjudotlarning tashqi olamga muvofiqlashuvini ta’minlaydigan, qat’iy ketma-ketlik asosida bog‘langan harakatlar qanday harakatlar deyiladi?",
    "ru": "Tug‘ma yo‘l bilan, tayyor holda beriladigan, tirik mavjudotlarning tashqi olamga muvofiqlashuvini ta’minlaydigan, qat’iy ketma-ketlik asosida bog‘langan harakatlar qanday harakatlar deyiladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Instinktlar",
        "ru": "Instinktlar",
        "isCorrect": true
      },
      {
        "uz": "Intellektual (aqliy) harakatlar",
        "ru": "Intellektual (aqliy) harakatlar",
        "isCorrect": false
      },
      {
        "uz": "Tropizmlar",
        "ru": "Tropizmlar",
        "isCorrect": false
      },
      {
        "uz": "Ko‘nikmalar",
        "ru": "Ko‘nikmalar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 83,
    "origNum": 83,
    "uz": "Xayol deb, nimaga aytiladi?",
    "ru": "Xayol deb, nimaga aytiladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Odamning ongida ilgaridan bor bo‘lgan vaqtli aloqalarning qayta tiklanishi va bir-biri bilan qo‘shilishi orqali narsa va hodisalarning yangi obrazlarini hosil qilish",
        "ru": "Odamning ongida ilgaridan bor bo‘lgan vaqtli aloqalarning qayta tiklanishi va bir-biri bilan qo‘shilishi orqali narsa va hodisalarning yangi obrazlarini hosil qilish",
        "isCorrect": true
      },
      {
        "uz": "Kishi ongining bir markaziga yoki muayyan bir no‘qtaga ma’lum muddat mobaynida to‘planishidan iborat bo‘lgan ruhiy jarayonga aytiladi",
        "ru": "Kishi ongining bir markaziga yoki muayyan bir no‘qtaga ma’lum muddat mobaynida to‘planishidan iborat bo‘lgan ruhiy jarayonga aytiladi",
        "isCorrect": false
      },
      {
        "uz": "Odamning turmish tajribasida bo‘lib o‘tgan voqiya va hodisalarni esga olishi esda saqlashi yodlashi qaytadan esga tushirishi",
        "ru": "Odamning turmish tajribasida bo‘lib o‘tgan voqiya va hodisalarni esga olishi esda saqlashi yodlashi qaytadan esga tushirishi",
        "isCorrect": false
      },
      {
        "uz": "Tashqi qo‘zg‘atuvchilarning sezgi organlariga tasiri natijasida, tashqi qo‘zag‘atuvchilarning ayrim xossalarining miyada aks ettishiga aytiladi",
        "ru": "Tashqi qo‘zg‘atuvchilarning sezgi organlariga tasiri natijasida, tashqi qo‘zag‘atuvchilarning ayrim xossalarining miyada aks ettishiga aytiladi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 84,
    "origNum": 84,
    "uz": "Verbal ta’sir vositasi nimadan iborat?",
    "ru": "Verbal ta’sir vositasi nimadan iborat?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "So‘zlar",
        "ru": "So‘zlar",
        "isCorrect": true
      },
      {
        "uz": "Tonfiba",
        "ru": "Tonfiba",
        "isCorrect": false
      },
      {
        "uz": "Monolog",
        "ru": "Monolog",
        "isCorrect": false
      },
      {
        "uz": "Malaka",
        "ru": "Malaka",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 85,
    "origNum": 85,
    "uz": "Savollarga ularning javob variantlari bilan berilgan anketalar qaysi metod turiga kiradi?",
    "ru": "Savollarga ularning javob variantlari bilan berilgan anketalar qaysi metod turiga kiradi?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Test",
        "ru": "Test",
        "isCorrect": true
      },
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": false
      },
      {
        "uz": "Kuzatish",
        "ru": "Kuzatish",
        "isCorrect": false
      },
      {
        "uz": "Intervyu",
        "ru": "Intervyu",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 86,
    "origNum": 86,
    "uz": "Shaxsning bilim, ko‘nikma, malaka, individual xususiyatlarning rivojlanganlik darajasini o‘rganish metodini toping.",
    "ru": "Shaxsning bilim, ko‘nikma, malaka, individual xususiyatlarning rivojlanganlik darajasini o‘rganish metodini toping.",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Bilimni baholash",
        "ru": "Bilimni baholash",
        "isCorrect": true
      },
      {
        "uz": "Eksperiment",
        "ru": "Eksperiment",
        "isCorrect": false
      },
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": false
      },
      {
        "uz": "Test",
        "ru": "Test",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 87,
    "origNum": 87,
    "uz": "Kishining aqliy rivojlanish darajasini o‘rganish uchun qo‘llaniladigan testlar qanday testlar deyiladi?",
    "ru": "Kishining aqliy rivojlanish darajasini o‘rganish uchun qo‘llaniladigan testlar qanday testlar deyiladi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Intelekt testlar",
        "ru": "Intelekt testlar",
        "isCorrect": true
      },
      {
        "uz": "Proektiv testlar",
        "ru": "Proektiv testlar",
        "isCorrect": false
      },
      {
        "uz": "Shaxsni kuzatish testlari",
        "ru": "Shaxsni kuzatish testlari",
        "isCorrect": false
      },
      {
        "uz": "Rasmli testlar",
        "ru": "Rasmli testlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 88,
    "origNum": 88,
    "uz": "Biografik metod bu - …………?",
    "ru": "Biografik metod bu - …………?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Inson psixikasini tadqiq etish uchun uning hayoti, faoliyati, ijodi to‘g‘risidagi og‘zaki va yozma ma’lumotlar yig’indisi",
        "ru": "Inson psixikasini tadqiq etish uchun uning hayoti, faoliyati, ijodi to‘g‘risidagi og‘zaki va yozma ma’lumotlar yig’indisi",
        "isCorrect": true
      },
      {
        "uz": "Laboratoriya sharoitlarida maxsus psixologik asbob-uskunalar yordamida o‘tkaziladigan metod",
        "ru": "Laboratoriya sharoitlarida maxsus psixologik asbob-uskunalar yordamida o‘tkaziladigan metod",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning aqliy taraqqiyotini va psixik xususiyatlarini tekshirishda qo‘llaniladigan standart masalalar va topshiriqlar to’plamidan iborat metod",
        "ru": "Shaxsning aqliy taraqqiyotini va psixik xususiyatlarini tekshirishda qo‘llaniladigan standart masalalar va topshiriqlar to’plamidan iborat metod",
        "isCorrect": false
      },
      {
        "uz": "Xulq-atvor va faoliyatning kuzatilgan faktini tasvirlashdan uning ichki psixologik mohiyatini tushuntirib berishga qaratilgan metod",
        "ru": "Xulq-atvor va faoliyatning kuzatilgan faktini tasvirlashdan uning ichki psixologik mohiyatini tushuntirib berishga qaratilgan metod",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 89,
    "origNum": 89,
    "uz": "Shaxsning aqliy xususiyatini o‘rganuvchi va aniqlovchi test –",
    "ru": "Shaxsning aqliy xususiyatini o‘rganuvchi va aniqlovchi test –",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Raven",
        "ru": "Raven",
        "isCorrect": true
      },
      {
        "uz": "Rozensveyg",
        "ru": "Rozensveyg",
        "isCorrect": false
      },
      {
        "uz": "Veksler",
        "ru": "Veksler",
        "isCorrect": false
      },
      {
        "uz": "Rorshax",
        "ru": "Rorshax",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 90,
    "origNum": 90,
    "uz": "Validlik atamasining ma’nosini toping.",
    "ru": "Validlik atamasining ma’nosini toping.",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "To‘laqonli, yaroqli, mos",
        "ru": "To‘laqonli, yaroqli, mos",
        "isCorrect": true
      },
      {
        "uz": "Asosli, kerakli, xos",
        "ru": "Asosli, kerakli, xos",
        "isCorrect": false
      },
      {
        "uz": "Mezonli, maxsus",
        "ru": "Mezonli, maxsus",
        "isCorrect": false
      },
      {
        "uz": "To‘g‘ri, aniq",
        "ru": "To‘g‘ri, aniq",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 91,
    "origNum": 91,
    "uz": "Shaxsga xos bo‘lgan, jamiyat bilan doimiy munosabatni ushlab turuvchi, o‘z-o‘zini anglab, har bir xarakatini muvofiqlashtiruvchi eng muhim va umumiy xususiyat bu - …",
    "ru": "Shaxsga xos bo‘lgan, jamiyat bilan doimiy munosabatni ushlab turuvchi, o‘z-o‘zini anglab, har bir xarakatini muvofiqlashtiruvchi eng muhim va umumiy xususiyat bu - …",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Xulq",
        "ru": "Xulq",
        "isCorrect": true
      },
      {
        "uz": "Faoliyat;",
        "ru": "Faoliyat;",
        "isCorrect": false
      },
      {
        "uz": "Xarakat",
        "ru": "Xarakat",
        "isCorrect": false
      },
      {
        "uz": "Faollik;",
        "ru": "Faollik;",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 92,
    "origNum": 92,
    "uz": "Inson faolligini mujassamlashtiruvchi xarakatlar jarayoni nima?",
    "ru": "Inson faolligini mujassamlashtiruvchi xarakatlar jarayoni nima?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Faoliyat;",
        "ru": "Faoliyat;",
        "isCorrect": true
      },
      {
        "uz": "Xulq",
        "ru": "Xulq",
        "isCorrect": false
      },
      {
        "uz": "Faollik;",
        "ru": "Faollik;",
        "isCorrect": false
      },
      {
        "uz": "Xarakat",
        "ru": "Xarakat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 93,
    "origNum": 93,
    "uz": "Tashqi faoliyat asosida psixik jarayonlarga o‘tish hodisasi qanday nomlanadi?",
    "ru": "Tashqi faoliyat asosida psixik jarayonlarga o‘tish hodisasi qanday nomlanadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Interiorizatsiya",
        "ru": "Interiorizatsiya",
        "isCorrect": true
      },
      {
        "uz": "Eksteriorizatsiya",
        "ru": "Eksteriorizatsiya",
        "isCorrect": false
      },
      {
        "uz": "Refleksiya",
        "ru": "Refleksiya",
        "isCorrect": false
      },
      {
        "uz": "Persepsiya",
        "ru": "Persepsiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 94,
    "origNum": 94,
    "uz": "Aqlda shakllangan g‘oyalarni bevosita tashqi harakatlarda yoki tashqi faoliyatga ko‘chirilishi qanday nomlanadi?",
    "ru": "Aqlda shakllangan g‘oyalarni bevosita tashqi harakatlarda yoki tashqi faoliyatga ko‘chirilishi qanday nomlanadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Eksteriorizatsiya",
        "ru": "Eksteriorizatsiya",
        "isCorrect": true
      },
      {
        "uz": "Interiorizatsiya",
        "ru": "Interiorizatsiya",
        "isCorrect": false
      },
      {
        "uz": "Anologiya",
        "ru": "Anologiya",
        "isCorrect": false
      },
      {
        "uz": "Refleksiya",
        "ru": "Refleksiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 95,
    "origNum": 95,
    "uz": "Predmet va hodisalar to‘g‘risida yaxlit obrazning shakllanishiga asoslangan aqliy harakatlar:",
    "ru": "Predmet va hodisalar to‘g‘risida yaxlit obrazning shakllanishiga asoslangan aqliy harakatlar:",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Perseptiv",
        "ru": "Perseptiv",
        "isCorrect": true
      },
      {
        "uz": "Imajitiv",
        "ru": "Imajitiv",
        "isCorrect": false
      },
      {
        "uz": "Fikrlash faoliyati",
        "ru": "Fikrlash faoliyati",
        "isCorrect": false
      },
      {
        "uz": "Mnemik",
        "ru": "Mnemik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 96,
    "origNum": 96,
    "uz": "Qaysi qatorda qobiliyat tushunchasiga to‘g‘ri ta’rif berilgan?",
    "ru": "Qaysi qatorda qobiliyat tushunchasiga to‘g‘ri ta’rif berilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Faoliyatni egallash va amalga oshirish muvaffaqiyatini ta’minlovchi shaxsning individual psixologik xususiyati",
        "ru": "Faoliyatni egallash va amalga oshirish muvaffaqiyatini ta’minlovchi shaxsning individual psixologik xususiyati",
        "isCorrect": true
      },
      {
        "uz": "Shaxs ijodiy faolligining eng yuqori darajasi",
        "ru": "Shaxs ijodiy faolligining eng yuqori darajasi",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning aqliy imkoniyatlari qo‘llanilishini ifodalovchi layoqat",
        "ru": "Shaxsning aqliy imkoniyatlari qo‘llanilishini ifodalovchi layoqat",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning biror faoliyatga bo‘lgan qobiliyatining mustaqil orginal tarzda bajarish imkoniyati",
        "ru": "Shaxsning biror faoliyatga bo‘lgan qobiliyatining mustaqil orginal tarzda bajarish imkoniyati",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 97,
    "origNum": 97,
    "uz": "Qaysi qatorda layoqat tushunchasiga to‘g‘ri ta’rif berilgan?",
    "ru": "Qaysi qatorda layoqat tushunchasiga to‘g‘ri ta’rif berilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Qobiliyatlarning rivojlanishiga sezilarli ta’sir ko‘rsatadigan insonning tug‘ma, barqaror psixofiziologik xususiyatlari",
        "ru": "Qobiliyatlarning rivojlanishiga sezilarli ta’sir ko‘rsatadigan insonning tug‘ma, barqaror psixofiziologik xususiyatlari",
        "isCorrect": true
      },
      {
        "uz": "Shaxs ijodiy faolligining eng yuqori darajasi",
        "ru": "Shaxs ijodiy faolligining eng yuqori darajasi",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning aqliy imkoniyatlari qo‘llanilishini ifodalovchi layoqat",
        "ru": "Shaxsning aqliy imkoniyatlari qo‘llanilishini ifodalovchi layoqat",
        "isCorrect": false
      },
      {
        "uz": "Faoliyatni egallash va amalga oshirish muvaffaqiyatini ta’minlovchi shaxsning individual psixologik xususiyati",
        "ru": "Faoliyatni egallash va amalga oshirish muvaffaqiyatini ta’minlovchi shaxsning individual psixologik xususiyati",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 98,
    "origNum": 98,
    "uz": "Qaysi qatorda iste’dod tushunchasiga to‘g‘ri ta’rif berilgan?",
    "ru": "Qaysi qatorda iste’dod tushunchasiga to‘g‘ri ta’rif berilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Shaxs tomonidan biror bir faoliyatni mahorat, ustalik bilan muvaffaqiyatli bajarilishini ta’minlovchi qobiliyat darajasi",
        "ru": "Shaxs tomonidan biror bir faoliyatni mahorat, ustalik bilan muvaffaqiyatli bajarilishini ta’minlovchi qobiliyat darajasi",
        "isCorrect": true
      },
      {
        "uz": "Shaxs ijodiy faolligining eng yuqori darajasi",
        "ru": "Shaxs ijodiy faolligining eng yuqori darajasi",
        "isCorrect": false
      },
      {
        "uz": "Faoliyatni egallash va amalga oshirish muvaffaqiyatini ta’minlovchi shaxsning individual psixologik xususiyati",
        "ru": "Faoliyatni egallash va amalga oshirish muvaffaqiyatini ta’minlovchi shaxsning individual psixologik xususiyati",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning aqliy imkoniyatlari qo‘llanilishini ifodalovchi layoqat",
        "ru": "Shaxsning aqliy imkoniyatlari qo‘llanilishini ifodalovchi layoqat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 99,
    "origNum": 99,
    "uz": "Faoliyatni egallash va amalga oshirish muvaffaqiyatini ta’minlovchi shaxsning individual psixologik xususiyati nima deb ataladi?",
    "ru": "Faoliyatni egallash va amalga oshirish muvaffaqiyatini ta’minlovchi shaxsning individual psixologik xususiyati nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Qobiliyat",
        "ru": "Qobiliyat",
        "isCorrect": true
      },
      {
        "uz": "Talant",
        "ru": "Talant",
        "isCorrect": false
      },
      {
        "uz": "Doholik",
        "ru": "Doholik",
        "isCorrect": false
      },
      {
        "uz": "Layoqat",
        "ru": "Layoqat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 100,
    "origNum": 100,
    "uz": "Odamlar va hayvonlar uchun asos bo‘lib idrok qilish xotirada saqlash oddiy muloqotga kirisha olish bilan bog‘liq qobiliyat turi nima deb ataladi?",
    "ru": "Odamlar va hayvonlar uchun asos bo‘lib idrok qilish xotirada saqlash oddiy muloqotga kirisha olish bilan bog‘liq qobiliyat turi nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Tabiiy qobiliyatlar",
        "ru": "Tabiiy qobiliyatlar",
        "isCorrect": true
      },
      {
        "uz": "Umumiy qobiliyatlar",
        "ru": "Umumiy qobiliyatlar",
        "isCorrect": false
      },
      {
        "uz": "Xususiy qobiliyatlar",
        "ru": "Xususiy qobiliyatlar",
        "isCorrect": false
      },
      {
        "uz": "Nazariy qobiliyatlar",
        "ru": "Nazariy qobiliyatlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 101,
    "origNum": 101,
    "uz": "Insonning mavhum nazariy fikrlashga moyilligini oldindan belgilaydigan qobiliyatlarni belgilang?",
    "ru": "Insonning mavhum nazariy fikrlashga moyilligini oldindan belgilaydigan qobiliyatlarni belgilang?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Nazariy qobiliyatlar",
        "ru": "Nazariy qobiliyatlar",
        "isCorrect": true
      },
      {
        "uz": "Umumiy qobiliyatlar",
        "ru": "Umumiy qobiliyatlar",
        "isCorrect": false
      },
      {
        "uz": "Xususiy qobiliyatlar",
        "ru": "Xususiy qobiliyatlar",
        "isCorrect": false
      },
      {
        "uz": "Maxsus qobiliyatlar",
        "ru": "Maxsus qobiliyatlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 102,
    "origNum": 102,
    "uz": "Insonning turli faoliyatlari muvaffaqiyatini ta’minlovchi aqliy qobiliyatlar xotira va nutqning rivojlanganligi qo‘l harakatlarining aniqligi bilan bog‘liq qobiliyat turi qaysi qatorda ko‘rsatilgan?",
    "ru": "Insonning turli faoliyatlari muvaffaqiyatini ta’minlovchi aqliy qobiliyatlar xotira va nutqning rivojlanganligi qo‘l harakatlarining aniqligi bilan bog‘liq qobiliyat turi qaysi qatorda ko‘rsatilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Umumiy qobiliyatlar",
        "ru": "Umumiy qobiliyatlar",
        "isCorrect": true
      },
      {
        "uz": "Maxsus qobiliyatlar",
        "ru": "Maxsus qobiliyatlar",
        "isCorrect": false
      },
      {
        "uz": "Xususiy qobiliyatlar",
        "ru": "Xususiy qobiliyatlar",
        "isCorrect": false
      },
      {
        "uz": "Nazariy qobiliyatlar",
        "ru": "Nazariy qobiliyatlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 103,
    "origNum": 103,
    "uz": "Fikrlar va his-tuyg‘ularning yetarli darajada uzatilishiga hissa qo‘shadigan yuz ifodalari, imo-ishoralar, harakatlarni bilish qanday nomlanadi?",
    "ru": "Fikrlar va his-tuyg‘ularning yetarli darajada uzatilishiga hissa qo‘shadigan yuz ifodalari, imo-ishoralar, harakatlarni bilish qanday nomlanadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Noverbal aloqa vositalari",
        "ru": "Noverbal aloqa vositalari",
        "isCorrect": true
      },
      {
        "uz": "Nutq qobiliyatlari",
        "ru": "Nutq qobiliyatlari",
        "isCorrect": false
      },
      {
        "uz": "Pertseptiv qobiliyatlar",
        "ru": "Pertseptiv qobiliyatlar",
        "isCorrect": false
      },
      {
        "uz": "Verbal aloqa vositalari",
        "ru": "Verbal aloqa vositalari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 104,
    "origNum": 104,
    "uz": "Psixologiya fanining predmetini qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "ru": "Psixologiya fanining predmetini qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Psixika",
        "ru": "Psixika",
        "isCorrect": true
      },
      {
        "uz": "Xulq-atvor",
        "ru": "Xulq-atvor",
        "isCorrect": false
      },
      {
        "uz": "Ong",
        "ru": "Ong",
        "isCorrect": false
      },
      {
        "uz": "Ruh",
        "ru": "Ruh",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 105,
    "origNum": 105,
    "uz": "Taffakur shakllari qaysi qatorda tog‘ri ko‘rsatilgan?",
    "ru": "Taffakur shakllari qaysi qatorda tog‘ri ko‘rsatilgan?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Tushuncha, hukm, xulosa",
        "ru": "Tushuncha, hukm, xulosa",
        "isCorrect": true
      },
      {
        "uz": "Konvergentsiya va divergensiya",
        "ru": "Konvergentsiya va divergensiya",
        "isCorrect": false
      },
      {
        "uz": "Sintez, tahlil, taqqoslash",
        "ru": "Sintez, tahlil, taqqoslash",
        "isCorrect": false
      },
      {
        "uz": "Tasavvur, vakillik, fantaziya",
        "ru": "Tasavvur, vakillik, fantaziya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 106,
    "origNum": 106,
    "uz": "Qaysi qatorda iroda tushunchasiga to‘g‘ri ta’rif berilgan?",
    "ru": "Qaysi qatorda iroda tushunchasiga to‘g‘ri ta’rif berilgan?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Maqsadga erishish yo‘lida turgan qarama qarshiliklarni bartarf qilish uchun zo‘r berish bilan bog‘liq bo‘lgan va ma’lum maqsadga o‘naltirilgan ongli harakatlar;",
        "ru": "Maqsadga erishish yo‘lida turgan qarama qarshiliklarni bartarf qilish uchun zo‘r berish bilan bog‘liq bo‘lgan va ma’lum maqsadga o‘naltirilgan ongli harakatlar;",
        "isCorrect": true
      },
      {
        "uz": "Muammoning hal etishning biror usulini tanlash;",
        "ru": "Muammoning hal etishning biror usulini tanlash;",
        "isCorrect": false
      },
      {
        "uz": "Ong tomonidan to‘liq nazorat qilinmaydigan va beixtiyor tarzda bajariladigan harakatlar;",
        "ru": "Ong tomonidan to‘liq nazorat qilinmaydigan va beixtiyor tarzda bajariladigan harakatlar;",
        "isCorrect": false
      },
      {
        "uz": "Maqsadga erishish uchun zarur bo‘lgan irodaviy zo‘r berish",
        "ru": "Maqsadga erishish uchun zarur bo‘lgan irodaviy zo‘r berish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 107,
    "origNum": 107,
    "uz": "Introspektsiya-atamasi...",
    "ru": "Introspektsiya-atamasi...",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "O‘z-o‘zini kuzatish",
        "ru": "O‘z-o‘zini kuzatish",
        "isCorrect": true
      },
      {
        "uz": "Laboratoriya eksperimenti",
        "ru": "Laboratoriya eksperimenti",
        "isCorrect": false
      },
      {
        "uz": "Proektiv testlar",
        "ru": "Proektiv testlar",
        "isCorrect": false
      },
      {
        "uz": "Individual aqliy funksiyalarni sinash",
        "ru": "Individual aqliy funksiyalarni sinash",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 108,
    "origNum": 108,
    "uz": "E. Krechmer uzun oyoq-qo‘llar, ingichka suyaklar, tor elkalar, tor va tekis ko‘krak qafasi, rangpar teri kabi xususiyatlar bilan ajralib turadigan konstitutsiyaviy turni qanday nomlagan?",
    "ru": "E. Krechmer uzun oyoq-qo‘llar, ingichka suyaklar, tor elkalar, tor va tekis ko‘krak qafasi, rangpar teri kabi xususiyatlar bilan ajralib turadigan konstitutsiyaviy turni qanday nomlagan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Astenik",
        "ru": "Astenik",
        "isCorrect": true
      },
      {
        "uz": "Mezomorf",
        "ru": "Mezomorf",
        "isCorrect": false
      },
      {
        "uz": "Sikloid",
        "ru": "Sikloid",
        "isCorrect": false
      },
      {
        "uz": "Ekstrovert",
        "ru": "Ekstrovert",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 109,
    "origNum": 109,
    "uz": "Shaxsdagi befarqlik holati bu..............",
    "ru": "Shaxsdagi befarqlik holati bu..............",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Apatiya",
        "ru": "Apatiya",
        "isCorrect": true
      },
      {
        "uz": "Astenik",
        "ru": "Astenik",
        "isCorrect": false
      },
      {
        "uz": "Stenik",
        "ru": "Stenik",
        "isCorrect": false
      },
      {
        "uz": "Ekspressiya",
        "ru": "Ekspressiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 110,
    "origNum": 110,
    "uz": "..............bu oddiy psixik holat bo‘lib u inson organizmini umumiy holatidan yuzaga keladi va ehtiyojlarni qondirish jarayonida mavjud bo‘ladi. Nuqtalar o‘rniga kerakli so‘zni toping.",
    "ru": "..............bu oddiy psixik holat bo‘lib u inson organizmini umumiy holatidan yuzaga keladi va ehtiyojlarni qondirish jarayonida mavjud bo‘ladi. Nuqtalar o‘rniga kerakli so‘zni toping.",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "Emotsiya",
        "ru": "Emotsiya",
        "isCorrect": true
      },
      {
        "uz": "Kayfiyat",
        "ru": "Kayfiyat",
        "isCorrect": false
      },
      {
        "uz": "Stress",
        "ru": "Stress",
        "isCorrect": false
      },
      {
        "uz": "Hissiyot",
        "ru": "Hissiyot",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 111,
    "origNum": 111,
    "uz": "Uzoq davom etadigan va faoliyatga tus beruvchi emotsional holat nima deb ataladi?",
    "ru": "Uzoq davom etadigan va faoliyatga tus beruvchi emotsional holat nima deb ataladi?",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "Kayfiyat",
        "ru": "Kayfiyat",
        "isCorrect": true
      },
      {
        "uz": "Ehtiros",
        "ru": "Ehtiros",
        "isCorrect": false
      },
      {
        "uz": "Hissiyot",
        "ru": "Hissiyot",
        "isCorrect": false
      },
      {
        "uz": "Affekt",
        "ru": "Affekt",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 112,
    "origNum": 112,
    "uz": "Stress so‘zining lug‘aviy ma’nosi qaysi qatorda ko‘rsatilgan?",
    "ru": "Stress so‘zining lug‘aviy ma’nosi qaysi qatorda ko‘rsatilgan?",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "Zo‘riqish, bosim, yuk",
        "ru": "Zo‘riqish, bosim, yuk",
        "isCorrect": true
      },
      {
        "uz": "Kuchli hayajon",
        "ru": "Kuchli hayajon",
        "isCorrect": false
      },
      {
        "uz": "Jiddiylik, keskinlik, zo‘riqish",
        "ru": "Jiddiylik, keskinlik, zo‘riqish",
        "isCorrect": false
      },
      {
        "uz": "O‘xshashlik.",
        "ru": "O‘xshashlik.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 113,
    "origNum": 113,
    "uz": "............... tashqi olamdagi narsa va hodisalarga nisbatan bo‘lgan munosabatlarimizning va bu munosabatlarimizdan hosil bo‘ladigan ichki kechinmalarimizning ongimizda aks ettirilishiga aytiladi",
    "ru": "............... tashqi olamdagi narsa va hodisalarga nisbatan bo‘lgan munosabatlarimizning va bu munosabatlarimizdan hosil bo‘ladigan ichki kechinmalarimizning ongimizda aks ettirilishiga aytiladi",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Hissiyot",
        "ru": "Hissiyot",
        "isCorrect": true
      },
      {
        "uz": "Ehtiros",
        "ru": "Ehtiros",
        "isCorrect": false
      },
      {
        "uz": "Kayfiyat",
        "ru": "Kayfiyat",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 114,
    "origNum": 114,
    "uz": "Xayol tasavvurlarini xotira tasavvurlaridan farqi qaysi qatorda ko‘rsatilgan?",
    "ru": "Xayol tasavvurlarini xotira tasavvurlaridan farqi qaysi qatorda ko‘rsatilgan?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Xotira tasavvurlari doimo tanish narsadek his qilinadi, xayol asavvurlari esa yangilikni his qilish tuyg‘ularini beradi",
        "ru": "Xotira tasavvurlari doimo tanish narsadek his qilinadi, xayol asavvurlari esa yangilikni his qilish tuyg‘ularini beradi",
        "isCorrect": true
      },
      {
        "uz": "Xayol tasavvurlari ongda barqaror ko’rinishda tez paydo bo’ladi, xotira tasavvurlari sekin yuzaga keladi",
        "ru": "Xayol tasavvurlari ongda barqaror ko’rinishda tez paydo bo’ladi, xotira tasavvurlari sekin yuzaga keladi",
        "isCorrect": false
      },
      {
        "uz": "Xayol tasavvurlari insonning yangilikni his qilish tuyg‘ulari oqibatida vujudga keladi, xotira tasavvurlari insonning qiziqish va ideallariga bog‘liq",
        "ru": "Xayol tasavvurlari insonning yangilikni his qilish tuyg‘ulari oqibatida vujudga keladi, xotira tasavvurlari insonning qiziqish va ideallariga bog‘liq",
        "isCorrect": false
      },
      {
        "uz": "Barcha javoblar to‘g‘ri",
        "ru": "Barcha javoblar to‘g‘ri",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 115,
    "origNum": 115,
    "uz": "Amalga oshmaydigan xayol turi qanday nom bilan ataladi?",
    "ru": "Amalga oshmaydigan xayol turi qanday nom bilan ataladi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Fantastik",
        "ru": "Fantastik",
        "isCorrect": true
      },
      {
        "uz": "Ixtiyoriy xayol",
        "ru": "Ixtiyoriy xayol",
        "isCorrect": false
      },
      {
        "uz": "Ijodiy xayol",
        "ru": "Ijodiy xayol",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyorsiz xayol",
        "ru": "Ixtiyorsiz xayol",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 116,
    "origNum": 116,
    "uz": "Stress qanday holat?",
    "ru": "Stress qanday holat?",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "Inson organizmini haddan tashqari zo‘riqish natijasida paydo bo‘ladigan tanglik jarayonidir",
        "ru": "Inson organizmini haddan tashqari zo‘riqish natijasida paydo bo‘ladigan tanglik jarayonidir",
        "isCorrect": true
      },
      {
        "uz": "Bu u yoki bu emotsiyalarning barqaror kechinmasi",
        "ru": "Bu u yoki bu emotsiyalarning barqaror kechinmasi",
        "isCorrect": false
      },
      {
        "uz": "Uzoq davom etuvchi, hulq-atvorni bezovchi emotsional holat",
        "ru": "Uzoq davom etuvchi, hulq-atvorni bezovchi emotsional holat",
        "isCorrect": false
      },
      {
        "uz": "Sub’ekt uchun dolzarb bo‘lgan hayotiy sharoitlarining keskin va kutilmaganda o‘zgarishi bilan bog‘liq, kuchli va nisbatan qisqa muddatli emotsional holat.",
        "ru": "Sub’ekt uchun dolzarb bo‘lgan hayotiy sharoitlarining keskin va kutilmaganda o‘zgarishi bilan bog‘liq, kuchli va nisbatan qisqa muddatli emotsional holat.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 117,
    "origNum": 117,
    "uz": "Qaysi qatorda xayol turlari to‘g‘ri ko‘rsatilgan?",
    "ru": "Qaysi qatorda xayol turlari to‘g‘ri ko‘rsatilgan?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Faol, sust, tasavvur, ijodiy, ixtiyoriy, ixtiyorsiz",
        "ru": "Faol, sust, tasavvur, ijodiy, ixtiyoriy, ixtiyorsiz",
        "isCorrect": true
      },
      {
        "uz": "Mexanik, ixtiyoriy, ixtiyorsiz",
        "ru": "Mexanik, ixtiyoriy, ixtiyorsiz",
        "isCorrect": false
      },
      {
        "uz": "Tasavvur, ijodiy, frenologik, emotsional",
        "ru": "Tasavvur, ijodiy, frenologik, emotsional",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyoriy, ixtiyorsiz, ijodiy, emotsional",
        "ru": "Ixtiyoriy, ixtiyorsiz, ijodiy, emotsional",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 118,
    "origNum": 118,
    "uz": "Qaysi olim o‘z tadqiqotlarida tafakkurning muhim yangilikni qidirish va ochish, gipoteza va nazariyalarni bashorat qilish, oldindan payqash xususiyatlari alohida ta’kidlab o‘tiladi?",
    "ru": "Qaysi olim o‘z tadqiqotlarida tafakkurning muhim yangilikni qidirish va ochish, gipoteza va nazariyalarni bashorat qilish, oldindan payqash xususiyatlari alohida ta’kidlab o‘tiladi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "S.L. Rubinshteyn",
        "ru": "S.L. Rubinshteyn",
        "isCorrect": true
      },
      {
        "uz": "P.Ya.Galperin",
        "ru": "P.Ya.Galperin",
        "isCorrect": false
      },
      {
        "uz": "A.V. Brushlinskiy",
        "ru": "A.V. Brushlinskiy",
        "isCorrect": false
      },
      {
        "uz": "A.V. Petrovskiy",
        "ru": "A.V. Petrovskiy",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 119,
    "origNum": 119,
    "uz": "Fikrning orginallik darajasiga ko‘ra tafakkur turlari qaysi qatorda ko‘rsatilgan?",
    "ru": "Fikrning orginallik darajasiga ko‘ra tafakkur turlari qaysi qatorda ko‘rsatilgan?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Reproduktiv, produktiv",
        "ru": "Reproduktiv, produktiv",
        "isCorrect": true
      },
      {
        "uz": "Amaliy, nazariy, ixtiyoriy, ixtiyorsiz",
        "ru": "Amaliy, nazariy, ixtiyoriy, ixtiyorsiz",
        "isCorrect": false
      },
      {
        "uz": "Konkret, abstrakt, realistik, autistik, intutiv,diskursiv",
        "ru": "Konkret, abstrakt, realistik, autistik, intutiv,diskursiv",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rgazmali-harakatli, ko‘rgazmali-obrazli",
        "ru": "Ko‘rgazmali-harakatli, ko‘rgazmali-obrazli",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 120,
    "origNum": 120,
    "uz": "Qaysi olim tafakkurni predmetli amaliy faoliyat deb ataydi?",
    "ru": "Qaysi olim tafakkurni predmetli amaliy faoliyat deb ataydi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "A.N. Leontev",
        "ru": "A.N. Leontev",
        "isCorrect": true
      },
      {
        "uz": "A.V. Petrovskiy",
        "ru": "A.V. Petrovskiy",
        "isCorrect": false
      },
      {
        "uz": "S.L. Rubishteyn",
        "ru": "S.L. Rubishteyn",
        "isCorrect": false
      },
      {
        "uz": "M.V. Gamezo",
        "ru": "M.V. Gamezo",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 121,
    "origNum": 121,
    "uz": "Shakliga ko‘ra tafakkur qanday turlarga ajratiladi?",
    "ru": "Shakliga ko‘ra tafakkur qanday turlarga ajratiladi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Ko‘rgazmali-obrazli, ko‘rgazmali-harakat, so‘z mantiqiy",
        "ru": "Ko‘rgazmali-obrazli, ko‘rgazmali-harakat, so‘z mantiqiy",
        "isCorrect": true
      },
      {
        "uz": "Konkret, abstrakt, realistik, autistik, intutiv,diskursiv",
        "ru": "Konkret, abstrakt, realistik, autistik, intutiv,diskursiv",
        "isCorrect": false
      },
      {
        "uz": "Reproduktiv, produktiv, vizual, fazoviy",
        "ru": "Reproduktiv, produktiv, vizual, fazoviy",
        "isCorrect": false
      },
      {
        "uz": "Amaliy, nazariy, ixtiyoriy ixtiyorsiz",
        "ru": "Amaliy, nazariy, ixtiyoriy ixtiyorsiz",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 122,
    "origNum": 122,
    "uz": "Qaysi qatorda xotira tushunchasiga to‘g‘ri ta’rif berilgan?",
    "ru": "Qaysi qatorda xotira tushunchasiga to‘g‘ri ta’rif berilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ilgari idrok qilgan boshdan kechirgan va bajargan ishlarimizni esda olib qolish, yodda saqlash, keyinchalik ularni esga tushirish va unutishdan iborat psixologik jarayon",
        "ru": "Ilgari idrok qilgan boshdan kechirgan va bajargan ishlarimizni esda olib qolish, yodda saqlash, keyinchalik ularni esga tushirish va unutishdan iborat psixologik jarayon",
        "isCorrect": true
      },
      {
        "uz": "Miyada iz hosil bo‘lishi",
        "ru": "Miyada iz hosil bo‘lishi",
        "isCorrect": false
      },
      {
        "uz": "Miyadagi muvaqqiyat bog‘lanishlar",
        "ru": "Miyadagi muvaqqiyat bog‘lanishlar",
        "isCorrect": false
      },
      {
        "uz": "Kundalik bilimlarni esda olib qolishga",
        "ru": "Kundalik bilimlarni esda olib qolishga",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 123,
    "origNum": 123,
    "uz": "Xotiraning nerv fiziologik asosini nima tashkil qiladi?",
    "ru": "Xotiraning nerv fiziologik asosini nima tashkil qiladi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Bosh miyaning po‘stloq qismi",
        "ru": "Bosh miyaning po‘stloq qismi",
        "isCorrect": true
      },
      {
        "uz": "Assosiasiyalar",
        "ru": "Assosiasiyalar",
        "isCorrect": false
      },
      {
        "uz": "Ikkinchi signallar tizimi",
        "ru": "Ikkinchi signallar tizimi",
        "isCorrect": false
      },
      {
        "uz": "Ketma-ketlik assosiasiyasi",
        "ru": "Ketma-ketlik assosiasiyasi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 124,
    "origNum": 124,
    "uz": "Qaysi qatorda assosiasiya tushunchasiga to‘g‘ri ta’rif berilgan?",
    "ru": "Qaysi qatorda assosiasiya tushunchasiga to‘g‘ri ta’rif berilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Xotiramizda mustahkamlangan va ongimizda qayd qilingan ayrim voqea-hodisalarning o‘zaro bog‘lanishdir biror buyumni esda olib qolish uni boshqa buyumlar bilan bog‘lash orqali amalga oshiriladi",
        "ru": "Xotiramizda mustahkamlangan va ongimizda qayd qilingan ayrim voqea-hodisalarning o‘zaro bog‘lanishdir biror buyumni esda olib qolish uni boshqa buyumlar bilan bog‘lash orqali amalga oshiriladi",
        "isCorrect": true
      },
      {
        "uz": "Material izini yo‘qolishi",
        "ru": "Material izini yo‘qolishi",
        "isCorrect": false
      },
      {
        "uz": "Esda qoldirish va unutish tezligiga ko‘ra",
        "ru": "Esda qoldirish va unutish tezligiga ko‘ra",
        "isCorrect": false
      },
      {
        "uz": "Miyada iz hosil bo‘lishi",
        "ru": "Miyada iz hosil bo‘lishi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 125,
    "origNum": 125,
    "uz": "Turli xil harakatni esda olish, esda saqlash va qayta esga tushirishdan iborat esda olib qolish ……….. deb ataladi.",
    "ru": "Turli xil harakatni esda olish, esda saqlash va qayta esga tushirishdan iborat esda olib qolish ……….. deb ataladi.",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Harakat xotirasi",
        "ru": "Harakat xotirasi",
        "isCorrect": true
      },
      {
        "uz": "Hissiy xotira",
        "ru": "Hissiy xotira",
        "isCorrect": false
      },
      {
        "uz": "Obrazli xotira",
        "ru": "Obrazli xotira",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyorsiz xotira",
        "ru": "Ixtiyorsiz xotira",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 126,
    "origNum": 126,
    "uz": "Tassavurlar tabiat va hayot manzaralari shu bilan birga tovush hidlar ta’mlar bilan bog‘liq xotira bu ……...........",
    "ru": "Tassavurlar tabiat va hayot manzaralari shu bilan birga tovush hidlar ta’mlar bilan bog‘liq xotira bu ……...........",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Obrazli xotira",
        "ru": "Obrazli xotira",
        "isCorrect": true
      },
      {
        "uz": "Hissiy xotira",
        "ru": "Hissiy xotira",
        "isCorrect": false
      },
      {
        "uz": "Harakat xotirasi",
        "ru": "Harakat xotirasi",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyorsiz xotira",
        "ru": "Ixtiyorsiz xotira",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 127,
    "origNum": 127,
    "uz": "Idrok qilingan narsa va hodisalarning obrazlarini miya po‘stida iz hosil qilishi……….. deb ataladi.",
    "ru": "Idrok qilingan narsa va hodisalarning obrazlarini miya po‘stida iz hosil qilishi……….. deb ataladi.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Esda olib qolish",
        "ru": "Esda olib qolish",
        "isCorrect": true
      },
      {
        "uz": "Esga tushirish",
        "ru": "Esga tushirish",
        "isCorrect": false
      },
      {
        "uz": "Unutish",
        "ru": "Unutish",
        "isCorrect": false
      },
      {
        "uz": "Esda saqlash",
        "ru": "Esda saqlash",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 128,
    "origNum": 128,
    "uz": "Esda qoldirish mazmuniga ko‘ra qanday turlarga ajratiladi?",
    "ru": "Esda qoldirish mazmuniga ko‘ra qanday turlarga ajratiladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Mexanik va mantiqiy",
        "ru": "Mexanik va mantiqiy",
        "isCorrect": true
      },
      {
        "uz": "Ixtiyoriy, ixtiyorsiz, tasodifan",
        "ru": "Ixtiyoriy, ixtiyorsiz, tasodifan",
        "isCorrect": false
      },
      {
        "uz": "Maqsad qo‘yish, o‘quv materialini tushunish",
        "ru": "Maqsad qo‘yish, o‘quv materialini tushunish",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyoriy va beixtiyoriy",
        "ru": "Ixtiyoriy va beixtiyoriy",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 129,
    "origNum": 129,
    "uz": "Ixtiyoriy esda olib qoldirishda qanday usullardan foydalaniladi?",
    "ru": "Ixtiyoriy esda olib qoldirishda qanday usullardan foydalaniladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Maqsad qo‘yish o‘quv materialini tushunib esda qoldirish, esda qoldirishning ratsional usullari",
        "ru": "Maqsad qo‘yish o‘quv materialini tushunib esda qoldirish, esda qoldirishning ratsional usullari",
        "isCorrect": true
      },
      {
        "uz": "Ixtiyoriy va ixtiyorsiz tasodifan",
        "ru": "Ixtiyoriy va ixtiyorsiz tasodifan",
        "isCorrect": false
      },
      {
        "uz": "Material va so‘zning ta’sirchanligi",
        "ru": "Material va so‘zning ta’sirchanligi",
        "isCorrect": false
      },
      {
        "uz": "Maqsad qo‘yish, esda qoldirishning rasional usullaridan foydalanish",
        "ru": "Maqsad qo‘yish, esda qoldirishning rasional usullaridan foydalanish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 130,
    "origNum": 130,
    "uz": "Idrok bu...",
    "ru": "Idrok bu...",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sezgi a’zolariga bevosita ta’sir etib turgan narsa va hodisalarning obrazlarining kishi ongida bir butun yaxlit holda aks ettirilishidir",
        "ru": "Sezgi a’zolariga bevosita ta’sir etib turgan narsa va hodisalarning obrazlarining kishi ongida bir butun yaxlit holda aks ettirilishidir",
        "isCorrect": true
      },
      {
        "uz": "Shaxs tevarak-atrofidagi voqealarni aks etishi",
        "ru": "Shaxs tevarak-atrofidagi voqealarni aks etishi",
        "isCorrect": false
      },
      {
        "uz": "Sezgi a’zolariga ta’sir etib turgan narsa va hodisalar ayrimlarini aks etishi",
        "ru": "Sezgi a’zolariga ta’sir etib turgan narsa va hodisalar ayrimlarini aks etishi",
        "isCorrect": false
      },
      {
        "uz": "Yo‘q narsani his qilish",
        "ru": "Yo‘q narsani his qilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 131,
    "origNum": 131,
    "uz": "Sezgi a’zolarimizga bevosita ta’sir etib turib, ongimizda bir butun holda aks etishiga …... deyiladi.",
    "ru": "Sezgi a’zolarimizga bevosita ta’sir etib turib, ongimizda bir butun holda aks etishiga …... deyiladi.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": true
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      },
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": false
      },
      {
        "uz": "Xayol",
        "ru": "Xayol",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 132,
    "origNum": 132,
    "uz": "Gallyusinasiya - bu...",
    "ru": "Gallyusinasiya - bu...",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Yo‘q narsalarni idrok qilish",
        "ru": "Yo‘q narsalarni idrok qilish",
        "isCorrect": true
      },
      {
        "uz": "Shaxsning idrok qilish qobiliyati",
        "ru": "Shaxsning idrok qilish qobiliyati",
        "isCorrect": false
      },
      {
        "uz": "Bor narsani noto‘g‘ri idrok qilish",
        "ru": "Bor narsani noto‘g‘ri idrok qilish",
        "isCorrect": false
      },
      {
        "uz": "Idrokning shaxs va uning tajribasiga bog‘liqligi",
        "ru": "Idrokning shaxs va uning tajribasiga bog‘liqligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 133,
    "origNum": 133,
    "uz": "Yo‘q narsalarni idrok qilish bu...",
    "ru": "Yo‘q narsalarni idrok qilish bu...",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Gallyusinasiya",
        "ru": "Gallyusinasiya",
        "isCorrect": true
      },
      {
        "uz": "Xayol",
        "ru": "Xayol",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Illyuziya",
        "ru": "Illyuziya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 134,
    "origNum": 134,
    "uz": "Narsalarning sharoiti o‘zgarsada obrazining o‘zgarmasligi bu …...",
    "ru": "Narsalarning sharoiti o‘zgarsada obrazining o‘zgarmasligi bu …...",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Idrok konstantaligi",
        "ru": "Idrok konstantaligi",
        "isCorrect": true
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      },
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": false
      },
      {
        "uz": "Gallyusinasiya",
        "ru": "Gallyusinasiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 135,
    "origNum": 135,
    "uz": "Idrok konstantaligi bu...",
    "ru": "Idrok konstantaligi bu...",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Narsalar sharoiti o‘zgarsada obrazi o‘zgarmasligi",
        "ru": "Narsalar sharoiti o‘zgarsada obrazi o‘zgarmasligi",
        "isCorrect": true
      },
      {
        "uz": "Shaxsning idrok qilish qobiliyati",
        "ru": "Shaxsning idrok qilish qobiliyati",
        "isCorrect": false
      },
      {
        "uz": "Idrokning shaxs va uning tajribasiga bog‘liqligi",
        "ru": "Idrokning shaxs va uning tajribasiga bog‘liqligi",
        "isCorrect": false
      },
      {
        "uz": "Vaqtni idrok qilish",
        "ru": "Vaqtni idrok qilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 136,
    "origNum": 136,
    "uz": "Appersepsiya — bu...",
    "ru": "Appersepsiya — bu...",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Idrokning shaxs va uning tajribasiga bog‘liqligi",
        "ru": "Idrokning shaxs va uning tajribasiga bog‘liqligi",
        "isCorrect": true
      },
      {
        "uz": "O‘smirlikning o‘tish davri krizisiV",
        "ru": "O‘smirlikning o‘tish davri krizisiV",
        "isCorrect": false
      },
      {
        "uz": "Yo‘q narsani idrok qilish",
        "ru": "Yo‘q narsani idrok qilish",
        "isCorrect": false
      },
      {
        "uz": "Vaqtni, harakatni idrok qilish",
        "ru": "Vaqtni, harakatni idrok qilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 137,
    "origNum": 137,
    "uz": "Shaxs uchun ayni paytda ahamiyatli narsa bu...",
    "ru": "Shaxs uchun ayni paytda ahamiyatli narsa bu...",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Figura",
        "ru": "Figura",
        "isCorrect": true
      },
      {
        "uz": "Figura, fon",
        "ru": "Figura, fon",
        "isCorrect": false
      },
      {
        "uz": "Sezgi, idrok",
        "ru": "Sezgi, idrok",
        "isCorrect": false
      },
      {
        "uz": "Xotira, xayol",
        "ru": "Xotira, xayol",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 138,
    "origNum": 138,
    "uz": "Idrokning xususiyatlari qaysi qatorda to‘g‘ri berilgan?",
    "ru": "Idrokning xususiyatlari qaysi qatorda to‘g‘ri berilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Konstantligi, predmetliligi",
        "ru": "Konstantligi, predmetliligi",
        "isCorrect": true
      },
      {
        "uz": "Elementar",
        "ru": "Elementar",
        "isCorrect": false
      },
      {
        "uz": "Sintetik-analitik idrok",
        "ru": "Sintetik-analitik idrok",
        "isCorrect": false
      },
      {
        "uz": "Sintetik turdagi idrok",
        "ru": "Sintetik turdagi idrok",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 139,
    "origNum": 139,
    "uz": "Sezgi-idrok, tafakkur qaysi jarayonlarga kiradi?",
    "ru": "Sezgi-idrok, tafakkur qaysi jarayonlarga kiradi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Bilish jarayoniga",
        "ru": "Bilish jarayoniga",
        "isCorrect": true
      },
      {
        "uz": "Psixologik xususiyatga",
        "ru": "Psixologik xususiyatga",
        "isCorrect": false
      },
      {
        "uz": "Jamoaga",
        "ru": "Jamoaga",
        "isCorrect": false
      },
      {
        "uz": "Psixologik holatga",
        "ru": "Psixologik holatga",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 140,
    "origNum": 140,
    "uz": "Insonni inson tomonidan idrok etilishi kim tomonidan tadqiq etilgan?",
    "ru": "Insonni inson tomonidan idrok etilishi kim tomonidan tadqiq etilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "A.Orbeli",
        "ru": "A.Orbeli",
        "isCorrect": true
      },
      {
        "uz": "A.A.Badalev",
        "ru": "A.A.Badalev",
        "isCorrect": false
      },
      {
        "uz": "I.Pavlov",
        "ru": "I.Pavlov",
        "isCorrect": false
      },
      {
        "uz": "A.R.Luriya",
        "ru": "A.R.Luriya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 141,
    "origNum": 141,
    "uz": "Qobiliyat borasidagi qaysi nazariya layoqatning inson ichki tuzilishiga bog‘lig‘ligini asoslab bergan?",
    "ru": "Qobiliyat borasidagi qaysi nazariya layoqatning inson ichki tuzilishiga bog‘lig‘ligini asoslab bergan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Irsiyat qonunlari, ya’ni layoqat tug‘ma irsiy belgilarga asoslanishi",
        "ru": "Irsiyat qonunlari, ya’ni layoqat tug‘ma irsiy belgilarga asoslanishi",
        "isCorrect": true
      },
      {
        "uz": "Adabiy qobiliyatlar shaxs o‘z faoliyatini o‘zagi sifatida",
        "ru": "Adabiy qobiliyatlar shaxs o‘z faoliyatini o‘zagi sifatida",
        "isCorrect": false
      },
      {
        "uz": "Ikkinchi signallar haqidagi ta’limot",
        "ru": "Ikkinchi signallar haqidagi ta’limot",
        "isCorrect": false
      },
      {
        "uz": "layoqatni miyaning mikrotuzilishi va sezgi a’zolari bilan bog‘lovchi farazi.",
        "ru": "layoqatni miyaning mikrotuzilishi va sezgi a’zolari bilan bog‘lovchi farazi.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 142,
    "origNum": 142,
    "uz": "Inson qobiliyatlarini rivojlantirishning muhim omillarii qaysi qatorda ko‘rsatilgan?",
    "ru": "Inson qobiliyatlarini rivojlantirishning muhim omillarii qaysi qatorda ko‘rsatilgan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Barqaror, maxsus qiziqishlar",
        "ru": "Barqaror, maxsus qiziqishlar",
        "isCorrect": true
      },
      {
        "uz": "Ta’lim, tarbiya",
        "ru": "Ta’lim, tarbiya",
        "isCorrect": false
      },
      {
        "uz": "Talant",
        "ru": "Talant",
        "isCorrect": false
      },
      {
        "uz": "Irsiyat",
        "ru": "Irsiyat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 143,
    "origNum": 143,
    "uz": "Qobiliyatning tabiati va tashxis qilish yo‘llarini o‘rgangan olim kim?",
    "ru": "Qobiliyatning tabiati va tashxis qilish yo‘llarini o‘rgangan olim kim?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Y. Ayzenk",
        "ru": "Y. Ayzenk",
        "isCorrect": true
      },
      {
        "uz": "S.P.Kudryasev",
        "ru": "S.P.Kudryasev",
        "isCorrect": false
      },
      {
        "uz": "F.Galton",
        "ru": "F.Galton",
        "isCorrect": false
      },
      {
        "uz": "A.V.Kovalyov",
        "ru": "A.V.Kovalyov",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 144,
    "origNum": 144,
    "uz": "Xayolning nerv fiziologik asosini nima tashkil qiladi?",
    "ru": "Xayolning nerv fiziologik asosini nima tashkil qiladi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Bosh miyaning po‘stida ilgarilari hosil qilingan vaqtli aloqalarning yana qayta tiklanib bir-biri bilan yangicha qo‘shilish jarayoni yotadi.",
        "ru": "Bosh miyaning po‘stida ilgarilari hosil qilingan vaqtli aloqalarning yana qayta tiklanib bir-biri bilan yangicha qo‘shilish jarayoni yotadi.",
        "isCorrect": true
      },
      {
        "uz": "Ikkinchi signallar tizimi",
        "ru": "Ikkinchi signallar tizimi",
        "isCorrect": false
      },
      {
        "uz": "Bilish jarayonlarining uzviy birligi",
        "ru": "Bilish jarayonlarining uzviy birligi",
        "isCorrect": false
      },
      {
        "uz": "Barcha javoblar to‘g‘ri",
        "ru": "Barcha javoblar to‘g‘ri",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 145,
    "origNum": 145,
    "uz": "Psixik hodisalarning komponentlarini ko‘rsating",
    "ru": "Psixik hodisalarning komponentlarini ko‘rsating",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Psixik jarayonlar, psixik holatlar, psixik xususiyatlar",
        "ru": "Psixik jarayonlar, psixik holatlar, psixik xususiyatlar",
        "isCorrect": true
      },
      {
        "uz": "Psixika, xulq-atvor",
        "ru": "Psixika, xulq-atvor",
        "isCorrect": false
      },
      {
        "uz": "Motivlar, ehtiyojlar, qiziqishlar",
        "ru": "Motivlar, ehtiyojlar, qiziqishlar",
        "isCorrect": false
      },
      {
        "uz": "Faoliyat, ko‘nikma va malakalar",
        "ru": "Faoliyat, ko‘nikma va malakalar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 146,
    "origNum": 146,
    "uz": "Xarakterning konstitutsion nazariyalari kim tomonidan tadqiq qilingan?",
    "ru": "Xarakterning konstitutsion nazariyalari kim tomonidan tadqiq qilingan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Krechmer-Sheldon",
        "ru": "Krechmer-Sheldon",
        "isCorrect": true
      },
      {
        "uz": "Gippokrat",
        "ru": "Gippokrat",
        "isCorrect": false
      },
      {
        "uz": "I.P.Pavlov",
        "ru": "I.P.Pavlov",
        "isCorrect": false
      },
      {
        "uz": "A.N.Leontev",
        "ru": "A.N.Leontev",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 147,
    "origNum": 147,
    "uz": "Shaxs faoliyat bajarishi uchun nima zarur?",
    "ru": "Shaxs faoliyat bajarishi uchun nima zarur?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Ehtiyoj",
        "ru": "Ehtiyoj",
        "isCorrect": true
      },
      {
        "uz": "Intilish",
        "ru": "Intilish",
        "isCorrect": false
      },
      {
        "uz": "Motiv",
        "ru": "Motiv",
        "isCorrect": false
      },
      {
        "uz": "Qiziqish",
        "ru": "Qiziqish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 148,
    "origNum": 148,
    "uz": "Tasavvur shakllarining o‘zgarishi nuqtai nazaridan aglutinatsiyaga yaqin hodisani belgilang?",
    "ru": "Tasavvur shakllarining o‘zgarishi nuqtai nazaridan aglutinatsiyaga yaqin hodisani belgilang?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Giperbolizatsiya",
        "ru": "Giperbolizatsiya",
        "isCorrect": true
      },
      {
        "uz": "Moslashuv",
        "ru": "Moslashuv",
        "isCorrect": false
      },
      {
        "uz": "Sinesteziya",
        "ru": "Sinesteziya",
        "isCorrect": false
      },
      {
        "uz": "Ta’sir",
        "ru": "Ta’sir",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 149,
    "origNum": 149,
    "uz": "Mavjud yoki mumkin bo‘lgan vaziyatlarga sub’ektiv baholash munosabatin belgilang?",
    "ru": "Mavjud yoki mumkin bo‘lgan vaziyatlarga sub’ektiv baholash munosabatin belgilang?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Emotsiya",
        "ru": "Emotsiya",
        "isCorrect": true
      },
      {
        "uz": "Tuyg‘u",
        "ru": "Tuyg‘u",
        "isCorrect": false
      },
      {
        "uz": "Iroda",
        "ru": "Iroda",
        "isCorrect": false
      },
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 150,
    "origNum": 150,
    "uz": "Kayfiyatning keskin o‘zgarishi bilan ajralib turadigan va kuchli hissiy reaktsiyalar bilan ifodalanadigan qisqa muddatli va intensiv hissiy holat nima deb ataladi?",
    "ru": "Kayfiyatning keskin o‘zgarishi bilan ajralib turadigan va kuchli hissiy reaktsiyalar bilan ifodalanadigan qisqa muddatli va intensiv hissiy holat nima deb ataladi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Affekt",
        "ru": "Affekt",
        "isCorrect": true
      },
      {
        "uz": "Hukm",
        "ru": "Hukm",
        "isCorrect": false
      },
      {
        "uz": "Kamchilik",
        "ru": "Kamchilik",
        "isCorrect": false
      },
      {
        "uz": "Refleks",
        "ru": "Refleks",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 151,
    "origNum": 151,
    "uz": "Emotsional vaziyatdan kelib chiqqan hissiy holat nima deb ataladi?",
    "ru": "Emotsional vaziyatdan kelib chiqqan hissiy holat nima deb ataladi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Stress",
        "ru": "Stress",
        "isCorrect": true
      },
      {
        "uz": "Tuyg‘u",
        "ru": "Tuyg‘u",
        "isCorrect": false
      },
      {
        "uz": "Refleks",
        "ru": "Refleks",
        "isCorrect": false
      },
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 152,
    "origNum": 152,
    "uz": "Insonning xulq-atvori va ba’zi ruhiy jarayonlarga uzoq muddatli xarakter beradigan umumiy hissiy holatni belgilang.",
    "ru": "Insonning xulq-atvori va ba’zi ruhiy jarayonlarga uzoq muddatli xarakter beradigan umumiy hissiy holatni belgilang.",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Kayfiyat",
        "ru": "Kayfiyat",
        "isCorrect": true
      },
      {
        "uz": "Psixika",
        "ru": "Psixika",
        "isCorrect": false
      },
      {
        "uz": "Tafakkur",
        "ru": "Tafakkur",
        "isCorrect": false
      },
      {
        "uz": "Tuyg‘ular",
        "ru": "Tuyg‘ular",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 153,
    "origNum": 153,
    "uz": "Hissiy holatlarning qaysi biri harakatlar ustidan ixtiyoriy nazoratni eng kuchli, portlovchi, boshqarib bo‘lmaydigan ong buzilishi bilan tavsiflanadi?",
    "ru": "Hissiy holatlarning qaysi biri harakatlar ustidan ixtiyoriy nazoratni eng kuchli, portlovchi, boshqarib bo‘lmaydigan ong buzilishi bilan tavsiflanadi?",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "Affekt",
        "ru": "Affekt",
        "isCorrect": true
      },
      {
        "uz": "Kayfiyat",
        "ru": "Kayfiyat",
        "isCorrect": false
      },
      {
        "uz": "Stress",
        "ru": "Stress",
        "isCorrect": false
      },
      {
        "uz": "Keskinlik",
        "ru": "Keskinlik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 154,
    "origNum": 154,
    "uz": "Xarakter namoyon bo‘lishining xilma-xilligi necha guruhga bo‘linadi?",
    "ru": "Xarakter namoyon bo‘lishining xilma-xilligi necha guruhga bo‘linadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "4",
        "ru": "4",
        "isCorrect": true
      },
      {
        "uz": "5",
        "ru": "5",
        "isCorrect": false
      },
      {
        "uz": "3",
        "ru": "3",
        "isCorrect": false
      },
      {
        "uz": "6",
        "ru": "6",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 155,
    "origNum": 155,
    "uz": "Kim butun xarakterga ega?",
    "ru": "Kim butun xarakterga ega?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Odamlar",
        "ru": "Odamlar",
        "isCorrect": true
      },
      {
        "uz": "Qushlar",
        "ru": "Qushlar",
        "isCorrect": false
      },
      {
        "uz": "Sutemizuvchilar",
        "ru": "Sutemizuvchilar",
        "isCorrect": false
      },
      {
        "uz": "Hayvonlar",
        "ru": "Hayvonlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 156,
    "origNum": 156,
    "uz": "Maqsadni amalga oshirishga yo‘naltirilgan jarayon nima deb ataladi?",
    "ru": "Maqsadni amalga oshirishga yo‘naltirilgan jarayon nima deb ataladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Harakat",
        "ru": "Harakat",
        "isCorrect": true
      },
      {
        "uz": "Motiv",
        "ru": "Motiv",
        "isCorrect": false
      },
      {
        "uz": "Motivatsiya",
        "ru": "Motivatsiya",
        "isCorrect": false
      },
      {
        "uz": "Qiziqish",
        "ru": "Qiziqish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 157,
    "origNum": 157,
    "uz": "Har qanday ixtiyoriy harakat odamdan nimani talab qiladi?",
    "ru": "Har qanday ixtiyoriy harakat odamdan nimani talab qiladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Maqsad",
        "ru": "Maqsad",
        "isCorrect": true
      },
      {
        "uz": "Fokus",
        "ru": "Fokus",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 158,
    "origNum": 158,
    "uz": "Qaror qabul qilishga nima ta’sir qiladi?",
    "ru": "Qaror qabul qilishga nima ta’sir qiladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Motivlar",
        "ru": "Motivlar",
        "isCorrect": true
      },
      {
        "uz": "Vazifalar",
        "ru": "Vazifalar",
        "isCorrect": false
      },
      {
        "uz": "Maqsadlar",
        "ru": "Maqsadlar",
        "isCorrect": false
      },
      {
        "uz": "Ehtiyoj",
        "ru": "Ehtiyoj",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 159,
    "origNum": 159,
    "uz": "Insonning kuchli irodali faoliyatining yuqori darajasi bu …",
    "ru": "Insonning kuchli irodali faoliyatining yuqori darajasi bu …",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "O‘z-o‘zini boshqarish",
        "ru": "O‘z-o‘zini boshqarish",
        "isCorrect": true
      },
      {
        "uz": "O‘zingizni olijanob deb bilish",
        "ru": "O‘zingizni olijanob deb bilish",
        "isCorrect": false
      },
      {
        "uz": "Takabbur bo‘lish",
        "ru": "Takabbur bo‘lish",
        "isCorrect": false
      },
      {
        "uz": "O‘z-o‘zini nazorat qilishning yetishmasligi",
        "ru": "O‘z-o‘zini nazorat qilishning yetishmasligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 160,
    "origNum": 160,
    "uz": "Jasoratning teskarisi?",
    "ru": "Jasoratning teskarisi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Qo‘rqoqlik",
        "ru": "Qo‘rqoqlik",
        "isCorrect": true
      },
      {
        "uz": "Sabrsizlik",
        "ru": "Sabrsizlik",
        "isCorrect": false
      },
      {
        "uz": "Ikkiyuzlamachilik",
        "ru": "Ikkiyuzlamachilik",
        "isCorrect": false
      },
      {
        "uz": "Adolatsizlik",
        "ru": "Adolatsizlik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 161,
    "origNum": 161,
    "uz": "Bizning aqliy faoliyatimizning bitta ob’ektga yo‘naltirilganligi va kontsentratsiyasi nima deb ataladi?",
    "ru": "Bizning aqliy faoliyatimizning bitta ob’ektga yo‘naltirilganligi va kontsentratsiyasi nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": true
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Orzu",
        "ru": "Orzu",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 162,
    "origNum": 162,
    "uz": "Kasb tanlashda qanday individual-psixologik xususiyatlar rivojlangan bo‘lishi kerak?",
    "ru": "Kasb tanlashda qanday individual-psixologik xususiyatlar rivojlangan bo‘lishi kerak?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Qobiliyat",
        "ru": "Qobiliyat",
        "isCorrect": true
      },
      {
        "uz": "Temperament",
        "ru": "Temperament",
        "isCorrect": false
      },
      {
        "uz": "Qiziqish",
        "ru": "Qiziqish",
        "isCorrect": false
      },
      {
        "uz": "Maqsad",
        "ru": "Maqsad",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 163,
    "origNum": 163,
    "uz": "Xat yozishda qanday nutq turi qo‘llaniladi?",
    "ru": "Xat yozishda qanday nutq turi qo‘llaniladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Yozma nutq",
        "ru": "Yozma nutq",
        "isCorrect": true
      },
      {
        "uz": "Og‘zaki nutq",
        "ru": "Og‘zaki nutq",
        "isCorrect": false
      },
      {
        "uz": "Film",
        "ru": "Film",
        "isCorrect": false
      },
      {
        "uz": "Til",
        "ru": "Til",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 164,
    "origNum": 164,
    "uz": "Muayyan kasbni, ishni yaxshi o‘zlashtirish natijasida orttirilgan tajriba nima deb ataladi?",
    "ru": "Muayyan kasbni, ishni yaxshi o‘zlashtirish natijasida orttirilgan tajriba nima deb ataladi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Malaka",
        "ru": "Malaka",
        "isCorrect": true
      },
      {
        "uz": "Mahorat",
        "ru": "Mahorat",
        "isCorrect": false
      },
      {
        "uz": "Bilim",
        "ru": "Bilim",
        "isCorrect": false
      },
      {
        "uz": "Dunyoqarash",
        "ru": "Dunyoqarash",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 165,
    "origNum": 165,
    "uz": "Verbal ta’sir deb nimaga aytiladi?",
    "ru": "Verbal ta’sir deb nimaga aytiladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Bu so‘z va nutqimiz orqali ko‘rsatilgan ta’sir",
        "ru": "Bu so‘z va nutqimiz orqali ko‘rsatilgan ta’sir",
        "isCorrect": true
      },
      {
        "uz": "Nutq atrofini bezovchi omillar",
        "ru": "Nutq atrofini bezovchi omillar",
        "isCorrect": false
      },
      {
        "uz": "Nutqsiz muloqot",
        "ru": "Nutqsiz muloqot",
        "isCorrect": false
      },
      {
        "uz": "Mimika, hislar, tashqi qiyofa",
        "ru": "Mimika, hislar, tashqi qiyofa",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 166,
    "origNum": 166,
    "uz": "Hozirgi zamon psixologiya fanining predmeti qaysi ta’rifda to‘g‘ri aks ettirilgan?",
    "ru": "Hozirgi zamon psixologiya fanining predmeti qaysi ta’rifda to‘g‘ri aks ettirilgan?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Psixologiya psixik faktlarni, ularning qonuniyatlarini, mexanizmlarini o‘rganuvchi fandir.",
        "ru": "Psixologiya psixik faktlarni, ularning qonuniyatlarini, mexanizmlarini o‘rganuvchi fandir.",
        "isCorrect": true
      },
      {
        "uz": "Psixologiya kishining ongini o‘rganuvchi fandir",
        "ru": "Psixologiya kishining ongini o‘rganuvchi fandir",
        "isCorrect": false
      },
      {
        "uz": "Psixologiya ruh, jon haqidagi fandir",
        "ru": "Psixologiya ruh, jon haqidagi fandir",
        "isCorrect": false
      },
      {
        "uz": "Psixologiya kishining hatti-harakati, xulq-atvorini o‘rganuvchi fandir.",
        "ru": "Psixologiya kishining hatti-harakati, xulq-atvorini o‘rganuvchi fandir.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 167,
    "origNum": 167,
    "uz": "Psixologiya fani qachon mustaqil fan sifatida rivojlandi?",
    "ru": "Psixologiya fani qachon mustaqil fan sifatida rivojlandi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "XIX asrning 80 yillarda",
        "ru": "XIX asrning 80 yillarda",
        "isCorrect": true
      },
      {
        "uz": "XIX asrning 40 yillarda",
        "ru": "XIX asrning 40 yillarda",
        "isCorrect": false
      },
      {
        "uz": "XIX asrning 90 yillarda",
        "ru": "XIX asrning 90 yillarda",
        "isCorrect": false
      },
      {
        "uz": "XX asrning boshlarida",
        "ru": "XX asrning boshlarida",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 168,
    "origNum": 168,
    "uz": "Psixologiya terminini fanga olib kirgan olim kim?",
    "ru": "Psixologiya terminini fanga olib kirgan olim kim?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "X.Volf",
        "ru": "X.Volf",
        "isCorrect": true
      },
      {
        "uz": "R.Dekart",
        "ru": "R.Dekart",
        "isCorrect": false
      },
      {
        "uz": "G.Leybnits",
        "ru": "G.Leybnits",
        "isCorrect": false
      },
      {
        "uz": "Aristotel",
        "ru": "Aristotel",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 169,
    "origNum": 169,
    "uz": "Psixik hodisalarga nimalar kiradi?",
    "ru": "Psixik hodisalarga nimalar kiradi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Psixik funksiyalar, xususiyatlar, jarayonlar, holatlar",
        "ru": "Psixik funksiyalar, xususiyatlar, jarayonlar, holatlar",
        "isCorrect": true
      },
      {
        "uz": "Ehtiyoj, temperament, qobiliyat",
        "ru": "Ehtiyoj, temperament, qobiliyat",
        "isCorrect": false
      },
      {
        "uz": "Sezgilar, idrok, xotira",
        "ru": "Sezgilar, idrok, xotira",
        "isCorrect": false
      },
      {
        "uz": "Kayfiyat, xarakter, tafakkur",
        "ru": "Kayfiyat, xarakter, tafakkur",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 170,
    "origNum": 170,
    "uz": "Mehnat psixologiyasi nimani o‘rganadi?",
    "ru": "Mehnat psixologiyasi nimani o‘rganadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Kishi mehnat faoliyatining psixologik xususiyatlarini, mehnatni ilmiy asosda tashkil etishni",
        "ru": "Kishi mehnat faoliyatining psixologik xususiyatlarini, mehnatni ilmiy asosda tashkil etishni",
        "isCorrect": true
      },
      {
        "uz": "Kayfiyat, ruhlanish, ehtiros",
        "ru": "Kayfiyat, ruhlanish, ehtiros",
        "isCorrect": false
      },
      {
        "uz": "Temperament, xarakter, qobiliyat",
        "ru": "Temperament, xarakter, qobiliyat",
        "isCorrect": false
      },
      {
        "uz": "Sezgi, idrok tafakkur, xayol, xotira",
        "ru": "Sezgi, idrok tafakkur, xayol, xotira",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 171,
    "origNum": 171,
    "uz": "Pedagogik psixologiya fani nimani o‘rganadi?",
    "ru": "Pedagogik psixologiya fani nimani o‘rganadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Ta’lim va tarbiya jarayonining psixologik qonuniyatlarini",
        "ru": "Ta’lim va tarbiya jarayonining psixologik qonuniyatlarini",
        "isCorrect": true
      },
      {
        "uz": "Taraqqiyot, qarama-qarshilik kurashi",
        "ru": "Taraqqiyot, qarama-qarshilik kurashi",
        "isCorrect": false
      },
      {
        "uz": "Ong va faoliyat birligi, shaxs taraqqiyoti",
        "ru": "Ong va faoliyat birligi, shaxs taraqqiyoti",
        "isCorrect": false
      },
      {
        "uz": "Ong va faoliyat birligi, monizm kuzatish",
        "ru": "Ong va faoliyat birligi, monizm kuzatish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 172,
    "origNum": 172,
    "uz": "Kommunikativ muloqot nima?",
    "ru": "Kommunikativ muloqot nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Axborot uzatish",
        "ru": "Axborot uzatish",
        "isCorrect": true
      },
      {
        "uz": "O‘zaro birgalikdagi harakat qilishlar",
        "ru": "O‘zaro birgalikdagi harakat qilishlar",
        "isCorrect": false
      },
      {
        "uz": "O‘zaro birgalikda idrok etish",
        "ru": "O‘zaro birgalikda idrok etish",
        "isCorrect": false
      },
      {
        "uz": "Munosabatning ijtimoiy psixologik kategoriyasi",
        "ru": "Munosabatning ijtimoiy psixologik kategoriyasi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 173,
    "origNum": 173,
    "uz": "Muloqot ishtirokchilarining har biri muhim bo‘lgan muammoni hal etish vaqtida ular o‘rtasida vujudga kelgan qarama-qarshilik va kurashning keskin kuchayib ketish jarayonidir nima deb ataladi?",
    "ru": "Muloqot ishtirokchilarining har biri muhim bo‘lgan muammoni hal etish vaqtida ular o‘rtasida vujudga kelgan qarama-qarshilik va kurashning keskin kuchayib ketish jarayonidir nima deb ataladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Nizo",
        "ru": "Nizo",
        "isCorrect": true
      },
      {
        "uz": "Paralingvistik tizim",
        "ru": "Paralingvistik tizim",
        "isCorrect": false
      },
      {
        "uz": "Proksemika",
        "ru": "Proksemika",
        "isCorrect": false
      },
      {
        "uz": "Vizual muloqot",
        "ru": "Vizual muloqot",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 174,
    "origNum": 174,
    "uz": "Muloqotning asosiy vositasi nima?",
    "ru": "Muloqotning asosiy vositasi nima?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Til",
        "ru": "Til",
        "isCorrect": true
      },
      {
        "uz": "Malaka",
        "ru": "Malaka",
        "isCorrect": false
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      },
      {
        "uz": "Xarakter",
        "ru": "Xarakter",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 175,
    "origNum": 175,
    "uz": "Psixik ta’sirning vositalari qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "ru": "Psixik ta’sirning vositalari qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Verbal ta’sir, paralingvistik ta’sir, noverbal ta’sir",
        "ru": "Verbal ta’sir, paralingvistik ta’sir, noverbal ta’sir",
        "isCorrect": true
      },
      {
        "uz": "Kommunikativ ta’sir, interaktiv ta’sir",
        "ru": "Kommunikativ ta’sir, interaktiv ta’sir",
        "isCorrect": false
      },
      {
        "uz": "Perseptiv ta’sir, identifikatsiya",
        "ru": "Perseptiv ta’sir, identifikatsiya",
        "isCorrect": false
      },
      {
        "uz": "Ijtimoiy va ommaviy ta’sir",
        "ru": "Ijtimoiy va ommaviy ta’sir",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 176,
    "origNum": 176,
    "uz": "Noverbal ta’sir deb nimaga aytiladi?",
    "ru": "Noverbal ta’sir deb nimaga aytiladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Suhbatdoshning tutgan o‘rni, holati, mimikalari, qarashlari, qiziqishlari, tashqi qiyofasi",
        "ru": "Suhbatdoshning tutgan o‘rni, holati, mimikalari, qarashlari, qiziqishlari, tashqi qiyofasi",
        "isCorrect": true
      },
      {
        "uz": "Nutqning baland yoki past tovushda ifodalanishi, dialog va monolog",
        "ru": "Nutqning baland yoki past tovushda ifodalanishi, dialog va monolog",
        "isCorrect": false
      },
      {
        "uz": "Til bilan amalga oshirilgan harakatlar, monologik nutq, sher aytish, ashula aytish",
        "ru": "Til bilan amalga oshirilgan harakatlar, monologik nutq, sher aytish, ashula aytish",
        "isCorrect": false
      },
      {
        "uz": "Nutq orqali sherigiga ta’sir ko‘rsatish, manipulyatsiya qilish",
        "ru": "Nutq orqali sherigiga ta’sir ko‘rsatish, manipulyatsiya qilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 177,
    "origNum": 180,
    "uz": "Guruh deb nimaga aytiladi?",
    "ru": "Guruh deb nimaga aytiladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Muayyan belgiga, birgalikda faoliyat ko‘rsatishning mumkinligiga, uning xarakteriga tashkil topish xususiyatlari",
        "ru": "Muayyan belgiga, birgalikda faoliyat ko‘rsatishning mumkinligiga, uning xarakteriga tashkil topish xususiyatlari",
        "isCorrect": true
      },
      {
        "uz": "Ajralib turadigan insoniy umumiylikdir, amaliy va nazariy bog‘liq tushunchasi",
        "ru": "Ajralib turadigan insoniy umumiylikdir, amaliy va nazariy bog‘liq tushunchasi",
        "isCorrect": false
      },
      {
        "uz": "Muayyan belgiga, birgalikda faoliyat ko‘rsatadigan odamlar to‘dasiga",
        "ru": "Muayyan belgiga, birgalikda faoliyat ko‘rsatadigan odamlar to‘dasiga",
        "isCorrect": false
      },
      {
        "uz": "Ajralib turadigan insoniy individuallik, irq, sinf, odamlar to‘dasi",
        "ru": "Ajralib turadigan insoniy individuallik, irq, sinf, odamlar to‘dasi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 178,
    "origNum": 181,
    "uz": "Guruh turlarini ayting?",
    "ru": "Guruh turlarini ayting?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Katta, kichik, real, rasmiy, norasmiy",
        "ru": "Katta, kichik, real, rasmiy, norasmiy",
        "isCorrect": true
      },
      {
        "uz": "Ixtiyoriy jamoa, ijtimoiy jamoa",
        "ru": "Ixtiyoriy jamoa, ijtimoiy jamoa",
        "isCorrect": false
      },
      {
        "uz": "Muammoli guruhlar faoliyati",
        "ru": "Muammoli guruhlar faoliyati",
        "isCorrect": false
      },
      {
        "uz": "O‘zining e‘tiqodi bilan ajralib turadigan",
        "ru": "O‘zining e‘tiqodi bilan ajralib turadigan",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 179,
    "origNum": 182,
    "uz": "Insonning ongli ravishda boshqariladigan va tartibga solinadigan diqqati bu — …",
    "ru": "Insonning ongli ravishda boshqariladigan va tartibga solinadigan diqqati bu — …",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Ixtiyoriy diqqat",
        "ru": "Ixtiyoriy diqqat",
        "isCorrect": true
      },
      {
        "uz": "Ixtiyorsiz diqqat",
        "ru": "Ixtiyorsiz diqqat",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyoriydan so‘nggi diqqat",
        "ru": "Ixtiyoriydan so‘nggi diqqat",
        "isCorrect": false
      },
      {
        "uz": "Sensor diqqat",
        "ru": "Sensor diqqat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 180,
    "origNum": 183,
    "uz": "Diqqat ko‘chishi deganda nimani tushunasiz?",
    "ru": "Diqqat ko‘chishi deganda nimani tushunasiz?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Sub’ektning bir faoliyatdan ikkinchi faoliyatga bir harakatdan ikkinchi harakatga ataylab o‘tishida namoyon bo‘ladigan diqqat xususiyati",
        "ru": "Sub’ektning bir faoliyatdan ikkinchi faoliyatga bir harakatdan ikkinchi harakatga ataylab o‘tishida namoyon bo‘ladigan diqqat xususiyati",
        "isCorrect": true
      },
      {
        "uz": "Kishining anglashilgan niyatlari va maqsadlaridan mustasno tarzda hosil bo‘ladigan va qo‘llab-quvvatlanadigan jihati",
        "ru": "Kishining anglashilgan niyatlari va maqsadlaridan mustasno tarzda hosil bo‘ladigan va qo‘llab-quvvatlanadigan jihati",
        "isCorrect": false
      },
      {
        "uz": "Inson ongining muayyan ob’ektdan ko‘chira olmasligi",
        "ru": "Inson ongining muayyan ob’ektdan ko‘chira olmasligi",
        "isCorrect": false
      },
      {
        "uz": "Sub’ektning bir faoliyatdan ikkinchi faoliyatga bir harakatdan ikkinchi harakatga o‘tmasligi",
        "ru": "Sub’ektning bir faoliyatdan ikkinchi faoliyatga bir harakatdan ikkinchi harakatga o‘tmasligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 181,
    "origNum": 184,
    "uz": "Diqqatni asosiy faoliyatdan uni muvaffaqiyatli tarzda bajarish uchun ahamiyatsiz ob’ektlarga ixtiyorsiz ko‘chirish … deyiladi.",
    "ru": "Diqqatni asosiy faoliyatdan uni muvaffaqiyatli tarzda bajarish uchun ahamiyatsiz ob’ektlarga ixtiyorsiz ko‘chirish … deyiladi.",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Diqqatning bo‘linishi",
        "ru": "Diqqatning bo‘linishi",
        "isCorrect": true
      },
      {
        "uz": "Diqqatning ko‘chishi",
        "ru": "Diqqatning ko‘chishi",
        "isCorrect": false
      },
      {
        "uz": "Diqqatning barqarorligi",
        "ru": "Diqqatning barqarorligi",
        "isCorrect": false
      },
      {
        "uz": "Diqqatning ko‘lami",
        "ru": "Diqqatning ko‘lami",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 182,
    "origNum": 185,
    "uz": "Proprioretseptiv sezgilarni toping.",
    "ru": "Proprioretseptiv sezgilarni toping.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Muskul-harakat, statik sezgilar",
        "ru": "Muskul-harakat, statik sezgilar",
        "isCorrect": true
      },
      {
        "uz": "Teri, ta’m bilish, hid bilish",
        "ru": "Teri, ta’m bilish, hid bilish",
        "isCorrect": false
      },
      {
        "uz": "Eshitish, ko‘rish, teri sezgilari",
        "ru": "Eshitish, ko‘rish, teri sezgilari",
        "isCorrect": false
      },
      {
        "uz": "Organik sezgilar, teri sezgilari",
        "ru": "Organik sezgilar, teri sezgilari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 183,
    "origNum": 186,
    "uz": "Diqqat taqsimlanishi nima?",
    "ru": "Diqqat taqsimlanishi nima?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Ikkita va undan ko‘proq faoliyat turlarining ayni bir vaqtda muvaffaqiyatli bajarish imkoniyati",
        "ru": "Ikkita va undan ko‘proq faoliyat turlarining ayni bir vaqtda muvaffaqiyatli bajarish imkoniyati",
        "isCorrect": true
      },
      {
        "uz": "Sub’ektning bir faoliyatdan ikkinchi faoliyatga bir harakatdan ikkinchi harakatga ataylab o‘tishiga namoyon bo‘ladigan diqqatning xususiyati.",
        "ru": "Sub’ektning bir faoliyatdan ikkinchi faoliyatga bir harakatdan ikkinchi harakatga ataylab o‘tishiga namoyon bo‘ladigan diqqatning xususiyati.",
        "isCorrect": false
      },
      {
        "uz": "Kishining anglashilgan niyatlari va maqsadlaridan mustasno tarzda hosil bo‘ladigan va qo‘llab-quvvatlanadigan jihati",
        "ru": "Kishining anglashilgan niyatlari va maqsadlaridan mustasno tarzda hosil bo‘ladigan va qo‘llab-quvvatlanadigan jihati",
        "isCorrect": false
      },
      {
        "uz": "Insonning ongli ravishda boshqariladigan va tartibga solinadigan diqqat-e‘tibori",
        "ru": "Insonning ongli ravishda boshqariladigan va tartibga solinadigan diqqat-e‘tibori",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 184,
    "origNum": 187,
    "uz": "Idrok xususiyatlarini ko‘rsating.",
    "ru": "Idrok xususiyatlarini ko‘rsating.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Predmetlilik, yaxlitlilik, strukturalilik, barqarorlik, anglanilganlik, konstantligi",
        "ru": "Predmetlilik, yaxlitlilik, strukturalilik, barqarorlik, anglanilganlik, konstantligi",
        "isCorrect": true
      },
      {
        "uz": "Jadalligi, hajmi, konstantligi",
        "ru": "Jadalligi, hajmi, konstantligi",
        "isCorrect": false
      },
      {
        "uz": "Ko‘lami, ko‘chishi, jadalligi",
        "ru": "Ko‘lami, ko‘chishi, jadalligi",
        "isCorrect": false
      },
      {
        "uz": "Barqarorligi, taqsimlanishi, ko‘lami",
        "ru": "Barqarorligi, taqsimlanishi, ko‘lami",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 185,
    "origNum": 188,
    "uz": "Idrokning ob’ektivlashtirish hodisasi nima?",
    "ru": "Idrokning ob’ektivlashtirish hodisasi nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Tashqi dunyodan olinadigan axborotning o‘sha dunyoga mansubligi",
        "ru": "Tashqi dunyodan olinadigan axborotning o‘sha dunyoga mansubligi",
        "isCorrect": true
      },
      {
        "uz": "Idrokning belgisi sifatida hatti-harakatni boshqarish",
        "ru": "Idrokning belgisi sifatida hatti-harakatni boshqarish",
        "isCorrect": false
      },
      {
        "uz": "Sezgi a’zolariga ta’sir qiladigan predmetning ayrim xususiyatlari",
        "ru": "Sezgi a’zolariga ta’sir qiladigan predmetning ayrim xususiyatlari",
        "isCorrect": false
      },
      {
        "uz": "Aynan o‘xshash obrazlarni hosil qilish qobiliyati",
        "ru": "Aynan o‘xshash obrazlarni hosil qilish qobiliyati",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 186,
    "origNum": 189,
    "uz": "Eksterioretseptiv sezgilar bu …",
    "ru": "Eksterioretseptiv sezgilar bu …",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Tashqi olamdagi narsa va hodisalarning ayrim xususiyatlarini aks ettiruvchi, tananing yuza qismida retseptorlari joylashgan sezgilar",
        "ru": "Tashqi olamdagi narsa va hodisalarning ayrim xususiyatlarini aks ettiruvchi, tananing yuza qismida retseptorlari joylashgan sezgilar",
        "isCorrect": true
      },
      {
        "uz": "Tananing ichki a’zolari va to‘qimalarida joylashgan sezgilar",
        "ru": "Tananing ichki a’zolari va to‘qimalarida joylashgan sezgilar",
        "isCorrect": false
      },
      {
        "uz": "Inson gavdasining harakati va holati haqida ma’lumot berib turuvchi retseptorlari mushaklarda joylashgan sezgilar",
        "ru": "Inson gavdasining harakati va holati haqida ma’lumot berib turuvchi retseptorlari mushaklarda joylashgan sezgilar",
        "isCorrect": false
      },
      {
        "uz": "Harakatlarni qabul qiluvchi, ichki tana a’zolarida joylashgan sezgilar",
        "ru": "Harakatlarni qabul qiluvchi, ichki tana a’zolarida joylashgan sezgilar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 187,
    "origNum": 190,
    "uz": "Sezgilarni retseptorlarning joylashuviga ko’ra, eksteroretseptiv, interoretseptiv va proprioretseptiv turlarga ajratgan olim?",
    "ru": "Sezgilarni retseptorlarning joylashuviga ko’ra, eksteroretseptiv, interoretseptiv va proprioretseptiv turlarga ajratgan olim?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sherington",
        "ru": "Sherington",
        "isCorrect": true
      },
      {
        "uz": "Aflotun",
        "ru": "Aflotun",
        "isCorrect": false
      },
      {
        "uz": "Gippokrat",
        "ru": "Gippokrat",
        "isCorrect": false
      },
      {
        "uz": "Demokrit",
        "ru": "Demokrit",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 188,
    "origNum": 191,
    "uz": "Interioretseptiv sezgilarni ko‘rsating?",
    "ru": "Interioretseptiv sezgilarni ko‘rsating?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Organik sezgilar",
        "ru": "Organik sezgilar",
        "isCorrect": true
      },
      {
        "uz": "Muskul-harakat, hid bilish, ta’m bilish sezgilari",
        "ru": "Muskul-harakat, hid bilish, ta’m bilish sezgilari",
        "isCorrect": false
      },
      {
        "uz": "Statik sezgilar",
        "ru": "Statik sezgilar",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rish, eshitish, ta’m bilish sezgilari",
        "ru": "Ko‘rish, eshitish, ta’m bilish sezgilari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 189,
    "origNum": 192,
    "uz": "Proprioretseptiv sezgilar qaysi organlarda joylashgan?",
    "ru": "Proprioretseptiv sezgilar qaysi organlarda joylashgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Mushaklar va paylarda",
        "ru": "Mushaklar va paylarda",
        "isCorrect": true
      },
      {
        "uz": "O‘pka, jigar, yurak, qizilo‘ngach",
        "ru": "O‘pka, jigar, yurak, qizilo‘ngach",
        "isCorrect": false
      },
      {
        "uz": "Terining yuza qismida",
        "ru": "Terining yuza qismida",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rish organida",
        "ru": "Ko‘rish organida",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 190,
    "origNum": 193,
    "uz": "Teri sezgilari turlari qaysi qatorda ko‘rsatilgan?",
    "ru": "Teri sezgilari turlari qaysi qatorda ko‘rsatilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Tuyush, harorat",
        "ru": "Tuyush, harorat",
        "isCorrect": true
      },
      {
        "uz": "Hid bilish, ta’m bilish",
        "ru": "Hid bilish, ta’m bilish",
        "isCorrect": false
      },
      {
        "uz": "Eshitish, harorat",
        "ru": "Eshitish, harorat",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rish, hid bilish",
        "ru": "Ko‘rish, hid bilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 191,
    "origNum": 194,
    "uz": "Retseptorlar nima?",
    "ru": "Retseptorlar nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Qo‘zg‘atish yoki qo‘zg‘atuvchini qabul qilishga mo‘ljallangan nerv tolalari",
        "ru": "Qo‘zg‘atish yoki qo‘zg‘atuvchini qabul qilishga mo‘ljallangan nerv tolalari",
        "isCorrect": true
      },
      {
        "uz": "Sezgirlikning o‘sishi qo‘zg‘atuvchilari",
        "ru": "Sezgirlikning o‘sishi qo‘zg‘atuvchilari",
        "isCorrect": false
      },
      {
        "uz": "Harakatlarni qabul qiluvchi qo‘zg‘atuvchilar",
        "ru": "Harakatlarni qabul qiluvchi qo‘zg‘atuvchilar",
        "isCorrect": false
      },
      {
        "uz": "Og‘riq sezgilari",
        "ru": "Og‘riq sezgilari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 192,
    "origNum": 195,
    "uz": "Sezgilarning latent davri nima?",
    "ru": "Sezgilarning latent davri nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Qo‘zg‘atuvchi sezgi asosida ta’sir qilishi bilan darhol sezgi hosil bo‘lmay, bir necha daqiqadan keyin vujudga kelishi",
        "ru": "Qo‘zg‘atuvchi sezgi asosida ta’sir qilishi bilan darhol sezgi hosil bo‘lmay, bir necha daqiqadan keyin vujudga kelishi",
        "isCorrect": true
      },
      {
        "uz": "Sezgilarning maxsus qo‘zg‘atuvchilarga egaligi",
        "ru": "Sezgilarning maxsus qo‘zg‘atuvchilarga egaligi",
        "isCorrect": false
      },
      {
        "uz": "Qo‘zg‘atuvchining fazoviy lokalizatsiyasi",
        "ru": "Qo‘zg‘atuvchining fazoviy lokalizatsiyasi",
        "isCorrect": false
      },
      {
        "uz": "Tovush apparatining tarkiblari",
        "ru": "Tovush apparatining tarkiblari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 193,
    "origNum": 196,
    "uz": "Ixtiyorsiz xotira bu …?",
    "ru": "Ixtiyorsiz xotira bu …?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Hech qanday maqsadsiz narsa va hodisalarni esda olib qolish",
        "ru": "Hech qanday maqsadsiz narsa va hodisalarni esda olib qolish",
        "isCorrect": true
      },
      {
        "uz": "Majburan ma’lumotni esda saqlash",
        "ru": "Majburan ma’lumotni esda saqlash",
        "isCorrect": false
      },
      {
        "uz": "Qo‘yilgan maqsad asosida esda olib qolish",
        "ru": "Qo‘yilgan maqsad asosida esda olib qolish",
        "isCorrect": false
      },
      {
        "uz": "Biror narsani qayta esga tushirish",
        "ru": "Biror narsani qayta esga tushirish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 194,
    "origNum": 197,
    "uz": "Esda olib qolish jarayonlari qanday harakatlar sifatida yuzaga chiqadi?",
    "ru": "Esda olib qolish jarayonlari qanday harakatlar sifatida yuzaga chiqadi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Mnemik harakatlar",
        "ru": "Mnemik harakatlar",
        "isCorrect": true
      },
      {
        "uz": "Mexanik harakatlar",
        "ru": "Mexanik harakatlar",
        "isCorrect": false
      },
      {
        "uz": "Perseptiv harakatlar",
        "ru": "Perseptiv harakatlar",
        "isCorrect": false
      },
      {
        "uz": "Imajitiv harakatlar",
        "ru": "Imajitiv harakatlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 195,
    "origNum": 198,
    "uz": "Test metodining asoschilari kimlar?",
    "ru": "Test metodining asoschilari kimlar?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "A.Bine va T.Simon",
        "ru": "A.Bine va T.Simon",
        "isCorrect": true
      },
      {
        "uz": "A.Bine va Piaje",
        "ru": "A.Bine va Piaje",
        "isCorrect": false
      },
      {
        "uz": "L.S.Vigotskiy",
        "ru": "L.S.Vigotskiy",
        "isCorrect": false
      },
      {
        "uz": "A.F.Lazurskis",
        "ru": "A.F.Lazurskis",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 196,
    "origNum": 199,
    "uz": "Fenomenal xotira ta’rifi qaysi qatorda to‘g‘ri keltirilgan?",
    "ru": "Fenomenal xotira ta’rifi qaysi qatorda to‘g‘ri keltirilgan?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Boshqalardagi xotiradan o‘zining ko‘lami, kengligi, uzoq muddatliligi bilan farq qiladigan noyob xotira turi",
        "ru": "Boshqalardagi xotiradan o‘zining ko‘lami, kengligi, uzoq muddatliligi bilan farq qiladigan noyob xotira turi",
        "isCorrect": true
      },
      {
        "uz": "Bu faqat ma’lum soxaga oid axborotlarni saqlaydigan xotira turi",
        "ru": "Bu faqat ma’lum soxaga oid axborotlarni saqlaydigan xotira turi",
        "isCorrect": false
      },
      {
        "uz": "Axborotlarni ma’nosi va mazmuniga tushunmasdan esda saqlaydigan xotira turi",
        "ru": "Axborotlarni ma’nosi va mazmuniga tushunmasdan esda saqlaydigan xotira turi",
        "isCorrect": false
      },
      {
        "uz": "Axborot yoki ma’lumotlarni ma’lum belgisiga qarab eslab qolish jarayoni",
        "ru": "Axborot yoki ma’lumotlarni ma’lum belgisiga qarab eslab qolish jarayoni",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 197,
    "origNum": 200,
    "uz": "Suhbatning bosh maqsadi nima?",
    "ru": "Suhbatning bosh maqsadi nima?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Muayyan bir vaziyat yoki muammoni hal qilish jarayonida inson psixikasidagi o‘zgarishlarni o‘rganish",
        "ru": "Muayyan bir vaziyat yoki muammoni hal qilish jarayonida inson psixikasidagi o‘zgarishlarni o‘rganish",
        "isCorrect": true
      },
      {
        "uz": "Kishilarning emotsional kechinmasining o‘zgarishi to‘g‘risida ma’lumotlarni o‘rganish",
        "ru": "Kishilarning emotsional kechinmasining o‘zgarishi to‘g‘risida ma’lumotlarni o‘rganish",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning harakatlari, his-tuyg‘usi, mayli kabilarni tahlil qilish va o‘rganish",
        "ru": "Shaxsning harakatlari, his-tuyg‘usi, mayli kabilarni tahlil qilish va o‘rganish",
        "isCorrect": false
      },
      {
        "uz": "Insonning hatti-harakatlari, temperamentini o‘rganish",
        "ru": "Insonning hatti-harakatlari, temperamentini o‘rganish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 198,
    "origNum": 201,
    "uz": "Suhbat metodida savollarga qanday talab qo‘yiladi?",
    "ru": "Suhbat metodida savollarga qanday talab qo‘yiladi?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "O‘zaro izchil bog‘langan savollar berilishi lozim",
        "ru": "O‘zaro izchil bog‘langan savollar berilishi lozim",
        "isCorrect": true
      },
      {
        "uz": "Savollar kam bo‘lmasligi lozim",
        "ru": "Savollar kam bo‘lmasligi lozim",
        "isCorrect": false
      },
      {
        "uz": "Beriladigan savollar tanlangan mavzuga aloqador bo‘lmasligi lozim",
        "ru": "Beriladigan savollar tanlangan mavzuga aloqador bo‘lmasligi lozim",
        "isCorrect": false
      },
      {
        "uz": "Hech qanday talab qo‘yilmaydi",
        "ru": "Hech qanday talab qo‘yilmaydi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 199,
    "origNum": 202,
    "uz": "Test so‘zining ma’nosi?",
    "ru": "Test so‘zining ma’nosi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Inglizcha so‘z bo‘lib, sinash, tekshirish",
        "ru": "Inglizcha so‘z bo‘lib, sinash, tekshirish",
        "isCorrect": true
      },
      {
        "uz": "Inglizcha so‘z bo‘lib, baholash",
        "ru": "Inglizcha so‘z bo‘lib, baholash",
        "isCorrect": false
      },
      {
        "uz": "Inglizcha so‘z bo‘lib, belgilash",
        "ru": "Inglizcha so‘z bo‘lib, belgilash",
        "isCorrect": false
      },
      {
        "uz": "Fransuzcha so‘z bo‘lib, baholash",
        "ru": "Fransuzcha so‘z bo‘lib, baholash",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 200,
    "origNum": 203,
    "uz": "Shaxsning aqliy o‘sishini, qobiliyatini, irodaviy sifatlari va boshqa psixik xususiyatlarini tekshirishda qo‘llanadigan qisqa standart masala, topshiriq, misol, jumboqlar nima deb ataladi?",
    "ru": "Shaxsning aqliy o‘sishini, qobiliyatini, irodaviy sifatlari va boshqa psixik xususiyatlarini tekshirishda qo‘llanadigan qisqa standart masala, topshiriq, misol, jumboqlar nima deb ataladi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Test",
        "ru": "Test",
        "isCorrect": true
      },
      {
        "uz": "Suhbat",
        "ru": "Suhbat",
        "isCorrect": false
      },
      {
        "uz": "Sotsiometriya",
        "ru": "Sotsiometriya",
        "isCorrect": false
      },
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 201,
    "origNum": 204,
    "uz": "Intellekt testlari qanday test turi?",
    "ru": "Intellekt testlari qanday test turi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Aqliy rivojlanish darajasini o‘lchashga mo‘ljallangan test",
        "ru": "Aqliy rivojlanish darajasini o‘lchashga mo‘ljallangan test",
        "isCorrect": true
      },
      {
        "uz": "Inson irodasi, motivatsiyasi va xulqini baholashga yo‘naltirilgan diagnostik usul",
        "ru": "Inson irodasi, motivatsiyasi va xulqini baholashga yo‘naltirilgan diagnostik usul",
        "isCorrect": false
      },
      {
        "uz": "Inson temperamenti va xarakter xususiyatlarini o‘rganishga qaratilgan test",
        "ru": "Inson temperamenti va xarakter xususiyatlarini o‘rganishga qaratilgan test",
        "isCorrect": false
      },
      {
        "uz": "Inson e‘tiqodi va qiziqishlari darajasini aniqlash qaratilgan test",
        "ru": "Inson e‘tiqodi va qiziqishlari darajasini aniqlash qaratilgan test",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 202,
    "origNum": 205,
    "uz": "Psixoanaliz maktabiga kim asos solgan?",
    "ru": "Psixoanaliz maktabiga kim asos solgan?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Z.Freyd",
        "ru": "Z.Freyd",
        "isCorrect": true
      },
      {
        "uz": "K.N.Kornilov",
        "ru": "K.N.Kornilov",
        "isCorrect": false
      },
      {
        "uz": "E.Torndayk",
        "ru": "E.Torndayk",
        "isCorrect": false
      },
      {
        "uz": "Dj.Uotson",
        "ru": "Dj.Uotson",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 203,
    "origNum": 206,
    "uz": "Kishini faoliyatga undaydigan va unga mazmun baxsh etadigan kuch nima?",
    "ru": "Kishini faoliyatga undaydigan va unga mazmun baxsh etadigan kuch nima?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Motiv",
        "ru": "Motiv",
        "isCorrect": true
      },
      {
        "uz": "Ish-harakat",
        "ru": "Ish-harakat",
        "isCorrect": false
      },
      {
        "uz": "Maqsad",
        "ru": "Maqsad",
        "isCorrect": false
      },
      {
        "uz": "Odat",
        "ru": "Odat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 204,
    "origNum": 207,
    "uz": "… bajarilishi ehtiyojga aylangan harakat yoki xulq-atvorning tarkibiy qismi. Nuqtalar o‘rnini to‘ldiring.",
    "ru": "… bajarilishi ehtiyojga aylangan harakat yoki xulq-atvorning tarkibiy qismi. Nuqtalar o‘rnini to‘ldiring.",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Odat",
        "ru": "Odat",
        "isCorrect": true
      },
      {
        "uz": "Maqsad",
        "ru": "Maqsad",
        "isCorrect": false
      },
      {
        "uz": "Motiv",
        "ru": "Motiv",
        "isCorrect": false
      },
      {
        "uz": "Sa’i –harakat",
        "ru": "Sa’i –harakat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 205,
    "origNum": 208,
    "uz": "Sensibilizatsiya bu...",
    "ru": "Sensibilizatsiya bu...",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Mashq qilishi natijasida sezgi organlarini sezuvchanligi ortishi",
        "ru": "Mashq qilishi natijasida sezgi organlarini sezuvchanligi ortishi",
        "isCorrect": true
      },
      {
        "uz": "Bir sezgiga ta’sir etuvchi qo‘zg‘atuvchilar yig‘indisi",
        "ru": "Bir sezgiga ta’sir etuvchi qo‘zg‘atuvchilar yig‘indisi",
        "isCorrect": false
      },
      {
        "uz": "Ko‘z gavharini moslashishi",
        "ru": "Ko‘z gavharini moslashishi",
        "isCorrect": false
      },
      {
        "uz": "Predmetlarni u haqidagi ma’lumotlarni jamlangan holati",
        "ru": "Predmetlarni u haqidagi ma’lumotlarni jamlangan holati",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 206,
    "origNum": 209,
    "uz": "Idrokga ta’rif berilgan qatorni toping.",
    "ru": "Idrokga ta’rif berilgan qatorni toping.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sezgi a’zolariga bevosita ta’sir etib turgan narsa va hodisalarning obrazlarining kishi ongida bir butun holda aks ettirilishidir",
        "ru": "Sezgi a’zolariga bevosita ta’sir etib turgan narsa va hodisalarning obrazlarining kishi ongida bir butun holda aks ettirilishidir",
        "isCorrect": true
      },
      {
        "uz": "Bor narsani noto‘g‘ri anglash",
        "ru": "Bor narsani noto‘g‘ri anglash",
        "isCorrect": false
      },
      {
        "uz": "Yo‘q narsani his qilish",
        "ru": "Yo‘q narsani his qilish",
        "isCorrect": false
      },
      {
        "uz": "Sezgi a’zolariga ta’sir etib turgan narsa va hodisalar ayrimlarini aks etishi",
        "ru": "Sezgi a’zolariga ta’sir etib turgan narsa va hodisalar ayrimlarini aks etishi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 207,
    "origNum": 210,
    "uz": "Gallyusinatsiya bu nima?",
    "ru": "Gallyusinatsiya bu nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Yo‘q narsani noto‘g‘ri idrok qilish",
        "ru": "Yo‘q narsani noto‘g‘ri idrok qilish",
        "isCorrect": true
      },
      {
        "uz": "Bor narsani noto‘g‘ri idrok qilish",
        "ru": "Bor narsani noto‘g‘ri idrok qilish",
        "isCorrect": false
      },
      {
        "uz": "Idrokning shaxs va uning tajribasiga bog‘liqligi",
        "ru": "Idrokning shaxs va uning tajribasiga bog‘liqligi",
        "isCorrect": false
      },
      {
        "uz": "Mavjud narsalarni bo‘rttirib idrok qilish",
        "ru": "Mavjud narsalarni bo‘rttirib idrok qilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 208,
    "origNum": 211,
    "uz": "Illyuziya bu nima?",
    "ru": "Illyuziya bu nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Bor narsani noto‘g‘ri, yanglish idrok qilish",
        "ru": "Bor narsani noto‘g‘ri, yanglish idrok qilish",
        "isCorrect": true
      },
      {
        "uz": "Bir nimani his qilib anglash",
        "ru": "Bir nimani his qilib anglash",
        "isCorrect": false
      },
      {
        "uz": "Idrokning shaxsga bog‘liqligi",
        "ru": "Idrokning shaxsga bog‘liqligi",
        "isCorrect": false
      },
      {
        "uz": "Yo‘q narsani idrok qilish",
        "ru": "Yo‘q narsani idrok qilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 209,
    "origNum": 212,
    "uz": "Insonni inson tomonidan idrok qilinishi nima deb ataladi?",
    "ru": "Insonni inson tomonidan idrok qilinishi nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ijtimoiy persepsiya",
        "ru": "Ijtimoiy persepsiya",
        "isCorrect": true
      },
      {
        "uz": "Ijtimoiy konstantligi",
        "ru": "Ijtimoiy konstantligi",
        "isCorrect": false
      },
      {
        "uz": "Ijtimoiy kommunikativlik",
        "ru": "Ijtimoiy kommunikativlik",
        "isCorrect": false
      },
      {
        "uz": "Ijtimoiy tashkilotchilik",
        "ru": "Ijtimoiy tashkilotchilik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 210,
    "origNum": 213,
    "uz": "Qaysi qatorda xotira tushunchasiga to‘g‘ri ta’rif berilgan?",
    "ru": "Qaysi qatorda xotira tushunchasiga to‘g‘ri ta’rif berilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ilgari idrok qilgan predmet va hodisalarni yodda saqlash, keyinchalik ularni esga tushirishdan iborat jarayon",
        "ru": "Ilgari idrok qilgan predmet va hodisalarni yodda saqlash, keyinchalik ularni esga tushirishdan iborat jarayon",
        "isCorrect": true
      },
      {
        "uz": "Miyada iz hosil bo‘lishi",
        "ru": "Miyada iz hosil bo‘lishi",
        "isCorrect": false
      },
      {
        "uz": "Miyadagi muvaqqat bog‘lanishlar",
        "ru": "Miyadagi muvaqqat bog‘lanishlar",
        "isCorrect": false
      },
      {
        "uz": "Kundalik bilimlarni esda olib qolishga",
        "ru": "Kundalik bilimlarni esda olib qolishga",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 211,
    "origNum": 214,
    "uz": "Shaxsning individual xususiyatlari qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "ru": "Shaxsning individual xususiyatlari qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Temperament, harakter, qobiliyat",
        "ru": "Temperament, harakter, qobiliyat",
        "isCorrect": true
      },
      {
        "uz": "Yo‘nalishlar, temperament, diqqat, sezgi, harakter, qobiliyat",
        "ru": "Yo‘nalishlar, temperament, diqqat, sezgi, harakter, qobiliyat",
        "isCorrect": false
      },
      {
        "uz": "Emotsiyalar, yo‘nalishlar, sezgi, aqliy salohiyat",
        "ru": "Emotsiyalar, yo‘nalishlar, sezgi, aqliy salohiyat",
        "isCorrect": false
      },
      {
        "uz": "Temperament, qobiliyat, harakter, xotira, sezgi, apatiya",
        "ru": "Temperament, qobiliyat, harakter, xotira, sezgi, apatiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 212,
    "origNum": 215,
    "uz": "Temperament tiplari qaysi qatorda to‘g‘ri berilgan?",
    "ru": "Temperament tiplari qaysi qatorda to‘g‘ri berilgan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Sangvinik, xolerik, melanxolik, flegmatik",
        "ru": "Sangvinik, xolerik, melanxolik, flegmatik",
        "isCorrect": true
      },
      {
        "uz": "Regidlik, shizoid",
        "ru": "Regidlik, shizoid",
        "isCorrect": false
      },
      {
        "uz": "Optimist, pessimist",
        "ru": "Optimist, pessimist",
        "isCorrect": false
      },
      {
        "uz": "Aktiv, passiv",
        "ru": "Aktiv, passiv",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 213,
    "origNum": 216,
    "uz": "Ilmiy psixologiyaga kim tomonidan va qachon asos solingan?",
    "ru": "Ilmiy psixologiyaga kim tomonidan va qachon asos solingan?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Nemis psixologi V.Vundt tomonidan 1879 yilda Leypsig (Germaniya) universitetida;",
        "ru": "Nemis psixologi V.Vundt tomonidan 1879 yilda Leypsig (Germaniya) universitetida;",
        "isCorrect": true
      },
      {
        "uz": "Venalik psixologz. Z.Freyd tomonidan 1871 yilda Venada;",
        "ru": "Venalik psixologz. Z.Freyd tomonidan 1871 yilda Venada;",
        "isCorrect": false
      },
      {
        "uz": "Afinada 2,5 ming yil oldin Aristotel tomonidan;",
        "ru": "Afinada 2,5 ming yil oldin Aristotel tomonidan;",
        "isCorrect": false
      },
      {
        "uz": "Nemis psixologi V.Vundt tomonidan 1800 yilda Leypsig universitetida.",
        "ru": "Nemis psixologi V.Vundt tomonidan 1800 yilda Leypsig universitetida.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 214,
    "origNum": 217,
    "uz": "Individ so‘zining lug‘aviy ma’nosi nima?",
    "ru": "Individ so‘zining lug‘aviy ma’nosi nima?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Lotincha individ ajralmas, alohida zot degan ma’no anglatadi",
        "ru": "Lotincha individ ajralmas, alohida zot degan ma’no anglatadi",
        "isCorrect": true
      },
      {
        "uz": "Inglizcha individ ajralmas, alohida zot degan ma’no anglatadi",
        "ru": "Inglizcha individ ajralmas, alohida zot degan ma’no anglatadi",
        "isCorrect": false
      },
      {
        "uz": "Lotincha individ biologik mavjudot degan ma’no anglatadi",
        "ru": "Lotincha individ biologik mavjudot degan ma’no anglatadi",
        "isCorrect": false
      },
      {
        "uz": "Lotincha individ tanho, yakka degan ma’no anglatadi",
        "ru": "Lotincha individ tanho, yakka degan ma’no anglatadi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 215,
    "origNum": 218,
    "uz": "Kognitivistik yo‘nalishning asoschilari qatoriga kimlarni kiritish mumkin?",
    "ru": "Kognitivistik yo‘nalishning asoschilari qatoriga kimlarni kiritish mumkin?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "J.Piaje, Dj.Kelli",
        "ru": "J.Piaje, Dj.Kelli",
        "isCorrect": true
      },
      {
        "uz": "K.Rodjers, K.Levin",
        "ru": "K.Rodjers, K.Levin",
        "isCorrect": false
      },
      {
        "uz": "A. Adler, K. Yung",
        "ru": "A. Adler, K. Yung",
        "isCorrect": false
      },
      {
        "uz": "N K.Rodjers, K. Jevi",
        "ru": "N K.Rodjers, K. Jevi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 216,
    "origNum": 219,
    "uz": "Neyropsixologiya nimani o‘rganadi?",
    "ru": "Neyropsixologiya nimani o‘rganadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Psixik hodisalar bilan miyadagi fiziologik tuzilishlar o‘rtasidagi nisbatni o‘rganadi",
        "ru": "Psixik hodisalar bilan miyadagi fiziologik tuzilishlar o‘rtasidagi nisbatni o‘rganadi",
        "isCorrect": true
      },
      {
        "uz": "Bemorni davolash uchun ruhiy ta’sir vositalarini o‘rganadi",
        "ru": "Bemorni davolash uchun ruhiy ta’sir vositalarini o‘rganadi",
        "isCorrect": false
      },
      {
        "uz": "Miyaning tug‘ma kamchiliklari tufayli paydo bo‘ladigan bo‘limlarni o‘rganadi.",
        "ru": "Miyaning tug‘ma kamchiliklari tufayli paydo bo‘ladigan bo‘limlarni o‘rganadi.",
        "isCorrect": false
      },
      {
        "uz": "Dorivor moddalarning shaxs ruhiy holatiga ta’sirini o‘rganadi",
        "ru": "Dorivor moddalarning shaxs ruhiy holatiga ta’sirini o‘rganadi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 217,
    "origNum": 220,
    "uz": "Parapsixologiya nimani o‘rganadi?",
    "ru": "Parapsixologiya nimani o‘rganadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Hozirgi zamon fanining chegarasidan tashqaridagi, tushuntirish qiyin bo‘lgan psixik hodisalarni o‘rganadi",
        "ru": "Hozirgi zamon fanining chegarasidan tashqaridagi, tushuntirish qiyin bo‘lgan psixik hodisalarni o‘rganadi",
        "isCorrect": true
      },
      {
        "uz": "Bemorni davolash uchun ruhiy ta’sir vositalarini o‘rganadi",
        "ru": "Bemorni davolash uchun ruhiy ta’sir vositalarini o‘rganadi",
        "isCorrect": false
      },
      {
        "uz": "Dorivor moddalarning shaxs ruhiy holatiga ta’sirini o‘rganadi",
        "ru": "Dorivor moddalarning shaxs ruhiy holatiga ta’sirini o‘rganadi",
        "isCorrect": false
      },
      {
        "uz": "Psixik hodisalar bilan miyadagi fiziologik tuzilishlar o‘rtasidagi nisbatni o‘rganadi",
        "ru": "Psixik hodisalar bilan miyadagi fiziologik tuzilishlar o‘rtasidagi nisbatni o‘rganadi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 218,
    "origNum": 221,
    "uz": "Tiflopsixologiya nimani o‘rganadi?",
    "ru": "Tiflopsixologiya nimani o‘rganadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ko‘rish qobiliyati past yoki umuman ko‘rmaydigan kishining psixik faoliyatini o‘rganadi",
        "ru": "Ko‘rish qobiliyati past yoki umuman ko‘rmaydigan kishining psixik faoliyatini o‘rganadi",
        "isCorrect": true
      },
      {
        "uz": "Eshitish faoliyatida jiddiy nuqsonlari bo‘lgan bolalarning",
        "ru": "Eshitish faoliyatida jiddiy nuqsonlari bo‘lgan bolalarning",
        "isCorrect": false
      },
      {
        "uz": "Rivojlanishini o‘rganadi",
        "ru": "Rivojlanishini o‘rganadi",
        "isCorrect": false
      },
      {
        "uz": "Bemorni davolash uchun ruhiy ta’sir vositalarini o‘rganadi",
        "ru": "Bemorni davolash uchun ruhiy ta’sir vositalarini o‘rganadi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 219,
    "origNum": 222,
    "uz": "Mustaqillikning teskarisi?",
    "ru": "Mustaqillikning teskarisi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Qaramlik",
        "ru": "Qaramlik",
        "isCorrect": true
      },
      {
        "uz": "Sabrsizlik",
        "ru": "Sabrsizlik",
        "isCorrect": false
      },
      {
        "uz": "Jasorat",
        "ru": "Jasorat",
        "isCorrect": false
      },
      {
        "uz": "Jasorat",
        "ru": "Jasorat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 220,
    "origNum": 223,
    "uz": "Temperamentning fiziologik asoslari qaysi olim tomonidan keng doirada tadqiq qilgan?",
    "ru": "Temperamentning fiziologik asoslari qaysi olim tomonidan keng doirada tadqiq qilgan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "I.P.Pavlov",
        "ru": "I.P.Pavlov",
        "isCorrect": true
      },
      {
        "uz": "I.M.Sechenov",
        "ru": "I.M.Sechenov",
        "isCorrect": false
      },
      {
        "uz": "I.Kant",
        "ru": "I.Kant",
        "isCorrect": false
      },
      {
        "uz": "G.Lestgaft",
        "ru": "G.Lestgaft",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 221,
    "origNum": 224,
    "uz": "Idrokning asosiy xususiyati nima?",
    "ru": "Idrokning asosiy xususiyati nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Yaxlitlik",
        "ru": "Yaxlitlik",
        "isCorrect": true
      },
      {
        "uz": "Faoliyat",
        "ru": "Faoliyat",
        "isCorrect": false
      },
      {
        "uz": "Tezlik",
        "ru": "Tezlik",
        "isCorrect": false
      },
      {
        "uz": "Konstantligi",
        "ru": "Konstantligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 222,
    "origNum": 225,
    "uz": "Idrok mazmuniga ta’sir qiluvchi muhim omillardan biri bu nima?",
    "ru": "Idrok mazmuniga ta’sir qiluvchi muhim omillardan biri bu nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Subyekt munosabati",
        "ru": "Subyekt munosabati",
        "isCorrect": true
      },
      {
        "uz": "Faoliyat",
        "ru": "Faoliyat",
        "isCorrect": false
      },
      {
        "uz": "Nutq",
        "ru": "Nutq",
        "isCorrect": false
      },
      {
        "uz": "Fikrlash",
        "ru": "Fikrlash",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 223,
    "origNum": 226,
    "uz": "Bir vaqtning o‘zida yetarlicha aniqlik bilan qamrabolingan ob’ektlar soni nima deb ataladi?",
    "ru": "Bir vaqtning o‘zida yetarlicha aniqlik bilan qamrabolingan ob’ektlar soni nima deb ataladi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Diqqatning ko‘lami",
        "ru": "Diqqatning ko‘lami",
        "isCorrect": true
      },
      {
        "uz": "Diqqatning beqarorligi",
        "ru": "Diqqatning beqarorligi",
        "isCorrect": false
      },
      {
        "uz": "Diqqatning barqarorligi",
        "ru": "Diqqatning barqarorligi",
        "isCorrect": false
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 224,
    "origNum": 227,
    "uz": "Tilning asosiy vazifasi?",
    "ru": "Tilning asosiy vazifasi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Muloqot",
        "ru": "Muloqot",
        "isCorrect": true
      },
      {
        "uz": "Munosabat",
        "ru": "Munosabat",
        "isCorrect": false
      },
      {
        "uz": "Faoliyat",
        "ru": "Faoliyat",
        "isCorrect": false
      },
      {
        "uz": "Harakat",
        "ru": "Harakat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 225,
    "origNum": 228,
    "uz": "Tilni o‘rganadigan asosiy fanni belgilang?",
    "ru": "Tilni o‘rganadigan asosiy fanni belgilang?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Tilshunoslik",
        "ru": "Tilshunoslik",
        "isCorrect": true
      },
      {
        "uz": "Sotsiologiya",
        "ru": "Sotsiologiya",
        "isCorrect": false
      },
      {
        "uz": "Adabiyot",
        "ru": "Adabiyot",
        "isCorrect": false
      },
      {
        "uz": "Mantiq",
        "ru": "Mantiq",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 226,
    "origNum": 229,
    "uz": "Nutq faoliyati buzilishi nima deb ataladi?",
    "ru": "Nutq faoliyati buzilishi nima deb ataladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Afaziya",
        "ru": "Afaziya",
        "isCorrect": true
      },
      {
        "uz": "Skleroz",
        "ru": "Skleroz",
        "isCorrect": false
      },
      {
        "uz": "Gripp",
        "ru": "Gripp",
        "isCorrect": false
      },
      {
        "uz": "Ongni yo‘qotish",
        "ru": "Ongni yo‘qotish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 227,
    "origNum": 230,
    "uz": "Nutqni o‘zlashtirishdan oldingi davrni belgilang?",
    "ru": "Nutqni o‘zlashtirishdan oldingi davrni belgilang?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Idrok (emaklash) davri",
        "ru": "Idrok (emaklash) davri",
        "isCorrect": true
      },
      {
        "uz": "Gapirish",
        "ru": "Gapirish",
        "isCorrect": false
      },
      {
        "uz": "So‘zlarni talaffuz qilish",
        "ru": "So‘zlarni talaffuz qilish",
        "isCorrect": false
      },
      {
        "uz": "Xabardorlik",
        "ru": "Xabardorlik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 228,
    "origNum": 231,
    "uz": "Nutq qaysi psixik jarayon bilan chambarchas bog‘liq?",
    "ru": "Nutq qaysi psixik jarayon bilan chambarchas bog‘liq?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Tafakkur",
        "ru": "Tafakkur",
        "isCorrect": true
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 229,
    "origNum": 232,
    "uz": "«Yelimlash» degan ma’noni bildirib, unda turli qismlarni bitta qilib yangi obraz yaratilishi nima deb ataladi?",
    "ru": "«Yelimlash» degan ma’noni bildirib, unda turli qismlarni bitta qilib yangi obraz yaratilishi nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Agglyutinatsiya",
        "ru": "Agglyutinatsiya",
        "isCorrect": true
      },
      {
        "uz": "Gipperbolizatsiya",
        "ru": "Gipperbolizatsiya",
        "isCorrect": false
      },
      {
        "uz": "Idrokning sustligi",
        "ru": "Idrokning sustligi",
        "isCorrect": false
      },
      {
        "uz": "Idrok konstantligi",
        "ru": "Idrok konstantligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 230,
    "origNum": 233,
    "uz": "Oldindan ko‘zlangan, maqsadga yo‘naltirilgan tarzda inson tomonidan o‘z tajribasining mos elementlaridan foydalanish va ularni yangi obrazlarda qayta yaratish nima deb ataladi?",
    "ru": "Oldindan ko‘zlangan, maqsadga yo‘naltirilgan tarzda inson tomonidan o‘z tajribasining mos elementlaridan foydalanish va ularni yangi obrazlarda qayta yaratish nima deb ataladi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Ixtiyoriy xayol",
        "ru": "Ixtiyoriy xayol",
        "isCorrect": true
      },
      {
        "uz": "Antitsipatsiyaviy xayol",
        "ru": "Antitsipatsiyaviy xayol",
        "isCorrect": false
      },
      {
        "uz": "Faol xayol",
        "ru": "Faol xayol",
        "isCorrect": false
      },
      {
        "uz": "Sust xayol",
        "ru": "Sust xayol",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 231,
    "origNum": 234,
    "uz": "Idrokning markazida necha turdagi asab aloqalari yotadi?",
    "ru": "Idrokning markazida necha turdagi asab aloqalari yotadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "2 turdagi",
        "ru": "2 turdagi",
        "isCorrect": true
      },
      {
        "uz": "5 turdagi",
        "ru": "5 turdagi",
        "isCorrect": false
      },
      {
        "uz": "3 turdagi",
        "ru": "3 turdagi",
        "isCorrect": false
      },
      {
        "uz": "4 turdagi",
        "ru": "4 turdagi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 232,
    "origNum": 235,
    "uz": "Sezgilardan farqli o‘laroq, idrok etishda miyaning analitik-sintetik faoliyat nisbati darajasini aniqlang?",
    "ru": "Sezgilardan farqli o‘laroq, idrok etishda miyaning analitik-sintetik faoliyat nisbati darajasini aniqlang?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Yuqori",
        "ru": "Yuqori",
        "isCorrect": true
      },
      {
        "uz": "Barqaror",
        "ru": "Barqaror",
        "isCorrect": false
      },
      {
        "uz": "Past",
        "ru": "Past",
        "isCorrect": false
      },
      {
        "uz": "Pastki",
        "ru": "Pastki",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 233,
    "origNum": 236,
    "uz": "Idrok nima bilan aniqlanadi?",
    "ru": "Idrok nima bilan aniqlanadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Analizatorlarning yetakchi roli bilan",
        "ru": "Analizatorlarning yetakchi roli bilan",
        "isCorrect": true
      },
      {
        "uz": "Passivlik",
        "ru": "Passivlik",
        "isCorrect": false
      },
      {
        "uz": "Faoliyat",
        "ru": "Faoliyat",
        "isCorrect": false
      },
      {
        "uz": "Yo‘qligi bilan",
        "ru": "Yo‘qligi bilan",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 234,
    "origNum": 237,
    "uz": "Olamdagi narsa va hodisalarning sezgi a’zolariga ta’sir qilib miyada saqlangan hosilalari asosida qayta tiklangan obrazi, shuningdek izlash, izlanish, tadqiqot, hayol surish natijasida paydo bo‘ladigan his tuyg‘ular nima deb ataladi?",
    "ru": "Olamdagi narsa va hodisalarning sezgi a’zolariga ta’sir qilib miyada saqlangan hosilalari asosida qayta tiklangan obrazi, shuningdek izlash, izlanish, tadqiqot, hayol surish natijasida paydo bo‘ladigan his tuyg‘ular nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Tasavvur",
        "ru": "Tasavvur",
        "isCorrect": true
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      },
      {
        "uz": "Nutq",
        "ru": "Nutq",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 235,
    "origNum": 238,
    "uz": "Insonning xulq-atvori yo‘nalishi va ichki taranglikni nazorat qilish hissiyotlari funktsiyasini belgilang.",
    "ru": "Insonning xulq-atvori yo‘nalishi va ichki taranglikni nazorat qilish hissiyotlari funktsiyasini belgilang.",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "Tartibga solish",
        "ru": "Tartibga solish",
        "isCorrect": true
      },
      {
        "uz": "Signal",
        "ru": "Signal",
        "isCorrect": false
      },
      {
        "uz": "Sintezlash",
        "ru": "Sintezlash",
        "isCorrect": false
      },
      {
        "uz": "Faol",
        "ru": "Faol",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 236,
    "origNum": 239,
    "uz": "Temperamentning nechta turi mavjud?",
    "ru": "Temperamentning nechta turi mavjud?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "4",
        "ru": "4",
        "isCorrect": true
      },
      {
        "uz": "6",
        "ru": "6",
        "isCorrect": false
      },
      {
        "uz": "5",
        "ru": "5",
        "isCorrect": false
      },
      {
        "uz": "3",
        "ru": "3",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 237,
    "origNum": 240,
    "uz": "Ta’lim-tarbiya ta’sirida inson psixologik funksiyalarining takomillashuvi, ijtimoiy-axloqiy qadriyatlar, xulq-atvor me’yor va qoidalarining o‘zlashtirilishi, dunyoqarashining boyish jarayoni va natijasi nima deb ataladi?",
    "ru": "Ta’lim-tarbiya ta’sirida inson psixologik funksiyalarining takomillashuvi, ijtimoiy-axloqiy qadriyatlar, xulq-atvor me’yor va qoidalarining o‘zlashtirilishi, dunyoqarashining boyish jarayoni va natijasi nima deb ataladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Shaxsning ijtimoiylashuvi",
        "ru": "Shaxsning ijtimoiylashuvi",
        "isCorrect": true
      },
      {
        "uz": "Individuallik",
        "ru": "Individuallik",
        "isCorrect": false
      },
      {
        "uz": "Psixika xususiyatlar",
        "ru": "Psixika xususiyatlar",
        "isCorrect": false
      },
      {
        "uz": "Bilish jarayonlari",
        "ru": "Bilish jarayonlari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 238,
    "origNum": 241,
    "uz": "Odamning ijtimoiy mavjudot sifatida shaxsga aylanishi uchun … kerak bo‘ladi. Nuqtalar o‘rnini to‘ldiring.",
    "ru": "Odamning ijtimoiy mavjudot sifatida shaxsga aylanishi uchun … kerak bo‘ladi. Nuqtalar o‘rnini to‘ldiring.",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Ijtimoiy muhit sharoitlari va tarbiya",
        "ru": "Ijtimoiy muhit sharoitlari va tarbiya",
        "isCorrect": true
      },
      {
        "uz": "Jamiyat",
        "ru": "Jamiyat",
        "isCorrect": false
      },
      {
        "uz": "Do‘stlar",
        "ru": "Do‘stlar",
        "isCorrect": false
      },
      {
        "uz": "Oila",
        "ru": "Oila",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 239,
    "origNum": 242,
    "uz": "Qanday xususiyat butun xarakterga xosdir?",
    "ru": "Qanday xususiyat butun xarakterga xosdir?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Individuallik",
        "ru": "Individuallik",
        "isCorrect": true
      },
      {
        "uz": "Hissiylik",
        "ru": "Hissiylik",
        "isCorrect": false
      },
      {
        "uz": "Ijtimoiy",
        "ru": "Ijtimoiy",
        "isCorrect": false
      },
      {
        "uz": "Biologik",
        "ru": "Biologik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 240,
    "origNum": 243,
    "uz": "Qobiliyatlar asosan qaysi metod orqali o‘rganiladi?",
    "ru": "Qobiliyatlar asosan qaysi metod orqali o‘rganiladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Test-sinov",
        "ru": "Test-sinov",
        "isCorrect": true
      },
      {
        "uz": "Suhbat",
        "ru": "Suhbat",
        "isCorrect": false
      },
      {
        "uz": "So‘rovnoma",
        "ru": "So‘rovnoma",
        "isCorrect": false
      },
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 241,
    "origNum": 244,
    "uz": "Borliqning umumlashtirilgan aksi nima?",
    "ru": "Borliqning umumlashtirilgan aksi nima?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Bilim",
        "ru": "Bilim",
        "isCorrect": true
      },
      {
        "uz": "Malaka",
        "ru": "Malaka",
        "isCorrect": false
      },
      {
        "uz": "Mahorat",
        "ru": "Mahorat",
        "isCorrect": false
      },
      {
        "uz": "Orzu",
        "ru": "Orzu",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 242,
    "origNum": 245,
    "uz": "Tabiiy eksperiment birinchi marta qaysi olim tomonidan qo‘llanilgan?",
    "ru": "Tabiiy eksperiment birinchi marta qaysi olim tomonidan qo‘llanilgan?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "1910 yilda A.F.Lazurskiy",
        "ru": "1910 yilda A.F.Lazurskiy",
        "isCorrect": true
      },
      {
        "uz": "1920 yilda V.M.Bexterev",
        "ru": "1920 yilda V.M.Bexterev",
        "isCorrect": false
      },
      {
        "uz": "1950 yilda S.P.Botkin",
        "ru": "1950 yilda S.P.Botkin",
        "isCorrect": false
      },
      {
        "uz": "1960 yilda Korsakov S.S.",
        "ru": "1960 yilda Korsakov S.S.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 243,
    "origNum": 246,
    "uz": "Guruhiy rivojlanishning eng yuksak formasi qaysi javobda to‘g‘ri berilgan?",
    "ru": "Guruhiy rivojlanishning eng yuksak formasi qaysi javobda to‘g‘ri berilgan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Jamoa",
        "ru": "Jamoa",
        "isCorrect": true
      },
      {
        "uz": "Ulfatlar",
        "ru": "Ulfatlar",
        "isCorrect": false
      },
      {
        "uz": "Do‘stlar kompaniyasi",
        "ru": "Do‘stlar kompaniyasi",
        "isCorrect": false
      },
      {
        "uz": "Yakka shaxs",
        "ru": "Yakka shaxs",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 244,
    "origNum": 247,
    "uz": "Diqqatning bir ob’ektga to‘planganligi bu -...",
    "ru": "Diqqatning bir ob’ektga to‘planganligi bu -...",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Konsentratsiyalanish",
        "ru": "Konsentratsiyalanish",
        "isCorrect": true
      },
      {
        "uz": "Kognitivlanishi",
        "ru": "Kognitivlanishi",
        "isCorrect": false
      },
      {
        "uz": "Konvergensiya",
        "ru": "Konvergensiya",
        "isCorrect": false
      },
      {
        "uz": "Nokonformliligi",
        "ru": "Nokonformliligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 245,
    "origNum": 248,
    "uz": "Diqqat shakllangan belgilariga va harakat usullariga ko‘ra qanday turlarga bo‘linadi?",
    "ru": "Diqqat shakllangan belgilariga va harakat usullariga ko‘ra qanday turlarga bo‘linadi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Ixtiyoriy, ixtiyorsiz",
        "ru": "Ixtiyoriy, ixtiyorsiz",
        "isCorrect": true
      },
      {
        "uz": "Bevosita, bilvosita",
        "ru": "Bevosita, bilvosita",
        "isCorrect": false
      },
      {
        "uz": "Ichki, tashqi",
        "ru": "Ichki, tashqi",
        "isCorrect": false
      },
      {
        "uz": "Biologik, psixologik",
        "ru": "Biologik, psixologik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 246,
    "origNum": 249,
    "uz": "Harakatni idrok qilish qaysi qatorda to‘g‘ri keltirilgan?",
    "ru": "Harakatni idrok qilish qaysi qatorda to‘g‘ri keltirilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ob’ektlarning fazoda egallagan holati o‘zgarishining aks ettirilishi",
        "ru": "Ob’ektlarning fazoda egallagan holati o‘zgarishining aks ettirilishi",
        "isCorrect": true
      },
      {
        "uz": "Ob’ektlarning hajmi, shakli, yo‘nalishlari idrok etilishi",
        "ru": "Ob’ektlarning hajmi, shakli, yo‘nalishlari idrok etilishi",
        "isCorrect": false
      },
      {
        "uz": "Voqelik hodisalarini ob’ektiv davomiyligini aks ettirish",
        "ru": "Voqelik hodisalarini ob’ektiv davomiyligini aks ettirish",
        "isCorrect": false
      },
      {
        "uz": "Muvaqqat nerv bog‘lanishlari",
        "ru": "Muvaqqat nerv bog‘lanishlari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 247,
    "origNum": 250,
    "uz": "Sezgilar klassifikatsiyasini aniqlang?",
    "ru": "Sezgilar klassifikatsiyasini aniqlang?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ekstrioretseptiv, interioretseptiv, proprioretseptiv",
        "ru": "Ekstrioretseptiv, interioretseptiv, proprioretseptiv",
        "isCorrect": true
      },
      {
        "uz": "Ekstrioretseptiv, statik sezgilar, teri- tuyush sezgilari",
        "ru": "Ekstrioretseptiv, statik sezgilar, teri- tuyush sezgilari",
        "isCorrect": false
      },
      {
        "uz": "Ekstrioretseptiv, interioretseptiv, ko‘rish sezgilari",
        "ru": "Ekstrioretseptiv, interioretseptiv, ko‘rish sezgilari",
        "isCorrect": false
      },
      {
        "uz": "Hid bilish sezgilari, ekstrioretseptiv, ta’mi bilish sezgilari",
        "ru": "Hid bilish sezgilari, ekstrioretseptiv, ta’mi bilish sezgilari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 248,
    "origNum": 251,
    "uz": "Adaptatsiya nima?",
    "ru": "Adaptatsiya nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sezgi organlarining ta’sirot kuchiga moslashuvi natijasida muayyan sezgirlikning o‘zgarishi",
        "ru": "Sezgi organlarining ta’sirot kuchiga moslashuvi natijasida muayyan sezgirlikning o‘zgarishi",
        "isCorrect": true
      },
      {
        "uz": "Analizatorlarning o‘zaro munosabati natijasida sezgirlikning kuchayishi",
        "ru": "Analizatorlarning o‘zaro munosabati natijasida sezgirlikning kuchayishi",
        "isCorrect": false
      },
      {
        "uz": "Qo‘zg‘atuvchining ta’siri bilan boshqa analizatorlarga xos sezgining paydo bo‘lishi",
        "ru": "Qo‘zg‘atuvchining ta’siri bilan boshqa analizatorlarga xos sezgining paydo bo‘lishi",
        "isCorrect": false
      },
      {
        "uz": "Kuchli qo‘zg‘atuvchi ta’siri ostida sezgilarning zaiflashuvi",
        "ru": "Kuchli qo‘zg‘atuvchi ta’siri ostida sezgilarning zaiflashuvi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 249,
    "origNum": 252,
    "uz": "Sinesteziya nima?",
    "ru": "Sinesteziya nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Qo‘zg‘atuvchining birin-ketin analizatorga ta’siri bilan boshqa analizatorlarga xos sezgining paydo bo‘lishi",
        "ru": "Qo‘zg‘atuvchining birin-ketin analizatorga ta’siri bilan boshqa analizatorlarga xos sezgining paydo bo‘lishi",
        "isCorrect": true
      },
      {
        "uz": "Sezgi organlarining sezgirligi",
        "ru": "Sezgi organlarining sezgirligi",
        "isCorrect": false
      },
      {
        "uz": "Sezgirlikning mashq orqali rivojlantirilib borilishi",
        "ru": "Sezgirlikning mashq orqali rivojlantirilib borilishi",
        "isCorrect": false
      },
      {
        "uz": "Adaptatsiya hosil bo‘lish xususiyatlari",
        "ru": "Adaptatsiya hosil bo‘lish xususiyatlari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 250,
    "origNum": 253,
    "uz": "Adaptatsiya so‘zining lug‘aviy ma’nosini aniqlang.",
    "ru": "Adaptatsiya so‘zining lug‘aviy ma’nosini aniqlang.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Moslanmoq",
        "ru": "Moslanmoq",
        "isCorrect": true
      },
      {
        "uz": "Ta’sirlanmoq",
        "ru": "Ta’sirlanmoq",
        "isCorrect": false
      },
      {
        "uz": "Bilmoq",
        "ru": "Bilmoq",
        "isCorrect": false
      },
      {
        "uz": "Qo‘zg‘almoq",
        "ru": "Qo‘zg‘almoq",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 251,
    "origNum": 254,
    "uz": "Sensibilizatsiya nima?",
    "ru": "Sensibilizatsiya nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Analizatorlarning o‘zaro munosabati va mashq qilish natijasida sezgirlikning kuchayishi",
        "ru": "Analizatorlarning o‘zaro munosabati va mashq qilish natijasida sezgirlikning kuchayishi",
        "isCorrect": true
      },
      {
        "uz": "Sezgirlikning mashq qilish orqali o‘zgarishi",
        "ru": "Sezgirlikning mashq qilish orqali o‘zgarishi",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rish sezgirligining pasayishi",
        "ru": "Ko‘rish sezgirligining pasayishi",
        "isCorrect": false
      },
      {
        "uz": "Qo‘zg‘atuvchining harakatsizligi",
        "ru": "Qo‘zg‘atuvchining harakatsizligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 252,
    "origNum": 255,
    "uz": "Xotira bu...",
    "ru": "Xotira bu...",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Individning o‘z tajribasini esda olib qolish, esda saqlash, keyinchalik yana esga tushirishi",
        "ru": "Individning o‘z tajribasini esda olib qolish, esda saqlash, keyinchalik yana esga tushirishi",
        "isCorrect": true
      },
      {
        "uz": "Shaxs hayotida yuz bergan voqeilikni eslash",
        "ru": "Shaxs hayotida yuz bergan voqeilikni eslash",
        "isCorrect": false
      },
      {
        "uz": "O‘tmish voqealarning esga tushishi",
        "ru": "O‘tmish voqealarning esga tushishi",
        "isCorrect": false
      },
      {
        "uz": "O‘tmishning vaqt va fazodan muayyan o‘rin olgan timsollarini qayta esga tushirish",
        "ru": "O‘tmishning vaqt va fazodan muayyan o‘rin olgan timsollarini qayta esga tushirish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 253,
    "origNum": 256,
    "uz": "Xotira jarayonlari qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "ru": "Xotira jarayonlari qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Esda olib qolish¸ esda saqlash,esga tushirish, unutish",
        "ru": "Esda olib qolish¸ esda saqlash,esga tushirish, unutish",
        "isCorrect": true
      },
      {
        "uz": "Tasavvur qilish, hayol qilish, unutish",
        "ru": "Tasavvur qilish, hayol qilish, unutish",
        "isCorrect": false
      },
      {
        "uz": "Olingan ma’lumotlarni tahlil qilish",
        "ru": "Olingan ma’lumotlarni tahlil qilish",
        "isCorrect": false
      },
      {
        "uz": "O‘tmish tajribalarini esda olib qolish",
        "ru": "O‘tmish tajribalarini esda olib qolish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 254,
    "origNum": 257,
    "uz": "Emotsional xotira ta’rifi ko‘rsatilgan qatorni toping",
    "ru": "Emotsional xotira ta’rifi ko‘rsatilgan qatorni toping",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "His-tuyg‘uga xos bo‘lgan xotira turi",
        "ru": "His-tuyg‘uga xos bo‘lgan xotira turi",
        "isCorrect": true
      },
      {
        "uz": "Shaxs harakatlariga xos xotira",
        "ru": "Shaxs harakatlariga xos xotira",
        "isCorrect": false
      },
      {
        "uz": "Obrazlarga asoslangan xotira",
        "ru": "Obrazlarga asoslangan xotira",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rgazmali xotira",
        "ru": "Ko‘rgazmali xotira",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 255,
    "origNum": 258,
    "uz": "Qanday xotira obrazli xotira deyiladi?",
    "ru": "Qanday xotira obrazli xotira deyiladi?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Tasavvurlar, tovushlarni, narsa va voqealarni, obrazlarni esda olib qolish",
        "ru": "Tasavvurlar, tovushlarni, narsa va voqealarni, obrazlarni esda olib qolish",
        "isCorrect": true
      },
      {
        "uz": "His tuyg‘ular orqali eslab qolish",
        "ru": "His tuyg‘ular orqali eslab qolish",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rgazmali-xarakat orqali eslab qolish",
        "ru": "Ko‘rgazmali-xarakat orqali eslab qolish",
        "isCorrect": false
      },
      {
        "uz": "Narsa va hodisalarni so‘z orqali eslab qolish",
        "ru": "Narsa va hodisalarni so‘z orqali eslab qolish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 256,
    "origNum": 259,
    "uz": "So‘z-mantiq xotiraga berilgan to‘g‘ri ta’rifni toping.",
    "ru": "So‘z-mantiq xotiraga berilgan to‘g‘ri ta’rifni toping.",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Shaxs fikrlari, turli xildagi til va so‘z shakllarida mujassamlashgan bo‘lishi",
        "ru": "Shaxs fikrlari, turli xildagi til va so‘z shakllarida mujassamlashgan bo‘lishi",
        "isCorrect": true
      },
      {
        "uz": "Tasavvurlar, o‘y fikrlar mujassamlashgan xotira",
        "ru": "Tasavvurlar, o‘y fikrlar mujassamlashgan xotira",
        "isCorrect": false
      },
      {
        "uz": "O‘z xis tuyg‘ulariga xos bo‘lgan xotira",
        "ru": "O‘z xis tuyg‘ulariga xos bo‘lgan xotira",
        "isCorrect": false
      },
      {
        "uz": "Turli ishlarni xarakatlar orqali esda saqlash",
        "ru": "Turli ishlarni xarakatlar orqali esda saqlash",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 257,
    "origNum": 260,
    "uz": "Umumiy psixologiyaning vazifasi qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "ru": "Umumiy psixologiyaning vazifasi qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Psixologik faktlar va qonuniyatlarni o‘rganish bilan bir qatorda psixik faoliyatning mexanizmlarini aniqlashdan iborat",
        "ru": "Psixologik faktlar va qonuniyatlarni o‘rganish bilan bir qatorda psixik faoliyatning mexanizmlarini aniqlashdan iborat",
        "isCorrect": true
      },
      {
        "uz": "Inson psixikasini rivojlanish jarayonini o‘rganish",
        "ru": "Inson psixikasini rivojlanish jarayonini o‘rganish",
        "isCorrect": false
      },
      {
        "uz": "Insonlarning aqliy va jismoniy imkoniyatlarini qidirish ishlab chiqarish samaradorligini oshirish",
        "ru": "Insonlarning aqliy va jismoniy imkoniyatlarini qidirish ishlab chiqarish samaradorligini oshirish",
        "isCorrect": false
      },
      {
        "uz": "Shaxs psixologiyasining o‘ziga xos xususiyatlarini o‘rganish",
        "ru": "Shaxs psixologiyasining o‘ziga xos xususiyatlarini o‘rganish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 258,
    "origNum": 261,
    "uz": "Jon o‘z mohiyatiga ko‘ra olovsimon uchqundan iboratligini ilgari surgan faylasuf?",
    "ru": "Jon o‘z mohiyatiga ko‘ra olovsimon uchqundan iboratligini ilgari surgan faylasuf?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Geraklit",
        "ru": "Geraklit",
        "isCorrect": true
      },
      {
        "uz": "Demokrit",
        "ru": "Demokrit",
        "isCorrect": false
      },
      {
        "uz": "Arastu",
        "ru": "Arastu",
        "isCorrect": false
      },
      {
        "uz": "Fales",
        "ru": "Fales",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 259,
    "origNum": 262,
    "uz": "“Tananing o’lishi bilan ruh ham o’ladi” degan fikrni ilgari surgan faylasuf?",
    "ru": "“Tananing o’lishi bilan ruh ham o’ladi” degan fikrni ilgari surgan faylasuf?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Demokrit",
        "ru": "Demokrit",
        "isCorrect": true
      },
      {
        "uz": "Geraklit",
        "ru": "Geraklit",
        "isCorrect": false
      },
      {
        "uz": "Arastu",
        "ru": "Arastu",
        "isCorrect": false
      },
      {
        "uz": "Fales",
        "ru": "Fales",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 260,
    "origNum": 263,
    "uz": "Кichik maktab yoshi necha yoshlarni o‘z ichiga oladi?",
    "ru": "Кichik maktab yoshi necha yoshlarni o‘z ichiga oladi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "7-11(12) yosh",
        "ru": "7-11(12) yosh",
        "isCorrect": true
      },
      {
        "uz": "5-7 yosh",
        "ru": "5-7 yosh",
        "isCorrect": false
      },
      {
        "uz": "6-13 yosh",
        "ru": "6-13 yosh",
        "isCorrect": false
      },
      {
        "uz": "10-11 yosh",
        "ru": "10-11 yosh",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 261,
    "origNum": 264,
    "uz": "Go‘daklik davridagi bolalarda qaysi faoliyat turi asosiy bo‘lib hisoblanadi?",
    "ru": "Go‘daklik davridagi bolalarda qaysi faoliyat turi asosiy bo‘lib hisoblanadi?",
    "cat": "Hissiyot va iroda",
    "options": [
      {
        "uz": "Emosional muloqot",
        "ru": "Emosional muloqot",
        "isCorrect": true
      },
      {
        "uz": "Mexnat",
        "ru": "Mexnat",
        "isCorrect": false
      },
      {
        "uz": "O‘yin",
        "ru": "O‘yin",
        "isCorrect": false
      },
      {
        "uz": "Nozik his- tuyg‘u",
        "ru": "Nozik his- tuyg‘u",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 262,
    "origNum": 265,
    "uz": "Dualizm oqimining asoschisi qaysi qatorda to‘g‘ri ko‘rsatilgan",
    "ru": "Dualizm oqimining asoschisi qaysi qatorda to‘g‘ri ko‘rsatilgan",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Aflotun",
        "ru": "Aflotun",
        "isCorrect": true
      },
      {
        "uz": "Geraklit",
        "ru": "Geraklit",
        "isCorrect": false
      },
      {
        "uz": "Arastu",
        "ru": "Arastu",
        "isCorrect": false
      },
      {
        "uz": "Fales",
        "ru": "Fales",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 263,
    "origNum": 266,
    "uz": "Tezligi, aniqligi, to‘laligi — bu …",
    "ru": "Tezligi, aniqligi, to‘laligi — bu …",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Idrokning sifatlari",
        "ru": "Idrokning sifatlari",
        "isCorrect": true
      },
      {
        "uz": "Idrok qonunlari",
        "ru": "Idrok qonunlari",
        "isCorrect": false
      },
      {
        "uz": "Idrok xususiyati",
        "ru": "Idrok xususiyati",
        "isCorrect": false
      },
      {
        "uz": "Idrokning predmetliligi",
        "ru": "Idrokning predmetliligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 264,
    "origNum": 267,
    "uz": "Inson qobiliyatlarini rivojlantirishning muhim omillari qaysi qatorda ko‘rsatilgan?",
    "ru": "Inson qobiliyatlarini rivojlantirishning muhim omillari qaysi qatorda ko‘rsatilgan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Ta’lim, tarbiya",
        "ru": "Ta’lim, tarbiya",
        "isCorrect": true
      },
      {
        "uz": "Barqaror, maxsus qiziqishlar",
        "ru": "Barqaror, maxsus qiziqishlar",
        "isCorrect": false
      },
      {
        "uz": "Talant",
        "ru": "Talant",
        "isCorrect": false
      },
      {
        "uz": "Irsiyat",
        "ru": "Irsiyat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 265,
    "origNum": 268,
    "uz": "Shaxs xarakterini xusni xat, yozuv, imzolar orqali o‘rganiladigan fan sohasi qanday nomlanadi?",
    "ru": "Shaxs xarakterini xusni xat, yozuv, imzolar orqali o‘rganiladigan fan sohasi qanday nomlanadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Grafalogiya",
        "ru": "Grafalogiya",
        "isCorrect": true
      },
      {
        "uz": "Fiziognomika",
        "ru": "Fiziognomika",
        "isCorrect": false
      },
      {
        "uz": "Frenologiya",
        "ru": "Frenologiya",
        "isCorrect": false
      },
      {
        "uz": "Xarakterologiya",
        "ru": "Xarakterologiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 266,
    "origNum": 269,
    "uz": "Qaysi jarayonda inson o‘zini ongli ravishda baholash orqali jismoniy, aqliy va ma’naviy-estetik jihatlarda tarbiyalanadi?",
    "ru": "Qaysi jarayonda inson o‘zini ongli ravishda baholash orqali jismoniy, aqliy va ma’naviy-estetik jihatlarda tarbiyalanadi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Mustaqil ravishda o‘z bilimlarini oshirishda",
        "ru": "Mustaqil ravishda o‘z bilimlarini oshirishda",
        "isCorrect": true
      },
      {
        "uz": "Musiqa",
        "ru": "Musiqa",
        "isCorrect": false
      },
      {
        "uz": "Ta’lim",
        "ru": "Ta’lim",
        "isCorrect": false
      },
      {
        "uz": "Tarbiya",
        "ru": "Tarbiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 267,
    "origNum": 270,
    "uz": "Psixologiya fani qachon mustaqil fan sifatida rivojlandi?",
    "ru": "Psixologiya fani qachon mustaqil fan sifatida rivojlandi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "XIX asrning 80 yillarida",
        "ru": "XIX asrning 80 yillarida",
        "isCorrect": true
      },
      {
        "uz": "XIX asrning 40 yillarida",
        "ru": "XIX asrning 40 yillarida",
        "isCorrect": false
      },
      {
        "uz": "XIX asrning 90 yillarida",
        "ru": "XIX asrning 90 yillarida",
        "isCorrect": false
      },
      {
        "uz": "XX asrning boshlarida",
        "ru": "XX asrning boshlarida",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 268,
    "origNum": 271,
    "uz": "Paralingvistik ta’sir deb nimaga aytiladi?",
    "ru": "Paralingvistik ta’sir deb nimaga aytiladi?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Nutq atrofidagi nutqni bezovchi omillar",
        "ru": "Nutq atrofidagi nutqni bezovchi omillar",
        "isCorrect": true
      },
      {
        "uz": "So‘z orqali ta’sir",
        "ru": "So‘z orqali ta’sir",
        "isCorrect": false
      },
      {
        "uz": "Noverbal ta’sir",
        "ru": "Noverbal ta’sir",
        "isCorrect": false
      },
      {
        "uz": "Harakatli ta’sir",
        "ru": "Harakatli ta’sir",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 269,
    "origNum": 272,
    "uz": "Guruh deb nimaga aytiladi?",
    "ru": "Guruh deb nimaga aytiladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Muayyan belgiga, birgalikda faoliyat ko‘rsatishning mumkinligiga, uning xarakteriga tashkil topish xususiyatlariga",
        "ru": "Muayyan belgiga, birgalikda faoliyat ko‘rsatishning mumkinligiga, uning xarakteriga tashkil topish xususiyatlariga",
        "isCorrect": true
      },
      {
        "uz": "Ajralib turadigan insoniy umumiylikdir, amaliy va nazariy bog‘liq tushunchasi",
        "ru": "Ajralib turadigan insoniy umumiylikdir, amaliy va nazariy bog‘liq tushunchasi",
        "isCorrect": false
      },
      {
        "uz": "Muayyan belgiga, birgalikda faoliyat ko‘rsatadigan odamlar to‘dasiga",
        "ru": "Muayyan belgiga, birgalikda faoliyat ko‘rsatadigan odamlar to‘dasiga",
        "isCorrect": false
      },
      {
        "uz": "Ajralib turadigan insoniy individuallik, irq, sinf, odamlar to‘dasi",
        "ru": "Ajralib turadigan insoniy individuallik, irq, sinf, odamlar to‘dasi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 270,
    "origNum": 273,
    "uz": "Idrokning to‘g‘ri ta’rifini ko‘rsating.",
    "ru": "Idrokning to‘g‘ri ta’rifini ko‘rsating.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Narsalar yoki hodisalarning sezgi a’zolariga bevosita ta’sir qilish jarayonida kishi ongida yaxlit aks etishi",
        "ru": "Narsalar yoki hodisalarning sezgi a’zolariga bevosita ta’sir qilish jarayonida kishi ongida yaxlit aks etishi",
        "isCorrect": true
      },
      {
        "uz": "Inson ongining bilish ob’ektlari hisoblanmish narsa va hodisalar o‘rtasidagi murakkab bog‘lanishlar",
        "ru": "Inson ongining bilish ob’ektlari hisoblanmish narsa va hodisalar o‘rtasidagi murakkab bog‘lanishlar",
        "isCorrect": false
      },
      {
        "uz": "Borliqni tushunib, anglab unga ongli munosabat ko‘rsatish jarayoni",
        "ru": "Borliqni tushunib, anglab unga ongli munosabat ko‘rsatish jarayoni",
        "isCorrect": false
      },
      {
        "uz": "Shaxs tomonidan borliqni aks ettirish shakli",
        "ru": "Shaxs tomonidan borliqni aks ettirish shakli",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 271,
    "origNum": 274,
    "uz": "Proprioretseptiv sezgilar qaysi organlarda joylashgan?",
    "ru": "Proprioretseptiv sezgilar qaysi organlarda joylashgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "mushaklar va paylarda",
        "ru": "mushaklar va paylarda",
        "isCorrect": true
      },
      {
        "uz": "O‘pka, jigar, yurak, qizilo‘ngach",
        "ru": "O‘pka, jigar, yurak, qizilo‘ngach",
        "isCorrect": false
      },
      {
        "uz": "Terining yuza qismida",
        "ru": "Terining yuza qismida",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rish organida",
        "ru": "Ko‘rish organida",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 272,
    "origNum": 275,
    "uz": "Retseptorlar nima?",
    "ru": "Retseptorlar nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Qo‘zg‘atgich yoki qo‘zg‘atuvchini qabul qilishga mo‘ljallangan nerv tolalari",
        "ru": "Qo‘zg‘atgich yoki qo‘zg‘atuvchini qabul qilishga mo‘ljallangan nerv tolalari",
        "isCorrect": true
      },
      {
        "uz": "Sezgirlikning o‘sishi qo‘zg‘atuvchilari",
        "ru": "Sezgirlikning o‘sishi qo‘zg‘atuvchilari",
        "isCorrect": false
      },
      {
        "uz": "Harakatlarni qabul qiluvchi qo‘zg‘atuvchilar",
        "ru": "Harakatlarni qabul qiluvchi qo‘zg‘atuvchilar",
        "isCorrect": false
      },
      {
        "uz": "Og‘riq sezgilari",
        "ru": "Og‘riq sezgilari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 273,
    "origNum": 276,
    "uz": "… bu xotirani yaxshilash, eslab qolishni osonlashtirish va ma’lumotni qayta tiklash uchun ishlatiladigan har xil usullar, strategiyalar va texnikalarning umumiy nomi",
    "ru": "… bu xotirani yaxshilash, eslab qolishni osonlashtirish va ma’lumotni qayta tiklash uchun ishlatiladigan har xil usullar, strategiyalar va texnikalarning umumiy nomi",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Mnemik harakatlar",
        "ru": "Mnemik harakatlar",
        "isCorrect": true
      },
      {
        "uz": "Mexanik harakatlar",
        "ru": "Mexanik harakatlar",
        "isCorrect": false
      },
      {
        "uz": "Perseptiv harakatlar",
        "ru": "Perseptiv harakatlar",
        "isCorrect": false
      },
      {
        "uz": "Emotiv harakatlar",
        "ru": "Emotiv harakatlar",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 274,
    "origNum": 277,
    "uz": "Ixtiyoriy xotira turi qaysi qatorda to‘g‘ri berilgan?",
    "ru": "Ixtiyoriy xotira turi qaysi qatorda to‘g‘ri berilgan?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Oldindan biror maqsad qo‘yib esga olib qolish",
        "ru": "Oldindan biror maqsad qo‘yib esga olib qolish",
        "isCorrect": true
      },
      {
        "uz": "Shunchaki maqsadsiz ongni biror nuqtaga qaratilishi",
        "ru": "Shunchaki maqsadsiz ongni biror nuqtaga qaratilishi",
        "isCorrect": false
      },
      {
        "uz": "Ongni biror bir ob’ekt ustida to‘plash",
        "ru": "Ongni biror bir ob’ekt ustida to‘plash",
        "isCorrect": false
      },
      {
        "uz": "Maqsad qo‘yib esda olib qolish va unutish",
        "ru": "Maqsad qo‘yib esda olib qolish va unutish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 275,
    "origNum": 278,
    "uz": "Tafakkur operatsiyalaridan qaysi biri ob’ektlar yoki hodisalarni muhim xususiyatlarga ko‘ra guruhlarga taqsimlash operatsiyasi deyiladi?",
    "ru": "Tafakkur operatsiyalaridan qaysi biri ob’ektlar yoki hodisalarni muhim xususiyatlarga ko‘ra guruhlarga taqsimlash operatsiyasi deyiladi?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Klassifikatsiyalash",
        "ru": "Klassifikatsiyalash",
        "isCorrect": true
      },
      {
        "uz": "Sintez",
        "ru": "Sintez",
        "isCorrect": false
      },
      {
        "uz": "Analiz",
        "ru": "Analiz",
        "isCorrect": false
      },
      {
        "uz": "Abstraktsiyalash",
        "ru": "Abstraktsiyalash",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 276,
    "origNum": 279,
    "uz": "Uzoq muddatli xotira turini toping.",
    "ru": "Uzoq muddatli xotira turini toping.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Materialni ko‘p martalab takrorlash, qayta esga tushurish orqali uzoq vaqt esga olib qolish",
        "ru": "Materialni ko‘p martalab takrorlash, qayta esga tushurish orqali uzoq vaqt esga olib qolish",
        "isCorrect": true
      },
      {
        "uz": "Materialni ko‘p martalab ko‘rish orqali esda saqlash",
        "ru": "Materialni ko‘p martalab ko‘rish orqali esda saqlash",
        "isCorrect": false
      },
      {
        "uz": "Materialni ko‘p martalab takrorlash orqali qayta esga tushirish",
        "ru": "Materialni ko‘p martalab takrorlash orqali qayta esga tushirish",
        "isCorrect": false
      },
      {
        "uz": "Ko‘rgan voqea-hodisalarni tez esdan chiqarish",
        "ru": "Ko‘rgan voqea-hodisalarni tez esdan chiqarish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 277,
    "origNum": 280,
    "uz": "Operativ xotira berilgan qatorni belgilang.",
    "ru": "Operativ xotira berilgan qatorni belgilang.",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Murakkab xarakatlarni bajarish davomidagina yuzaga keladigan va faqatgina operatsiya jarayonida foydalaniladigan xotira turi",
        "ru": "Murakkab xarakatlarni bajarish davomidagina yuzaga keladigan va faqatgina operatsiya jarayonida foydalaniladigan xotira turi",
        "isCorrect": true
      },
      {
        "uz": "Ma’lumotlarni mazmunan tushunib ularni ixtiyoriy esda saqlash jarayoni",
        "ru": "Ma’lumotlarni mazmunan tushunib ularni ixtiyoriy esda saqlash jarayoni",
        "isCorrect": false
      },
      {
        "uz": "Murakkab xarakatlarni bajarishda eng muxim xususiyatlarni esda saqlash jarayoni",
        "ru": "Murakkab xarakatlarni bajarishda eng muxim xususiyatlarni esda saqlash jarayoni",
        "isCorrect": false
      },
      {
        "uz": "Ma’lumotlarni faqat ma’lum bir muddatda esda saqlash jarayoni",
        "ru": "Ma’lumotlarni faqat ma’lum bir muddatda esda saqlash jarayoni",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 278,
    "origNum": 281,
    "uz": "Test so‘zining ma’nosi?",
    "ru": "Test so‘zining ma’nosi?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Inglizcha so‘z bo‘lib, sinash, tekshirish",
        "ru": "Inglizcha so‘z bo‘lib, sinash, tekshirish",
        "isCorrect": true
      },
      {
        "uz": "Inglizcha so‘z bo‘lib, baholash",
        "ru": "Inglizcha so‘z bo‘lib, baholash",
        "isCorrect": false
      },
      {
        "uz": "Inglizcha so‘z bo‘lib, belgilash",
        "ru": "Inglizcha so‘z bo‘lib, belgilash",
        "isCorrect": false
      },
      {
        "uz": "Fransuzcha so‘z bo‘lib, baholash",
        "ru": "Fransuzcha so‘z bo‘lib, baholash",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 279,
    "origNum": 282,
    "uz": "Psixikaning to‘liq ta’rifini toping.",
    "ru": "Psixikaning to‘liq ta’rifini toping.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Psixika — bu yuksak tashkil topgan materiyaning sistemali xususiyati, subyekt tomonidan obyektiv borliqni faol aks ettirish",
        "ru": "Psixika — bu yuksak tashkil topgan materiyaning sistemali xususiyati, subyekt tomonidan obyektiv borliqni faol aks ettirish",
        "isCorrect": true
      },
      {
        "uz": "Psixika — predmet obrazi muhitini aks ettirish, tirik tana a’zolarining harakat qilishi",
        "ru": "Psixika — predmet obrazi muhitini aks ettirish, tirik tana a’zolarining harakat qilishi",
        "isCorrect": false
      },
      {
        "uz": "Psixika — vaziyat ustuvorligi va qidiruv faolligi tufayli organizmning tarkiblari o‘rtasidagi yashash uchun kurash",
        "ru": "Psixika — vaziyat ustuvorligi va qidiruv faolligi tufayli organizmning tarkiblari o‘rtasidagi yashash uchun kurash",
        "isCorrect": false
      },
      {
        "uz": "Psixika — to‘g‘ri aloqalar teskari aloqa qilish prinsipi bo‘yicha aks ettirish to‘g‘riligini nazorat qilish",
        "ru": "Psixika — to‘g‘ri aloqalar teskari aloqa qilish prinsipi bo‘yicha aks ettirish to‘g‘riligini nazorat qilish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 280,
    "origNum": 283,
    "uz": "Individ so‘zining lug‘aviy ma’nosi nima?",
    "ru": "Individ so‘zining lug‘aviy ma’nosi nima?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Lotincha individ ajralmas, alohida zot degan ma’noni anglatadi",
        "ru": "Lotincha individ ajralmas, alohida zot degan ma’noni anglatadi",
        "isCorrect": true
      },
      {
        "uz": "Inglizcha individ ajralmas, alohida zot degan ma’noni anglatadi",
        "ru": "Inglizcha individ ajralmas, alohida zot degan ma’noni anglatadi",
        "isCorrect": false
      },
      {
        "uz": "Lotincha individ biologik mavjudot degan ma’noni anglatadi",
        "ru": "Lotincha individ biologik mavjudot degan ma’noni anglatadi",
        "isCorrect": false
      },
      {
        "uz": "Lotincha individ tanho, yakka degan ma’noni anglatadi",
        "ru": "Lotincha individ tanho, yakka degan ma’noni anglatadi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 281,
    "origNum": 284,
    "uz": "Til og‘zaki belgilar tizimi sifatida nima uchun ishlatiladi?",
    "ru": "Til og‘zaki belgilar tizimi sifatida nima uchun ishlatiladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Nutq faoliyati uchun",
        "ru": "Nutq faoliyati uchun",
        "isCorrect": true
      },
      {
        "uz": "Motor faoliyatida",
        "ru": "Motor faoliyatida",
        "isCorrect": false
      },
      {
        "uz": "Sensatsiya jarayonida",
        "ru": "Sensatsiya jarayonida",
        "isCorrect": false
      },
      {
        "uz": "Idrokda",
        "ru": "Idrokda",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 282,
    "origNum": 285,
    "uz": "Bolalar nutqining semantikasini rivojlantirishni kim o‘rgangan?",
    "ru": "Bolalar nutqining semantikasini rivojlantirishni kim o‘rgangan?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "L.S.Vygotskiy",
        "ru": "L.S.Vygotskiy",
        "isCorrect": true
      },
      {
        "uz": "A.V.Petrovskiy",
        "ru": "A.V.Petrovskiy",
        "isCorrect": false
      },
      {
        "uz": "J.V.Piaje",
        "ru": "J.V.Piaje",
        "isCorrect": false
      },
      {
        "uz": "A.N.Leontyev",
        "ru": "A.N.Leontyev",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 283,
    "origNum": 286,
    "uz": "Rassom yoki yozuvchining ijodiy faoliyatida tasavvurning muhim sifati bu...",
    "ru": "Rassom yoki yozuvchining ijodiy faoliyatida tasavvurning muhim sifati bu...",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Hissiylik (emotsionallik)",
        "ru": "Hissiylik (emotsionallik)",
        "isCorrect": true
      },
      {
        "uz": "Shaxsiyat",
        "ru": "Shaxsiyat",
        "isCorrect": false
      },
      {
        "uz": "Ijtimoiy",
        "ru": "Ijtimoiy",
        "isCorrect": false
      },
      {
        "uz": "Biologik omil",
        "ru": "Biologik omil",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 284,
    "origNum": 287,
    "uz": "Muayyan davrda xarakter xususiyatlarining ko‘rinadigan o‘zgarishi bu...",
    "ru": "Muayyan davrda xarakter xususiyatlarining ko‘rinadigan o‘zgarishi bu...",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Dinamikasi",
        "ru": "Dinamikasi",
        "isCorrect": true
      },
      {
        "uz": "Oddiyligi",
        "ru": "Oddiyligi",
        "isCorrect": false
      },
      {
        "uz": "Fiziologiyasi",
        "ru": "Fiziologiyasi",
        "isCorrect": false
      },
      {
        "uz": "Shaxsiyligi",
        "ru": "Shaxsiyligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 285,
    "origNum": 288,
    "uz": "Bir xil harakatlarning doimiy takrorlanishi asosida nima shakllanadi?",
    "ru": "Bir xil harakatlarning doimiy takrorlanishi asosida nima shakllanadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Odatlar",
        "ru": "Odatlar",
        "isCorrect": true
      },
      {
        "uz": "Mahorat",
        "ru": "Mahorat",
        "isCorrect": false
      },
      {
        "uz": "Xarakter",
        "ru": "Xarakter",
        "isCorrect": false
      },
      {
        "uz": "Faoliyat",
        "ru": "Faoliyat",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 286,
    "origNum": 289,
    "uz": "Qobiliyatlar asosan qaysi metod orqali o‘rganiladi?",
    "ru": "Qobiliyatlar asosan qaysi metod orqali o‘rganiladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Kuzatish, Test-sinov",
        "ru": "Kuzatish, Test-sinov",
        "isCorrect": true
      },
      {
        "uz": "Suhbat",
        "ru": "Suhbat",
        "isCorrect": false
      },
      {
        "uz": "So‘rovnoma",
        "ru": "So‘rovnoma",
        "isCorrect": false
      },
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 287,
    "origNum": 290,
    "uz": "Ko‘nikmalarni avtomatlashtirish nima deyiladi?",
    "ru": "Ko‘nikmalarni avtomatlashtirish nima deyiladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Malaka",
        "ru": "Malaka",
        "isCorrect": true
      },
      {
        "uz": "Mahorat",
        "ru": "Mahorat",
        "isCorrect": false
      },
      {
        "uz": "Odatlar",
        "ru": "Odatlar",
        "isCorrect": false
      },
      {
        "uz": "Xarakter",
        "ru": "Xarakter",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 288,
    "origNum": 291,
    "uz": "Ob’ektiv voqelikning sub’ektiv aksi nima?",
    "ru": "Ob’ektiv voqelikning sub’ektiv aksi nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Psixika",
        "ru": "Psixika",
        "isCorrect": true
      },
      {
        "uz": "Diqqat",
        "ru": "Diqqat",
        "isCorrect": false
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 289,
    "origNum": 292,
    "uz": "Psixik holatlarni aniqlang.",
    "ru": "Psixik holatlarni aniqlang.",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Kayfiyat, ruhlanish, ehtiros",
        "ru": "Kayfiyat, ruhlanish, ehtiros",
        "isCorrect": true
      },
      {
        "uz": "Temperament, xarakter, qobiliyat",
        "ru": "Temperament, xarakter, qobiliyat",
        "isCorrect": false
      },
      {
        "uz": "Hissiyot, psixik holat, diqqat",
        "ru": "Hissiyot, psixik holat, diqqat",
        "isCorrect": false
      },
      {
        "uz": "O‘z-o‘zini, sirtdan kuzatish",
        "ru": "O‘z-o‘zini, sirtdan kuzatish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 290,
    "origNum": 293,
    "uz": "Kuzatish metodining turlari qaysilar?",
    "ru": "Kuzatish metodining turlari qaysilar?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "O‘z-o‘zini, sirtdan (tashqi)",
        "ru": "O‘z-o‘zini, sirtdan (tashqi)",
        "isCorrect": true
      },
      {
        "uz": "O‘z-o‘zini ichdan",
        "ru": "O‘z-o‘zini ichdan",
        "isCorrect": false
      },
      {
        "uz": "O‘z-o‘zini yaqindan",
        "ru": "O‘z-o‘zini yaqindan",
        "isCorrect": false
      },
      {
        "uz": "Tabiiy va sun‘iy",
        "ru": "Tabiiy va sun‘iy",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 291,
    "origNum": 294,
    "uz": "Individuallik deganda nimani tushuniladi?",
    "ru": "Individuallik deganda nimani tushuniladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Kishining o‘ziga xosligini, uning boshqa odamlardan farqini aks ettiruvchi psixologik fazilatlar birikmasidir.",
        "ru": "Kishining o‘ziga xosligini, uning boshqa odamlardan farqini aks ettiruvchi psixologik fazilatlar birikmasidir.",
        "isCorrect": true
      },
      {
        "uz": "Inson ongining muayyan bir ob’ektga qaratilishini belgilab beruvchi o‘ziga xos xususiyatdir.",
        "ru": "Inson ongining muayyan bir ob’ektga qaratilishini belgilab beruvchi o‘ziga xos xususiyatdir.",
        "isCorrect": false
      },
      {
        "uz": "Yakka tartibda insonning xususiyatlarini belgilab beruvchi jixatlaridir.",
        "ru": "Yakka tartibda insonning xususiyatlarini belgilab beruvchi jixatlaridir.",
        "isCorrect": false
      },
      {
        "uz": "Shaxsning xarakterologik xususiyatlarining namoyon bo‘lishini ta’minlovchi kategoriyadir.",
        "ru": "Shaxsning xarakterologik xususiyatlarining namoyon bo‘lishini ta’minlovchi kategoriyadir.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 292,
    "origNum": 295,
    "uz": "Diqqat to‘grisida berilgan to‘g‘ri ta’rifni belgilang.",
    "ru": "Diqqat to‘grisida berilgan to‘g‘ri ta’rifni belgilang.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ongli faoliyatning bir nuqtaga to’planishi va bir obyektga aktiv qaratilganligi",
        "ru": "Ongli faoliyatning bir nuqtaga to’planishi va bir obyektga aktiv qaratilganligi",
        "isCorrect": true
      },
      {
        "uz": "Sub’ektning bir faoliyatdan ikkinchi faoliyatga bir harakatdan ikkinchi harakatga ataylab o‘tishiga namoyon bo‘ladigan diqqatning xususiyati",
        "ru": "Sub’ektning bir faoliyatdan ikkinchi faoliyatga bir harakatdan ikkinchi harakatga ataylab o‘tishiga namoyon bo‘ladigan diqqatning xususiyati",
        "isCorrect": false
      },
      {
        "uz": "Tajribalarga aloqador bo‘lgan ma’lumotlarining esda saqlanishi",
        "ru": "Tajribalarga aloqador bo‘lgan ma’lumotlarining esda saqlanishi",
        "isCorrect": false
      },
      {
        "uz": "Ma’lumotlarning inson ongida aks etishini ta’minlaydigan psixik jarayon",
        "ru": "Ma’lumotlarning inson ongida aks etishini ta’minlaydigan psixik jarayon",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 293,
    "origNum": 296,
    "uz": "Diqqatning bir ob’ektga to‘planganligi bu -...",
    "ru": "Diqqatning bir ob’ektga to‘planganligi bu -...",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Konsentratsiyalanishi",
        "ru": "Konsentratsiyalanishi",
        "isCorrect": true
      },
      {
        "uz": "Kognitivlanishi",
        "ru": "Kognitivlanishi",
        "isCorrect": false
      },
      {
        "uz": "Konvergensiya",
        "ru": "Konvergensiya",
        "isCorrect": false
      },
      {
        "uz": "Nokonformliligi",
        "ru": "Nokonformliligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 294,
    "origNum": 297,
    "uz": "Ixtiyorsiz diqqatning yuzaga kelishi qanday omillarga bog‘liq?",
    "ru": "Ixtiyorsiz diqqatning yuzaga kelishi qanday omillarga bog‘liq?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Psixofiziologik va psixik (tashqi ta’sirga)",
        "ru": "Psixofiziologik va psixik (tashqi ta’sirga)",
        "isCorrect": true
      },
      {
        "uz": "Fiziologik va biologik",
        "ru": "Fiziologik va biologik",
        "isCorrect": false
      },
      {
        "uz": "Psixik, mexanik",
        "ru": "Psixik, mexanik",
        "isCorrect": false
      },
      {
        "uz": "Psixofiziologik va biologik",
        "ru": "Psixofiziologik va biologik",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 295,
    "origNum": 298,
    "uz": "Adaptatsiya bu.................?",
    "ru": "Adaptatsiya bu.................?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Sezgi organlarining ta’surot kuchiga moslashuvi natijasida muayyan sezgirlikning o‘zgarishi",
        "ru": "Sezgi organlarining ta’surot kuchiga moslashuvi natijasida muayyan sezgirlikning o‘zgarishi",
        "isCorrect": true
      },
      {
        "uz": "Analizatorlarning o‘zaro munosabati natijasida sezgirlikning kuchayishi",
        "ru": "Analizatorlarning o‘zaro munosabati natijasida sezgirlikning kuchayishi",
        "isCorrect": false
      },
      {
        "uz": "Qo‘zg‘atuvchining ta’siri bilan boshqa analizatorlarga xos sezgining paydo bo‘lishi",
        "ru": "Qo‘zg‘atuvchining ta’siri bilan boshqa analizatorlarga xos sezgining paydo bo‘lishi",
        "isCorrect": false
      },
      {
        "uz": "Kuchli qo‘zg‘atuvchi ta’siri ostida sezgilarning zaiflashuvi",
        "ru": "Kuchli qo‘zg‘atuvchi ta’siri ostida sezgilarning zaiflashuvi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 296,
    "origNum": 299,
    "uz": "… psixikaning eng yuksak darajasi bo‘lib u faqat insongagina xosdir?",
    "ru": "… psixikaning eng yuksak darajasi bo‘lib u faqat insongagina xosdir?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Ong",
        "ru": "Ong",
        "isCorrect": true
      },
      {
        "uz": "Ongsizlik",
        "ru": "Ongsizlik",
        "isCorrect": false
      },
      {
        "uz": "Tafakkur",
        "ru": "Tafakkur",
        "isCorrect": false
      },
      {
        "uz": "Psixika",
        "ru": "Psixika",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 297,
    "origNum": 300,
    "uz": "Odamlar kuzatilayotganligini bilmaydigan kuzatuv turi qaysi javobda ko‘rsatilgan?",
    "ru": "Odamlar kuzatilayotganligini bilmaydigan kuzatuv turi qaysi javobda ko‘rsatilgan?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Yashirin",
        "ru": "Yashirin",
        "isCorrect": true
      },
      {
        "uz": "Uchinchi tomon bilan",
        "ru": "Uchinchi tomon bilan",
        "isCorrect": false
      },
      {
        "uz": "Kiritilgan",
        "ru": "Kiritilgan",
        "isCorrect": false
      },
      {
        "uz": "Ochiq",
        "ru": "Ochiq",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 298,
    "origNum": 301,
    "uz": "Agar diqqatimiz ayni bir vaqtda bir necha obyektga qaratilisa…………dir.",
    "ru": "Agar diqqatimiz ayni bir vaqtda bir necha obyektga qaratilisa…………dir.",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Diqqatning taqsimlanganligi",
        "ru": "Diqqatning taqsimlanganligi",
        "isCorrect": true
      },
      {
        "uz": "Diqqatning konsentrasiyasi",
        "ru": "Diqqatning konsentrasiyasi",
        "isCorrect": false
      },
      {
        "uz": "Diqqatning ko‘lami",
        "ru": "Diqqatning ko‘lami",
        "isCorrect": false
      },
      {
        "uz": "Diqqatning kuchi va barqarorligi",
        "ru": "Diqqatning kuchi va barqarorligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 299,
    "origNum": 302,
    "uz": "Sezgiga to‘gri ta’rif berilgan qatorni toping?",
    "ru": "Sezgiga to‘gri ta’rif berilgan qatorni toping?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Eng oddiy psixik jarayon bo‘lib, narsa va hodisalarning ayrim belgi va xususiyatlarini ongimizda aks etishidir",
        "ru": "Eng oddiy psixik jarayon bo‘lib, narsa va hodisalarning ayrim belgi va xususiyatlarini ongimizda aks etishidir",
        "isCorrect": true
      },
      {
        "uz": "hodisalarning xususiyatlarini ongimizda aks etishidir",
        "ru": "hodisalarning xususiyatlarini ongimizda aks etishidir",
        "isCorrect": false
      },
      {
        "uz": "narsa va hodisalarning yahlit xususiyatlarini ongimizda aks etishidir",
        "ru": "narsa va hodisalarning yahlit xususiyatlarini ongimizda aks etishidir",
        "isCorrect": false
      },
      {
        "uz": "Shaxs hulq-atvori, xususiyati",
        "ru": "Shaxs hulq-atvori, xususiyati",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 300,
    "origNum": 302,
    "uz": "Sezgi organlarining ularga ta’sir etuvchi stimullarga moslashishi nima deb ataladi?",
    "ru": "Sezgi organlarining ularga ta’sir etuvchi stimullarga moslashishi nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Adaptatsiya",
        "ru": "Adaptatsiya",
        "isCorrect": true
      },
      {
        "uz": "Interotseptiv",
        "ru": "Interotseptiv",
        "isCorrect": false
      },
      {
        "uz": "Konstantligi",
        "ru": "Konstantligi",
        "isCorrect": false
      },
      {
        "uz": "Sensibilizatsiya",
        "ru": "Sensibilizatsiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 301,
    "origNum": 303,
    "uz": "Patopsixologiya nimani o‘rganadi?",
    "ru": "Patopsixologiya nimani o‘rganadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Miya faoliyati buzilishlari natijasida kelib chiqadigan turli shakldagi ruhiy rivojlanishdan chetlanishni o‘rganadi",
        "ru": "Miya faoliyati buzilishlari natijasida kelib chiqadigan turli shakldagi ruhiy rivojlanishdan chetlanishni o‘rganadi",
        "isCorrect": true
      },
      {
        "uz": "Eshitish faoliyatida jiddiy nuqsonlari bo‘lgan bolalarning rivojlanishini o‘rganadi",
        "ru": "Eshitish faoliyatida jiddiy nuqsonlari bo‘lgan bolalarning rivojlanishini o‘rganadi",
        "isCorrect": false
      },
      {
        "uz": "Bemorni davolash uchun ruhiy ta’sir vositalarini o‘rganadi",
        "ru": "Bemorni davolash uchun ruhiy ta’sir vositalarini o‘rganadi",
        "isCorrect": false
      },
      {
        "uz": "Psixik hodisalar bilan miyadagi fiziologik tuzilishlar o‘rtasidagi nisbatni o‘rganadi",
        "ru": "Psixik hodisalar bilan miyadagi fiziologik tuzilishlar o‘rtasidagi nisbatni o‘rganadi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 302,
    "origNum": 304,
    "uz": "Psixologiya fani qaysi fan tarkibidan ajralib chiqqan?",
    "ru": "Psixologiya fani qaysi fan tarkibidan ajralib chiqqan?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Falsafa",
        "ru": "Falsafa",
        "isCorrect": true
      },
      {
        "uz": "Pedagogika",
        "ru": "Pedagogika",
        "isCorrect": false
      },
      {
        "uz": "Sotsiologiya",
        "ru": "Sotsiologiya",
        "isCorrect": false
      },
      {
        "uz": "Tarix",
        "ru": "Tarix",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 303,
    "origNum": 305,
    "uz": "Shaxsning anglangan motivlari qaysi qatorda to’g’ri keltirilgan?",
    "ru": "Shaxsning anglangan motivlari qaysi qatorda to’g’ri keltirilgan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "E’tiqod, qiziqish, ideallar",
        "ru": "E’tiqod, qiziqish, ideallar",
        "isCorrect": true
      },
      {
        "uz": "Ehtiyojlar",
        "ru": "Ehtiyojlar",
        "isCorrect": false
      },
      {
        "uz": "Mayl, konformizm, ustanovkalar",
        "ru": "Mayl, konformizm, ustanovkalar",
        "isCorrect": false
      },
      {
        "uz": "Bilim olish motivlari",
        "ru": "Bilim olish motivlari",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 304,
    "origNum": 306,
    "uz": "Mustaqil va original tarzda yangi obrazlarni hosil qilish bu....?",
    "ru": "Mustaqil va original tarzda yangi obrazlarni hosil qilish bu....?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Orzu",
        "ru": "Orzu",
        "isCorrect": true
      },
      {
        "uz": "Ixtiyorsiz xayol",
        "ru": "Ixtiyorsiz xayol",
        "isCorrect": false
      },
      {
        "uz": "Esga tushiradigan xayol",
        "ru": "Esga tushiradigan xayol",
        "isCorrect": false
      },
      {
        "uz": "Ixtiyoriy xayol",
        "ru": "Ixtiyoriy xayol",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 305,
    "origNum": 307,
    "uz": "Nihoyatda kuchli qisqa muddatli va tez orada o‘tib ketadigan emotsional holat bu.....?",
    "ru": "Nihoyatda kuchli qisqa muddatli va tez orada o‘tib ketadigan emotsional holat bu.....?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Affekt",
        "ru": "Affekt",
        "isCorrect": true
      },
      {
        "uz": "Stress",
        "ru": "Stress",
        "isCorrect": false
      },
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": false
      },
      {
        "uz": "Salbiy emotsiya",
        "ru": "Salbiy emotsiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 306,
    "origNum": 308,
    "uz": "Psixik hayotning ontogenetik tomonlarini o‘rganadigan psixologiya sohasi bu.....?",
    "ru": "Psixik hayotning ontogenetik tomonlarini o‘rganadigan psixologiya sohasi bu.....?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Psixofiziologiya",
        "ru": "Psixofiziologiya",
        "isCorrect": true
      },
      {
        "uz": "Qiyosiy psixologiya",
        "ru": "Qiyosiy psixologiya",
        "isCorrect": false
      },
      {
        "uz": "Gerantopsixologiya",
        "ru": "Gerantopsixologiya",
        "isCorrect": false
      },
      {
        "uz": "Zoopsixologiya",
        "ru": "Zoopsixologiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 307,
    "origNum": 309,
    "uz": "Temperament nazariyasini ilk bor fanga kiritgan olim?",
    "ru": "Temperament nazariyasini ilk bor fanga kiritgan olim?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Gippokrat",
        "ru": "Gippokrat",
        "isCorrect": true
      },
      {
        "uz": "Galen",
        "ru": "Galen",
        "isCorrect": false
      },
      {
        "uz": "I.Pavlov",
        "ru": "I.Pavlov",
        "isCorrect": false
      },
      {
        "uz": "G.Ayzenk",
        "ru": "G.Ayzenk",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 308,
    "origNum": 310,
    "uz": "Inson bu jarayonda shaxsga aylanadi...",
    "ru": "Inson bu jarayonda shaxsga aylanadi...",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Sotsializatsiya",
        "ru": "Sotsializatsiya",
        "isCorrect": true
      },
      {
        "uz": "Tarbiya",
        "ru": "Tarbiya",
        "isCorrect": false
      },
      {
        "uz": "Trening",
        "ru": "Trening",
        "isCorrect": false
      },
      {
        "uz": "Ta’lim",
        "ru": "Ta’lim",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 309,
    "origNum": 311,
    "uz": "Xotira jarayonlari qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "ru": "Xotira jarayonlari qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "Esda olib qolish, esda saqlash, esga tushirish, unutish",
        "ru": "Esda olib qolish, esda saqlash, esga tushirish, unutish",
        "isCorrect": true
      },
      {
        "uz": "Esda olib qolish, esda saqlash, qaytaruv, assotsiatsiyalar",
        "ru": "Esda olib qolish, esda saqlash, qaytaruv, assotsiatsiyalar",
        "isCorrect": false
      },
      {
        "uz": "Esda olib qolish, unutish, harakat",
        "ru": "Esda olib qolish, unutish, harakat",
        "isCorrect": false
      },
      {
        "uz": "Esda saqlash, emotsional, harakat, unutish",
        "ru": "Esda saqlash, emotsional, harakat, unutish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 310,
    "origNum": 312,
    "uz": "Kishining biror faolyatga yaroqliligi va shu faoliyatni muvoffaqiyatli amalga oshirish bilan bog‘liq bo‘lgan induvdival xususuyati nima deb ataladi?",
    "ru": "Kishining biror faolyatga yaroqliligi va shu faoliyatni muvoffaqiyatli amalga oshirish bilan bog‘liq bo‘lgan induvdival xususuyati nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Qobiliyat",
        "ru": "Qobiliyat",
        "isCorrect": true
      },
      {
        "uz": "Layoqat",
        "ru": "Layoqat",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Xayol",
        "ru": "Xayol",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 311,
    "origNum": 313,
    "uz": "Qobiliyat taraqqiyotining dastlabki tabiiy sharti sifatida namoyon bo‘ladigan miya tuzilishining sezgi a’zolariga va funksional xususiyatlariga nima deb ataladi?",
    "ru": "Qobiliyat taraqqiyotining dastlabki tabiiy sharti sifatida namoyon bo‘ladigan miya tuzilishining sezgi a’zolariga va funksional xususiyatlariga nima deb ataladi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Layoqat",
        "ru": "Layoqat",
        "isCorrect": true
      },
      {
        "uz": "Talant",
        "ru": "Talant",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      },
      {
        "uz": "Xayol",
        "ru": "Xayol",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 312,
    "origNum": 314,
    "uz": "Shaxsda psixik jarayonlar, holatlar va xususiyatlarning rivojlanishi nima deb ataladi?",
    "ru": "Shaxsda psixik jarayonlar, holatlar va xususiyatlarning rivojlanishi nima deb ataladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Psixik rivojlanish",
        "ru": "Psixik rivojlanish",
        "isCorrect": true
      },
      {
        "uz": "O‘sish",
        "ru": "O‘sish",
        "isCorrect": false
      },
      {
        "uz": "Tarbiyalash",
        "ru": "Tarbiyalash",
        "isCorrect": false
      },
      {
        "uz": "Yangilanish",
        "ru": "Yangilanish",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 313,
    "origNum": 315,
    "uz": "Muayyan jamiyatda yashovchi, normal til orqali muloqotga kirishuvchi, biror bir faoliyat turi bilan shug‘ullanuvchi, ongli mavjudod nima deb ataladi?",
    "ru": "Muayyan jamiyatda yashovchi, normal til orqali muloqotga kirishuvchi, biror bir faoliyat turi bilan shug‘ullanuvchi, ongli mavjudod nima deb ataladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Shaxs",
        "ru": "Shaxs",
        "isCorrect": true
      },
      {
        "uz": "Individ",
        "ru": "Individ",
        "isCorrect": false
      },
      {
        "uz": "Inson",
        "ru": "Inson",
        "isCorrect": false
      },
      {
        "uz": "Odam",
        "ru": "Odam",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 314,
    "origNum": 316,
    "uz": "Shaxs shakllanishini o’rganuvchi yondashuvlar qaysi qatorda to’g’ri ko’rsatilgan?",
    "ru": "Shaxs shakllanishini o’rganuvchi yondashuvlar qaysi qatorda to’g’ri ko’rsatilgan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Biogenetik, sotsiogenetik, psixogenetik.",
        "ru": "Biogenetik, sotsiogenetik, psixogenetik.",
        "isCorrect": true
      },
      {
        "uz": "Biologik, ijtimoiy, psixologik yondoshuvlar.",
        "ru": "Biologik, ijtimoiy, psixologik yondoshuvlar.",
        "isCorrect": false
      },
      {
        "uz": "Biologik, ijtimoiy, yaxlit yondoshuvlar.",
        "ru": "Biologik, ijtimoiy, yaxlit yondoshuvlar.",
        "isCorrect": false
      },
      {
        "uz": "Biologik, psixologik, yaxlit yondoshuvlar.",
        "ru": "Biologik, psixologik, yaxlit yondoshuvlar.",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 315,
    "origNum": 317,
    "uz": "Shaxsning individual tipologik xususiyati nima?",
    "ru": "Shaxsning individual tipologik xususiyati nima?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Temperament",
        "ru": "Temperament",
        "isCorrect": true
      },
      {
        "uz": "Xotira",
        "ru": "Xotira",
        "isCorrect": false
      },
      {
        "uz": "Sezgi",
        "ru": "Sezgi",
        "isCorrect": false
      },
      {
        "uz": "Idrok",
        "ru": "Idrok",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 316,
    "origNum": 318,
    "uz": "Kishilarning psixologik xususiyatlarini standart laboratoriya sharoitida, turli tadqiqot uskunalaridan foydalanib o‘rganish metodi qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "ru": "Kishilarning psixologik xususiyatlarini standart laboratoriya sharoitida, turli tadqiqot uskunalaridan foydalanib o‘rganish metodi qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Eksperiment",
        "ru": "Eksperiment",
        "isCorrect": true
      },
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": false
      },
      {
        "uz": "Test",
        "ru": "Test",
        "isCorrect": false
      },
      {
        "uz": "Ob’ektiv",
        "ru": "Ob’ektiv",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 317,
    "origNum": 319,
    "uz": "Tadqiqotchi tajriba borishini boshqarish, o‘zgartirishlar kiritish orqali standartlashgan natijalar olish imkoniyatiga ega bo‘lgan metod qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "ru": "Tadqiqotchi tajriba borishini boshqarish, o‘zgartirishlar kiritish orqali standartlashgan natijalar olish imkoniyatiga ega bo‘lgan metod qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Test",
        "ru": "Test",
        "isCorrect": true
      },
      {
        "uz": "Kuzatish",
        "ru": "Kuzatish",
        "isCorrect": false
      },
      {
        "uz": "Anketa",
        "ru": "Anketa",
        "isCorrect": false
      },
      {
        "uz": "Introspektsiya",
        "ru": "Introspektsiya",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 318,
    "origNum": 320,
    "uz": "I.P.Pavlov insonlarni qanday tiplarga ajratadi?",
    "ru": "I.P.Pavlov insonlarni qanday tiplarga ajratadi?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Fikrlovchi, badiiy, aralash",
        "ru": "Fikrlovchi, badiiy, aralash",
        "isCorrect": true
      },
      {
        "uz": "Mavhum, mantiqiy",
        "ru": "Mavhum, mantiqiy",
        "isCorrect": false
      },
      {
        "uz": "Jonli tasavvur, yorqin idrokli",
        "ru": "Jonli tasavvur, yorqin idrokli",
        "isCorrect": false
      },
      {
        "uz": "Badiiy, fikrlovchi",
        "ru": "Badiiy, fikrlovchi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 319,
    "origNum": 321,
    "uz": "I.P. Pavlov temperament tipologiyasining fiziologik asosi sifatida nimalarni ko’rsatadi?",
    "ru": "I.P. Pavlov temperament tipologiyasining fiziologik asosi sifatida nimalarni ko’rsatadi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Oliy nerv faoliyati tiplari va sifatlari",
        "ru": "Oliy nerv faoliyati tiplari va sifatlari",
        "isCorrect": true
      },
      {
        "uz": "Shartsiz reflekslar",
        "ru": "Shartsiz reflekslar",
        "isCorrect": false
      },
      {
        "uz": "Shartli reflekslar",
        "ru": "Shartli reflekslar",
        "isCorrect": false
      },
      {
        "uz": "Birinchi va ikkinchi signallar tizimi",
        "ru": "Birinchi va ikkinchi signallar tizimi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 320,
    "origNum": 322,
    "uz": "I.P.Pavlov ikkinchi signallar sistemasini qanday nom bilan ataydi?",
    "ru": "I.P.Pavlov ikkinchi signallar sistemasini qanday nom bilan ataydi?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Signallarning signali",
        "ru": "Signallarning signali",
        "isCorrect": true
      },
      {
        "uz": "Birinchi signallar tizimi",
        "ru": "Birinchi signallar tizimi",
        "isCorrect": false
      },
      {
        "uz": "Ikkinchi signallar tizimi",
        "ru": "Ikkinchi signallar tizimi",
        "isCorrect": false
      },
      {
        "uz": "Sensor",
        "ru": "Sensor",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 321,
    "origNum": 323,
    "uz": "Shaxsning psixik faoliyatida birinchi signallar tizimi ustunlik qilsa bu inson qanday tipga taalluqli bo‘ladi?",
    "ru": "Shaxsning psixik faoliyatida birinchi signallar tizimi ustunlik qilsa bu inson qanday tipga taalluqli bo‘ladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Badiiy tipga",
        "ru": "Badiiy tipga",
        "isCorrect": true
      },
      {
        "uz": "Fikrlovchi tipga",
        "ru": "Fikrlovchi tipga",
        "isCorrect": false
      },
      {
        "uz": "O‘rta tipga",
        "ru": "O‘rta tipga",
        "isCorrect": false
      },
      {
        "uz": "Obrazli",
        "ru": "Obrazli",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 322,
    "origNum": 324,
    "uz": "Shaxsning psixik faoliyatida ikkinchi signallar tizimi ustunlik qilsa bu inson qanday tipga taalluqli bo‘ladi?",
    "ru": "Shaxsning psixik faoliyatida ikkinchi signallar tizimi ustunlik qilsa bu inson qanday tipga taalluqli bo‘ladi?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "Fikrlovchi tipga",
        "ru": "Fikrlovchi tipga",
        "isCorrect": true
      },
      {
        "uz": "Badiiy tipga",
        "ru": "Badiiy tipga",
        "isCorrect": false
      },
      {
        "uz": "O‘rta tipga",
        "ru": "O‘rta tipga",
        "isCorrect": false
      },
      {
        "uz": "Obrazli",
        "ru": "Obrazli",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 323,
    "origNum": 325,
    "uz": "Agarda har ikkala signallar tizimi aralashib ketgan bo‘lsa, bu inson qanday tipga taalluqli?",
    "ru": "Agarda har ikkala signallar tizimi aralashib ketgan bo‘lsa, bu inson qanday tipga taalluqli?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "O‘rta tipga",
        "ru": "O‘rta tipga",
        "isCorrect": true
      },
      {
        "uz": "Fikrlovchi tipga",
        "ru": "Fikrlovchi tipga",
        "isCorrect": false
      },
      {
        "uz": "Badiiy tipga",
        "ru": "Badiiy tipga",
        "isCorrect": false
      },
      {
        "uz": "Obrazli",
        "ru": "Obrazli",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 324,
    "origNum": 326,
    "uz": "Bu tip uchun taa’ssurotlar jonli tasavvur yorqin idrok his-tuyg‘ular emotsiyalar natijasida vujudga keladigan obrazlarning yorqinligi xosdir.",
    "ru": "Bu tip uchun taa’ssurotlar jonli tasavvur yorqin idrok his-tuyg‘ular emotsiyalar natijasida vujudga keladigan obrazlarning yorqinligi xosdir.",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Badiiy tipga",
        "ru": "Badiiy tipga",
        "isCorrect": true
      },
      {
        "uz": "Fikrlovchi tipga",
        "ru": "Fikrlovchi tipga",
        "isCorrect": false
      },
      {
        "uz": "O‘rta tipga",
        "ru": "O‘rta tipga",
        "isCorrect": false
      },
      {
        "uz": "Obrazli tipga",
        "ru": "Obrazli tipga",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 325,
    "origNum": 327,
    "uz": "Bu tip uchun mavhumlarning mantiqiy tizimlarning nazariy mulohazalarining metodologik muammolarning ustunligi xosdir.",
    "ru": "Bu tip uchun mavhumlarning mantiqiy tizimlarning nazariy mulohazalarining metodologik muammolarning ustunligi xosdir.",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Fikrlovchi tipga",
        "ru": "Fikrlovchi tipga",
        "isCorrect": true
      },
      {
        "uz": "Badiiy tipga",
        "ru": "Badiiy tipga",
        "isCorrect": false
      },
      {
        "uz": "O‘rta tipga",
        "ru": "O‘rta tipga",
        "isCorrect": false
      },
      {
        "uz": "Obrazli tipga",
        "ru": "Obrazli tipga",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 326,
    "origNum": 328,
    "uz": "Qaysi olim tomonidan matematik qobiliyatlar o‘rganilgan?",
    "ru": "Qaysi olim tomonidan matematik qobiliyatlar o‘rganilgan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "F.Galton",
        "ru": "F.Galton",
        "isCorrect": true
      },
      {
        "uz": "V.A.Kruteskiy",
        "ru": "V.A.Kruteskiy",
        "isCorrect": false
      },
      {
        "uz": "A.V.Kovalyov",
        "ru": "A.V.Kovalyov",
        "isCorrect": false
      },
      {
        "uz": "V.P.Yagunkova",
        "ru": "V.P.Yagunkova",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 327,
    "origNum": 329,
    "uz": "O‘zbek psixologlaridan qaysi olim texnik qobiliyatlar muammosi bilan shug‘ullangan?",
    "ru": "O‘zbek psixologlaridan qaysi olim texnik qobiliyatlar muammosi bilan shug‘ullangan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "B.Qodirov",
        "ru": "B.Qodirov",
        "isCorrect": true
      },
      {
        "uz": "B.V.Karimova",
        "ru": "B.V.Karimova",
        "isCorrect": false
      },
      {
        "uz": "M.Davletshin",
        "ru": "M.Davletshin",
        "isCorrect": false
      },
      {
        "uz": "G‘.Shoumarov",
        "ru": "G‘.Shoumarov",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 328,
    "origNum": 330,
    "uz": "“Qobiliyatlar tug‘ma ravishda beriladigan bo‘ladi va odam foydalanadigan barcha bilimlar uning absolyut bilimlar ideal olamida bo‘lishligi haqidagi tasavvurlardan iboratdir” degan edi. Mazkur fikr muallifi qaysi qatorda ko‘rsatilgan?",
    "ru": "“Qobiliyatlar tug‘ma ravishda beriladigan bo‘ladi va odam foydalanadigan barcha bilimlar uning absolyut bilimlar ideal olamida bo‘lishligi haqidagi tasavvurlardan iboratdir” degan edi. Mazkur fikr muallifi qaysi qatorda ko‘rsatilgan?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Platon",
        "ru": "Platon",
        "isCorrect": true
      },
      {
        "uz": "Gall",
        "ru": "Gall",
        "isCorrect": false
      },
      {
        "uz": "Dekart",
        "ru": "Dekart",
        "isCorrect": false
      },
      {
        "uz": "I.Pavlov",
        "ru": "I.Pavlov",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 329,
    "origNum": 331,
    "uz": "Ruh haqidagi ilk asar muallifi kim?",
    "ru": "Ruh haqidagi ilk asar muallifi kim?",
    "cat": "Umumiy psixologiya",
    "options": [
      {
        "uz": "Aristotel",
        "ru": "Aristotel",
        "isCorrect": true
      },
      {
        "uz": "Gall",
        "ru": "Gall",
        "isCorrect": false
      },
      {
        "uz": "Dekart",
        "ru": "Dekart",
        "isCorrect": false
      },
      {
        "uz": "Platon",
        "ru": "Platon",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 330,
    "origNum": 332,
    "uz": "\"Talantning irsiyatga bog‘liqligi uning qonunlari va oqibatlari\" nomli kitobining muallifi qaysi qatorda ko‘rsatilgan?",
    "ru": "\"Talantning irsiyatga bog‘liqligi uning qonunlari va oqibatlari\" nomli kitobining muallifi qaysi qatorda ko‘rsatilgan?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "Gall",
        "ru": "Gall",
        "isCorrect": true
      },
      {
        "uz": "Platon",
        "ru": "Platon",
        "isCorrect": false
      },
      {
        "uz": "Dekart",
        "ru": "Dekart",
        "isCorrect": false
      },
      {
        "uz": "I.Pavlov",
        "ru": "I.Pavlov",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 331,
    "origNum": 333,
    "uz": "Qaysi qatorda talantning asosiy belgilari ko‘rsatilgan?",
    "ru": "Qaysi qatorda talantning asosiy belgilari ko‘rsatilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Faoliyatni mustaqil bajarish orginallik unsurining mavjudligi",
        "ru": "Faoliyatni mustaqil bajarish orginallik unsurining mavjudligi",
        "isCorrect": true
      },
      {
        "uz": "Muvaffaqiyatni ta’minlash",
        "ru": "Muvaffaqiyatni ta’minlash",
        "isCorrect": false
      },
      {
        "uz": "Qobiliyat va iste'dodlar yig‘indisidan iborat ekanligi",
        "ru": "Qobiliyat va iste'dodlar yig‘indisidan iborat ekanligi",
        "isCorrect": false
      },
      {
        "uz": "Individual psixologik xislatligi va ijtimoiy turmushni o‘zgartiruvchi yaratuvchi imkoniyatliligi",
        "ru": "Individual psixologik xislatligi va ijtimoiy turmushni o‘zgartiruvchi yaratuvchi imkoniyatliligi",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 332,
    "origNum": 334,
    "uz": "Yuksak iste'dod bosqichlari qaysi qatorda ko‘rsatilgan?",
    "ru": "Yuksak iste'dod bosqichlari qaysi qatorda ko‘rsatilgan?",
    "cat": "Tafakkur va xayol",
    "options": [
      {
        "uz": "Unda tafakkur xususiyatlari va fikr yuritishning tezligi aqlning tartibliligi tahlil va umumlashtirishning yuqori imkoniyatlari aqlning mahsuldorligi xosdir",
        "ru": "Unda tafakkur xususiyatlari va fikr yuritishning tezligi aqlning tartibliligi tahlil va umumlashtirishning yuqori imkoniyatlari aqlning mahsuldorligi xosdir",
        "isCorrect": true
      },
      {
        "uz": "Uning mehnatga tayyorlikdir",
        "ru": "Uning mehnatga tayyorlikdir",
        "isCorrect": false
      },
      {
        "uz": "Bunday shaxsning birinchi xususiyati ziyraklik, shaylik, jiddiylik, faoliyatni bajarishga tayyor turishlikdir.",
        "ru": "Bunday shaxsning birinchi xususiyati ziyraklik, shaylik, jiddiylik, faoliyatni bajarishga tayyor turishlikdir.",
        "isCorrect": false
      },
      {
        "uz": "Barcha javoblar to‘g‘ri",
        "ru": "Barcha javoblar to‘g‘ri",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 333,
    "origNum": 335,
    "uz": "Frenalogik ta’limot qaysi olim tomonidan ishlab chiqilgan?",
    "ru": "Frenalogik ta’limot qaysi olim tomonidan ishlab chiqilgan?",
    "cat": "Metodlar va tarix",
    "options": [
      {
        "uz": "F.Gall",
        "ru": "F.Gall",
        "isCorrect": true
      },
      {
        "uz": "I.Pavlov",
        "ru": "I.Pavlov",
        "isCorrect": false
      },
      {
        "uz": "Dekart",
        "ru": "Dekart",
        "isCorrect": false
      },
      {
        "uz": "Ch.E.Spermin",
        "ru": "Ch.E.Spermin",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 334,
    "origNum": 336,
    "uz": "S. L. Rubinshteyn asosiy psixologik usullar sifatida ajratilgan:",
    "ru": "S. L. Rubinshteyn asosiy psixologik usullar sifatida ajratilgan:",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "kuzatish va eksperiment",
        "ru": "kuzatish va eksperiment",
        "isCorrect": true
      },
      {
        "uz": "faoliyat mahsulotlarini o‘rganish usullari va usullari, suhbat va anketa",
        "ru": "faoliyat mahsulotlarini o‘rganish usullari va usullari, suhbat va anketa",
        "isCorrect": false
      },
      {
        "uz": "faoliyat mahsulotlarini o‘rganish usullari va usullari",
        "ru": "faoliyat mahsulotlarini o‘rganish usullari va usullari",
        "isCorrect": false
      },
      {
        "uz": "suhbat va anketa",
        "ru": "suhbat va anketa",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 335,
    "origNum": 337,
    "uz": "Ushbu olimlardan qaysi biri shaxs qobiliyatlari tuzilishining sifat xususiyatlariga qanday ta’sir qilishini aniqlagan?",
    "ru": "Ushbu olimlardan qaysi biri shaxs qobiliyatlari tuzilishining sifat xususiyatlariga qanday ta’sir qilishini aniqlagan?",
    "cat": "Shaxs va xarakter",
    "options": [
      {
        "uz": "B. M. Teplov",
        "ru": "B. M. Teplov",
        "isCorrect": true
      },
      {
        "uz": "V. D. Nebilitsin",
        "ru": "V. D. Nebilitsin",
        "isCorrect": false
      },
      {
        "uz": "I. M. Sechenov",
        "ru": "I. M. Sechenov",
        "isCorrect": false
      },
      {
        "uz": "I. P. Pavlov",
        "ru": "I. P. Pavlov",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 336,
    "origNum": 338,
    "uz": "Diqqatning asosiy faoliyatdan ishning bajarilishiga salbiy ta’sir ko‘rsatadigan begona narsalarga beixtiyor og‘ishi...",
    "ru": "Diqqatning asosiy faoliyatdan ishning bajarilishiga salbiy ta’sir ko‘rsatadigan begona narsalarga beixtiyor og‘ishi...",
    "cat": "Diqqat va xotira",
    "options": [
      {
        "uz": "chalg‘itish",
        "ru": "chalg‘itish",
        "isCorrect": true
      },
      {
        "uz": "Tarqatish",
        "ru": "Tarqatish",
        "isCorrect": false
      },
      {
        "uz": "Konsentratsiya",
        "ru": "Konsentratsiya",
        "isCorrect": false
      },
      {
        "uz": "Hajm",
        "ru": "Hajm",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 337,
    "origNum": 339,
    "uz": "Psixologiyada motivasion soha doirasida tadqiqot ishini olib borgan olim qaysi qatorda ko‘rsatilgan?",
    "ru": "Psixologiyada motivasion soha doirasida tadqiqot ishini olib borgan olim qaysi qatorda ko‘rsatilgan?",
    "cat": "Muloqot va faoliyat",
    "options": [
      {
        "uz": "Dj.Atkinson",
        "ru": "Dj.Atkinson",
        "isCorrect": true
      },
      {
        "uz": "I.P.Pavlov",
        "ru": "I.P.Pavlov",
        "isCorrect": false
      },
      {
        "uz": "E.Torndayk",
        "ru": "E.Torndayk",
        "isCorrect": false
      },
      {
        "uz": "Dj.Uotson",
        "ru": "Dj.Uotson",
        "isCorrect": false
      }
    ]
  },
  {
    "id": 338,
    "origNum": 340,
    "uz": "Eksterioretseptiv sezgilar qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "ru": "Eksterioretseptiv sezgilar qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "cat": "Sezgi va idrok",
    "options": [
      {
        "uz": "Ko‘rish, eshitish, hid bilish, ta’m bilish, teri sezgilari",
        "ru": "Ko‘rish, eshitish, hid bilish, ta’m bilish, teri sezgilari",
        "isCorrect": true
      },
      {
        "uz": "Hid bilish, ko‘rish, organik sezgilar",
        "ru": "Hid bilish, ko‘rish, organik sezgilar",
        "isCorrect": false
      },
      {
        "uz": "Teri, muskul-harakat sezgilari",
        "ru": "Teri, muskul-harakat sezgilari",
        "isCorrect": false
      },
      {
        "uz": "Organik, hid bilish, ta’m bilish, statik sezgilari",
        "ru": "Organik, hid bilish, ta’m bilish, statik sezgilari",
        "isCorrect": false
      }
    ]
  }
];
