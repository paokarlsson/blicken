/* Ämnen, fakta med källor och alla kort som inte är tolkningsscener: faktakort, charader, Vem i rummet och utmaningar.
 * lage säger i vilka lägen ett kort får vara med. Allt som är märkt kids ska fungera för 10–14-åringar. */
import { BANKAMNEN, BANKFAKTA, BANKFAKTAKORT, BANKPRATA, BANKJAG, BANKPROVA, REGLER } from './kort-bank.js';
const BADA = ['kids', 'vuxen'], VUXEN = ['vuxen'], KIDS = ['kids'];

export const AMNEN = {
  karlek: { namn: 'Kärlek', lage: VUXEN, farg: '#f2485b', ljus: '#ff868c' },
  jobbet: { namn: 'Jobbet', lage: VUXEN, farg: '#74bfff', ljus: '#abd9ff' },
  gymmet: { namn: 'Gymmet', lage: VUXEN, farg: '#8ee0b4', ljus: '#bff1d6' },
  kompisar: { namn: 'Kompisar', lage: BADA, farg: '#ffc21a', ljus: '#ffdd78' },
  slakten: { namn: 'Släkten', lage: BADA, farg: '#ff8f5a', ljus: '#ffb794' },
  familjen: { namn: 'Familjen', lage: BADA, farg: '#c9a6ff', ljus: '#e2d0ff' },
  skolan: { namn: 'Skolan', lage: KIDS, farg: '#74bfff', ljus: '#abd9ff' },
  idrotten: { namn: 'Idrotten', lage: KIDS, farg: '#8ee0b4', ljus: '#bff1d6' },
  missar: { namn: 'Missförstånd', lage: BADA, farg: '#45d0c1', ljus: '#a4ece4' },
};

/* ------------------------------------------------------------------ fakta
 * text visas i vuxenläget och kids (om den finns) i kidsläget. Varje påstående ska gå att hitta i källan. */
export const FAKTA = {
  blick: { text: 'Hur länge är lagom? När nästan 500 museibesökare fick möta filmade blickar kändes drygt tre sekunder bäst. De allra flesta föredrog mellan två och fem sekunder.',
    kalla: 'Binetti m.fl. 2016, Royal Society Open Science', url: 'https://doi.org/10.1098/rsos.160086' },
  flort: { text: 'Flört är svår att se. I ett försök upptäckte folk bara 28 procent av gångerna att den andra flörtade. När den andra inte flörtade hade de däremot rätt i över 80 procent av fallen.',
    kalla: 'Hall, Xing & Brooks 2015, Communication Research', url: 'https://news.ku.edu/news/article/2014/06/03/flirting-hard-detect-study-finds' },
  signaler: { text: 'Psykologen Monica Moore räknade till 52 olika flörtsignaler hos kvinnor på barer och fester. De som signalerade ofta blev uppvaktade mer än de som ansågs snyggare men signalerade sällan.',
    kalla: 'Moore 1985; Moore & Butler 1989', url: 'https://www.psychologytoday.com/us/articles/199901/the-new-flirting-game' },
  'karleksspråk': { text: 'De fem kärleksspråken har sålt miljontals böcker. Men när forskare gick igenom studierna fanns inget stöd för att var och en har ett eget språk. Folk mår bra av alla sorters kärlek.',
    kalla: 'Impett, Park & Muise 2024, Current Directions in Psychological Science', url: 'https://journals.sagepub.com/doi/10.1177/09637214231217663' },
  beroring: { text: 'Främlingar som bara fick röra vid varandras underarm, utan att se varandra, kunde förmedla ilska, rädsla, avsky, kärlek, tacksamhet och medkänsla klart bättre än slumpen.',
    kids: 'En hand kan säga mycket. Främlingar som bara fick röra vid varandras arm, utan att se varandra, kunde gissa om beröringen betydde ilska, rädsla, tack eller tröst.',
    kalla: 'Hertenstein m.fl. 2006, Emotion', url: 'https://www.depauw.edu/site/learn/lab/publications/documents/touch/2006_Touch_Touch_communicates_distinct_emotions.pdf' },
  beroringskarta: { text: 'Ju närmare relation, desto större del av kroppen får den andra röra vid. Det visade en studie med 1 368 personer i fem europeiska länder.',
    kids: 'Du bestämmer vem som får röra dig. Forskare har frågat över tusen personer: ju bättre man känner någon, desto mer känns okej. Att inte vilja kramas är helt normalt.',
    kalla: 'Suvilehto m.fl. 2015, PNAS', url: 'https://doi.org/10.1073/pnas.1519231112' },
  logn: { text: 'Världens vanligaste tro om lögnare är att de tittar bort. Forskningen hittar nästan inget sådant samband. Människor avgör lögn eller sanning rätt i 54 procent av fallen, knappt bättre än att singla slant.',
    kids: 'Nästan alla tror att den som ljuger tittar bort. Men forskare hittar inget sådant samband. Folk gissar rätt om lögn och sanning ungefär varannan gång, som att singla slant.',
    kalla: 'Bond & DePaulo 2006; Global Deception Research Team 2006', url: 'https://pubmed.ncbi.nlm.nih.gov/16859438/' },
  kraftpose: { text: 'Kraftposen sades höja testosteronet. En större upprepning med 200 personer fann ingen effekt på hormoner eller beteende, bara att folk kände sig lite mäktigare. En av forskarna bakom idén tror inte längre på den.',
    kalla: 'Ranehill m.fl. 2015; Carney 2016', url: 'https://faculty.haas.berkeley.edu/dana_carney/pdf_my%20position%20on%20power%20poses.pdf' },
  ansikte: { text: 'Går känslor att läsa i ansiktet? Inte säkert. I en stor forskningsgenomgång såg arga människor arga ut bara omkring 30 procent av gångerna, och ett leende kan betyda annat än glädje.',
    kids: 'Man kan inte se säkert på någon hur den mår. Arga människor ser arga ut bara ungefär var tredje gång, och ett leende betyder inte alltid glad. Det säkraste är att fråga.',
    kalla: 'Barrett m.fl. 2019, Psychological Science in the Public Interest', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6640856' },
  kors: { text: 'Armarna i kors måste inte betyda nej. I ett försök kämpade studenter med armarna i kors nästan dubbelt så länge med en olöslig uppgift som de som hade händerna i knät.',
    kids: 'Armarna i kors måste inte betyda sur. I ett försök kämpade de som satt med armarna i kors nästan dubbelt så länge med en omöjlig uppgift. Det kan betyda att man koncentrerar sig.',
    kalla: 'Friedman & Elliot 2008, European Journal of Social Psychology', url: 'https://www.bps.org.uk/research-digest/fold-your-arms-boost-your-performance' },
  le: { text: 'Kan man le sig gladare? Lite. När 3 878 personer i 19 länder fick härma ett leende blev de en aning gladare. Effekten är liten och ersätter ingenting annat.',
    kalla: 'Coles m.fl. 2022, Nature Human Behaviour', url: 'https://doi.org/10.1038/s41562-022-01458-9' },
  nick: { text: 'En nick gör skillnad. Datoranimerade figurer som nickade bedömdes som ungefär 30 procent mer sympatiska och 40 procent lättare att närma sig än de som stod still eller skakade på huvudet.',
    kids: 'En nick gör skillnad. Tecknade figurer som nickade verkade mycket trevligare och lättare att gå fram till än de som stod still eller skakade på huvudet.',
    kalla: 'Osugi & Kawahara 2017, Perception', url: 'https://www.global.hokudai.ac.jp/blog/nodding-raises-likability-and-approachability/' },
  spegling: { text: 'Vi härmar varandra utan att märka det: hållning, gester, till och med fotvipp. Och den som blir härmad tycker bättre om den som härmar.',
    kalla: 'Chartrand & Bargh 1999, Journal of Personality and Social Psychology', url: 'https://pubmed.ncbi.nlm.nih.gov/10402679/' },
  mehrabian: { text: 'Siffrorna 7, 38 och 55 procent kommer från två små försök på 1960-talet om känslor i enstaka ord. Forskaren själv, Albert Mehrabian, säger att de inte gäller vanliga samtal.',
    kalla: 'Mehrabian, enligt Big Think', url: 'https://bigthink.com/the-learning-curve/the-7-38-55-rule-debunking-the-golden-ratio-of-conversation' },
  stralkastare: { text: 'Vi tror att alla ser oss. Studenter som fick bära en pinsam t-shirt gissade att ungefär hälften i rummet lade märke till den. I verkligheten var det ungefär en av fyra.',
    kids: 'Det känns som att alla tittar, men så är det inte. Studenter som fick ha på sig en pinsam tröja trodde att hälften i rummet såg den. Det var bara ungefär en av fyra.',
    kalla: 'Gilovich, Medvec & Savitsky 2000, Journal of Personality and Social Psychology', url: 'https://pubmed.ncbi.nlm.nih.gov/10707330/' },
  forakt: { text: 'Parforskaren John Gottman pekar ut förakt som det starkaste varningstecknet i en relation. Dit räknar han himlande ögon, hån och fnysningar.',
    kalla: 'Gottman Institute', url: 'https://www.gottman.com/blog/this-one-thing-is-the-biggest-predictor-of-divorce/' },
  vanda: { text: 'Små kontaktförsök räknas. I Gottmans studie av nygifta hade de som höll ihop efter sex år svarat på varandras försök 86 procent av gångerna. De som skilde sig: 33 procent.',
    kalla: 'Gottman Institute, enligt Fortune', url: 'https://fortune.com/well/article/predict-divorce-communication-style-gottman-institute/' },
  skratt: { text: 'Skratt handlar mer om sällskap än om skämt. Vi skrattar ungefär 30 gånger oftare ihop med andra än ensamma, och bara 10–15 procent av skratten kommer efter något som faktiskt är roligt.',
    kids: 'Skratt handlar mer om kompisar än om skämt. Vi skrattar ungefär 30 gånger oftare tillsammans med andra än ensamma, och oftast åt helt vanliga saker.',
    kalla: 'Provine 2000, enligt APA Monitor', url: 'https://www.apa.org/monitor/jun06/laughing' },
  skratt2: { text: 'Den som pratar skrattar mest: ungefär 46 procent oftare än de som lyssnar.',
    kalla: 'Provine 2000, enligt APA Monitor', url: 'https://www.apa.org/monitor/jun06/laughing' },
  gasp: { text: 'Gäspningar smittar mest mellan dem som står varandra nära: först familjen, sedan vänner, sedan bekanta och sist främlingar.',
    kalla: 'Norscia & Palagi 2011, PLoS ONE', url: 'https://doi.org/10.1371/journal.pone.0028472' },
  utanfor: { text: 'Att bli utestängd gör ont på riktigt. När försökspersoner frystes ut ur ett enkelt bollspel på datorn reagerade områden i hjärnan som också är aktiva vid kroppslig smärta.',
    kids: 'Att bli utanför gör ont på riktigt. När människor stängdes ute ur ett enkelt bollspel på datorn reagerade hjärnan ungefär som när man slår sig.',
    kalla: 'Eisenberger, Lieberman & Williams 2003, Science', url: 'https://pubmed.ncbi.nlm.nih.gov/14551436/' },
  kram: { text: 'Den bästa kramen är inte den snabbaste. Kramar på fem eller tio sekunder kändes skönare än kramar på en sekund.',
    kalla: 'Dueren m.fl. 2021, Acta Psychologica', url: 'https://doi.org/10.1016/j.actpsy.2021.103441' },
  rodnad: { text: 'Att rodna hjälper. Den som rodnar efter en tabbe bedöms som mer sympatisk och pålitlig än den som inte gör det.',
    kids: 'Att bli röd i ansiktet är inte farligt. Den som rodnar efter en tabbe verkar snällare och mer pålitlig i andras ögon än den som inte gör det.',
    kalla: 'Dijk, de Jong & Peters 2009, enligt Scientific American', url: 'https://www.scientificamerican.com/blog/bering-in-mind/why-we-blush-the-social-purpose-of-showing-embarrassment/' },
  video: { text: 'Fyra skäl till att videomöten tröttar, enligt Stanfordforskaren Jeremy Bailenson: för mycket ögonkontakt på nära håll, att se sig själv hela tiden, att sitta still och att det krävs mer för att sända och läsa signaler.',
    kalla: 'Bailenson 2021, enligt Stanford News', url: 'https://news.stanford.edu/stories/2021/02/four-causes-zoom-fatigue-solutions' },
  mobil: { text: 'En mobil på bordet kan räcka. I två experiment kände främlingar mindre närhet när en telefon låg framme, särskilt när samtalet handlade om något viktigt. Senare studier är inte lika entydiga.',
    kids: 'En mobil på bordet kan räcka. I två experiment kände folk sig mindre nära varandra när en telefon låg framme, fast ingen rörde den. Alla studier visar inte samma sak.',
    kalla: 'Przybylski & Weinstein 2013, enligt Scientific American', url: 'https://www.scientificamerican.com/article/how-your-cell-phone-hurts-your-relationships/' },
  avstand: { text: 'Hur nära är lagom? Nästan 9 000 personer i 42 länder fick svara. I snitt ville de ha 135 cm till en främling, 92 cm till en bekant och 32 cm till någon de står nära.',
    kalla: 'Sorokowska m.fl. 2017, Journal of Cross-Cultural Psychology', url: 'https://doi.org/10.1177/0022022117698039' },
};

/* ------------------------------------------------------------------ faktakort: en fråga med ett rätt svar
 * ratt är platsen för det rätta svaret. scen säger vilken scen som visas i varje läge. */
export const FAKTAKORT = [
  { id: 'q-blick', fakta: 'blick', amne: 'kompisar', lage: BADA, scen: { vuxen: 'baren', kids: 'd-blick' }, fraga: 'Hur länge känns ögonkontakt lagom för de flesta?', svar: ['Ungefär en sekund', 'Drygt tre sekunder', 'Ungefär tio sekunder'], ratt: 1 },
  { id: 'q-logn', fakta: 'logn', amne: 'kompisar', lage: BADA, scen: { vuxen: 'd-logn', kids: 'd-logn' }, fraga: 'Den som ljuger tittar bort. Sant eller myt?', svar: ['Sant', 'Myt'], ratt: 1 },
  { id: 'q-kraft', fakta: 'kraftpose', amne: 'jobbet', lage: VUXEN, scen: { vuxen: 'd-kraft' }, fraga: 'Två minuter i kraftpose höjer testosteronet. Sant eller myt?', svar: ['Sant', 'Myt'], ratt: 1 },
  { id: 'q-93', fakta: 'mehrabian', amne: 'jobbet', lage: VUXEN, scen: { vuxen: 'motet' }, fraga: '93 procent av all kommunikation är kroppsspråk och tonfall. Sant eller myt?', svar: ['Sant', 'Myt'], ratt: 1 },
  { id: 'q-kors', fakta: 'kors', amne: 'kompisar', lage: BADA, scen: { vuxen: 'armarna', kids: 'tranaren' }, fraga: 'Armarna i kors betyder att man är sur eller säger nej. Sant eller myt?', svar: ['Sant', 'Myt'], ratt: 1 },
  { id: 'q-gasp', fakta: 'gasp', amne: 'familjen', lage: BADA, scen: { vuxen: 'gaspen', kids: 'gaspen' }, fraga: 'Vem smittar dig lättast med en gäspning?', svar: ['En främling', 'En kompis', 'Någon i familjen'], ratt: 2 },
  { id: 'q-skratt', fakta: 'skratt', amne: 'kompisar', lage: BADA, scen: { vuxen: 'skrattet', kids: 'skrattet' }, fraga: 'När skrattar människor mest?', svar: ['När någon drar ett riktigt bra skämt', 'När de umgås, om nästan vad som helst', 'När de är ensamma och ser något kul'], ratt: 1 },
  { id: 'q-flort', fakta: 'flort', amne: 'karlek', lage: VUXEN, scen: { vuxen: 'glaset' }, fraga: 'Hur ofta märker folk att någon flörtar med dem?', svar: ['Ungefär 3 gånger av 10', 'Ungefär 6 gånger av 10', 'Ungefär 9 gånger av 10'], ratt: 0 },
  { id: 'q-signaler', fakta: 'signaler', amne: 'karlek', lage: VUXEN, scen: { vuxen: 'hissen' }, fraga: 'Vad avgjorde mest vem som blev uppvaktad i baren, enligt en klassisk studie?', svar: ['Utseendet', 'Hur ofta personen sände signaler', 'Klädseln'], ratt: 1 },
  { id: 'q-sprak', fakta: 'karleksspråk', amne: 'karlek', lage: VUXEN, scen: { vuxen: 'disken' }, fraga: 'Var och en har ett eget kärleksspråk, och paret måste tala samma. Sant eller myt?', svar: ['Sant', 'Myt'], ratt: 1 },
  { id: 'q-kram', fakta: 'kram', amne: 'slakten', lage: BADA, scen: { vuxen: 'krocken', kids: 'd-kram' }, fraga: 'Hur lång är en riktigt bra kram?', svar: ['En sekund', 'Fem till tio sekunder', 'Minst en minut'], ratt: 1 },
  { id: 'q-flack', fakta: 'stralkastare', amne: 'jobbet', lage: VUXEN, scen: { vuxen: 'spegeln' }, fraga: 'Du har en fläck på tröjan hela dagen. Hur många lägger märke till den?', svar: ['Nästan alla', 'Ungefär så många som du tror', 'Ungefär hälften så många som du tror'], ratt: 2 },
  { id: 'q-flack-k', fakta: 'stralkastare', amne: 'skolan', lage: KIDS, scen: { kids: 'redovisningen' }, fraga: 'Du har en fläck på tröjan hela skoldagen. Hur många lägger märke till den?', svar: ['Nästan alla', 'Ungefär så många som du tror', 'Ungefär hälften så många som du tror'], ratt: 2 },
  { id: 'q-utanfor', fakta: 'utanfor', amne: 'kompisar', lage: BADA, scen: { vuxen: 'utanfor', kids: 'utanfor' }, fraga: 'Vad händer i hjärnan när man blir utestängd?', svar: ['Ingenting, det är inbillning', 'Den reagerar ungefär som vid kroppslig smärta', 'Den stänger av alla känslor'], ratt: 1 },
  { id: 'q-arg', fakta: 'ansikte', amne: 'familjen', lage: BADA, scen: { vuxen: 'detarbra', kids: 'detarbra' }, fraga: 'Hur ofta ser arga människor faktiskt arga ut?', svar: ['Nästan alltid', 'Ungefär varannan gång', 'Ungefär var tredje gång'], ratt: 2 },
  { id: 'q-nick', fakta: 'nick', amne: 'jobbet', lage: VUXEN, scen: { vuxen: 'motet' }, fraga: 'Vad gör en nick med hur andra ser dig?', svar: ['Du verkar osäker', 'Du verkar trevligare och lättare att prata med', 'Ingenting'], ratt: 1 },
  { id: 'q-nick-k', fakta: 'nick', amne: 'skolan', lage: KIDS, scen: { kids: 'nyiklassen' }, fraga: 'Vad gör en nick med hur andra ser dig?', svar: ['Du verkar osäker', 'Du verkar trevligare och lättare att prata med', 'Ingenting'], ratt: 1 },
  { id: 'q-rodna', fakta: 'rodnad', amne: 'kompisar', lage: BADA, scen: { vuxen: 'highfive', kids: 'highfive' }, fraga: 'Du gör bort dig och blir alldeles röd i ansiktet. Vad tycker de andra?', svar: ['De litar mindre på dig', 'De gillar dig mer', 'De märker ingenting'], ratt: 1 },
  { id: 'q-avstand', fakta: 'avstand', amne: 'slakten', lage: BADA, scen: { vuxen: 'fornara', kids: 'fornara' }, fraga: 'Hur långt ifrån en främling vill folk i snitt stå?', svar: ['Ungefär 45 cm', 'Ungefär 90 cm', 'Ungefär 135 cm'], ratt: 2 },
  { id: 'q-beroring', fakta: 'beroring', amne: 'karlek', lage: VUXEN, scen: { vuxen: 'handen' }, fraga: 'Kan en främling förstå vad du känner bara av en beröring på armen?', svar: ['Nej', 'Ja, flera olika känslor', 'Bara ilska'], ratt: 1 },
  { id: 'q-beroring-k', fakta: 'beroring', amne: 'idrotten', lage: KIDS, scen: { kids: 'missen' }, fraga: 'Kan en främling förstå vad du känner bara av en beröring på armen?', svar: ['Nej', 'Ja, flera olika känslor', 'Bara ilska'], ratt: 1 },
  { id: 'q-forakt', fakta: 'forakt', amne: 'familjen', lage: VUXEN, scen: { vuxen: 'himlandet' }, fraga: 'Vad varnar parforskaren John Gottman mest för?', svar: ['Att man grälar ofta', 'Himlande ögon och hån', 'Att man är tysta ihop'], ratt: 1 },
  { id: 'q-mobil', fakta: 'mobil', amne: 'familjen', lage: BADA, scen: { vuxen: 'mobilen', kids: 'mobilen' }, fraga: 'Mobilen ligger på bordet men ingen rör den. Kan den påverka samtalet ändå?', svar: ['Nej', 'Ja, den kan minska närheten', 'Bara om den plingar'], ratt: 1 },
  { id: 'q-skamt', fakta: 'skratt2', amne: 'slakten', lage: BADA, scen: { vuxen: 'skamtet', kids: 'skamtet' }, fraga: 'Vem skrattar mest: den som berättar eller de som lyssnar?', svar: ['Den som berättar', 'De som lyssnar', 'Lika mycket'], ratt: 0 },
  { id: 'q-le', fakta: 'le', amne: 'slakten', lage: BADA, scen: { vuxen: 'julklappen', kids: 'julklappen' }, fraga: 'Kan ett låtsasleende göra dig gladare på riktigt?', svar: ['Nej, inte alls', 'Ja, en aning', 'Ja, lika mycket som en semester'], ratt: 1 },
  { id: 'q-harma', fakta: 'spegling', amne: 'kompisar', lage: BADA, scen: { vuxen: 'kaffet', kids: 'kaffet' }, fraga: 'Vi härmar ofta den vi pratar med utan att märka det. Vad händer då?', svar: ['Den andra blir irriterad', 'Den andra gillar oss mer', 'Ingenting'], ratt: 1 },
];

/* ------------------------------------------------------------------ charader
 * En spelare får ett av de fyra uppdragen i smyg och visar det utan ord. Bordet ser alla fyra och får en gissning. */
export const CHARADER = [
  { id: 'c-matbordet', amne: 'familjen', lage: BADA, rubrik: 'Vid matbordet', uppdrag: ['Maten är alldeles för stark', 'Jag är proppmätt', 'Det godaste jag ätit', 'Jag äter något äckligt och försöker vara artig'] },
  { id: 'c-presenten', amne: 'slakten', lage: BADA, rubrik: 'Du öppnar en present', uppdrag: ['Precis vad jag önskade mig', 'Jag har redan en sådan', 'Vad är det här ens?', 'Den gick sönder när jag öppnade den'] },
  { id: 'c-bussen', amne: 'kompisar', lage: BADA, rubrik: 'På bussen', uppdrag: ['Någon sitter på min plats', 'Jag har missat min hållplats', 'Det luktar konstigt här', 'Jag somnade och vaknar med ett ryck'] },
  { id: 'c-halsa', amne: 'slakten', lage: BADA, rubrik: 'Hälsa på någon', uppdrag: ['Hälsa på en kung', 'Hälsa på någon du är sur på', 'Hälsa på en hund', 'Hälsa på någon vars namn du har glömt'] },
  { id: 'c-vanta', amne: 'kompisar', lage: BADA, rubrik: 'Du väntar', uppdrag: ['På bussen, i tio minusgrader', 'På ett provresultat', 'På att mikron ska bli klar', 'På att någon ska sluta prata'] },
  { id: 'c-ga', amne: 'kompisar', lage: BADA, rubrik: 'Gå tvärs över rummet', uppdrag: ['Som en som är sen', 'Som en som just har vunnit', 'Som en som smyger förbi någon som sover', 'Som en som har skor som skaver'] },
  { id: 'c-mobilen', amne: 'familjen', lage: BADA, rubrik: 'Du och mobilen', uppdrag: ['Batteriet är på en procent', 'Jag fick just ett jätteroligt meddelande', 'Jag skickade till fel person', 'Jag låtsas prata i telefon för att slippa någon'] },
  { id: 'c-hemma', amne: 'familjen', lage: BADA, rubrik: 'Hemma', uppdrag: ['Jag har inte städat och hör steg i trappan', 'Wifi har slutat fungera', 'Någon har ätit upp min glass', 'Jag smyger in fast jag är sen'] },
  { id: 'c-kanslor', amne: 'kompisar', lage: BADA, rubrik: 'En känsla', uppdrag: ['Stolt', 'Avundsjuk', 'Skamsen', 'Lättad'] },
  { id: 'c-djur', amne: 'kompisar', lage: BADA, rubrik: 'Djur med känslor', uppdrag: ['En katt som är förolämpad', 'En hund som har gjort något dumt', 'En påfågel som vill imponera', 'En uggla som dömer dig'] },
  { id: 'c-klassrummet', amne: 'skolan', lage: KIDS, rubrik: 'I klassrummet', uppdrag: ['Jag kan svaret!', 'Fråga inte mig', 'Jag håller på att somna', 'Jag måste verkligen gå på toa'] },
  { id: 'c-laget', amne: 'idrotten', lage: KIDS, rubrik: 'På planen', uppdrag: ['Passa mig!', 'Det där var inte mitt fel', 'Jag är helt slut', 'Domaren dömer fel'] },
  { id: 'c-rasten', amne: 'skolan', lage: KIDS, rubrik: 'På rasten', uppdrag: ['Jag vill vara med men vågar inte fråga', 'Jag har en hemlighet', 'Jag har glömt gympapåsen', 'Jag har världens bästa nyhet'] },
  { id: 'c-syskon', amne: 'familjen', lage: KIDS, rubrik: 'Syskon och föräldrar', uppdrag: ['Det var inte jag', 'Fem minuter till, snälla', 'Jag är inte trött', 'Det är orättvist'] },
  { id: 'c-motet', amne: 'jobbet', lage: VUXEN, rubrik: 'På jobbet', uppdrag: ['Chefen står bakom mig', 'Jag skickade just mejlet till hela företaget', 'Jag är bakis på måndagsmötet', 'Jag har precis sagt upp mig'] },
  { id: 'c-gymmet', amne: 'gymmet', lage: VUXEN, rubrik: 'På gymmet', uppdrag: ['Jag kollar in mig själv i spegeln', 'Jag låtsas att vikten är lätt', 'Någon snygg tittar, jag suger in magen', 'Jag har träningsvärk överallt'] },
  { id: 'c-dejten', amne: 'karlek', lage: VUXEN, rubrik: 'På dejten', uppdrag: ['Jag vill gå hem. Ensam.', 'Jag vill gå hem. Med dig.', 'Jag har spenat mellan tänderna och vet om det', 'Mitt ex kom precis in'] },
  { id: 'c-morgonen', amne: 'karlek', lage: VUXEN, rubrik: 'Morgonen efter', uppdrag: ['Var är jag?', 'Jag smyger ut utan att väcka någon', 'Jag hittar inte min andra strumpa', 'Jag låtsas sova'] },
  { id: 'c-florten', amne: 'karlek', lage: VUXEN, rubrik: 'Flörta', uppdrag: ['Som en som är 15', 'Som en som är 85', 'Med någon som inte fattar', 'Ta emot en flört du inte vill ha'] },
  { id: 'c-dansgolvet', amne: 'karlek', lage: VUXEN, rubrik: 'På dansgolvet', uppdrag: ['Jag kan inte dansa men försöker', 'Jag äger dansgolvet', 'Ryggen gav upp mitt i låten', 'Jag dansar mig närmare någon'] },
  { id: 'c-slaktmiddag', amne: 'slakten', lage: VUXEN, rubrik: 'På släktmiddagen', uppdrag: ['Nå, har du träffat någon?', 'Svärmor smakar på min mat', 'Farbror börjar prata politik', 'Jag har druckit ett glas för mycket och döljer det'] },
  { id: 'c-svartsjuk', amne: 'karlek', lage: VUXEN, rubrik: 'Svartsjuka', uppdrag: ['Min partner skrattar för länge åt någon annans skämt', 'Jag såg ett hjärta i din mobil', 'Jag är inte alls svartsjuk', 'Vem är Kim?'] },
  { id: 'c-baren', amne: 'kompisar', lage: VUXEN, rubrik: 'I baren', uppdrag: ['Bartendern ser mig inte', 'Jag har glömt plånboken', 'Jag försöker se sval ut', 'Någon bjuder på en drink jag inte vill ha'] },
  { id: 'c-sovrummet', amne: 'familjen', lage: VUXEN, rubrik: 'I sovrummet', uppdrag: ['Du snarkar', 'Du har tagit hela täcket', 'Mina fötter är iskalla, hjälp', 'Jag har huvudvärk i kväll'] },
];

/* ------------------------------------------------------------------ Vem i rummet? Alla röstar i smyg på någon annan. */
export const VEM = [
  ...['Vem himlar mest med ögonen?', 'Vem kan inte dölja när den är sur?', 'Vem är sämst på att ljuga?', 'Vem skrattar högst?', 'Vem pratar mest med händerna?', 'Vem har bäst pokeransikte?',
    'Vem ser arg ut fast den bara tänker?', 'Vem kramas mest?', 'Vem är svårast att läsa av?', 'Vem blir rödast i ansiktet?', 'Vem syns det tydligast på när den är hungrig?', 'Vem skulle vinna en stirrtävling?',
    'Vem dansar när den tror att ingen ser?', 'Vem tittar mest i mobilen?', 'Vem gäspar utan att hålla för munnen?', 'Vem har den gladaste gången?'].map((fraga, i) => ({ id: 'v-' + i, amne: 'alla', lage: BADA, fraga })),
  ...['Vem flörtar utan att märka det själv?', 'Vem märker aldrig när någon flörtar med den?', 'Vem har den farligaste blicken?', 'Vem tar längst tid på sig framför spegeln?', 'Vem står för nära när den pratar?',
    'Vem ger den längsta kramen?', 'Vem avslöjar sig direkt när den är kär?', 'Vem ser oskyldigast ut men är det minst?', 'Vem klarar en hel första dejt utan att säga ett ord?', 'Vem har det bästa kom hit-leendet?',
    'Vem ger det stelaste handslaget?', 'Vem dansar bäst efter två glas och sämst efter fyra?', 'Vem speglar sig i varje skyltfönster?', 'Vem skickar den mest missförstådda blinkningen?', 'Vem har ett ex som fortfarande känner igen stegen i trappan?'].map((fraga, i) => ({ id: 'vv-' + i, amne: 'alla', lage: VUXEN, fraga })),
];

/* ------------------------------------------------------------------ utmaningar
 * antal: hur många som deltar (1, 2 eller 'alla'). {1} och {2} blir deras namn.
 * avgor: 'vinnare' = bordet pekar ut vem som vann, 'godkant' = bordet säger om de klarade det. tid i sekunder, 0 = ingen klocka. */
export const UTMANINGAR = [
  { id: 'u-blickduell', amne: 'alla', lage: BADA, namn: 'Blickduellen', antal: 2, tid: 20, avgor: 'vinnare', text: '{1} och {2} håller ögonkontakt. Den som skrattar eller tittar bort först förlorar.' },
  { id: 'u-spegeln', amne: 'alla', lage: BADA, namn: 'Spegeln', antal: 2, tid: 20, avgor: 'godkant', text: '{1} är spegel åt {2} och härmar varje rörelse. Bordet avgör om spegeln höll måttet.' },
  { id: 'u-poker', amne: 'alla', lage: BADA, namn: 'Pokeransiktet', antal: 1, tid: 15, avgor: 'godkant', text: 'Alla andra försöker få {1} att le, utan att röra vid {1}. Klarar {1} sig?' },
  { id: 'u-pizza', amne: 'alla', lage: BADA, namn: 'Tyst beställning', antal: 1, tid: 30, avgor: 'godkant', text: '{1} beställer en pizza med tre pålägg utan ett ord. Gissar bordet alla tre?' },
  { id: 'u-ko', amne: 'alla', lage: BADA, namn: 'Födelsedagskön', antal: 'alla', tid: 45, avgor: 'godkant', text: 'Ställ er i ordning efter födelsedag, från januari till december, utan att prata eller skriva.' },
  { id: 'u-besviken', amne: 'familjen', lage: BADA, namn: 'Minen', antal: 1, tid: 0, avgor: 'godkant', text: '{1} gör minen ”jag är inte arg, jag är besviken”. Bordet avgör om den går hem.' },
  { id: 'u-gangen', amne: 'alla', lage: BADA, namn: 'Gången', antal: 1, tid: 30, avgor: 'godkant', text: '{1} går över rummet som någon annan vid bordet. Gissar ni vem?' },
  { id: 'u-handslag', amne: 'kompisar', lage: BADA, namn: 'Hemliga handslaget', antal: 2, tid: 30, avgor: 'godkant', text: '{1} och {2} hittar på ett hemligt handslag med minst fyra steg och visar upp det.' },
  { id: 'u-mandag', amne: 'alla', lage: BADA, namn: 'Tvärtom', antal: 1, tid: 0, avgor: 'godkant', text: '{1} säger ”jag älskar måndagar” så att ingen tror på det, bara med hjälp av ansiktet.' },
  { id: 'u-tre', amne: 'alla', lage: BADA, namn: 'Tre sekunder', antal: 2, tid: 0, avgor: 'godkant', text: '{1} och {2} tittar på varandra i exakt tre sekunder och tittar bort samtidigt, utan att räkna högt.' },
  { id: 'u-langblick', amne: 'karlek', lage: VUXEN, namn: 'Den långa blicken', antal: 2, tid: 15, avgor: 'godkant', text: '{1} och {2} håller ögonkontakt i femton sekunder. Ingen får skratta, ingen får prata.' },
  { id: 'u-komplimang', amne: 'karlek', lage: VUXEN, namn: 'Komplimangen', antal: 2, tid: 20, avgor: 'godkant', text: '{1} ger {2} en komplimang utan ord. {2} säger högt vad den var. Stämde det?' },
  { id: 'u-stolen', amne: 'karlek', lage: VUXEN, namn: 'Stolen', antal: 1, tid: 15, avgor: 'godkant', text: '{1} flörtar med en stol. Bordet avgör om stolen hade följt med hem.' },
  { id: 'u-viskning', amne: 'kompisar', lage: VUXEN, namn: 'Viskningen', antal: 2, tid: 0, avgor: 'godkant', text: '{1} viskar något helt oskyldigt till {2}, men ser ut att avslöja något skandalöst. Gick bordet på det?' },
  { id: 'u-entre', amne: 'alla', lage: VUXEN, namn: 'Entrén', antal: 1, tid: 0, avgor: 'godkant', text: '{1} går ut och kommer in igen som om hela rummet hade väntat. Fick ni rysningar?' },
];

/* ================================================================== ämnet Missförstånd
 * Vanliga krockar i samtal, för par, vänner, syskon och kollegor. Scenerna finns i scener-missar.js. */
Object.assign(FAKTA, {
  jagar: { text: 'En tjatar, en tiger. Forskare kallar det krav och tillbakadragande, och det är det vanligaste grälmönstret hos par. I en genomgång av 74 studier med över 14 000 deltagare hängde det ihop med att paren trivdes sämre.',
    underlag: 'Metaanalys', kalla: 'Schrodt, Witt & Shimkowski 2014, Communication Monographs', url: 'https://www.sciencedaily.com/releases/2014/08/140804122903.htm' },
  genomskinlig: { text: 'Vi tror att det syns utanpå hur vi känner. Det gör det mer sällan än vi tror. Forskare kallar det genomskinlighetens illusion: man överskattar hur väl andra kan läsa av ens inre.',
    underlag: 'Flera försök', kalla: 'Gilovich, Savitsky & Medvec 1998, Journal of Personality and Social Psychology', url: 'https://pubmed.ncbi.nlm.nih.gov/9731312/' },
  narhet: { text: 'Känner ni varandra väl? Då tror ni lätt att ni förstår varandra bättre än ni gör. När 24 gifta par fick tolka varandras tvetydiga fraser gick det inte bättre än med främlingar, fast de var säkrare på sin sak.',
    kids: 'Nära vänner tror ofta att de förstår varandra utan att förklara. I ett försök med 60 studenter trodde de att kompisen förstod mer än kompisen faktiskt gjorde.',
    underlag: 'Flera försök', kalla: 'Savitsky m.fl. 2011, enligt University of Chicago', url: 'https://news.uchicago.edu/story/couples-sometimes-communicate-no-better-strangers-study-finds' },
  sms: { text: 'Tonen försvinner i text. I ett försök trodde de som skrev att ironin skulle gå fram i 78 procent av fallen. Mottagarna gissade rätt i 56 procent, knappt bättre än slumpen. Med rösten gick det mycket bättre.',
    kids: 'Tonen försvinner i text. I ett försök trodde de som skrev att skämtet skulle gå fram nästan fyra gånger av fem. Mottagarna förstod bara drygt hälften. Med rösten gick det mycket bättre.',
    underlag: 'Flera försök', kalla: 'Kruger, Epley, Parker & Ng 2005, enligt APA Monitor', url: 'https://www.apa.org/monitor/feb06/egos' },
  godanyheter: { text: 'Hur du tar emot goda nyheter spelar roll. När 79 par filmades vägde ett entusiastiskt gensvar på goda nyheter tyngre för hur nöjda de var ihop än hur de stöttade varandra när det gick dåligt.',
    underlag: 'Enstaka studie', kalla: 'Gable, Gonzaga & Strachman 2006, enligt APA Monitor', url: 'https://www.apa.org/monitor/jan07/satisfaction' },
  pulsen: { text: 'När pulsen går över 100 slag i minuten mitt i ett gräl blir det svårt att ta in vad den andra säger. Parforskaren John Gottman kallar det översvämning. Hans råd: ta en paus tills kroppen har lugnat sig.',
    kids: 'När hjärtat slår över 100 slag i minuten mitt i ett bråk blir det svårt att lyssna. Forskaren John Gottman kallar det översvämning. Hans råd: ta en paus tills kroppen har lugnat sig.',
    underlag: 'Forskarens eget råd', kalla: 'The Gottman Institute', url: 'https://www.gottman.com/blog/manage-conflict-part-4/' },
  treminuter: { text: 'De första tre minuterna avgör. Enligt parforskaren John Gottman går det i 96 fall av 100 att förutse hur ett gräl slutar på hur det börjar. Hans råd är att börja mjukt.',
    underlag: 'Forskarens egen uppgift', kalla: 'John Gottman i Greater Good Magazine', url: 'https://greatergood.berkeley.edu/article/item/how_to_fight_without_hurting_your_relationship' },
  forlat: { text: 'Ett bra förlåt har sex delar, enligt försök med 755 personer. Viktigast är att ta på sig ansvaret: ”det var mitt fel”. Näst viktigast är att erbjuda sig att ställa till rätta. Minst betyder det att be om förlåtelse.',
    kids: 'Ett bra förlåt har flera delar, enligt försök med 755 personer. Viktigast är att ta på sig ansvaret: ”det var mitt fel”. Näst viktigast är att erbjuda sig att ställa till rätta. Minst betyder det att be om förlåtelse.',
    underlag: 'Två försök', kalla: 'Lewicki, Polin & Lount 2016, enligt Ohio State University', url: 'https://news.osu.edu/the-6-elements-of-an-effective-apology-according-to-science/' },
  lyssnare: { text: 'Den som lyssnar hjälper till att berätta. När lyssnarna i ett försök blev distraherade berättade berättarna sämre, särskilt vid historiens höjdpunkt.',
    underlag: 'Två försök', kalla: 'Bavelas, Coates & Johnson 2000, Journal of Personality and Social Psychology', url: 'https://pubmed.ncbi.nlm.nih.gov/11138763' },
  skrattihop: { text: 'Par som skrattar ihop har det bättre ihop. När 71 par filmades medan de berättade hur de träffades hängde det gemensamma skrattet ihop med hur nära och stöttade de kände sig.',
    underlag: 'Enstaka studie', kalla: 'Kurtz & Algoe 2015, Personal Relationships', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4779443' },
  phubbing: { text: 'Att välja mobilen framför sällskapet har fått ett eget ord: phubbing. I en amerikansk enkät sa 46 procent att deras partner gjorde så, och 23 procent att det ledde till bråk.',
    underlag: 'Enkät', kalla: 'Roberts & David 2016, enligt Baylor University', url: 'https://news.web.baylor.edu/news/story/2015/baylor-study-cellphones-can-damage-romantic-relationships-lead-depression' },
  stod: { text: 'Hjälp som märks kan stjälpa. I ett försök med 257 personer inför ett stressigt tal lugnade stödet bäst när det gavs i förbifarten. Tydligt stöd hjälpte inte, eller gjorde det värre. Alla studier pekar inte åt samma håll.',
    underlag: 'Enstaka försök', kalla: 'Bolger & Amarel 2007, Journal of Personality and Social Psychology', url: 'https://typeset.io/pdf/effects-of-social-support-visibility-on-adjustment-to-stress-s2cp0vfb28.pdf' },
});
FAKTAKORT.push(
  { id: 'q-sms', fakta: 'sms', amne: 'missar', lage: BADA, scen: { vuxen: 'okej', kids: 'okej' }, fraga: 'Du skriver något ironiskt i ett meddelande. Hur ofta går tonen fram?', svar: ['Nästan alltid', 'Ungefär varannan gång', 'Nästan aldrig'], ratt: 1 },
  { id: 'q-forlat', fakta: 'forlat', amne: 'missar', lage: BADA, scen: { vuxen: 'forlatda', kids: 'forlatda' }, fraga: 'Vilken del av ett förlåt betyder mest?', svar: ['Att be om förlåtelse', 'Att säga ”det var mitt fel”', 'Att förklara varför det blev så'], ratt: 1 },
  { id: 'q-lyssnare', fakta: 'lyssnare', amne: 'missar', lage: BADA, scen: { vuxen: 'avbrottet', kids: 'avbrottet' }, fraga: 'Vad händer med en berättare när lyssnaren tänker på annat?', svar: ['Ingenting', 'Historien blir sämre', 'Berättaren pratar högre'], ratt: 1 },
  { id: 'q-puls', fakta: 'pulsen', amne: 'missar', lage: BADA, scen: { vuxen: 'pausen', kids: 'pausen' }, fraga: 'Vid vilken puls blir det svårt att lyssna mitt i ett bråk, enligt forskaren John Gottman?', svar: ['Över 70 slag i minuten', 'Över 100 slag i minuten', 'Över 150 slag i minuten'], ratt: 1 },
  { id: 'q-narhet', fakta: 'narhet', amne: 'missar', lage: BADA, scen: { vuxen: 'sucken', kids: 'sucken-hjalp' }, fraga: 'Hur bra förstår nära vänner varandras otydliga hintar?', svar: ['Nästan alltid', 'Sämre än de själva tror', 'Bättre än de själva tror'], ratt: 1 },
  { id: 'q-genomskinlig', fakta: 'genomskinlig', amne: 'missar', lage: BADA, scen: { vuxen: 'sucken', kids: 'sucken-hjalp' }, fraga: 'Du är nervös och tror att alla ser det. Har du rätt?', svar: ['Ja, det syns alltid', 'Oftast syns det mindre än du tror', 'Nej, det syns aldrig'], ratt: 1 },
  { id: 'q-jagar', fakta: 'jagar', amne: 'missar', lage: VUXEN, scen: { vuxen: 'jagar' }, fraga: 'Vilket är det vanligaste grälmönstret hos par?', svar: ['Båda skriker', 'En tjatar, en tiger', 'Båda tiger'], ratt: 1 },
  { id: 'q-nyheter', fakta: 'godanyheter', amne: 'missar', lage: VUXEN, scen: { vuxen: 'nyheten' }, fraga: 'Vad hängde starkast ihop med hur nöjda paren var?', svar: ['Hur de stöttade varandra när det gick dåligt', 'Hur de tog emot varandras goda nyheter', 'Det vägde lika'], ratt: 1 },
  { id: 'q-treminuter', fakta: 'treminuter', amne: 'missar', lage: VUXEN, scen: { vuxen: 'pingpong' }, fraga: 'Hur snabbt går det att ana hur ett gräl kommer att sluta, enligt John Gottman?', svar: ['Efter tre minuter', 'Efter en kvart', 'Först när det är över'], ratt: 0 },
  { id: 'q-skrattihop', fakta: 'skrattihop', amne: 'missar', lage: VUXEN, scen: { vuxen: 'tystnaden' }, fraga: 'Vilket skratt hängde ihop med att par kände sig nära varandra?', svar: ['Det högsta', 'Det de skrattade samtidigt', 'Det artiga'], ratt: 1 },
  { id: 'q-stod', fakta: 'stod', amne: 'missar', lage: VUXEN, scen: { vuxen: 'radet' }, fraga: 'När lugnade stöd bäst inför ett stressigt tal, i ett försök?', svar: ['När det märktes tydligt', 'När det gavs i förbifarten', 'När det kom efteråt'], ratt: 1 },
  { id: 'q-phubbing', fakta: 'phubbing', amne: 'missar', lage: VUXEN, scen: { vuxen: 'mobilen-hjalp' }, fraga: 'Hur många sa i en amerikansk enkät att deras partner väljer mobilen framför dem?', svar: ['Var tionde', 'Var fjärde', 'Nästan varannan'], ratt: 2 },
);
CHARADER.push(
  { id: 'c-forlat', amne: 'missar', lage: BADA, rubrik: 'Säg förlåt', uppdrag: ['Förlåt, på riktigt', 'Förlåt, men det var ditt fel', 'Förlåt, kan vi äta nu?', 'Förlåt, jag vet inte ens vad jag har gjort'] },
  { id: 'c-lyssna', amne: 'missar', lage: BADA, rubrik: 'Lyssna', uppdrag: ['Lyssnar på riktigt', 'Låtsas lyssna', 'Vill avbryta hela tiden', 'Slutade lyssna för länge sen'] },
  { id: 'c-sur', amne: 'missar', lage: BADA, rubrik: 'Sur på fyra sätt', uppdrag: ['Tyst och sur', 'Sur, men låtsas vara glad', 'Sur, och alla ska märka det', 'Sur på sig själv'] },
  { id: 'c-meddelande', amne: 'missar', lage: BADA, rubrik: 'Du läser ett meddelande', uppdrag: ['Ett ”Ok.” med punkt', '”Vi måste prata”', 'Sett, men inget svar', 'Skickat till fel gruppchatt'] },
  { id: 'c-braket', amne: 'missar', lage: BADA, rubrik: 'Mitt i bråket', uppdrag: ['Jag behöver en paus', 'Jag har rätt, och det vet du', 'Jag ångrar det jag sa', 'Jag håller på att börja skratta'] },
  { id: 'c-hinta', amne: 'missar', lage: BADA, rubrik: 'Hinta', uppdrag: ['Jag vill gå hem', 'Du har något mellan tänderna', 'Byt samtalsämne, nu', 'Rädda mig från det här samtalet'] },
);
VEM.push(...['Vem säger ”det är bra” när det inte är bra?', 'Vem ger råd när man bara vill ha tröst?', 'Vem märker först att stämningen har ändrats?', 'Vem behöver längst tid att tina efter ett bråk?',
  'Vem skickar ”Ok.” med punkt?', 'Vem säger förlåt först?', 'Vem hintar i stället för att säga det rakt ut?', 'Vem avbryter mest, av ren iver?', 'Vem lyssnar bäst?'].map((fraga, i) => ({ id: 'v-m' + i, amne: 'missar', lage: BADA, fraga })));
UTMANINGAR.push(
  { id: 'u-tonen', amne: 'missar', lage: BADA, namn: 'Tonen', antal: 1, tid: 0, avgor: 'godkant', text: '{1} säger ”vad fint” på tre sätt: glad, sur och ironisk, i valfri ordning. Gissar bordet ordningen rätt?' },
  { id: 'u-lyssnaren', amne: 'missar', lage: BADA, namn: 'Världens sämsta lyssnare', antal: 2, tid: 20, avgor: 'godkant', text: '{1} berättar om sin frukost. {2} är världens sämsta lyssnare, utan mobil. Fick {1} fram poängen?' },
  { id: 'u-hinten', amne: 'missar', lage: BADA, namn: 'Hinten', antal: 2, tid: 30, avgor: 'godkant', text: '{1} får {2} att byta plats med någon, utan ord och utan att peka. Fattade {2}?' },
  { id: 'u-helakroppen', amne: 'missar', lage: BADA, namn: 'Hela kroppen lyssnar', antal: 2, tid: 20, avgor: 'godkant', text: '{1} berättar om sin dag. {2} lyssnar med hela kroppen, utan ett ord. Kände {1} sig lyssnad på?' },
);

/* ------------------------------------------------------------------ Gissa mig
 * Frågan är i jag-form. Med namn svarar en spelare om sig själv och de andra gissar svaret. Utan namn svarar alla om sig själva. */
export const JAG = [
  ...[['Vad gör jag när jag blir sur på någon?', ['Blir tyst', 'Säger det rakt ut', 'Skämtar bort det', 'Smäller i dörrar']],
    ['Jag säger ”det är bra”. Vad betyder det oftast?', ['Det är bra', 'Fråga en gång till', 'Jag orkar inte prata nu', 'Det är inte bra, och du borde fatta det']],
    ['Hur säger jag förlåt?', ['Med ordet förlåt', 'Med något gott att äta', 'Med ett skämt', 'Genom att låtsas som ingenting']],
    ['Det blir bråk. Vad gör jag?', ['Vill reda ut det direkt', 'Går därifrån en stund', 'Blir tyst', 'Försöker få alla att skratta']],
    ['Jag har en riktigt bra nyhet. Vad gör jag?', ['Berättar för alla direkt', 'Berättar för en enda person', 'Väntar tills någon frågar', 'Lägger ut det']],
    ['Jag får ett ”Ok.” med punkt. Vad tänker jag?', ['Okej', 'Vad har jag gjort?', 'Vilken stil', 'Jag ringer upp']],
    ['Någon berättar något långt. Vad gör jag?', ['Lyssnar på riktigt', 'Fyller i meningarna', 'Nickar och tänker på annat', 'Kommer med en egen historia']],
    ['Jag får en komplimang. Vad gör jag?', ['Säger tack', 'Viftar bort den', 'Ger en tillbaka direkt', 'Blir misstänksam']],
    ['Jag behöver hjälp med något. Vad gör jag?', ['Frågar direkt', 'Hintar', 'Väntar på att någon ska se det', 'Gör det själv, sur']],
    ['Jag har haft fel. Hur erkänner jag det?', ['”Jag hade fel”', '”Okej, du hade inte helt fel”', 'Jag byter ämne', 'Aldrig']],
    ['Hur märks det att jag skämtar?', ['På rösten', 'På blicken', 'Det märks inte, och det är problemet', 'Jag skrattar själv först']],
    ['Någon tittar länge på mig. Vad gör jag?', ['Tittar tillbaka', 'Tittar bort', 'Kollar om jag har något i ansiktet', 'Frågar ”vad?”']],
    ['Jag är slut efter en lång dag. Vad vill jag?', ['Prata av mig', 'Vara tyst bredvid någon', 'Vara helt själv', 'Bli bjuden på något']],
    ['Någon säger att jag har gjort fel. Vad kommer först?', ['”Förlåt”', '”Men du då?”', 'Tystnad, sen kommer det', 'En lång förklaring']],
    ['Ringa eller skriva: vad gör jag helst?', ['Ringer', 'Skriver', 'Långa röstmeddelanden', 'Svarar om tre dagar']],
    ['Någon kommer för sent. Vad säger jag?', ['”Ingen fara”, och menar det', '”Ingen fara”, och menar det inte', 'Vad klockan är', 'Ingenting, jag har redan gått']],
    ['Hur visar jag att jag tycker om en vän?', ['Säger det', 'Gör saker för den', 'Retas', 'Finns där, tyst']],
    ['Någon drar ett skämt som inte är kul. Vad gör jag?', ['Skrattar ändå', 'Ler artigt', 'Säger ”jaha”', 'Förklarar varför det inte var kul']],
    ['Syns det på mig när jag ljuger?', ['Direkt', 'Bara för dem som känner mig', 'Nej, tyvärr', 'Jag ljuger aldrig (det där var en lögn)']],
    ['Jag vill bli sams efter ett bråk. Vad gör jag?', ['Säger förlåt först', 'Väntar ut den andra', 'Gör något snällt utan att säga något', 'Skämtar tills det går över']],
  ].map(([text, svar], i) => ({ id: 'j-m' + i, amne: 'missar', omrade: null, lage: BADA, text, svar })),
  { id: 'j-flort', amne: 'karlek', omrade: null, lage: VUXEN, text: 'Hur märks det att jag flörtar?', svar: ['Jag blir rolig', 'Jag blir tyst', 'Jag retas', 'Det märks inte, fråga vem som helst'] },
  { id: 'j-svartsjuk', amne: 'karlek', omrade: null, lage: VUXEN, text: 'Jag blir svartsjuk. Vad händer?', svar: ['Jag säger det', 'Jag blir kort i tonen', 'Jag blir överdrivet trevlig', 'Jag? Aldrig'] },
  ...BANKJAG,
];

/* ================================================================== kortbanken (kort-bank.js) */
Object.assign(AMNEN, BANKAMNEN);
Object.assign(FAKTA, BANKFAKTA);
FAKTAKORT.push(...BANKFAKTAKORT);
UTMANINGAR.push(...BANKPROVA);
/** Prata om: en fråga att ta varvet runt. Inga poäng. */
export const PRATA = BANKPRATA;
export { REGLER };
