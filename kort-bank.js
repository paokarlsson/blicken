/* Kort ur Ola Karlssons kortbank «Kortbank kroppsspråk»: 99 kort i elva områden.
 * Texterna till Så är det, Prata om, Gissa mig och Prova är kortbankens egna, liksom källorna och bedömningen av underlaget.
 * Tillagt här: frågan och svaren till varje faktakort, svarsalternativen till Gissa mig och namnen på Prova-korten.
 * omrade är kortbankens område. amne är ämnet i spelet som området hör till. */
const BADA = ['kids', 'vuxen'], VUXEN = ['vuxen'];

export const BANKAMNEN = {
  samtalet: { namn: 'Samtalet', lage: BADA, farg: '#ff9ec4', ljus: '#ffc9df' },          // Prata med händerna, Turordning i samtal, Tystnad
  blandfolk: { namn: 'Bland folk', lage: BADA, farg: '#c8e25f', ljus: '#e0f0a3' },       // Hälsningar, Hiss, buss och kö, Första intryck
  olika: { namn: 'Olika sätt', lage: BADA, farg: '#8fa8ff', ljus: '#c2cfff' },           // Olika sätt att fungera, Hörselnedsättning
  kanslor: { namn: 'Känslor och gränser', lage: BADA, farg: '#f3a6a0', ljus: '#fad0cc' }, // Stress och trygghet, Gränser och samtycke, Tröst
};
const HAND = 'Prata med händerna', HALS = 'Hälsningar', TUR = 'Turordning i samtal', BUSS = 'Hiss, buss och kö', TYST = 'Tystnad', INTR = 'Första intryck',
  OLIK = 'Olika sätt att fungera', HORS = 'Hörselnedsättning', STRE = 'Stress och trygghet', GRAN = 'Gränser och samtycke', TROS = 'Tröst';
const AMNE = { [HAND]: 'samtalet', [TUR]: 'samtalet', [TYST]: 'samtalet', [HALS]: 'blandfolk', [BUSS]: 'blandfolk', [INTR]: 'blandfolk', [OLIK]: 'olika', [HORS]: 'olika', [STRE]: 'kanslor', [GRAN]: 'kanslor', [TROS]: 'kanslor' };
/** Bakgrundsscen till faktakorten, per område. */
const SCEN = { [HAND]: 'motet', [HALS]: 'krocken', [TUR]: 'avbrottet', [BUSS]: 'fornara', [TYST]: 'tystnaden', [INTR]: 'd-blick', [OLIK]: 'd-publik', [HORS]: 'd-jag', [STRE]: 'detarbra', [GRAN]: 'fornara', [TROS]: 'radet' };

/* Så är det, med källa: [id, område, text, underlag, källa, länk, fråga, svar, rätt, läge] */
const SA_AR_DET = [
  ['b-blind', HAND, 'Även den som är blind från födseln gestikulerar, till och med i samtal med någon som inte heller ser.', 'Liten studie', 'Iverson & Goldin-Meadow 1998, Nature', 'https://ideas.repec.org/a/nat/nature/v396y1998i6708d10.1038_24300.html',
    'Gestikulerar den som är blind från födseln?', ['Nej, gester lär man sig genom att titta', 'Ja, även i samtal med någon som inte heller ser', 'Bara i samtal med seende'], 1],
  ['b-sprak', HAND, 'Språket formar gesterna. Blinda och seende som talar samma språk rör händerna på liknande sätt.', 'Enstaka studie', 'Özçalışkan, Lucero & Goldin-Meadow, enligt APS', 'https://www.psychologicalscience.org/?p=121902',
    'Vad formar hur vi rör händerna när vi pratar?', ['Bara det vi har sett andra göra', 'Språket vi talar', 'Ingenting, alla gör likadant'], 1],
  ['b-avlasta', HAND, 'Händerna kan avlasta huvudet. Folk mindes fler ord och bokstäver när de fick gestikulera medan de förklarade ett mattetal.', 'Flera studier', 'Goldin-Meadow m.fl. 2001, Psychological Science', 'https://www.colgate.edu/media/12931/download',
    'Du förklarar ett mattetal och ska samtidigt minnas en rad ord. Vad hjälper?', ['Att hålla händerna stilla', 'Att gestikulera', 'Att blunda'], 1],
  ['b-handslag', HALS, 'Ett handslag betyder olika mycket. I en studie höjde det intrycket mer hos västerländska deltagare än hos östasiatiska.', 'Enstaka studie', 'Katsumi m.fl. 2017, Journal of Nonverbal Behavior', 'https://dolcoslab.beckman.illinois.edu/sites/default/files/Katsumi_etal_2017_JoNB_Handshake-EthnicityGender.pdf',
    'Gör ett handslag lika gott intryck på alla?', ['Ja, det är likadant överallt', 'Nej, i en studie betydde det mer för västerländska deltagare än för östasiatiska', 'Nej, det gör aldrig något intryck'], 1],
  ['b-handslag2', HALS, 'Ett handslag före mötet gjorde att folk bedömde mötet mer positivt i ett försök med tecknade figurer.', 'Enstaka studie', 'Dolcos m.fl. 2012, enligt Beckman Institute', 'https://beckman.illinois.edu/news/article/2012/10/19/833c5312-07dc-499e-b192-941f95db727b',
    'Tecknade figurer skakade hand före ett möte. Hur bedömde folk mötet?', ['Mer positivt', 'Likadant', 'Som stelare'], 0],
  ['b-turer', TUR, 'I tio undersökta språk från hela världen försöker folk undvika både långa tystnader och att prata i mun på varandra.', 'Större studie', 'Stivers m.fl. 2009, PNAS', 'https://pubmed.ncbi.nlm.nih.gov/19553212/',
    'Vad försöker folk undvika i samtal, i tio undersökta språk?', ['Bara långa tystnader', 'Bara att prata i mun på varandra', 'Både och'], 2],
  ['b-tempo', TUR, 'Samtalstempot skiljer sig mellan språk, men bara lite. Snittpausen i varje språk låg inom en kvarts sekund från genomsnittet.', 'Större studie', 'Stivers m.fl. 2009, PNAS', 'https://forms.mpi.nl/node/50939',
    'Hur mycket skiljer sig samtalstempot mellan olika språk?', ['Väldigt mycket', 'Bara lite, som mest en kvarts sekund från genomsnittet', 'Inte alls'], 1],
  ['b-buss', BUSS, 'En forskare åkte långfärdsbuss i USA i flera år. Den starkaste oskrivna regeln: sätt dig inte bredvid någon om det finns andra platser.', 'Fältstudie', 'Kim 2012, Symbolic Interaction', 'https://www.eurekalert.org/news-releases/919445',
    'Vilken är den starkaste oskrivna regeln på långfärdsbussen, enligt en forskare som åkte i flera år?', ['Prata inte i telefon', 'Sätt dig inte bredvid någon om det finns andra platser', 'Ät inte ombord'], 1],
  ['b-pendlare', BUSS, 'Pendlare i Chicago trodde att det skulle vara trist att prata med en främling. De som gjorde det fick en trevligare resa än de som satt tysta.', 'Flera försök', 'Epley & Schroeder 2014, JEP: General', 'https://faculty.haas.berkeley.edu/jschroeder/Publications/Epley%26Schroeder2014.pdf',
    'Pendlare i Chicago fick prata med en främling på vägen. Hur blev resan?', ['Tristare, precis som de trodde', 'Trevligare, tvärtemot vad de trodde', 'Ingen skillnad'], 1],
  ['b-london', BUSS, 'Även pendlare i London hade en trevligare resa när de pratade med en främling, och de lärde sig mer.', 'Fältförsök', 'Hello, stranger? 2022, JEP: General', 'https://pubmed.ncbi.nlm.nih.gov/34618536/',
    'Blev resan trevligare även för pendlare i London som pratade med en främling?', ['Ja, och de lärde sig mer', 'Nej, där blev det bara stelt', 'Det har ingen undersökt'], 0],
  ['b-fyra', TYST, 'Fyra sekunders tystnad räckte i ett försök för att folk skulle känna sig mer avvisade, trots att de inte lade märke till pausen.', 'Enstaka studie', 'Koudenburg m.fl. 2011', 'https://core.ac.uk/download/232372586.pdf',
    'Hur lång tystnad räckte i ett försök för att folk skulle känna sig mer avvisade?', ['Fyra sekunder', 'Tjugo sekunder', 'En minut'], 0],
  ['b-pauser', TYST, 'Långa pauser är oftare stela mellan främlingar. Mellan vänner rymmer de mer äkta skratt.', 'Enstaka studie', 'Templeton m.fl. 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9985966',
    'När rymmer långa pauser mest äkta skratt?', ['Mellan främlingar', 'Mellan vänner', 'Aldrig'], 1],
  ['b-tiondel', INTR, 'En tiondels sekund räcker för att bilda sig en uppfattning om ett ansikte.', 'Flera försök', 'Willis & Todorov 2006, Psychological Science', 'https://pubmed.ncbi.nlm.nih.gov/16866745/',
    'Hur lång tid räcker för att bilda sig en uppfattning om ett ansikte?', ['En tiondels sekund', 'Tio sekunder', 'En minut'], 0],
  ['b-saker', INTR, 'Mer tid gör oss säkrare på vårt första intryck, men ändrar det inte särskilt mycket. Säker är inte samma sak som rätt.', 'Flera försök', 'Willis & Todorov 2006, Psychological Science', 'https://pubmed.ncbi.nlm.nih.gov/16866745/',
    'Vad händer med första intrycket när vi får titta längre?', ['Det ändras helt', 'Vi blir säkrare, men ändrar oss inte särskilt mycket', 'Vi blir mer osäkra'], 1],
  ['b-film', INTR, 'Autistiska personer fick sämre första omdömen på film. När folk bara fick läsa vad de sagt försvann skillnaden.', 'Tre delstudier', 'Sasson m.fl. 2017, Scientific Reports', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5286449',
    'Autistiska personer fick sämre första omdömen på film. Vad hände när folk bara fick läsa vad de sagt?', ['Skillnaden försvann', 'Skillnaden blev större', 'Ingenting ändrades'], 0],
  ['b-tittabort', OLIK, 'Många tittar bort när de tänker. Det gör svaren bättre, inte sämre.', 'Flera studier', 'Doherty-Sneddon m.fl. 2012', 'https://nrl.northumbria.ac.uk/id/eprint/4035',
    'Många tittar bort när de tänker. Vad händer med svaren?', ['De blir sämre', 'De blir bättre', 'Ingen skillnad'], 1],
  ['b-stilar', OLIK, 'Autistiska personer förde information vidare bra till varandra. Det gick sämre i blandade par. Missförstånd kan alltså uppstå mellan två stilar, inte i en person.', 'Enstaka studie', 'Crompton m.fl. 2020, Autism', 'https://journals.sagepub.com/doi/ref/10.1177/1362361320919286',
    'Autistiska personer förde information vidare bra till varandra. När gick det sämre?', ['I blandade par', 'När de var trötta', 'Aldrig'], 0],
  ['b-mycket', OLIK, 'En del autistiska vuxna beskriver det som för mycket på en gång att prata och samtidigt hålla koll på blick och gester.', 'Analys av foruminlägg', 'Studie i PLOS One 2025, enligt Drexel University', 'https://drexel.edu/news/archive/2025/july/autistic-adults-overwhelmed-by-nonverbal-social-cues',
    'Vad beskriver en del autistiska vuxna som för mycket på en gång?', ['Att prata och samtidigt hålla koll på blick och gester', 'Att sitta tyst bredvid någon', 'Att skriva i stället för att prata'], 0],
  ['b-teckensprak', HORS, 'Svenskt teckenspråk är ett eget språk med egna tecken och egen grammatik. Det är inte kroppsspråk.', 'Fakta från organisation', 'Sveriges Dövas Riksförbund', 'https://sdr.org/wp-content/uploads/2024/06/foraldrahandbok-coda.pdf',
    'Är svenskt teckenspråk en sorts kroppsspråk?', ['Ja', 'Nej, det är ett eget språk med egen grammatik', 'Det är svenska med händerna'], 1],
  ['b-ropa', HORS, 'Ropa inte. Tala tydligt i normal samtalston, ansikte mot ansikte, och håll inte handen för munnen.', 'Råd från organisation', 'Hörselskadades Riksförbund', 'https://hrf.se/app/uploads/2016/09/HRFsamtalssmart2022.pdf',
    'Hur pratar du bäst med någon som hör dåligt?', ['Ropar', 'Tydligt i normal samtalston, ansikte mot ansikte', 'Viskar nära örat'], 1],
  ['b-fanga', HORS, 'Fånga uppmärksamheten innan du börjar prata, till exempel med en vinkning.', 'Råd från organisation', 'Hörselskadades Riksförbund', 'https://hrf.se/app/uploads/sites/2/2026/06/Samtal-som-hors_folder_digital.pdf',
    'Vad gör du först när du ska prata med någon som hör dåligt?', ['Fångar uppmärksamheten, till exempel med en vinkning', 'Höjer rösten', 'Ingenting särskilt'], 0],
  ['b-pilla', STRE, 'Att pilla, klia sig eller bita på naglarna kan vara tecken på stress. I en studie uppfattades de som gjorde det som mer stressade.', 'Enstaka studie', 'Whitehouse m.fl. 2022', 'https://researchportal.port.ac.uk/en/publications/signal-value-of-stress-behaviour/',
    'Hur uppfattades de som pillade, kliade sig eller bet på naglarna i en studie?', ['Som mer stressade', 'Som uttråkade', 'Som oärliga'], 0],
  ['b-omtyckt', STRE, 'Att se stressad ut behöver inte vara pinsamt. De som visade mer stress blev mer omtyckta av dem som tittade på filmerna.', 'Enstaka studie', 'Whitehouse m.fl. 2022', 'https://core.ac.uk/download/518153987.pdf',
    'Vad tyckte de som tittade om personerna som visade mer stress?', ['De blev mindre omtyckta', 'De blev mer omtyckta', 'Ingen skillnad'], 1],
  ['b-klada', STRE, 'Folk är olika bra på att se stress hos andra. Pillande kan också vara vana, koncentration eller bara klåda.', 'Enstaka studie', 'Whitehouse m.fl. 2022', 'https://researchportal.port.ac.uk/en/publications/signal-value-of-stress-behaviour/',
    'Betyder pillande alltid stress?', ['Ja', 'Nej, det kan vara vana, koncentration eller bara klåda', 'Bara hos vuxna'], 1],
  ['b-lag', GRAN, 'I svensk lag måste sex vara frivilligt. Att någon fryser och inte får fram ett nej är inte frivillighet.', 'Svensk lag', 'Nationellt centrum för kvinnofrid', 'https://www.uu.se/centrum/nck/kunskapsbank-om-vald/fakta-och-forskning-om-vald/sexualbrottslagstiftningen',
    'Någon fryser och får inte fram ett nej. Vad säger svensk lag?', ['Det räknas som frivilligt', 'Det är inte frivillighet', 'Lagen säger inget om det'], 1, VUXEN],
  ['b-protest', GRAN, 'Att någon inte protesterar visar inte att personen vill. Forskare avråder från att tolka det som samtycke.', 'Flera studier', 'Studie om samtycke i par', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9196330',
    'Någon protesterar inte. Vad visar det?', ['Att personen vill', 'Inte att personen vill', 'Att personen är blyg'], 1, VUXEN],
  ['b-beroring', TROS, 'Beröring kan lindra smärta, oro och nedstämdhet, visar en sammanvägning av 137 studier. Det gäller i snitt, inte för alla.', 'Metaanalys', 'Packheiser m.fl. 2024, Nature Human Behaviour', 'https://pubmed.ncbi.nlm.nih.gov/38589702/',
    'Vad visar en sammanvägning av 137 studier om beröring?', ['Att den kan lindra smärta, oro och nedstämdhet', 'Att den inte gör någon skillnad', 'Att den hjälper alla lika mycket'], 0],
  ['b-kramdag', TROS, 'De som fick en kram samma dag som ett bråk mådde lite bättre. Studien visar ett samband, inte att det var kramen som hjälpte.', 'Dagboksstudie', 'Murphy m.fl. 2018, PLoS ONE', 'https://pubmed.ncbi.nlm.nih.gov/30281606/',
    'Hur mådde de som fick en kram samma dag som ett bråk?', ['Lite bättre', 'Lite sämre', 'Precis likadant'], 0],
];
export const BANKFAKTA = Object.fromEntries(SA_AR_DET.map(([id, , text, underlag, kalla, url]) => [id, { text, underlag, kalla, url }]));
export const BANKFAKTAKORT = SA_AR_DET.map(([id, omrade, , , , , fraga, svar, ratt, lage = BADA]) =>
  ({ id: 'q-' + id, fakta: id, amne: AMNE[omrade], omrade, lage, scen: Object.fromEntries(lage.map((l) => [l, SCEN[omrade]])), fraga, svar, ratt }));

/* Så är det utan källa: spelets egna regler. De visas under Läs mer på områdets Prata om-kort och på sidan Om spelet. */
export const REGLER = {
  [HALS]: 'Ingen är skyldig någon en kram. En vinkning är också en hälsning.',
  [TUR]: 'Man kan bli avbruten av iver, inte bara av ointresse. Fråga vilket det var.',
  [TYST]: 'Tystnad kan betyda eftertanke, trötthet, trygghet eller ilska. Den säger inte själv vilket.',
  [GRAN]: 'Är du osäker, fråga. Tyst eller stel är inte ett ja.',
  [TROS]: 'Det som tröstar dig kanske inte tröstar någon annan. Fråga: vill du ha en kram, sällskap eller vara i fred?',
};

/* Prata om: [område, fråga] */
export const BANKPRATA = [
  [HAND, 'Vilken gest använder du oftast utan att tänka på det?'], [HAND, 'Finns det en gest som betydde något särskilt hemma hos dig?'],
  [HALS, 'Du sträcker fram handen, den andra går in för kram. Vad gör du?'], [HALS, 'Hur hälsade man i din familj när du var liten?'], [HALS, 'Du möter en bekant i andra änden av en lång korridor. När börjar du titta?'],
  [TUR, 'Hur märker man att du vill säga något?'], [TUR, 'Är det oartigt att avbryta, eller ett tecken på engagemang?'], [TUR, 'Hur visar du att du vill gå hem?'],
  [BUSS, 'Bussen är halvtom och någon sätter sig bredvid dig. Vad tänker du?'], [BUSS, 'Vart tittar du i en full hiss?'], [BUSS, 'Hur visar du att du inte vill prata, utan att vara otrevlig?'],
  [TYST, 'Vem kan du vara tyst med?'], [TYST, 'Vad betydde tystnad hemma hos dig?'], [TYST, 'När är tystnad ett svar?'],
  [INTR, 'Vad tror folk om dig som inte stämmer?'], [INTR, 'Berätta om någon du hade fel om från början.'], [INTR, 'Vad lägger du märke till först hos någon ny?'],
  [OLIK, 'Vad i ditt kroppsspråk missförstås oftast?'], [OLIK, 'Hur ser det ut när du verkligen lyssnar?'], [OLIK, 'Vad önskar du att folk sa rakt ut i stället för att visa?'],
  [HORS, 'Vad gör ett samtal lätt att följa för dig?'], [HORS, 'Har du låtsats höra? Vad hände?'], [HORS, 'Hur kan ett sällskap göra så att alla hänger med när många pratar?'],
  [STRE, 'Hur märks det först på dig att du är stressad?'], [STRE, 'Vad vill du att andra gör då? Vad vill du absolut inte?'], [STRE, 'Vad får dig att slappna av i ett rum med nya människor?'],
  [GRAN, 'Hur visar du nej utan ord? Brukar folk förstå?'], [GRAN, 'Hur vill du att någon frågar innan de kramar dig?'], [GRAN, 'Vad är ett bra sätt att ta emot ett nej?'],
  [TROS, 'Vad gjorde någon som verkligen hjälpte dig när du var ledsen?'], [TROS, 'Vad säger folk för att trösta som inte hjälper dig?'], [TROS, 'Vill du bli sedd när du gråter, eller lämnad i fred?'],
].map(([omrade, text], i) => ({ id: 'p-bank' + (i + 1), amne: AMNE[omrade], omrade, lage: BADA, text }));

/* Gissa mig: [område, fråga, svar]. Frågan är i jag-form: huvudpersonen svarar om sig själv, de andra gissar. */
export const BANKJAG = [
  [HAND, 'Pratar jag mest med händerna, ansiktet eller rösten?', ['Händerna', 'Ansiktet', 'Rösten']],
  [HAND, 'Vad gör mina händer när jag ljuger om en överraskning?', ['Gömmer sig i fickorna', 'Pillar på något', 'Viftar mer än vanligt', 'Ingenting, det är ansiktet som skvallrar']],
  [HALS, 'Kram, hand, nick eller vinkning: vad väljer jag helst med någon ny?', ['Kram', 'Hand', 'Nick', 'Vinkning']],
  [HALS, 'Hur säger jag hejdå: snabbt, i omgångar eller genom att smita?', ['Snabbt', 'I omgångar', 'Genom att smita']],
  [TUR, 'Avbryter jag, väntar jag eller ger jag upp?', ['Avbryter', 'Väntar', 'Ger upp']],
  [TUR, 'Hur ser jag ut när jag har slutat lyssna?', ['Blicken försvinner i fjärran', 'Jag nickar lite för ofta', 'Mobilen åker fram', 'Det syns inte alls']],
  [BUSS, 'Någon tränger sig i kön. Säger jag till, blänger jag eller låtsas jag inget?', ['Säger till', 'Blänger', 'Låtsas inget']],
  [BUSS, 'Var sätter jag mig helst på en tom buss?', ['Längst fram', 'I mitten', 'Längst bak', 'Närmast dörren']],
  [TYST, 'Fyller jag en paus eller låter jag den vara?', ['Fyller den', 'Låter den vara']],
  [TYST, 'Blir jag tyst när jag är arg, trött eller nöjd?', ['Arg', 'Trött', 'Nöjd']],
  [INTR, 'Verkar jag blyg, bestämd eller lugn första gången man ses?', ['Blyg', 'Bestämd', 'Lugn']],
  [INTR, 'Vad är det mest missvisande med mitt ansikte i vila?', ['Jag ser arg ut', 'Jag ser ledsen ut', 'Jag ser uttråkad ut', 'Jag ser gladare ut än jag är']],
  [OLIK, 'Koncentrerar jag mig bäst stilla, i rörelse eller med något i händerna?', ['Stilla', 'I rörelse', 'Med något i händerna']],
  [OLIK, 'Är ögonkontakt lätt, jobbigt eller olika från dag till dag för mig?', ['Lätt', 'Jobbigt', 'Olika från dag till dag']],
  [HORS, 'Vad gör jag när jag inte uppfattade: frågar, nickar eller gissar?', ['Frågar', 'Nickar', 'Gissar']],
  [HORS, 'Vilken plats vid bordet väljer jag för att höra eller se bäst?', ['Mitt på långsidan', 'Vid kortändan', 'Med ryggen mot väggen', 'Närmast den som pratar tystast']],
  [STRE, 'Pratar jag mer eller mindre när jag är stressad?', ['Mer', 'Mindre']],
  [STRE, 'Vad gör min kropp när jag känner mig trygg?', ['Axlarna sjunker', 'Jag tar mer plats', 'Jag blir pratigare', 'Jag blir stilla']],
  [GRAN, 'Säger jag nej direkt, senare eller inte alls?', ['Direkt', 'Senare', 'Inte alls']],
  [GRAN, 'Hur nära får en bekant stå innan jag backar?', ['En armlängd', 'En halv armlängd', 'Axel mot axel går bra', 'Jag backar aldrig, jag lider i tysthet']],
  [TROS, 'Kram, te, goda råd eller tystnad: vad vill jag helst ha?', ['Kram', 'Te', 'Goda råd', 'Tystnad']],
  [TROS, 'Hur märker man att jag är ledsen fast jag säger att det är lugnt?', ['Jag blir tyst', 'Jag blir överdrivet glad', 'Jag drar mig undan', 'Rösten avslöjar mig']],
].map(([omrade, text, svar], i) => ({ id: 'j-bank' + (i + 1), amne: AMNE[omrade], omrade, lage: BADA, text, svar }));

/* Prova: [område, namn, vilka (1 eller 'alla'), sekunder, text]. Ingen poäng: man provar, och går vidare. {1} blir spelarens namn. */
export const BANKPROVA = [
  [HAND, 'Spiraltrappan', 1, 0, '{1}: beskriv en spiraltrappa utan att röra händerna. Gör sedan om det med händerna fria.'],
  [HAND, 'Gårdagen', 1, 30, '{1}: visa vad du gjorde i går, utan ord. De andra gissar.'],
  [HALS, 'Kvällens hälsning', 'alla', 0, 'Hitta på en egen hälsning för kvällen. Ingen beröring behövs.'],
  [TUR, 'Historien', 'alla', 60, 'Berätta en historia ihop, en mening var. Lämna över turen utan ord.'],
  [BUSS, 'Hissen', 'alla', 30, 'Spela en hiss med fyra främlingar i 30 sekunder. Vad gjorde alla med blicken?'],
  [TYST, 'Tjugo sekunder', 'alla', 20, 'Sitt tysta i 20 sekunder tillsammans. Berätta sedan när det blev konstigt, om det blev det.'],
  [INTR, 'Första intrycket', 1, 0, '{1}: skriv ner ett första intryck av dig själv. Jämför med vad de andra trodde, om du vill veta.'],
  [OLIK, 'Sida vid sida', 'alla', 120, 'Prata två minuter utan krav på ögonkontakt, till exempel sida vid sida. Var något lättare?'],
  [HORS, 'Rummet', 'alla', 0, 'Se er omkring: går det att byta plats, tända eller sänka musiken så att alla hänger med bättre?'],
  [STRE, 'Soffläget', 'alla', 0, 'Sänk axlarna och sitt som du sitter hemma i soffan. Vad ändrades?'],
  [GRAN, 'Kakan', 'alla', 0, 'Öva på att säga nej till något litet: ”Vill du ha en kaka?” Svaret är alltid ”okej”.'],
  [TROS, 'Bruksanvisningen', 1, 0, '{1}: skriv en bruksanvisning på tre rader: så tröstar du mig.'],
].map(([omrade, namn, antal, tid, text], i) => ({ id: 'u-bank' + (i + 1), amne: AMNE[omrade], omrade, lage: BADA, namn, antal, tid, avgor: 'ingen', prova: true, text }));
