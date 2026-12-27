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
  krake: { wohnt: 'meer', auch: ['eis'] },
  ente: {},
  maus: {},
  schmetterling: { frisst: 'blume', nicht: ['fleisch', 'fisch', 'wurm', 'eichel'] },
  fisch: {}
};
// Beine (Krake fehlt mit Absicht: Sie hat Arme) und ob das Tier Eier legt
for (const [t, n] of Object.entries({igel: 4, hase: 4, eichhoernchen: 4, frosch: 4, kuh: 4, huhn: 2, loewe: 4, elefant: 4, giraffe: 4, panda: 4, biene: 6, katze: 4, pinguin: 2, eisbaer: 4, delfin: 0, ente: 2, maus: 4, schmetterling: 6, fisch: 0})) TIERE[t].beine = n;
for (const t of ['frosch', 'huhn', 'biene', 'pinguin', 'krake', 'ente', 'schmetterling', 'fisch']) TIERE[t].ei = true;
const ORTE = ['wald', 'bauernhof', 'savanne', 'meer', 'eis'];

// Brauchen oder wünschen
const BEDARF = { brot: 'a', wasser: 'a', haus: 'a', jacke: 'a', eisbecher: 'b', ball: 'b', ring: 'b' };

// Bildergeschichten: s = Seiten (Bild), q = Fragen (Bilder der Antworten, die erste ist richtig)
const GESCHICHTEN = {
  geld: { s: ['tausch', 'muenzen', 'schein', 'handy'], q: [['muenzen', 'blume', 'wurm'], ['tausch', 'haus', 'ball']] },
  herkunft: { s: ['arbeit', 'brot', 'schein', 'bank', 'spardose'], q: [['arbeit', 'baum', 'sonne'], ['bank', 'ente', 'baum'], ['spardose', 'eisbecher', 'ring']] },
  gold: { s: ['mine', 'gold', 'ring', 'bank'], q: [['mine', 'baum', 'eisbecher'], ['gold', 'blatt', 'brot']] },
  preis: { s: ['brot', 'jacke', 'erdbeere', 'ring', 'muenzen'], q: [['ring', 'blatt', 'gras'], ['erdbeere', 'sonne', 'mond'], ['muenzen', 'ball', 'eisbecher']] },
  biene: { s: ['biene', 'blume', 'apfel', 'schmetterling'], q: [['blume', 'fleisch', 'fisch'], ['apfel', 'ring', 'schluessel'], ['blume', 'ball', 'handy']] },
  winter: { s: ['igel', 'eichhoernchen', 'hase', 'vogel', 'frosch'], q: [['igel', 'huhn', 'kuh'], ['eichhoernchen', 'loewe', 'delfin'], ['vogel', 'elefant', 'maus']] }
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
      },
      preis: {
        s: ['Warum kostet ein Brot Geld? Jemand hat das Korn angebaut, jemand hat es gemahlen und jemand hat das Brot gebacken. Alle bekommen etwas für ihre Arbeit.',
          'Eine Jacke kostet mehr als ein Brot. Sie braucht mehr Stoff und mehr Arbeit, und oft kommt sie von weit her.',
          'Erdbeeren sind billiger, wenn gerade viele reif sind. Gibt es nur wenige, werden sie teurer.',
          'Ein Ring aus Gold ist sehr teuer, weil Gold selten ist und viele Menschen es haben möchten.',
          'Teuer heißt nicht immer besser. Darum lohnt es sich, Preise zu vergleichen und in Ruhe zu überlegen.'],
        q: [['Was ist teuer, weil es selten ist?', 'Ein Ring aus Gold', 'Ein Blatt', 'Gras'], ['Wann sind Erdbeeren billiger?', 'Wenn viele reif sind', 'Wenn die Sonne untergeht', 'Wenn der Mond scheint'], ['Was hilft beim Einkaufen?', 'Preise vergleichen', 'Den größten Ball nehmen', 'Immer das Teuerste nehmen']]
      },
      biene: {
        s: ['Eine Biene fliegt an einem Tag zu sehr vielen Blüten. Dort trinkt sie süßen Nektar.',
          'Dabei bleibt gelber Blütenstaub an ihrem Pelz hängen. Den trägt sie zur nächsten Blüte. Das nennt man bestäuben.',
          'Nur aus bestäubten Blüten werden Äpfel. Ohne Bienen und andere Insekten gäbe es viel weniger Obst.',
          'Auch Schmetterlinge und Hummeln bestäuben Blüten. Du kannst ihnen helfen: Lass Blumen wachsen!'],
        q: [['Was suchen Bienen?', 'Blumen', 'Fleisch', 'Fische'], ['Was wächst, weil Bienen helfen?', 'Äpfel', 'Ringe', 'Schlüssel'], ['Wie kannst du Bienen helfen?', 'Blumen wachsen lassen', 'Ihnen einen Ball geben', 'Sie anrufen']]
      },
      winter: {
        s: ['Im Winter ist es kalt und es gibt wenig zu fressen. Der Igel frisst sich im Herbst dick und schläft dann bis zum Frühling.',
          'Das Eichhörnchen versteckt im Herbst Nüsse und Eicheln. Im Winter sucht es sie wieder. Manche vergisst es, und daraus können neue Bäume wachsen.',
          'Der Hase bleibt wach. Er bekommt ein dickes Winterfell, das ihn warm hält.',
          'Viele Vögel fliegen in warme Länder und kommen im Frühling zurück. Man nennt sie Zugvögel.',
          'Frösche werden im Winter ganz starr. Sie liegen gut versteckt und bewegen sich kaum, bis es wärmer wird.'],
        q: [['Wer schläft den Winter über?', 'Der Igel', 'Das Huhn', 'Die Kuh'], ['Wer versteckt Vorräte?', 'Das Eichhörnchen', 'Der Löwe', 'Der Delfin'], ['Wer fliegt im Winter oft in warme Länder?', 'Viele Vögel', 'Elefanten', 'Mäuse']]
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
      krake: ['', 'Ich habe acht Arme und lebe im Meer.', 'Kraken leben im Meer. Sie haben acht Arme und drei Herzen.'],
      ente: ['', 'Ich bin ein Vogel. Ich watschle, kann schwimmen und auch fliegen.'],
      maus: ['', 'Ich bin klein und grau, habe große Ohren und einen langen dünnen Schwanz.'],
      schmetterling: ['Schmetterlinge trinken Nektar aus Blumen. Ihr Rüssel ist wie ein Strohhalm.', 'Früher war ich eine Raupe. Jetzt habe ich bunte Flügel.'],
      fisch: ['', 'Ich habe Flossen und Schuppen und atme unter Wasser.']
    },
    beine: { 0: 'Fische und Delfine haben keine Beine. Sie schwimmen mit Flossen.', 2: 'Vögel haben zwei Beine und zwei Flügel, auch wenn nicht alle fliegen können.', 4: 'Dieses Tier hat vier Beine, zwei vorne und zwei hinten.', 6: 'Alle Insekten haben sechs Beine. Spinnen haben acht, sie sind keine Insekten.' },
    ei: { a: 'Vögel, Frösche, Insekten, Kraken und die meisten Fische legen Eier. Daraus schlüpfen die Jungen.', b: 'Das ist ein Säugetier. Die Jungen kommen ohne Ei zur Welt und trinken Milch bei der Mutter.' }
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
      },
      preis: {
        s: ['Why does bread cost money? Someone grew the grain, someone ground it and someone baked the bread. They all get something for their work.',
          'A jacket costs more than bread. It needs more material and more work, and it often comes from far away.',
          'Strawberries are cheaper when lots of them are ripe. When there are only a few, they cost more.',
          'A gold ring is very expensive because gold is rare and many people would like to have it.',
          'Expensive does not always mean better. That is why it helps to compare prices and take time to think.'],
        q: [['What is expensive because it is rare?', 'A gold ring', 'A leaf', 'Grass'], ['When are strawberries cheaper?', 'When lots are ripe', 'When the sun goes down', 'When the moon is out'], ['What helps when you go shopping?', 'Comparing prices', 'Taking the biggest ball', 'Always buying the most expensive']]
      },
      biene: {
        s: ['A bee visits lots and lots of flowers in one day. There it drinks sweet nectar.',
          'Yellow pollen sticks to its fur. The bee carries it to the next flower. This is called pollination.',
          'Only pollinated flowers turn into apples. Without bees and other insects there would be much less fruit.',
          'Butterflies and bumblebees pollinate flowers too. You can help them: let flowers grow!'],
        q: [['What do bees look for?', 'Flowers', 'Meat', 'Fish'], ['What grows because bees help?', 'Apples', 'Rings', 'Keys'], ['How can you help bees?', 'Let flowers grow', 'Give them a ball', 'Phone them']]
      },
      winter: {
        s: ['In winter it is cold and there is little to eat. The hedgehog eats a lot in autumn and then sleeps until spring.',
          'The squirrel hides nuts and acorns in autumn. In winter it looks for them again. It forgets some, and new trees can grow from them.',
          'The hare stays awake. It grows a thick winter coat that keeps it warm.',
          'Many birds fly to warm countries and come back in spring. They are called migratory birds.',
          'Frogs become very stiff in winter. They stay well hidden and hardly move until it gets warmer.'],
        q: [['Who sleeps through the winter?', 'The hedgehog', 'The hen', 'The cow'], ['Who hides food?', 'The squirrel', 'The lion', 'The dolphin'], ['Who often flies to warm countries in winter?', 'Many birds', 'Elephants', 'Mice']]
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
      krake: ['', 'I have eight arms and live in the sea.', 'Octopuses live in the sea. They have eight arms and three hearts.'],
      ente: ['', 'I am a bird. I waddle, I can swim and I can fly too.'],
      maus: ['', 'I am small and grey, with big ears and a long thin tail.'],
      schmetterling: ['Butterflies drink nectar from flowers. Their mouth works like a straw.', 'I used to be a caterpillar. Now I have colourful wings.'],
      fisch: ['', 'I have fins and scales and I breathe under water.']
    },
    beine: { 0: 'Fish and dolphins have no legs. They swim with fins.', 2: 'Birds have two legs and two wings, even if not all of them can fly.', 4: 'This animal has four legs, two at the front and two at the back.', 6: 'All insects have six legs. Spiders have eight, so they are not insects.' },
    ei: { a: 'Birds, frogs, insects, octopuses and most fish lay eggs. The young hatch from them.', b: 'This is a mammal. Its young are born without an egg and drink milk from their mother.' }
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
      },
      preis: {
        s: ['Ekmek neden para eder? Biri buğdayı yetiştirdi, biri öğüttü, biri de ekmeği pişirdi. Hepsi emeğinin karşılığını alır.',
          'Bir mont ekmekten pahalıdır. Daha çok kumaş ve daha çok emek ister, çoğu zaman da uzaktan gelir.',
          'Çok çilek olgunlaşınca çilek ucuzlar. Az çilek varsa pahalanır.',
          'Altın yüzük çok pahalıdır, çünkü altın az bulunur ve birçok insan onu ister.',
          'Pahalı olan her zaman daha iyi değildir. Bu yüzden fiyatları karşılaştırmak ve sakince düşünmek iyidir.'],
        q: [['Az bulunduğu için pahalı olan nedir?', 'Altın yüzük', 'Yaprak', 'Ot'], ['Çilek ne zaman daha ucuzdur?', 'Çok çilek olgunlaşınca', 'Güneş batınca', 'Ay çıkınca'], ['Alışverişte ne işe yarar?', 'Fiyatları karşılaştırmak', 'En büyük topu almak', 'Hep en pahalısını almak']]
      },
      biene: {
        s: ['Bir arı bir günde pek çok çiçeğe uçar. Orada tatlı nektar içer.',
          'Bu sırada tüylerine sarı çiçek tozu yapışır. Arı onu bir sonraki çiçeğe taşır. Buna tozlaşma denir.',
          'Sadece tozlaşan çiçekler elmaya dönüşür. Arılar ve diğer böcekler olmasa çok daha az meyve olurdu.',
          'Kelebekler ve yaban arıları da çiçekleri tozlaştırır. Onlara yardım edebilirsin: Bırak çiçekler büyüsün!'],
        q: [['Arılar ne arar?', 'Çiçek', 'Et', 'Balık'], ['Arılar yardım ettiği için ne büyür?', 'Elma', 'Yüzük', 'Anahtar'], ['Arılara nasıl yardım edebilirsin?', 'Çiçeklerin büyümesine izin vererek', 'Onlara top vererek', 'Onları telefonla arayarak']]
      },
      winter: {
        s: ['Kışın hava soğuktur ve yiyecek azdır. Kirpi sonbaharda çok yer, sonra ilkbahara kadar uyur.',
          'Sincap sonbaharda fındık ve palamut saklar. Kışın onları arar. Bazılarını unutur ve onlardan yeni ağaçlar çıkabilir.',
          'Yabani tavşan uyanık kalır. Onu sıcak tutan kalın bir kış kürkü çıkar.',
          'Birçok kuş sıcak ülkelere uçar ve ilkbaharda geri döner. Bunlara göçmen kuş denir.',
          'Kurbağalar kışın kaskatı olur. İyice saklanır ve hava ısınana kadar neredeyse hiç kımıldamazlar.'],
        q: [['Kış boyunca kim uyur?', 'Kirpi', 'Tavuk', 'İnek'], ['Kim yiyecek saklar?', 'Sincap', 'Aslan', 'Yunus'], ['Kışın kim çoğu zaman sıcak ülkelere uçar?', 'Birçok kuş', 'Filler', 'Fareler']]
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
      krake: ['', 'Sekiz kolum var ve denizde yaşarım.', 'Ahtapotlar denizde yaşar. Sekiz kolları ve üç kalpleri vardır.'],
      ente: ['', 'Ben bir kuşum. Paytak yürürüm, yüzerim ve uçabilirim.'],
      maus: ['', 'Küçük ve griyim. Büyük kulaklarım ve uzun ince bir kuyruğum var.'],
      schmetterling: ['Kelebekler çiçeklerden nektar içer. Hortumları pipet gibidir.', 'Eskiden tırtıldım. Şimdi renkli kanatlarım var.'],
      fisch: ['', 'Yüzgeçlerim ve pullarım var, suyun altında nefes alırım.']
    },
    beine: { 0: 'Balıkların ve yunusların bacağı yoktur. Yüzgeçleriyle yüzerler.', 2: 'Kuşların iki bacağı ve iki kanadı vardır, hepsi uçamasa bile.', 4: 'Bu hayvanın dört bacağı var, ikisi önde ikisi arkada.', 6: 'Bütün böceklerin altı bacağı vardır. Örümceklerin sekiz bacağı vardır, onlar böcek değildir.' },
    ei: { a: 'Kuşlar, kurbağalar, böcekler, ahtapotlar ve balıkların çoğu yumurtlar. Yavrular yumurtadan çıkar.', b: 'Bu bir memeli hayvan. Yavruları yumurtasız doğar ve annelerinden süt içer.' }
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
      },
      preis: {
        s: ['لماذا ندفع ثمن الخبز؟ هناك من زرع القمح، ومن طحنه، ومن خبز الخبز. وكلهم يأخذون أجرًا على عملهم.',
          'المعطف أغلى من الخبز. يحتاج إلى قماش أكثر وعمل أكثر، وكثيرًا ما يأتي من بعيد.',
          'تكون الفراولة أرخص عندما ينضج الكثير منها. وعندما تكون قليلة يرتفع ثمنها.',
          'خاتم الذهب غالٍ جدًا، لأن الذهب نادر وكثير من الناس يريدونه.',
          'الغالي ليس دائمًا أفضل. لذلك من المفيد أن نقارن الأسعار ونفكّر بهدوء.'],
        q: [['ما الشيء الغالي لأنه نادر؟', 'خاتم من ذهب', 'ورقة شجر', 'العشب'], ['متى تكون الفراولة أرخص؟', 'عندما ينضج الكثير منها', 'عندما تغرب الشمس', 'عندما يظهر القمر'], ['ماذا يفيدنا عند التسوّق؟', 'مقارنة الأسعار', 'أخذ أكبر كرة', 'شراء الأغلى دائمًا']]
      },
      biene: {
        s: ['تزور النحلة في يوم واحد أزهارًا كثيرة جدًا. وهناك تشرب الرحيق الحلو.',
          'يلتصق غبار الطلع الأصفر بشعرها، فتحمله إلى الزهرة التالية. وهذا يسمّى التلقيح.',
          'الأزهار الملقّحة فقط تصبح تفاحًا. ومن دون النحل والحشرات الأخرى تكون الفاكهة أقل بكثير.',
          'الفراشات والنحل الطنّان تلقّح الأزهار أيضًا. يمكنك مساعدتها: دع الأزهار تنمو!'],
        q: [['عمّ يبحث النحل؟', 'عن الأزهار', 'عن اللحم', 'عن السمك'], ['ماذا ينمو بمساعدة النحل؟', 'التفاح', 'الخواتم', 'المفاتيح'], ['كيف تساعد النحل؟', 'أدع الأزهار تنمو', 'أعطيه كرة', 'أتصل به بالهاتف']]
      },
      winter: {
        s: ['في الشتاء يكون الجو باردًا والطعام قليلًا. يأكل القنفذ كثيرًا في الخريف ثم ينام حتى الربيع.',
          'يخبئ السنجاب المكسرات والبلوط في الخريف، ويبحث عنها في الشتاء. وينسى بعضها فقد تنمو منه أشجار جديدة.',
          'الأرنب البري يبقى مستيقظًا. وينمو له فرو شتوي كثيف يدفئه.',
          'طيور كثيرة تطير إلى بلاد دافئة وتعود في الربيع. وتسمّى الطيور المهاجرة.',
          'تتجمّد حركة الضفادع في الشتاء. تختبئ جيدًا ولا تكاد تتحرك حتى يدفأ الجو.'],
        q: [['من ينام طوال الشتاء؟', 'القنفذ', 'الدجاجة', 'البقرة'], ['من يخبئ الطعام؟', 'السنجاب', 'الأسد', 'الدلفين'], ['من يطير غالبًا إلى بلاد دافئة في الشتاء؟', 'طيور كثيرة', 'الفيلة', 'الفئران']]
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
      krake: ['', 'عندي ثماني أذرع وأعيش في البحر.', 'يعيش الأخطبوط في البحر. له ثماني أذرع وثلاثة قلوب.'],
      ente: ['', 'أنا طائر. أتمايل في مشيي وأستطيع السباحة والطيران.'],
      maus: ['', 'أنا صغير ورمادي، أذناي كبيرتان وذيلي طويل ورفيع.'],
      schmetterling: ['الفراشات تشرب الرحيق من الأزهار. وخرطومها مثل القشّة.', 'كنت دودة صغيرة. والآن عندي أجنحة ملوّنة.'],
      fisch: ['', 'عندي زعانف وقشور وأتنفس تحت الماء.']
    },
    beine: { 0: 'الأسماك والدلافين ليس لها أرجل. إنها تسبح بالزعانف.', 2: 'للطيور رجلان وجناحان، حتى لو لم تكن كلها تطير.', 4: 'لهذا الحيوان أربع أرجل، اثنتان في الأمام واثنتان في الخلف.', 6: 'لكل الحشرات ست أرجل. وللعناكب ثماني أرجل، فهي ليست حشرات.' },
    ei: { a: 'الطيور والضفادع والحشرات والأخطبوط ومعظم الأسماك تضع البيض. ومنه تخرج الصغار.', b: 'هذا حيوان ثديي. تولد صغاره من دون بيض وتشرب الحليب من أمها.' }
  }
};
if (typeof module !== 'undefined') module.exports = { TIERE, ORTE, BEDARF, GESCHICHTEN, WISSEN };
