// Sachwissen von Flinki Wiesel: Geld und Tiere. Bitte nur Fakten eintragen, die stimmen und die ein Kind versteht.

// frisst: richtiges Futterbild · nicht: Futterbilder, die sicher falsch sind (Zweifelsfälle weglassen)
// wohnt: Lebensraum · auch: Lebensräume, die ebenfalls stimmen könnten und deshalb nie als falsche Antwort erscheinen
const TIERE = {
  igel: { frisst: 'wurm', nicht: ['gras', 'bambus', 'blume'], wohnt: 'wald', auch: ['bauernhof'] },
  hase: { frisst: 'gras', nicht: ['fleisch', 'fisch', 'wurm', 'fliege'] },
  eichhoernchen: { frisst: 'eichel', nicht: ['fisch', 'gras', 'bambus'], wohnt: 'wald', auch: ['bauernhof'] },
  frosch: { frisst: 'fliege', nicht: ['gras', 'eichel', 'blume', 'bambus'] },
  kuh: { frisst: 'gras', nicht: ['fleisch', 'fisch', 'wurm', 'fliege'], wohnt: 'bauernhof', auch: ['savanne'] },
  huhn: { frisst: 'wurm', nicht: ['bambus', 'fisch', 'eichel'], wohnt: 'bauernhof', auch: ['wald'] },
  loewe: { frisst: 'fleisch', nicht: ['gras', 'eichel', 'blume', 'bambus'], wohnt: 'savanne', auch: ['wald'] },
  elefant: { frisst: 'blatt', nicht: ['fleisch', 'fisch', 'wurm', 'fliege'], wohnt: 'savanne', auch: ['wald'] },
  giraffe: { frisst: 'blatt', nicht: ['fleisch', 'fisch', 'wurm', 'fliege'], wohnt: 'savanne', auch: ['wald'] },
  panda: { frisst: 'bambus', nicht: ['fliege', 'wurm', 'eichel'], wohnt: 'wald', auch: [] },
  biene: { frisst: 'blume', nicht: ['fleisch', 'fisch', 'wurm', 'eichel'] },
  katze: { frisst: 'fleisch', nicht: ['eichel', 'bambus', 'blume'] },
  pinguin: { frisst: 'fisch', nicht: ['gras', 'eichel', 'blume', 'bambus'], wohnt: 'eis', auch: ['meer'] },
  eisbaer: { frisst: 'fleisch', nicht: ['bambus', 'eichel', 'blume'], wohnt: 'eis', auch: ['meer'] },
  delfin: { frisst: 'fisch', nicht: ['gras', 'eichel', 'blatt', 'blume'], wohnt: 'meer', auch: ['eis'] },
  krake: { wohnt: 'meer', auch: ['eis'] }
};
const ORTE = ['wald', 'bauernhof', 'savanne', 'meer', 'eis'];

// Brauchen oder wünschen
const BEDARF = { brot: 'a', wasser: 'a', haus: 'a', jacke: 'a', eisbecher: 'b', ball: 'b', ring: 'b' };

// Bildergeschichten: s = Seiten (Bild), q = Fragen (Bilder der Antworten, die erste ist richtig)
const GESCHICHTEN = {
  geld: { s: ['tausch', 'muenzen', 'schein', 'handy'], q: [['muenzen', 'blume', 'wurm'], ['tausch', 'haus', 'ball']] },
  herkunft: { s: ['arbeit', 'brot', 'schein', 'bank', 'spardose'], q: [['arbeit', 'baum', 'sonne'], ['bank', 'ente', 'baum'], ['spardose', 'eisbecher', 'ring']] },
  gold: { s: ['mine', 'gold', 'ring', 'bank'], q: [['mine', 'baum', 'eisbecher'], ['gold', 'blatt', 'brot']] }
};

/* Texte
   story: pro Geschichte Seiten (s) und Fragen (q: [Frage, Antwort 1 (richtig), Antwort 2, Antwort 3])
   tiere: pro Tier [Fakt zum Futter, Rätsel "Wer bin ich?", Fakt zum Lebensraum] */
const WISSEN = {
  de: {
    story: {
      geld: {
        s: ['Stell dir vor, es gäbe kein Geld. Du hast Äpfel und möchtest einen Fisch. Dann musst du jemanden finden, der genau deine Äpfel will. Das ist mühsam!',
          'Mit Geld geht es leichter. Alle nehmen es an. Du gibst Münzen her und bekommst dafür, was du brauchst.',
          'Ein Geldschein ist nur bedrucktes Papier oder Plastik. Er ist etwas wert, weil alle darauf vertrauen, dass man damit bezahlen kann.',
          'Viel Geld sieht man gar nicht. Es steht als Zahl auf einem Konto. Damit bezahlen Erwachsene auch mit Karte oder Handy.'],
        q: [['Womit bezahlt man im Laden?', 'Mit Geld', 'Mit Blumen', 'Mit Würmern'], ['Was macht man ohne Geld?', 'Sachen tauschen', 'Ein Haus malen', 'Ball spielen']]
      },
      herkunft: {
        s: ['Geld kommt nicht aus der Luft. Die meisten Erwachsenen bekommen es für ihre Arbeit. Sie backen Brot, bauen Häuser oder helfen Kranken.',
          'Wer Brot kauft, gibt dem Bäcker Geld. Davon bezahlt der Bäcker das Mehl und die Menschen, die bei ihm arbeiten. So wandert Geld von einem zum anderen.',
          'Nur bestimmte Stellen im Staat dürfen Münzen und Scheine herstellen lassen. Druckt man viel zu viel Geld, wird alles teurer. Es gibt ja nicht mehr Brot, nur mehr Geld.',
          'Auf der Bank kann man Geld aufheben. Die Bank verleiht auch Geld. Wer sich etwas leiht, muss es zurückgeben, und meistens noch etwas dazu.',
          'Geld kann man nur einmal ausgeben. Sparen heißt: Ich hebe heute etwas auf, damit ich mir später etwas Größeres kaufen kann.'],
        q: [['Woher bekommen die meisten Erwachsenen ihr Geld?', 'Von ihrer Arbeit', 'Vom Baum', 'Vom Himmel'], ['Wo kann man Geld aufheben?', 'Auf der Bank', 'Bei der Ente', 'Im Baum'], ['Was heißt sparen?', 'Geld für später aufheben', 'Sofort ein Eis kaufen', 'Sofort einen Ring kaufen']]
      },
      gold: {
        s: ['Gold ist ein Metall. Es steckt tief in der Erde. Manchmal findet man winzige Körnchen auch im Sand von Flüssen.',
          'Es gibt nur wenig Gold, und es rostet nicht. Darum ist es sehr wertvoll. Es auszugraben ist harte Arbeit und kann der Natur schaden.',
          'Aus Gold macht man Schmuck. Ein winziges bisschen steckt auch in Handys und Computern, weil Gold Strom sehr gut leitet.',
          'Früher gab es Münzen aus Gold. Heute bezahlt man im Laden nicht mehr damit. Viele Länder bewahren aber Goldbarren in einem Tresor auf.'],
        q: [['Wo findet man Gold?', 'In der Erde', 'Am Baum', 'Im Eisbecher'], ['Was rostet nicht und ist selten?', 'Gold', 'Ein Blatt', 'Brot']]
      }
    },
    tiere: {
      igel: ['Igel fressen Käfer und Würmer. Milch macht sie krank.', 'Ich habe Stacheln. Bei Gefahr rolle ich mich zu einer Kugel.', 'Igel leben im Wald und in Gärten. Im Winter schlafen sie.'],
      hase: ['Hasen fressen Gras und Kräuter.', 'Ich habe lange Ohren und kann sehr schnell hoppeln.'],
      eichhoernchen: ['Eichhörnchen fressen Nüsse, Samen und Eicheln. Sie verstecken Vorräte für den Winter.', 'Ich klettere auf Bäume und habe einen buschigen Schwanz.', 'Eichhörnchen bauen ihre Nester hoch oben in Bäumen.'],
      frosch: ['Frösche fangen Fliegen mit ihrer klebrigen Zunge.', 'Als Baby war ich eine Kaulquappe. Jetzt kann ich weit springen.'],
      kuh: ['Kühe fressen Gras. Sie kauen es zweimal.', 'Ich gebe Milch und sage Muh.', 'Kühe leben auf dem Bauernhof und stehen gern auf der Weide.'],
      huhn: ['Hühner picken Körner, Gras und Würmer.', 'Ich lege Eier und habe Federn, kann aber kaum fliegen.', 'Hühner leben auf dem Bauernhof und scharren gern im Boden.'],
      loewe: ['Löwen fressen Fleisch. Meistens jagen die Löwinnen.', 'Ich habe eine Mähne und brülle sehr laut.', 'Löwen leben im Rudel, die meisten in der Savanne in Afrika.'],
      elefant: ['Elefanten fressen Blätter, Gras und Rinde, fast den ganzen Tag lang.', 'Ich habe einen Rüssel und bin das größte Tier an Land.', 'Viele Elefanten leben in der Savanne in Afrika.'],
      giraffe: ['Giraffen fressen Blätter von hohen Bäumen.', 'Ich habe einen sehr langen Hals und braune Flecken.', 'Giraffen leben in der Savanne in Afrika.'],
      panda: ['Pandas fressen fast nur Bambus, jeden Tag einen großen Berg.', 'Ich bin ein schwarz-weißer Bär.', 'Pandas leben in Bergwäldern in China.'],
      biene: ['Bienen sammeln Nektar und Pollen von Blumen. Aus Nektar machen sie Honig.', 'Ich summe, habe Streifen und mache Honig.'],
      katze: ['Katzen fressen Fleisch, zum Beispiel Mäuse.', 'Ich schnurre und fange gern Mäuse.'],
      pinguin: ['Pinguine fressen Fische. Sie tauchen nach ihnen.', 'Ich bin ein Vogel, kann nicht fliegen, aber super schwimmen.', 'Viele Pinguine leben im Süden der Erde, manche mitten im Eis.'],
      eisbaer: ['Eisbären fressen Fleisch, vor allem Robben.', 'Ich bin ein großer Bär mit weißem Fell.', 'Eisbären leben im Norden der Erde auf dem Eis. Pinguine treffen sie dort nie.'],
      delfin: ['Delfine fressen Fische. Sie jagen oft gemeinsam.', 'Ich lebe im Wasser, bin aber kein Fisch. Zum Atmen komme ich nach oben.', 'Delfine leben im Meer, einige auch in Flüssen.'],
      krake: ['', 'Ich habe acht Arme und lebe im Meer.', 'Kraken leben im Meer. Sie haben acht Arme und drei Herzen.']
    }
  },
  en: {
    story: {
      geld: {
        s: ['Imagine there was no money. You have apples and would like a fish. Then you have to find someone who wants exactly your apples. That is hard work!',
          'With money it is easier. Everyone accepts it. You hand over coins and get what you need.',
          'A banknote is only printed paper or plastic. It is worth something because everyone trusts that you can pay with it.',
          'A lot of money cannot be seen at all. It is a number in an account. Grown-ups also use it to pay by card or phone.'],
        q: [['What do you pay with in a shop?', 'With money', 'With flowers', 'With worms'], ['What do people do without money?', 'Swap things', 'Paint a house', 'Play ball']]
      },
      herkunft: {
        s: ['Money does not come out of thin air. Most grown-ups get it for their work. They bake bread, build houses or help people who are ill.',
          'When you buy bread, you give the baker money. The baker uses it to pay for flour and for the people who work there. That is how money moves from one person to the next.',
          'Only certain offices of the state may have coins and notes made. If far too much money is printed, everything gets more expensive. There is no more bread, only more money.',
          'You can keep money at a bank. The bank lends money too. If you borrow something, you have to give it back, and usually a bit extra.',
          'You can only spend money once. Saving means: I keep some today so I can buy something bigger later.'],
        q: [['Where do most grown-ups get their money?', 'From their work', 'From a tree', 'From the sky'], ['Where can you keep money?', 'At the bank', 'With the duck', 'In a tree'], ['What does saving mean?', 'Keeping money for later', 'Buying ice cream right away', 'Buying a ring right away']]
      },
      gold: {
        s: ['Gold is a metal. It is hidden deep in the ground. Sometimes tiny grains are found in the sand of rivers too.',
          'There is only a little gold, and it does not rust. That is why it is very valuable. Digging it up is hard work and can harm nature.',
          'Gold is made into jewellery. There is also a tiny bit in phones and computers, because gold carries electricity very well.',
          'Long ago there were gold coins. Today nobody pays with them in shops. But many countries keep gold bars in a vault.'],
        q: [['Where is gold found?', 'In the ground', 'On a tree', 'In ice cream'], ['What is rare and does not rust?', 'Gold', 'A leaf', 'Bread']]
      }
    },
    tiere: {
      igel: ['Hedgehogs eat beetles and worms. Milk makes them ill.', 'I have spines. When there is danger, I roll into a ball.', 'Hedgehogs live in woods and gardens. They sleep through the winter.'],
      hase: ['Rabbits eat grass and herbs.', 'I have long ears and can hop very fast.'],
      eichhoernchen: ['Squirrels eat nuts, seeds and acorns. They hide food for the winter.', 'I climb trees and have a bushy tail.', 'Squirrels build their nests high up in trees.'],
      frosch: ['Frogs catch flies with their sticky tongue.', 'As a baby I was a tadpole. Now I can jump a long way.'],
      kuh: ['Cows eat grass. They chew it twice.', 'I give milk and say moo.', 'Cows live on farms and like to stand in the meadow.'],
      huhn: ['Hens peck at grain, grass and worms.', 'I lay eggs and have feathers, but I can hardly fly.', 'Hens live on farms and like to scratch the ground.'],
      loewe: ['Lions eat meat. Mostly the lionesses do the hunting.', 'I have a mane and roar very loudly.', 'Lions live in prides, most of them in the savanna in Africa.'],
      elefant: ['Elephants eat leaves, grass and bark, almost all day long.', 'I have a trunk and I am the largest animal on land.', 'Many elephants live in the savanna in Africa.'],
      giraffe: ['Giraffes eat leaves from tall trees.', 'I have a very long neck and brown patches.', 'Giraffes live in the savanna in Africa.'],
      panda: ['Pandas eat almost nothing but bamboo, a big pile every day.', 'I am a black and white bear.', 'Pandas live in mountain forests in China.'],
      biene: ['Bees collect nectar and pollen from flowers. They turn nectar into honey.', 'I buzz, have stripes and make honey.'],
      katze: ['Cats eat meat, for example mice.', 'I purr and like to catch mice.'],
      pinguin: ['Penguins eat fish. They dive for them.', 'I am a bird. I cannot fly, but I am a great swimmer.', 'Many penguins live in the south of the Earth, some right in the ice.'],
      eisbaer: ['Polar bears eat meat, mostly seals.', 'I am a big bear with white fur.', 'Polar bears live on the ice in the north of the Earth. They never meet penguins there.'],
      delfin: ['Dolphins eat fish. They often hunt together.', 'I live in the water, but I am not a fish. I come up to breathe.', 'Dolphins live in the sea, and some live in rivers.'],
      krake: ['', 'I have eight arms and live in the sea.', 'Octopuses live in the sea. They have eight arms and three hearts.']
    }
  },
  tr: {
    story: {
      geld: {
        s: ['Paranın olmadığını düşün. Elmaların var ve bir balık istiyorsun. O zaman tam senin elmalarını isteyen birini bulman gerekir. Bu çok zor!',
          'Parayla daha kolay. Herkes parayı kabul eder. Bozuk para verirsin ve ihtiyacın olanı alırsın.',
          'Kâğıt para sadece basılmış kâğıt veya plastiktir. Değerlidir, çünkü herkes onunla ödeme yapılabileceğine güvenir.',
          'Paranın çoğunu hiç görmeyiz. Hesapta bir sayı olarak durur. Yetişkinler onunla kart veya telefonla da öder.'],
        q: [['Dükkânda neyle ödenir?', 'Parayla', 'Çiçekle', 'Solucanla'], ['Para yoksa insanlar ne yapar?', 'Eşya değiş tokuş eder', 'Ev boyar', 'Top oynar']]
      },
      herkunft: {
        s: ['Para havadan gelmez. Yetişkinlerin çoğu parayı çalışarak kazanır. Ekmek pişirir, ev yapar veya hastalara yardım ederler.',
          'Ekmek alan kişi fırıncıya para verir. Fırıncı bununla unu ve yanında çalışanları öder. Para böyle elden ele dolaşır.',
          'Madeni ve kâğıt parayı sadece devletin belirli kurumları bastırabilir. Çok fazla para basılırsa her şey pahalanır. Çünkü ekmek çoğalmaz, sadece para çoğalır.',
          'Para bankada saklanabilir. Banka borç da verir. Borç alan onu geri vermek zorundadır, çoğu zaman biraz da fazlasını.',
          'Para sadece bir kez harcanabilir. Biriktirmek şu demektir: Bugün biraz saklarım, sonra daha büyük bir şey alabilirim.'],
        q: [['Yetişkinlerin çoğu parayı nereden kazanır?', 'Çalışarak', 'Ağaçtan', 'Gökten'], ['Para nerede saklanabilir?', 'Bankada', 'Ördekte', 'Ağaçta'], ['Biriktirmek ne demek?', 'Parayı sonrası için saklamak', 'Hemen dondurma almak', 'Hemen yüzük almak']]
      },
      gold: {
        s: ['Altın bir metaldir. Toprağın derinlerinde bulunur. Bazen nehir kumunda da minicik taneler bulunur.',
          'Altın azdır ve paslanmaz. Bu yüzden çok değerlidir. Onu çıkarmak zor bir iştir ve doğaya zarar verebilir.',
          'Altından takı yapılır. Telefonlarda ve bilgisayarlarda da çok az altın vardır, çünkü altın elektriği çok iyi iletir.',
          'Eskiden altın paralar vardı. Bugün dükkânda onlarla ödenmiyor. Ama birçok ülke kasada altın külçeleri saklar.'],
        q: [['Altın nerede bulunur?', 'Toprağın içinde', 'Ağaçta', 'Dondurmada'], ['Az bulunan ve paslanmayan nedir?', 'Altın', 'Yaprak', 'Ekmek']]
      }
    },
    tiere: {
      igel: ['Kirpiler böcek ve solucan yer. Süt onları hasta eder.', 'Dikenlerim var. Tehlike olunca top gibi yuvarlanırım.', 'Kirpiler ormanda ve bahçelerde yaşar. Kışın uyurlar.'],
      hase: ['Tavşanlar ot yer.', 'Uzun kulaklarım var ve çok hızlı zıplarım.'],
      eichhoernchen: ['Sincaplar fındık, tohum ve meşe palamudu yer. Kış için yiyecek saklarlar.', 'Ağaçlara tırmanırım ve kabarık bir kuyruğum var.', 'Sincaplar yuvalarını ağaçların tepesine yapar.'],
      frosch: ['Kurbağalar sinekleri yapışkan dilleriyle yakalar.', 'Bebekken iribaştım. Şimdi çok uzağa zıplayabilirim.'],
      kuh: ['İnekler ot yer. Otu iki kez çiğnerler.', 'Süt veririm ve mö derim.', 'İnekler çiftlikte yaşar ve çayırda durmayı sever.'],
      huhn: ['Tavuklar tahıl, ot ve solucan yer.', 'Yumurtlarım ve tüylerim var ama pek uçamam.', 'Tavuklar çiftlikte yaşar ve toprağı eşelemeyi sever.'],
      loewe: ['Aslanlar et yer. Çoğunlukla dişi aslanlar avlanır.', 'Yelem var ve çok yüksek sesle kükrerim.', 'Aslanlar sürü hâlinde, çoğu Afrika’da savanda yaşar.'],
      elefant: ['Filler neredeyse bütün gün yaprak, ot ve ağaç kabuğu yer.', 'Hortumum var ve karadaki en büyük hayvanım.', 'Birçok fil Afrika’da savanda yaşar.'],
      giraffe: ['Zürafalar yüksek ağaçların yapraklarını yer.', 'Çok uzun bir boynum ve kahverengi beneklerim var.', 'Zürafalar Afrika’da savanda yaşar.'],
      panda: ['Pandalar neredeyse sadece bambu yer, her gün kocaman bir yığın.', 'Ben siyah beyaz bir ayıyım.', 'Pandalar Çin’de dağ ormanlarında yaşar.'],
      biene: ['Arılar çiçeklerden nektar ve polen toplar. Nektardan bal yaparlar.', 'Vızıldarım, çizgilerim var ve bal yaparım.'],
      katze: ['Kediler et yer, örneğin fare.', 'Mırıldarım ve fare yakalamayı severim.'],
      pinguin: ['Penguenler balık yer. Balık için suya dalarlar.', 'Ben bir kuşum. Uçamam ama çok iyi yüzerim.', 'Birçok penguen Dünya’nın güneyinde yaşar, bazıları buzların ortasında.'],
      eisbaer: ['Kutup ayıları et yer, en çok da fok.', 'Beyaz kürklü büyük bir ayıyım.', 'Kutup ayıları Dünya’nın kuzeyinde buz üstünde yaşar. Orada penguenlerle hiç karşılaşmazlar.'],
      delfin: ['Yunuslar balık yer. Çoğu zaman birlikte avlanırlar.', 'Suda yaşarım ama balık değilim. Nefes almak için yukarı çıkarım.', 'Yunuslar denizde yaşar, bazıları nehirlerde.'],
      krake: ['', 'Sekiz kolum var ve denizde yaşarım.', 'Ahtapotlar denizde yaşar. Sekiz kolları ve üç kalpleri vardır.']
    }
  },
  ar: {
    story: {
      geld: {
        s: ['تخيّل أنه لا يوجد مال. عندك تفاح وتريد سمكة. عليك أن تجد من يريد تفاحك أنت بالذات. هذا متعب!',
          'المال يجعل الأمر أسهل. الجميع يقبله. تعطي النقود وتأخذ ما تحتاج إليه.',
          'الورقة النقدية مجرد ورق أو بلاستيك مطبوع. لها قيمة لأن الجميع يثق بأنه يمكن الدفع بها.',
          'كثير من المال لا نراه. إنه رقم في حساب. ويدفع به الكبار أيضًا بالبطاقة أو الهاتف.'],
        q: [['بماذا ندفع في المتجر؟', 'بالمال', 'بالأزهار', 'بالديدان'], ['ماذا يفعل الناس بلا مال؟', 'يتبادلون الأشياء', 'يرسمون بيتًا', 'يلعبون بالكرة']]
      },
      herkunft: {
        s: ['المال لا يأتي من الهواء. معظم الكبار يحصلون عليه مقابل عملهم. يخبزون الخبز أو يبنون البيوت أو يساعدون المرضى.',
          'من يشتري الخبز يعطي الخبّاز مالًا. وبه يدفع الخبّاز ثمن الطحين وأجر من يعملون عنده. هكذا ينتقل المال من شخص إلى آخر.',
          'جهات محددة في الدولة فقط يُسمح لها بصنع النقود. وإذا طُبع مال كثير جدًا يصبح كل شيء أغلى، لأن الخبز لا يزيد، بل المال فقط.',
          'يمكن حفظ المال في البنك. والبنك يُقرض المال أيضًا. ومن يقترض شيئًا عليه أن يعيده، وغالبًا مع زيادة قليلة.',
          'يمكن إنفاق المال مرة واحدة فقط. الادخار يعني: أحتفظ اليوم بشيء لأشتري لاحقًا شيئًا أكبر.'],
        q: [['من أين يحصل معظم الكبار على المال؟', 'من عملهم', 'من الشجرة', 'من السماء'], ['أين يمكن حفظ المال؟', 'في البنك', 'عند البطة', 'في الشجرة'], ['ما معنى الادخار؟', 'حفظ المال لوقت لاحق', 'شراء المثلجات فورًا', 'شراء خاتم فورًا']]
      },
      gold: {
        s: ['الذهب معدن. يوجد عميقًا في الأرض. وأحيانًا نجد حبيبات صغيرة جدًا منه في رمال الأنهار.',
          'الذهب قليل ولا يصدأ، لذلك هو ثمين جدًا. استخراجه عمل شاق وقد يضر بالطبيعة.',
          'يُصنع من الذهب الحُلي. ويوجد قليل جدًا منه في الهواتف والحواسيب لأنه يوصل الكهرباء جيدًا.',
          'قديمًا كانت هناك نقود من ذهب. اليوم لا ندفع بها في المتجر. لكن دولًا كثيرة تحفظ سبائك الذهب في خزنة.'],
        q: [['أين نجد الذهب؟', 'في الأرض', 'على الشجرة', 'في المثلجات'], ['ما الشيء النادر الذي لا يصدأ؟', 'الذهب', 'ورقة شجر', 'الخبز']]
      }
    },
    tiere: {
      igel: ['القنافذ تأكل الخنافس والديدان. الحليب يُمرضها.', 'عندي أشواك. عند الخطر ألتفّ مثل الكرة.', 'تعيش القنافذ في الغابة والحدائق. وتنام في الشتاء.'],
      hase: ['الأرانب تأكل العشب.', 'أذناي طويلتان وأقفز بسرعة كبيرة.'],
      eichhoernchen: ['السناجب تأكل المكسرات والبذور والبلوط. وتخبئ الطعام للشتاء.', 'أتسلق الأشجار وذيلي كثيف.', 'تبني السناجب أعشاشها في أعلى الأشجار.'],
      frosch: ['الضفادع تصطاد الذباب بلسانها اللاصق.', 'كنت شرغوفًا وأنا صغير. والآن أقفز بعيدًا.'],
      kuh: ['الأبقار تأكل العشب وتمضغه مرتين.', 'أعطي الحليب وأقول مووو.', 'تعيش الأبقار في المزرعة وتحب المرعى.'],
      huhn: ['الدجاج يأكل الحبوب والعشب والديدان.', 'أضع البيض وعندي ريش لكنني لا أطير جيدًا.', 'يعيش الدجاج في المزرعة ويحب نبش الأرض.'],
      loewe: ['الأسود تأكل اللحم. وغالبًا تصطاد اللبؤات.', 'عندي لبدة وأزأر بصوت عالٍ.', 'تعيش الأسود في جماعات، ومعظمها في السافانا في أفريقيا.'],
      elefant: ['الفيلة تأكل الأوراق والعشب ولحاء الشجر طوال اليوم تقريبًا.', 'عندي خرطوم وأنا أكبر حيوان على اليابسة.', 'تعيش فيلة كثيرة في السافانا في أفريقيا.'],
      giraffe: ['الزرافات تأكل أوراق الأشجار العالية.', 'رقبتي طويلة جدًا وعندي بقع بنية.', 'تعيش الزرافات في السافانا في أفريقيا.'],
      panda: ['الباندا يأكل الخيزران فقط تقريبًا، كومة كبيرة كل يوم.', 'أنا دب أبيض وأسود.', 'يعيش الباندا في غابات الجبال في الصين.'],
      biene: ['النحل يجمع الرحيق وحبوب اللقاح من الأزهار. ويصنع من الرحيق العسل.', 'أطنّ وعندي خطوط وأصنع العسل.'],
      katze: ['القطط تأكل اللحم، مثل الفئران.', 'أخرخر وأحب صيد الفئران.'],
      pinguin: ['البطاريق تأكل السمك وتغوص لتصطاده.', 'أنا طائر لا يطير لكنني أسبح ببراعة.', 'تعيش بطاريق كثيرة في جنوب الأرض، وبعضها وسط الجليد.'],
      eisbaer: ['الدببة القطبية تأكل اللحم، وخاصة الفقمات.', 'أنا دب كبير بفرو أبيض.', 'تعيش الدببة القطبية على الجليد في شمال الأرض. ولا تلتقي هناك بالبطاريق أبدًا.'],
      delfin: ['الدلافين تأكل السمك. وغالبًا تصطاد معًا.', 'أعيش في الماء لكنني لست سمكة. أصعد لأتنفس.', 'تعيش الدلافين في البحر، وبعضها في الأنهار.'],
      krake: ['', 'عندي ثماني أذرع وأعيش في البحر.', 'يعيش الأخطبوط في البحر. له ثماني أذرع وثلاثة قلوب.']
    }
  }
};
if (typeof module !== 'undefined') module.exports = { TIERE, ORTE, BEDARF, GESCHICHTEN, WISSEN };
