// Alle Texte von Flinki Wiesel. Neue Sprache: siehe MITMACHEN.md
// dir: Schreibrichtung · digits: Zahlensystem · voice: Vorlesestimme · checked: von Muttersprachlern geprüft
// words: Bild -> [Wort, Anfangsbuchstabe]. Nur Wörter, bei denen man den ersten Buchstaben klar hört.
// avoid: Buchstaben, die gleich oder ähnlich klingen und nie zusammen zur Wahl stehen
const SPRACHEN = {
  de: {
    name: 'Deutsch', dir: 'ltr', digits: 'de-DE', voice: 'de-DE', checked: true,
    hello: 'Hallo, ich bin Flinki! Was wollen wir spielen?',
    count: 'Zählen', plus: 'Plus', minus: 'Minus', compare: 'Vergleichen', row: 'Zahlenreihe', times: 'Einmaleins', letter: 'Buchstaben', repeat: 'Nochmal üben', own: 'Meine Aufgaben',
    upTo: 'Zahlen bis',
    qCount: 'Wie viele siehst du?', qPlus: 'Wie viele sind es zusammen?', qMinus: 'Wie viele bleiben übrig?', qCompare: 'Wo sind mehr?', qRow: 'Welche Zahl fehlt?', qTimes: 'Wie viele sind es in allen Reihen?', qLetter: 'Mit welchem Buchstaben fängt das an?', qOwn: 'Was kommt heraus?',
    hCount: 'Fast! Tipp jedes einzeln an und zähl mit.', hPlus: 'Fast! Zähl erst die eine Gruppe und dann einfach weiter.', hMinus: 'Fast! Zähl nur die, die nicht durchgestrichen sind.', hCompare: 'Schau nochmal genau hin und zähl beide Seiten.', hRow: 'Fast! Zähl die Reihe von vorne laut mit.', hTimes: 'Fast! Zähl eine Reihe nach der anderen.', hLetter: 'Fast! Sag das Wort ganz langsam. Was hörst du zuerst?', hOwn: 'Fast! Rechne in kleinen Schritten.',
    yes: ['Super!', 'Richtig!', 'Klasse gemacht!', 'Genau!'],
    done: 'Geschafft! Das hast du toll gemacht.', again: 'Weiter spielen', home: 'Zur Auswahl', bye: 'Das war richtig gut! Jetzt machen wir eine Pause. Bis bald!',
    listen: 'Nochmal vorlesen', sound: 'Ton an oder aus', lang: 'Sprache', thing: 'Antippen und mitzählen', left: 'Linke Seite', right: 'Rechte Seite',
    parents: 'Für Eltern', close: 'Schließen', gate: 'Nur für Erwachsene: Wie viel ist', ok: 'Weiter',
    ownTitle: 'Aufgaben vom Schulblatt', ownHelp: 'Tipp die Aufgaben ab, getrennt mit Komma. Es gehen +, −, × und :', addRow: 'Einmaleins einfügen', save: 'Speichern', saved: n => `${n} Aufgaben sind bereit.`, bad: 'Das habe ich nicht verstanden:',
    time: 'Spielzeit bis zur Pause', min: 'Min.', stats: 'So läuft es', statsHelp: 'Beim ersten Versuch richtig', none: 'Noch nichts gespielt.', open: 'Aufgaben zum Wiederholen', reset: 'Fortschritt löschen', resetSure: 'Wirklich löschen?', privacy: 'Alles bleibt auf diesem Gerät. Es wird nichts verschickt.',
    note: 'kostenlos, ohne Werbung, ohne Konto',
    words: { apfel: ['Apfel', 'A'], erdbeere: ['Erdbeere', 'E'], sonne: ['Sonne', 'S'], mond: ['Mond', 'M'], haus: ['Haus', 'H'], ball: ['Ball', 'B'], fisch: ['Fisch', 'F'], katze: ['Katze', 'K'], baum: ['Baum', 'B'], buch: ['Buch', 'B'], tomate: ['Tomate', 'T'], ente: ['Ente', 'E'], zitrone: ['Zitrone', 'Z'] },
    avoid: [['S', 'Z']]
  },
  en: {
    name: 'English', dir: 'ltr', digits: 'en-US', voice: 'en-US', checked: false,
    hello: "Hi, I'm Flinki! What shall we play?",
    count: 'Counting', plus: 'Plus', minus: 'Minus', compare: 'Compare', row: 'Number line', times: 'Times tables', letter: 'Letters', repeat: 'Practise again', own: 'My tasks',
    upTo: 'Numbers to',
    qCount: 'How many can you see?', qPlus: 'How many are there altogether?', qMinus: 'How many are left?', qCompare: 'Which side has more?', qRow: 'Which number is missing?', qTimes: 'How many are there in all the rows?', qLetter: 'Which letter does it start with?', qOwn: 'What is the answer?',
    hCount: 'Nearly! Tap each one and count along.', hPlus: 'Nearly! Count one group first, then keep counting.', hMinus: 'Nearly! Only count the ones that are not crossed out.', hCompare: 'Look again carefully and count both sides.', hRow: 'Nearly! Count along from the start, out loud.', hTimes: 'Nearly! Count one row after the other.', hLetter: 'Nearly! Say the word very slowly. What do you hear first?', hOwn: 'Nearly! Work it out in small steps.',
    yes: ['Super!', "That's right!", 'Well done!', 'Exactly!'],
    done: 'You did it! Great work.', again: 'Keep playing', home: 'All games', bye: "That was really good! Now let's take a break. See you soon!",
    listen: 'Read it again', sound: 'Sound on or off', lang: 'Language', thing: 'Tap to count', left: 'Left side', right: 'Right side',
    parents: 'For parents', close: 'Close', gate: 'Grown-ups only: what is', ok: 'Continue',
    ownTitle: 'Tasks from the worksheet', ownHelp: 'Type the tasks, separated by commas. You can use +, −, × and :', addRow: 'Add a times table', save: 'Save', saved: n => `${n} tasks are ready.`, bad: "I didn't understand:",
    time: 'Play time before a break', min: 'min', stats: 'How it is going', statsHelp: 'Right on the first try', none: 'Nothing played yet.', open: 'Tasks to repeat', reset: 'Delete progress', resetSure: 'Really delete?', privacy: 'Everything stays on this device. Nothing is sent anywhere.',
    note: 'free, no ads, no account',
    words: { apfel: ['apple', 'A'], erdbeere: ['strawberry', 'S'], stern: ['star', 'S'], sonne: ['sun', 'S'], mond: ['moon', 'M'], haus: ['house', 'H'], ball: ['ball', 'B'], fisch: ['fish', 'F'], katze: ['cat', 'C'], baum: ['tree', 'T'], schluessel: ['key', 'K'], buch: ['book', 'B'], tomate: ['tomato', 'T'], ente: ['duck', 'D'], zitrone: ['lemon', 'L'] },
    avoid: [['C', 'K'], ['C', 'S']]
  },
  tr: {
    name: 'Türkçe', dir: 'ltr', digits: 'tr-TR', voice: 'tr-TR', checked: false,
    hello: 'Merhaba, ben Flinki! Ne oynayalım?',
    count: 'Sayma', plus: 'Toplama', minus: 'Çıkarma', compare: 'Hangisi çok?', row: 'Sayı dizisi', times: 'Çarpma', letter: 'Harfler', repeat: 'Tekrar çalış', own: 'Benim sorularım',
    upTo: 'En büyük sayı',
    qCount: 'Kaç tane görüyorsun?', qPlus: 'Hepsi birlikte kaç tane?', qMinus: 'Geriye kaç tane kaldı?', qCompare: 'Hangi tarafta daha çok var?', qRow: 'Hangi sayı eksik?', qTimes: 'Bütün sıralarda toplam kaç tane var?', qLetter: 'Bu hangi harfle başlıyor?', qOwn: 'Sonuç kaç?',
    hCount: 'Az kaldı! Her birine dokun ve birlikte say.', hPlus: 'Az kaldı! Önce bir grubu say, sonra saymaya devam et.', hMinus: 'Az kaldı! Sadece üstü çizili olmayanları say.', hCompare: 'Bir daha dikkatli bak ve iki tarafı da say.', hRow: 'Az kaldı! Baştan başlayıp yüksek sesle say.', hTimes: 'Az kaldı! Sıraları tek tek say.', hLetter: 'Az kaldı! Kelimeyi çok yavaş söyle. İlk ne duyuyorsun?', hOwn: 'Az kaldı! Küçük adımlarla hesapla.',
    yes: ['Süper!', 'Doğru!', 'Aferin!', 'Harika!'],
    done: 'Başardın! Çok güzel yaptın.', again: 'Oynamaya devam', home: 'Oyunlar', bye: 'Çok iyiydin! Şimdi biraz mola verelim. Görüşürüz!',
    listen: 'Tekrar oku', sound: 'Sesi aç veya kapat', lang: 'Dil', thing: 'Dokun ve say', left: 'Sol taraf', right: 'Sağ taraf',
    parents: 'Ebeveynler için', close: 'Kapat', gate: 'Sadece yetişkinler: Kaç eder', ok: 'Devam',
    ownTitle: 'Çalışma kâğıdındaki sorular', ownHelp: 'Soruları virgülle ayırarak yaz. +, −, × ve : kullanabilirsin', addRow: 'Çarpım tablosu ekle', save: 'Kaydet', saved: n => `${n} soru hazır.`, bad: 'Bunu anlayamadım:',
    time: 'Moladan önce oyun süresi', min: 'dk', stats: 'Durum', statsHelp: 'İlk denemede doğru', none: 'Henüz oynanmadı.', open: 'Tekrar edilecek sorular', reset: 'İlerlemeyi sil', resetSure: 'Gerçekten silinsin mi?', privacy: 'Her şey bu cihazda kalır. Hiçbir şey gönderilmez.',
    note: 'ücretsiz, reklamsız, hesapsız',
    words: { apfel: ['elma', 'E'], erdbeere: ['çilek', 'Ç'], stern: ['yıldız', 'Y'], sonne: ['güneş', 'G'], mond: ['ay', 'A'], haus: ['ev', 'E'], ball: ['top', 'T'], fisch: ['balık', 'B'], katze: ['kedi', 'K'], baum: ['ağaç', 'A'], schluessel: ['anahtar', 'A'], buch: ['kitap', 'K'], tomate: ['domates', 'D'], ente: ['ördek', 'Ö'], zitrone: ['limon', 'L'] },
    avoid: []
  },
  ar: {
    name: 'العربية', dir: 'rtl', digits: 'ar-EG', voice: 'ar-SA', checked: false,
    hello: 'مرحبًا، أنا فلينكي! ماذا سنلعب؟',
    count: 'العدّ', plus: 'الجمع', minus: 'الطرح', compare: 'المقارنة', row: 'تسلسل الأعداد', times: 'الضرب', letter: 'الحروف', repeat: 'تدريب من جديد', own: 'مسائلي',
    upTo: 'الأعداد حتى',
    qCount: 'كم العدد؟', qPlus: 'كم المجموع؟', qMinus: 'كم بقي؟', qCompare: 'أين العدد الأكبر؟', qRow: 'ما العدد الناقص؟', qTimes: 'كم العدد في كل الصفوف؟', qLetter: 'بأي حرف تبدأ الكلمة؟', qOwn: 'ما الناتج؟',
    hCount: 'اقتربنا! المس كل واحدة وعُدّ معي.', hPlus: 'اقتربنا! عُدّ المجموعة الأولى ثم أكمل العدّ.', hMinus: 'اقتربنا! عُدّ فقط ما ليس عليه علامة.', hCompare: 'انظر جيدًا وعُدّ الجانبين.', hRow: 'اقتربنا! عُدّ من البداية بصوت عالٍ.', hTimes: 'اقتربنا! عُدّ صفًا بعد صف.', hLetter: 'اقتربنا! قل الكلمة ببطء. ماذا تسمع أولًا؟', hOwn: 'اقتربنا! احسب خطوة خطوة.',
    yes: ['رائع!', 'صحيح!', 'أحسنت!', 'ممتاز!'],
    done: 'نجحنا! عمل رائع.', again: 'نلعب أكثر', home: 'الألعاب', bye: 'كان ذلك رائعًا! حان وقت الاستراحة. إلى اللقاء!',
    listen: 'اقرأ مرة أخرى', sound: 'تشغيل الصوت أو إيقافه', lang: 'اللغة', thing: 'المس للعدّ', left: 'الجانب الأيسر', right: 'الجانب الأيمن',
    parents: 'للوالدين', close: 'إغلاق', gate: 'للكبار فقط: كم يساوي', ok: 'متابعة',
    ownTitle: 'مسائل من ورقة المدرسة', ownHelp: 'اكتب المسائل وافصل بينها بفاصلة. يمكنك استخدام + و − و × و :', addRow: 'إضافة جدول الضرب', save: 'حفظ', saved: n => `عدد المسائل الجاهزة: ${n}`, bad: 'لم أفهم هذا:',
    time: 'وقت اللعب قبل الاستراحة', min: 'د', stats: 'التقدّم', statsHelp: 'صحيح من أول محاولة', none: 'لم يُلعب شيء بعد.', open: 'مسائل للمراجعة', reset: 'حذف التقدّم', resetSure: 'هل تريد الحذف حقًا؟', privacy: 'كل شيء يبقى على هذا الجهاز. لا يُرسل أي شيء.',
    note: 'مجاني، بلا إعلانات، بلا حساب',
    words: { apfel: ['تفاحة', 'ت'], erdbeere: ['فراولة', 'ف'], stern: ['نجمة', 'ن'], sonne: ['شمس', 'ش'], mond: ['قمر', 'ق'], haus: ['بيت', 'ب'], ball: ['كرة', 'ك'], fisch: ['سمكة', 'س'], katze: ['قطة', 'ق'], baum: ['شجرة', 'ش'], schluessel: ['مفتاح', 'م'], buch: ['كتاب', 'ك'], tomate: ['طماطم', 'ط'], ente: ['بطة', 'ب'], zitrone: ['ليمون', 'ل'] },
    avoid: [['ت', 'ط'], ['ق', 'ك'], ['س', 'ش']]
  }
};
if (typeof module !== 'undefined') module.exports = SPRACHEN;
