// Texte der Webseite. Deutsch steht direkt in index.html, hier kommen die anderen Sprachen dazu.
const TEXTE = {
  en: {
    nav1: 'Games', nav2: 'For parents', nav3: 'Get involved', play: 'Play now',
    h1: "Learn through play with Flinki, no subscription needed",
    lead: "A learning app for children around 4 to 9. Free, with no ads and no account. When something goes wrong, Flinki gives a hint and doesn't give the answer away.",
    alt1: 'Flinki, a weasel in an orange vest, shows three young animals three apples on a blackboard in the forest',
    try: 'Try it right here', tryP: 'This is the real app. Pick a game and start tapping.',
    f1: 'Tap and count along', f1p: 'Children can tap every single apple and see the number straight away.',
    f2: 'Short rounds', f2p: "Usually five tasks, five stars. You can fit that in before dinner.",
    f3: 'Read aloud', f3p: 'Your device reads the questions aloud. In German, Flinki speaks with his own voice.',
    games: "34 games in five areas",
    g1: "Maths",
    g1p: "From counting to times tables and dividing, plus word problems, filling gaps and hopping from stone to stone with Flinki. Five levels from nursery to class 3.",
    g2: "Puzzles",
    g2p: "Continue patterns, mirror pictures, find pairs, remember what is missing and play back melodies.",
    g3: "Words and clock",
    g3p: "Hear first letters, spell words and tell the time. Every language has its own words.",
    g4: "Understanding money",
    g4p: "What is money, where does it come from, what about gold, and why are some things so expensive? Plus shopping, change, saving and asking: do I need this?",
    g5: "Getting to know animals",
    g5p: "Who eats what, who lives where, who lays eggs, and how many legs does it have? Plus stories about bees and about animals in winter.",
    g6: "My world",
    g6p: "Something new arrives after every round: first in the forest, then in the savanna, the sea and the ice. Nothing is lost if you do not play for a few days.",
    how: 'How Flinki helps with learning',
    s1: 'Hints, not answers', s1p: 'After a mistake, Flinki explains how to go on. He never tells anyone off, and there is no time pressure.',
    s2: 'Practise the tricky ones', s2p: 'Tasks that went wrong come back after 1, 3 and 7 days until they stick.',
    s3: 'Then it is break time', s3p: 'After 5 to 20 minutes Flinki says goodbye. Parents decide how long.',
    par: 'For parents',
    p1: 'Tasks from the worksheet', p1p: 'Type the tasks into the parents’ area, for example 7+5, 12−4. Flinki then practises exactly what is on at school.',
    p2: 'Nothing leaves the device', p2p: 'Progress is stored only on your device. There is no account, no tracking and no AI chat.',
    p3: 'Works without internet', p3p: 'Open it once and it also works in the car or on a plane. You can add Flinki to your home screen from the browser menu.',
    p4: 'Really free', p4p: 'There is no paid version and nothing to buy in the app. The code is open, so anyone can check it.',
    join: 'Help every child join in', joinP: 'Flinki should teach in every language. For that we need people who check their native language or add a new one. You do not need to know how to code.',
    ok: 'done', draft: 'draft, please check', yours: 'Your language', open: 'still open', joinB: 'How you can help', code: 'Code on GitHub',
    young: 'The project is still young (version 0.6) and has not been tested in schools yet. Feedback from parents and teachers helps a lot.',
    priv: 'Privacy (German)', lic: 'Code: Apache 2.0 · Texts and exercises: CC BY-SA 4.0 · Flinki, name and artwork: all rights reserved'
  },
  tr: {
    nav1: 'Oyunlar', nav2: 'Ebeveynler için', nav3: 'Katıl', play: 'Hemen oyna',
    h1: "Flinki ile oynayarak öğren, abonelik yok",
    lead: 'Yaklaşık 4-9 yaş çocuklar için bir öğrenme uygulaması. Ücretsiz, reklamsız ve hesapsız. Hata olunca Flinki ipucu verir, cevabı hemen söylemez.',
    alt1: 'Turuncu yelekli gelincik Flinki, ormanda üç yavru hayvana tahtada üç elma gösteriyor',
    try: 'Hemen burada dene', tryP: 'Bu, uygulamanın kendisi. Bir oyun seç ve dokunmaya başla.',
    f1: 'Dokun ve say', f1p: 'Çocuklar her elmaya tek tek dokunabilir, sayı hemen görünür.',
    f2: 'Kısa turlar', f2p: "Çoğunlukla beş soru, beş yıldız. Akşam yemeğinden önce bile yetişir.",
    f3: 'Sesli okuma', f3p: 'Soruları cihazın sesli okur. Almancada Flinki kendi sesiyle konuşur.',
    games: "Beş alanda 34 oyun",
    g1: "Hesap",
    g1p: "Saymadan çarpma ve bölmeye, ayrıca problemler, boşluk doldurma ve Flinki ile taştan taşa zıplama. Kreşten 3. sınıfa kadar beş seviye.",
    g2: "Bulmaca",
    g2p: "Örüntüyü sürdür, aynala, eşini bul, neyin eksik olduğunu hatırla ve melodileri tekrar çal.",
    g3: "Kelimeler ve saat",
    g3p: "İlk harfleri duy, kelime oluştur ve saati oku. Her dilin kendi kelimeleri var.",
    g4: "Parayı anlamak",
    g4p: "Para nedir, nereden gelir, altın nedir ve bazı şeyler neden bu kadar pahalı? Ayrıca alışveriş, para üstü, biriktirme ve şu soru: Buna ihtiyacım var mı?",
    g5: "Hayvanları tanımak",
    g5p: "Kim ne yer, kim nerede yaşar, kim yumurtlar ve kaç bacağı var? Ayrıca arılar ve kışın hayvanlar hakkında hikâyeler.",
    g6: "Dünyam",
    g6p: "Her turdan sonra yeni bir şey gelir: önce ormana, sonra savana, denize ve buza. Birkaç gün oynanmazsa hiçbir şey kaybolmaz.",
    how: 'Flinki öğrenmeye nasıl yardım eder?',
    s1: 'Cevap değil, ipucu', s1p: 'Hata olunca Flinki nasıl devam edileceğini anlatır. Asla kızmaz, süre baskısı da yoktur.',
    s2: 'Zor olanı tekrar et', s2p: 'Yanlış yapılan sorular 1, 3 ve 7 gün sonra, öğrenilene kadar geri gelir.',
    s3: 'Sonra mola', s3p: 'Flinki 5 ile 20 dakika sonra vedalaşır. Süreyi ebeveynler belirler.',
    par: 'Ebeveynler için',
    p1: 'Çalışma kâğıdındaki sorular', p1p: 'Soruları ebeveyn bölümüne yaz, örneğin 7+5, 12−4. Flinki tam olarak okuldaki konuyu çalıştırır.',
    p2: 'Hiçbir şey cihazdan çıkmaz', p2p: 'İlerleme sadece sizin cihazınızda saklanır. Hesap, takip ve yapay zekâ sohbeti yoktur.',
    p3: 'İnternetsiz de çalışır', p3p: 'Bir kez açın, sonra arabada veya uçakta da çalışır. Tarayıcı menüsünden Flinki’yi ana ekrana ekleyebilirsiniz.',
    p4: 'Gerçekten ücretsiz', p4p: 'Ücretli sürüm ve uygulama içi satın alma yoktur. Kod açıktır, herkes inceleyebilir.',
    join: 'Bütün çocuklar katılabilsin diye yardım et', joinP: 'Flinki her dilde öğretmeli. Bunun için ana dilini kontrol edecek veya yeni bir dil ekleyecek insanlara ihtiyacımız var. Programlama bilmen gerekmez.',
    ok: 'hazır', draft: 'taslak, lütfen kontrol et', yours: 'Senin dilin', open: 'henüz yok', joinB: 'Nasıl yardım edebilirsin', code: 'GitHub’daki kod',
    young: 'Proje henüz yeni (sürüm 0.6) ve okullarda denenmedi. Ebeveynlerin ve öğretmenlerin görüşleri çok yardımcı olur.',
    priv: 'Gizlilik (Almanca)', lic: 'Kod: Apache 2.0 · Metinler ve alıştırmalar: CC BY-SA 4.0 · Flinki, adı ve resimler: tüm hakları saklıdır'
  },
  ar: {
    nav1: 'الألعاب', nav2: 'للوالدين', nav3: 'شارك معنا', play: 'العب الآن',
    h1: "تعلّم باللعب مع فلينكي، بلا اشتراك",
    lead: 'تطبيق تعليمي للأطفال من 4 إلى 9 سنوات تقريبًا. مجاني، بلا إعلانات وبلا حساب. عند الخطأ يعطي فلينكي تلميحًا ولا يكشف الحل مباشرة.',
    alt1: 'فلينكي، ابن عرس بسترة برتقالية، يُري ثلاثة حيوانات صغيرة ثلاث تفاحات على السبورة في الغابة',
    try: 'جرّبه هنا مباشرة', tryP: 'هذا هو التطبيق نفسه. اختر لعبة وابدأ.',
    f1: 'المس وعُدّ', f1p: 'يمكن للأطفال لمس كل تفاحة على حدة فيظهر العدد فورًا.',
    f2: 'جولات قصيرة', f2p: "غالبًا خمس مسائل وخمس نجوم. تكفيها دقائق قبل العشاء.",
    f3: 'قراءة بصوت عالٍ', f3p: 'يقرأ الجهاز الأسئلة. وبالألمانية يتكلم فلينكي بصوته الخاص.',
    games: "34 لعبة في خمسة مجالات",
    g1: "الحساب",
    g1p: "من العدّ إلى الضرب والقسمة، ومعها مسائل كلامية وملء الفراغ والقفز مع فلينكي من حجر إلى حجر. خمسة مستويات من الحضانة إلى الصف الثالث.",
    g2: "الألغاز",
    g2p: "أكمل الأنماط، وارسم الجانب الآخر كالمرآة، وابحث عن الأزواج، وتذكّر ما ينقص، وأعد الألحان.",
    g3: "الكلمات والساعة",
    g3p: "سماع الحروف الأولى وتركيب الكلمات وقراءة الساعة. لكل لغة كلماتها الخاصة.",
    g4: "فهم المال",
    g4p: "ما هو المال ومن أين يأتي؟ وما هو الذهب؟ ولماذا بعض الأشياء غالية؟ ومعها التسوّق والباقي والادخار وسؤال: هل أحتاج إلى هذا؟",
    g5: "التعرّف على الحيوانات",
    g5p: "من يأكل ماذا؟ وأين يعيش؟ ومن يضع البيض؟ وكم رجلًا له؟ ومعها قصص عن النحل وعن الحيوانات في الشتاء.",
    g6: "عالمي",
    g6p: "بعد كل جولة يأتي شيء جديد: أولًا في الغابة، ثم في السافانا والبحر والجليد. ولا يضيع شيء إذا لم تلعب بضعة أيام.",
    how: 'كيف يساعد فلينكي على التعلّم',
    s1: 'تلميح لا حل', s1p: 'عند الخطأ يشرح فلينكي كيف نكمل. لا يوبّخ أبدًا، ولا يوجد ضغط وقت.',
    s2: 'تدريب على الصعب', s2p: 'المسائل الخاطئة تعود بعد يوم و3 أيام و7 أيام حتى تثبت.',
    s3: 'ثم وقت الراحة', s3p: 'بعد 5 إلى 20 دقيقة يودّعنا فلينكي. والوالدان يحددان المدة.',
    par: 'للوالدين',
    p1: 'مسائل من ورقة المدرسة', p1p: 'اكتب المسائل في قسم الوالدين، وسيتدرّب فلينكي مع طفلك على ما يدرسه الآن بالضبط.',
    p2: 'لا شيء يغادر الجهاز', p2p: 'يُحفظ التقدّم على جهازكم فقط. لا حساب ولا تتبّع ولا محادثة مع الذكاء الاصطناعي.',
    p3: 'يعمل بلا إنترنت', p3p: 'افتحه مرة واحدة، وبعدها يعمل في السيارة أو الطائرة أيضًا. ويمكنك إضافة فلينكي إلى الشاشة الرئيسية من قائمة المتصفح.',
    p4: 'مجاني فعلًا', p4p: 'لا توجد نسخة مدفوعة ولا مشتريات داخل التطبيق. الشيفرة مفتوحة ويمكن للجميع فحصها.',
    join: 'ساعدنا ليشارك كل الأطفال', joinP: 'نريد أن يعلّم فلينكي بكل اللغات. لذلك نحتاج إلى من يراجع لغته الأم أو يضيف لغة جديدة. لا تحتاج إلى معرفة البرمجة.',
    ok: 'جاهز', draft: 'مسودة، نرجو المراجعة', yours: 'لغتك', open: 'غير متوفرة بعد', joinB: 'كيف تساعد', code: 'الشيفرة على GitHub',
    young: 'المشروع ما زال جديدًا (الإصدار 0.6) ولم يُجرَّب في المدارس بعد. آراء الأهل والمعلمين تساعدنا كثيرًا.',
    priv: 'الخصوصية (بالألمانية)', lic: 'الشيفرة: Apache 2.0 · النصوص والتمارين: CC BY-SA 4.0 · فلينكي واسمه وصوره: جميع الحقوق محفوظة'
  }
};
{
  const $ = id => document.getElementById(id), alle = [...document.querySelectorAll('[data-t]')];
  TEXTE.de = Object.fromEntries(alle.map(e => [e.dataset.t, e.textContent]));
  TEXTE.de.alt1 = document.querySelector('[data-alt]').alt;
  const imChat = !!window.claude || self !== top; // Vorschau in Claude: dort gibt es nur diese eine Seite

  function zeige(l) {
    const t = TEXTE[l];
    for (const e of alle) e.textContent = t[e.dataset.t];
    document.querySelector('[data-alt]').alt = t.alt1;
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    $('sprache').value = l;
    $('app').src = 'spielen/index.html#' + l;
    for (const a of document.querySelectorAll('.play')) a.href = imChat ? '#spiel' : 'spielen/#' + l;
  }
  $('sprache').onchange = e => { zeige(e.target.value); try { localStorage.setItem('flinki-seite', e.target.value); } catch {} };

  function ansicht() {
    const h = location.hash.slice(1), recht = h === 'impressum' || h === 'datenschutz';
    const vorher = $('recht').hidden;
    $('haupt').hidden = recht; $('recht').hidden = !recht;
    if (recht) { $('r-impressum').hidden = h !== 'impressum'; $('r-datenschutz').hidden = h !== 'datenschutz'; scrollTo({ top: 0, behavior: 'instant' }); }
    else if (!vorher && h) $(h)?.scrollIntoView();
  }
  addEventListener('hashchange', ansicht);

  let l = (navigator.language || 'de').slice(0, 2);
  try { l = localStorage.getItem('flinki-seite') || l; } catch {}
  zeige(TEXTE[l] ? l : 'en'); ansicht();
}
