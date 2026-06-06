export const SCORE_MAX = 130;

export const connectionColors = {
  fiammaGemella: { base: '#e8472a', chiaro: '#ff6b4a', bg: '#1a0a08' },
  relazioneKarmica: { base: '#6b21a8', chiaro: '#a855f7', bg: '#12090f' },
  animaGemella: { base: '#0e7490', chiaro: '#22d3ee', bg: '#080f12' },
};

export const zodiacSigns = [
  'Ariete',
  'Toro',
  'Gemelli',
  'Cancro',
  'Leone',
  'Vergine',
  'Bilancia',
  'Scorpione',
  'Sagittario',
  'Capricorno',
  'Acquario',
  'Pesci',
];

const P = (id, owner, name, sign, degree, minute, house, lon) => ({
  id,
  owner,
  name,
  sign,
  degree,
  minute,
  house,
  lon,
  label: `${owner.slice(0, 1)} ${name}`,
});

export const reportSeed = {
  id: 'syn_giulio_nives_reale_2026_06_05',
  schemaVersion: '1.2.0',
  stato: 'calcolo_reale_preview',
  calcolo: {
    maxTeorico: SCORE_MAX,
    formula: '(punti / 130) * 100, cappato a 100',
    note:
      'Calcolo preview da posizioni incollate: gradi assoluti, Placidus, aspetti stretti e scoring secondo i criteri forniti.',
  },
  persone: [
    {
      nome: 'Giulio',
      ascendente: 'Scorpione',
      ruolo: 'Tema A',
      elementi: { fuoco: 3, terra: 0, aria: 6, acqua: 6 },
      midpointAscMc: 'Bilancia 1deg04, casa 11',
      midpointSoleLuna: 'Capricorno 10deg43, casa 2',
    },
    {
      nome: 'Nives',
      ascendente: 'Gemelli',
      ruolo: 'Tema B',
      elementi: { fuoco: 4, terra: 1, aria: 7, acqua: 3 },
      midpointAscMc: 'Ariete 18deg27, casa 11',
      midpointSoleLuna: 'Vergine 22deg38, casa 5',
    },
  ],
  temi: {
    giulio: {
      punti: [
        P('g_sun', 'Giulio', 'Sole', 'Scorpione', 29, 56, 1, 239.93),
        P('g_moon', 'Giulio', 'Luna', 'Acquario', 21, 30, 4, 321.5),
        P('g_mercury', 'Giulio', 'Mercurio', 'Scorpione', 22, 45, 1, 232.75),
        P('g_venus', 'Giulio', 'Venere', 'Scorpione', 17, 5, 1, 227.08),
        P('g_mars', 'Giulio', 'Marte', 'Acquario', 17, 54, 3, 317.9),
        P('g_jupiter', 'Giulio', 'Giove', 'Cancro', 15, 3, 9, 105.05),
        P('g_saturn', 'Giulio', 'Saturno', 'Gemelli', 12, 24, 8, 72.4),
        P('g_uranus', 'Giulio', 'Urano', 'Acquario', 21, 7, 3, 321.12),
        P('g_neptune', 'Giulio', 'Nettuno', 'Acquario', 6, 20, 3, 306.33),
        P('g_pluto', 'Giulio', 'Plutone', 'Sagittario', 14, 31, 2, 254.52),
        P('g_node', 'Giulio', 'Nodo Nord', 'Gemelli', 28, 27, 8, 88.45),
        P('g_lilith', 'Giulio', 'Lilith', 'Pesci', 10, 13, 4, 340.22),
        P('g_chiron', 'Giulio', 'Chirone', 'Sagittario', 27, 55, 2, 267.92),
        P('g_fortune', 'Giulio', 'Fortuna', 'Leone', 19, 23, 9, 139.38),
        P('g_ac', 'Giulio', 'AC', 'Scorpione', 10, 57, 1, 220.95),
        P('g_dc', 'Giulio', 'DC', 'Toro', 10, 57, 7, 40.95),
        P('g_ic', 'Giulio', 'IC', 'Acquario', 21, 12, 4, 321.2),
        P('g_mc', 'Giulio', 'MC', 'Leone', 21, 12, 10, 141.2),
      ],
    },
    nives: {
      punti: [
        P('n_sun', 'Nives', 'Sole', 'Leone', 13, 49, 3, 133.82),
        P('n_moon', 'Nives', 'Luna', 'Scorpione', 1, 26, 5, 211.43),
        P('n_mercury', 'Nives', 'Mercurio', 'Cancro', 27, 49, 3, 117.82),
        P('n_venus', 'Nives', 'Venere', 'Leone', 29, 5, 4, 149.08),
        P('n_mars', 'Nives', 'Marte', 'Leone', 3, 11, 3, 123.18),
        P('n_jupiter', 'Nives', 'Giove', 'Gemelli', 6, 43, 12, 66.72),
        P('n_saturn', 'Nives', 'Saturno', 'Toro', 29, 45, 12, 59.75),
        P('n_uranus', 'Nives', 'Urano', 'Acquario', 19, 3, 9, 319.05),
        P('n_neptune', 'Nives', 'Nettuno', 'Acquario', 4, 56, 9, 304.93),
        P('n_pluto', 'Nives', 'Plutone', 'Sagittario', 10, 12, 6, 250.2),
        P('n_node', 'Nives', 'Nodo Nord', 'Cancro', 23, 31, 2, 113.52),
        P('n_lilith', 'Nives', 'Lilith', 'Capricorno', 17, 36, 8, 287.6),
        P('n_chiron', 'Nives', 'Chirone', 'Sagittario', 11, 4, 6, 251.07),
        P('n_fortune', 'Nives', 'Fortuna', 'Pesci', 29, 32, 11, 359.53),
        P('n_ac', 'Nives', 'AC', 'Gemelli', 17, 9, 1, 77.15),
        P('n_dc', 'Nives', 'DC', 'Sagittario', 17, 9, 7, 257.15),
        P('n_ic', 'Nives', 'IC', 'Leone', 19, 45, 4, 139.75),
        P('n_mc', 'Nives', 'MC', 'Acquario', 19, 45, 10, 319.75),
      ],
    },
  },
  temiNatali: [
    {
      key: 'giulio',
      nome: 'Giulio',
      ruolo: 'Tema natale A',
      ascendente: 'Scorpione',
      profilo:
        'E un Sole Scorpione che si sente Luna Acquario e si mostra con Ascendente Scorpione: intensita, lucidita mentale e una presenza che tende a scavare sotto la superficie.',
      dominante:
        'Aria e acqua sono entrambe molto forti: mente rapida, profondita emotiva, zero terra nel conteggio base. Questo rende il tema potentissimo ma poco disposto alla quiete materiale.',
      gradiCritici: [
        'Sole a 29deg56 Scorpione: grado anaretico, completamento estremo dell identita scorpionica.',
        'Nodo Nord a 28deg27 Gemelli e Chirone a 27deg55 Sagittario: asse evolutivo molto vicino alla soglia dei 29 gradi.',
        'Luna, Urano e IC intorno a 21deg Acquario: punto elettrico-radice del tema.',
      ],
      relazioniInterne: [
        {
          titolo: 'Sole, Mercurio e Venere in Scorpione',
          punti: ['Sole 29deg56', 'Mercurio 22deg45', 'Venere 17deg05', 'Casa 1'],
          testo:
            'La struttura di base e concentrata, magnetica e percettiva. Il Sole a fine Scorpione porta identita estrema; Mercurio nello stesso segno rende la mente investigativa; Venere fa passare amore e desiderio attraverso intensita, selezione e bisogno di verita. Non e un tema che ama rimanere in superficie.',
        },
        {
          titolo: 'Mercurio quadrato Luna, Urano e asse IC/MC',
          punti: ['Mercurio Scorpione', 'Luna/Urano/IC Acquario', 'MC Leone'],
          testo:
            'Mercurio e il punto che deve tradurre un campo emotivo molto elettrico. La mente scorpionica cerca controllo e profondita, mentre Luna, Urano e IC in Acquario portano distacco, shock interiori e bisogno di indipendenza. Questo crea lucidita, ma anche tensione tra dire tutto e non lasciarsi leggere.',
        },
        {
          titolo: 'Venere quadrata Marte e Fortuna',
          punti: ['Venere Scorpione', 'Marte Acquario', 'Fortuna Leone'],
          testo:
            'Il desiderio non e lineare: Venere vuole fusione, Marte vuole liberta mentale, Fortuna in Leone vuole espressione piena. La geometria rende l amore un campo di attrazione e attrito: quando Giulio desidera, contemporaneamente vuole profondita, spazio e riconoscimento.',
        },
        {
          titolo: 'Marte, Luna, Urano e Nettuno in Acquario',
          punti: ['Luna 21deg30', 'Marte 17deg54', 'Urano 21deg07', 'Nettuno 6deg20'],
          testo:
            'Il blocco acquariano rende il sistema nervoso molto reattivo. Emozione, azione e intuizione si accendono rapidamente; il rischio e vivere il corpo emotivo come corrente elettrica. Il dono e una capacita rara di vedere schemi, anticipare dinamiche e non restare prigioniero di forme vecchie.',
        },
        {
          titolo: 'Saturno opposto Plutone e asse 2-8',
          punti: ['Saturno Gemelli casa 8', 'Plutone Sagittario casa 2'],
          testo:
            'Questo asse parla di controllo, fiducia, valore personale e paura della perdita. Saturno in 8 chiede maturita nelle fusioni profonde; Plutone in 2 trasforma il senso di possesso e sicurezza. Internamente c e una tensione tra trattenere e lasciarsi trasformare.',
        },
        {
          titolo: 'Nodo Nord opposto Chirone',
          punti: ['Nodo Nord Gemelli casa 8', 'Chirone Sagittario casa 2'],
          testo:
            'La direzione evolutiva passa dalla parola, dal nominare, dal negoziare vulnerabilita e verita scomode. Chirone in Sagittario ferisce certezze, visioni e valore; il Nodo in Gemelli chiede di non trasformare tutto in assoluto, ma in dialogo preciso.',
        },
      ],
      caseAssi: [
        {
          titolo: 'Casa 1 Scorpione: identita magnetica',
          punti: ['AC', 'Sole', 'Mercurio', 'Venere'],
          testo:
            'La prima casa e il centro del tema: Giulio non entra neutro negli ambienti, porta pressione, intensita e presenza. Il modo di apparire e gia un campo trasformativo; gli altri percepiscono profondita prima ancora che venga detta.',
        },
        {
          titolo: 'Casa 3-4 Acquario: mente e radice elettrica',
          punti: ['Marte', 'Urano', 'Nettuno', 'Luna', 'IC'],
          testo:
            'La comunicazione e la radice emotiva sono collegate a impulsi rapidi, visioni non comuni e bisogno di autonomia. La casa 4 non e quieta: e un laboratorio mentale ed emotivo dove il passato viene continuamente reinterpretato.',
        },
        {
          titolo: 'Casa 8 Gemelli: Saturno e Nodo',
          punti: ['Saturno', 'Nodo Nord'],
          testo:
            'Il tema chiede di imparare fiducia, scambio e parola nelle zone piu delicate: sessualita, vulnerabilita, debiti emotivi, dipendenze e trasformazioni. Saturno rende serio questo compito; il Nodo lo rende evolutivo.',
        },
        {
          titolo: 'Casa 9 Cancro-Leone: fede, Fortuna e visione',
          punti: ['Giove Cancro', 'Fortuna Leone'],
          testo:
            'La crescita passa da protezione, conoscenza, viaggio interiore e senso di destino personale. Giove su Sirio e Fortuna in Leone indicano che la visione non deve restare privata: quando Giulio crede in qualcosa, puo irradiarla.',
        },
      ],
      nodiFerite: [
        {
          titolo: 'Nodo Nord in Gemelli casa 8',
          testo:
            'La via evolutiva e imparare a parlare dentro l intensita, senza trasformare ogni crisi in silenzio o controllo. Il Nodo chiede domande, parole precise, ascolto e capacita di stare nella complessita senza chiuderla subito.',
        },
        {
          titolo: 'Chirone in Sagittario casa 2',
          testo:
            'La ferita tocca valore, sicurezza e convinzioni profonde. Puo esserci una tensione tra sapere cosa vale e dubitarne quando qualcuno mette in crisi il proprio sistema di senso.',
        },
        {
          titolo: 'Yod Saturno con AC e punto medio Sole/Luna',
          testo:
            'Questo disegno tecnico mette Saturno come apice: maturazione, controllo e paura diventano una porta evolutiva. L identita visibile e il centro interno Sole/Luna spingono verso una responsabilita profonda, non sempre comoda.',
        },
      ],
      stellium: [
        {
          titolo: 'Stellium Scorpione / Casa 1',
          punti: ['Sole', 'Mercurio', 'Venere', 'Ascendente'],
          testo:
            'Identita magnetica e concentrata. La relazione con il mondo passa da intensita, controllo percettivo e bisogno di verita.',
        },
        {
          titolo: 'Stellium Acquario / Casa 3-4',
          punti: ['Luna', 'Marte', 'Urano', 'Nettuno', 'IC'],
          testo:
            'Nervo mentale, emotivita non convenzionale, radici interiori elettriche. Qui nasce la parte imprevedibile e geniale del tema.',
        },
      ],
      stelleFisse: [
        {
          stella: 'Sirio',
          punto: 'Giove',
          posizione: 'Giove 15deg03 Cancro',
          orb: '0.97deg',
          testo:
            'Giove su Sirio amplifica ambizione, protezione e forza spirituale. In casa 9 parla di visione, studio, viaggi interiori e fede personale.',
        },
        {
          stella: 'Betelgeuse',
          punto: 'Nodo Nord',
          posizione: 'Nodo Nord 28deg27 Gemelli',
          orb: '0.30deg',
          testo:
            'Nodo Nord su Betelgeuse: direzione evolutiva legata a parola, coraggio mentale, successo attraverso il proprio linguaggio.',
        },
      ],
      geometrieIds: [
        'geo_giulio_yod_giove_marte_plutone',
        'geo_giulio_yod_saturno_ac_midpoint',
        'geo_giulio_tsquare_mercury_angles',
        'geo_giulio_tsquare_venus_mars_fortune',
      ],
    },
    {
      key: 'nives',
      nome: 'Nives',
      ruolo: 'Tema natale B',
      ascendente: 'Gemelli',
      profilo:
        'E un Sole Leone che si sente Luna Scorpione e si mostra con Ascendente Gemelli: presenza luminosa, emotivita profonda e maschera mentale/mobile.',
      dominante:
        'Aria molto forte e fuoco ben presente: pensiero rapido, espressione, creativita. La terra e bassa, quindi la stabilizzazione richiede scelta consapevole.',
      gradiCritici: [
        'Venere 29deg05 Leone e Saturno 29deg45 Toro: due gradi anaretici su valori, amore, corpo e responsabilita.',
        'Fortuna 29deg32 Pesci: soglia finale del ciclo zodiacale, sensibilita estrema e chiusura karmica.',
        'IC 19deg45 Leone opposto MC 19deg45 Acquario: asse identita-vocazione molto attivato dalla sinastria.',
      ],
      relazioniInterne: [
        {
          titolo: 'Sole e Marte in Leone casa 3',
          punti: ['Sole 13deg49', 'Marte 3deg11', 'Casa 3'],
          testo:
            'La vitalita di Nives passa dalla parola, dal movimento e dal modo in cui occupa lo spazio mentale. Il Leone in casa 3 non vuole solo comunicare: vuole essere riconosciuto mentre comunica. Marte aggiunge fuoco, immediatezza e reattivita.',
        },
        {
          titolo: 'Venere a 29 Leone quadrata Saturno a 29 Toro',
          punti: ['Venere 29deg05', 'Saturno 29deg45', 'Orb 0deg40'],
          testo:
            'Questo e uno degli assi interni piu importanti: cuore e limite si sfidano con precisione quasi esatta. Venere vuole amore pieno, orgoglio affettivo e calore; Saturno porta paura, dovere, controllo e memoria di mancanza. L amore, per Nives, non e mai banale: chiede prova di valore.',
        },
        {
          titolo: 'Luna Scorpione in casa 5',
          punti: ['Luna 1deg26', 'Casa 5'],
          testo:
            'La Luna porta intensita emotiva dentro creativita, desiderio, gioco e vulnerabilita affettiva. Sotto la superficie luminosa del Leone c e una Luna che sente tutto in profondita e non dimentica facilmente.',
        },
        {
          titolo: 'Yod Luna-Saturno-Fortuna',
          punti: ['Luna Scorpione', 'Saturno Toro', 'Fortuna Pesci'],
          testo:
            'La Luna riceve due quinconce: deve regolare emozione, sicurezza e sensibilita estrema. Questo disegno rende l emotivita di Nives raffinata ma complessa: spesso deve aggiustare il cuore a una realta che non segue subito il suo ritmo.',
        },
        {
          titolo: 'Urano e Nettuno in Acquario casa 9',
          punti: ['Urano 19deg03', 'Nettuno 4deg56', 'MC Acquario'],
          testo:
            'La visione del mondo e non ordinaria. Urano vicino al MC porta bisogno di liberta nella direzione di vita; Nettuno apre immaginazione, spiritualita e idealizzazione. La vocazione non puo essere troppo chiusa: ha bisogno di aria, futuro e intuizione.',
        },
        {
          titolo: 'Plutone e Chirone in Sagittario casa 6',
          punti: ['Plutone 10deg12', 'Chirone 11deg04', 'Antares'],
          testo:
            'Nel quotidiano, nel corpo, nel lavoro e nei confini pratici c e una ferita trasformativa forte. Plutone e Chirone insieme intensificano il tema del controllo, della guarigione e della necessita di non sacrificarsi in dinamiche ripetitive.',
        },
      ],
      caseAssi: [
        {
          titolo: 'Casa 3 dominante: parola, presenza e nervo',
          punti: ['Sole', 'Mercurio', 'Marte'],
          testo:
            'La casa 3 e un centro vitale: pensiero, linguaggio e reazione sono rapidi. Nives elabora il mondo parlando, confrontandosi, muovendosi e cercando segnali. La relazione deve passare dalla comunicazione, altrimenti il fuoco resta intrappolato.',
        },
        {
          titolo: 'Casa 4 Leone: cuore, radice e identita privata',
          punti: ['Venere', 'IC'],
          testo:
            'La parte piu intima vuole calore, orgoglio e riconoscimento. Venere in casa 4 indica che l amore tocca casa, memoria, famiglia interiore e bisogno di sentirsi scelta nel profondo, non solo desiderata.',
        },
        {
          titolo: 'Casa 12 Toro-Gemelli: Saturno e Giove nascosti',
          punti: ['Saturno Toro', 'Giove Gemelli'],
          testo:
            'Una parte importante di Nives agisce dietro le quinte: paure, fede, espansione e limiti non sono sempre visibili. Saturno in 12 puo trattenere molto; Giove in 12 protegge, ma spesso in modo invisibile o tardivo.',
        },
        {
          titolo: 'Asse AC/DC Gemelli-Sagittario',
          punti: ['AC Gemelli', 'DC Sagittario'],
          testo:
            'Nives si presenta mobile, mentale, curiosa; cerca nell altro una visione ampia, sincera e capace di aprire orizzonti. Il rapporto diventa importante quando un partner non la chiude, ma la porta a vedere piu grande.',
        },
      ],
      nodiFerite: [
        {
          titolo: 'Nodo Nord in Cancro casa 2',
          testo:
            'La direzione evolutiva e costruire sicurezza emotiva, valore personale e radicamento. Il Cancro chiede protezione vera; la casa 2 chiede di non dipendere dallo sguardo esterno per sentirsi abbastanza.',
        },
        {
          titolo: 'Chirone con Plutone in Sagittario',
          testo:
            'La ferita riguarda fiducia, verita, giudizio e trasformazione del quotidiano. Antares amplifica questo nucleo: quando qualcosa fa male, non resta piccolo, diventa una soglia di mutazione.',
        },
        {
          titolo: 'Fortuna a 29 Pesci su Scheat',
          testo:
            'C e un talento medianico, ispirato e vulnerabile. La fortuna non arriva dalla rigidita, ma dalla capacita di canalizzare sensibilita senza disperdersi o salvare tutto e tutti.',
        },
      ],
      stellium: [
        {
          titolo: 'Stellium Leone / Casa 3-4',
          punti: ['Sole', 'Marte', 'Venere', 'IC'],
          testo:
            'Espressione calda e orgogliosa, bisogno di essere vista e ascoltata. La parola porta fuoco, desiderio e cuore.',
        },
        {
          titolo: 'Stellium Casa 3',
          punti: ['Sole', 'Mercurio', 'Marte'],
          testo:
            'Tema fortemente comunicativo: pensiero, parola e azione passano dal confronto mentale e dal movimento.',
        },
        {
          titolo: 'Stellium largo Sagittario / Casa 6',
          punti: ['Plutone', 'Chirone', 'Discendente'],
          testo:
            'Relazioni e ferite evolutive toccano lavoro quotidiano, cura, confini e trasformazione pratica.',
        },
      ],
      stelleFisse: [
        {
          stella: 'Pleiadi',
          punto: 'Saturno',
          posizione: 'Saturno 29deg45 Toro',
          orb: '0.23deg',
          testo:
            'Saturno sulle Pleiadi porta memoria di perdita, maturita precoce e lezioni profonde su sicurezza e attaccamento.',
        },
        {
          stella: 'Regolo',
          punto: 'Venere',
          posizione: 'Venere 29deg05 Leone',
          orb: '0.75deg',
          testo:
            'Venere su Regolo: amore fiero, magnetismo, nobilta affettiva. Chiede integrita, altrimenti il cuore diventa orgoglio.',
        },
        {
          stella: 'Antares',
          punto: 'Plutone / Chirone',
          posizione: 'Plutone 10deg12 Sagittario, Chirone 11deg04 Sagittario',
          orb: '0.43deg / 1.30deg',
          testo:
            'Antares su Plutone e Chirone intensifica ferita, potere e trasformazione. E un punto radicale del tema.',
        },
        {
          stella: 'Scheat',
          punto: 'Fortuna',
          posizione: 'Fortuna 29deg32 Pesci',
          orb: '0.17deg',
          testo:
            'Fortuna su Scheat: sensibilita estrema, ispirazione e rischio di dispersione. Va canalizzata, non subita.',
        },
      ],
      geometrieIds: [
        'geo_nives_yod_moon_saturn_fortune',
        'geo_nives_yod_fortune_moon_venus',
        'geo_nives_rectangle_angles_uranus',
      ],
    },
  ],
  sinastria: {
    titolo: 'Sinastria Giulio e Nives',
    introduzione:
      'La relazione nasce dall incontro di due temi gia intensi. Prima si leggono i temi separati, poi si osserva cosa succede quando i loro assi, stellium, stelle fisse e geometrie iniziano a parlarsi.',
    matriceRelazionale: [
      {
        titolo: 'Sole Giulio opposto Saturno Nives',
        punti: ['Sole G 29deg56 Scorpione', 'Saturno N 29deg45 Toro', 'Orb 0deg11'],
        testo:
          'Questa e la trave portante della sinastria. Il Sole di Giulio incontra il Saturno di Nives come limite, prova, tempo e responsabilita. Giulio puo sentirsi visto ma anche giudicato; Nives puo sentirsi chiamata a contenere, misurare o rendere serio cio che Giulio porta come identita.',
      },
      {
        titolo: 'Sole Giulio quadrato Venere Nives',
        punti: ['Sole G Scorpione', 'Venere N Leone', 'Orb 0deg51'],
        testo:
          'Il desiderio nasce da una frizione precisa: il Sole scorpionico di Giulio tocca la Venere leonina di Nives nel punto del valore, del cuore e dell orgoglio. Non e una compatibilita morbida; e attrazione che obbliga entrambi a chiedersi quanto vogliono essere visti davvero.',
      },
      {
        titolo: 'Sole Nives quadrato Venere Giulio',
        punti: ['Sole N Leone', 'Venere G Scorpione', 'Orb 3deg16'],
        testo:
          'Il doppio quadrato Sole-Venere rende la dinamica reciproca. Nives accende il modo di amare di Giulio, ma lo sfida: il suo Sole vuole luce e presenza, la Venere di Giulio vuole profondita, segreto e intensita. Da qui nasce il magnetismo, ma anche la sensazione che l altro chieda sempre un cambio di linguaggio affettivo.',
      },
      {
        titolo: 'Marte Giulio congiunto Urano Nives',
        punti: ['Marte G 17deg54 Acquario', 'Urano N 19deg03 Acquario', 'Orb 1deg09'],
        testo:
          'Questo contatto e elettrico. L azione di Giulio attiva l imprevedibilita, l intuizione e la liberta di Nives. Puo dare colpo di fulmine mentale, eccitazione e accelerazione; se non e regolato, puo produrre interruzioni improvvise o reazioni nervose.',
      },
      {
        titolo: 'Luna Giulio congiunta MC Nives',
        punti: ['Luna G 21deg30 Acquario', 'MC N 19deg45 Acquario', 'Orb 1deg45'],
        testo:
          'La Luna di Giulio tocca la direzione pubblica e vocazionale di Nives. Lui puo influenzare il modo in cui lei si espone, sceglie futuro e sente chiamata. Lei puo percepire la sua emotivita come qualcosa che la spinge verso una traiettoria piu visibile.',
      },
      {
        titolo: 'Plutone Giulio vicino al Discendente Nives',
        punti: ['Plutone G 14deg31 Sagittario', 'DC N 17deg09 Sagittario', 'Orb 2deg38'],
        testo:
          'Plutone sul campo relazionale di Nives rende Giulio una presenza trasformativa. Non e solo attrazione: e la sensazione che l incontro tocchi potere, paura, desiderio, controllo e capacita di rinascere dentro la relazione.',
      },
    ],
    pianetiAssiNodi: [
      {
        titolo: 'Asse IC/MC incrociato',
        punti: ['IC G Acquario 21deg12', 'MC N Acquario 19deg45', 'MC G Leone 21deg12', 'IC N Leone 19deg45'],
        testo:
          'Gli assi radice-destino sono quasi sovrapposti in modo speculare. Questo crea una relazione biografica: cio che per uno e radice privata, per l altro diventa direzione, visibilita e destino. E uno dei motivi per cui il legame non sembra casuale.',
      },
      {
        titolo: 'Ascendente Nives quinconce Venere Giulio',
        punti: ['AC N Gemelli 17deg09', 'Venere G Scorpione 17deg05', 'Orb 0deg04'],
        testo:
          'Il modo di amare di Giulio punta con precisione quasi assoluta sulla maschera e sul corpo relazionale di Nives. La Venere scorpionica non si limita a piacerle: la obbliga a sentire cosa succede sotto la superficie gemellina, dove la leggerezza non basta piu.',
      },
      {
        titolo: 'Nodo Nord Giulio in casa 1 di Nives',
        punti: ['Nodo Nord G Gemelli 28deg27', 'Casa 1 Nives'],
        testo:
          'Giulio porta una direzione evolutiva direttamente sull identita di Nives. La sua traiettoria nodale stimola il modo in cui lei si presenta, decide, parla e si separa dalle vecchie versioni di se. Il Nodo Sud di Giulio, opposto in Sagittario, richiama anche memorie relazionali legate a verita assolute e giudizio.',
      },
      {
        titolo: 'Nodo Nord Nives in casa 9 di Giulio',
        punti: ['Nodo Nord N Cancro 23deg31', 'Casa 9 Giulio'],
        testo:
          'La direzione evolutiva di Nives cade nella casa della visione di Giulio. Lei puo portarlo verso una fede piu emotiva, meno mentale, e verso un senso di protezione che non sia solo controllo. Il Nodo Sud di Nives, dedotto in Capricorno, richiama vecchie rigidita su sicurezza e dovere.',
      },
      {
        titolo: 'Discendente Giulio e Saturno/Giove Nives',
        punti: ['DC G Toro 10deg57', 'Saturno N Toro 29deg45', 'Giove N Gemelli 6deg43'],
        testo:
          'Nives entra nel campo relazionale di Giulio con due frequenze opposte: Saturno porta impegno, peso e prova; Giove porta espansione e fiducia. Per Giulio lei puo essere insieme maestra di limite e fattore di apertura.',
      },
    ],
    caseRelazionali: [
      {
        titolo: 'Giulio nella casa 6 di Nives',
        punti: ['Sole', 'Mercurio', 'Venere in Scorpione'],
        testo:
          'La presenza di Giulio entra nel quotidiano di Nives: abitudini, lavoro, corpo, salute, gestione dei dettagli. Questo rende il legame molto concreto: non vive solo in immaginazione, ma tende a occupare routine, scelte pratiche e micro-rituali.',
      },
      {
        titolo: 'Giulio nella casa 10 di Nives',
        punti: ['Luna', 'Urano', 'IC/MC attivati'],
        testo:
          'La parte emotiva e uraniana di Giulio arriva sulla vocazione di Nives. Puo spingerla a esporsi, cambiare direzione o riconoscere ambizioni che prima non riusciva a nominare.',
      },
      {
        titolo: 'Nives nella casa 9 di Giulio',
        punti: ['Sole', 'Mercurio', 'Marte in Leone/Cancro'],
        testo:
          'Nives attiva visione, studio, fede, distanza, viaggio e significato. La relazione non e solo intima: apre domande grandi, spinge Giulio a ridefinire orizzonti e convinzioni.',
      },
      {
        titolo: 'Nives nella casa 12 di Giulio',
        punti: ['Luna Scorpione', 'Saturno Toro vicino al campo inconscio'],
        testo:
          'La Luna di Nives entra nell inconscio di Giulio: sogni, paure, memorie non dette e sensibilita nascoste. Questo puo essere tenero e magnetico, ma anche confusivo se non viene portato alla coscienza.',
      },
      {
        titolo: 'Campi 2-8 attivati',
        punti: ['Nodo/Saturno', 'Chirone/Plutone', 'Venere/Sole'],
        testo:
          'Valore personale, sicurezza, possesso, sessualita, debiti emotivi e fiducia sono temi ricorrenti. La sinastria non si limita al sentimento: tocca il modo in cui entrambi definiscono cio che e proprio, cio che si condivide e cio che si teme di perdere.',
      },
    ],
    geometrieIncrociate: [
      {
        titolo: 'Il T-Square di Giulio viene acceso dagli assi di Nives',
        punti: ['Mercurio G', 'IC/MC G', 'IC/MC N', 'Urano/MC N'],
        testo:
          'La geometria natale di Giulio tra Mercurio, IC/MC e Luna-Urano non resta privata. Gli assi di Nives cadono sugli stessi gradi Leone-Acquario e trasformano una tensione interna di Giulio in dinamica relazionale: parlare, tacere, esporsi e proteggersi diventano temi di coppia.',
      },
      {
        titolo: 'Il T-Square Venere-Marte-Fortuna di Giulio incontra il Leone di Nives',
        punti: ['Venere G Scorpione', 'Marte G Acquario', 'Fortuna G Leone', 'Sole/Venere/Marte N Leone'],
        testo:
          'Nives porta molto fuoco leonino proprio sul lato Fortuna/MC del disegno di Giulio. Questo accende desiderio, competizione, orgoglio e gioia creativa. La relazione puo dare molta vita, ma chiede di non trasformare ogni differenza in sfida di potere.',
      },
      {
        titolo: 'Lo Yod di Giulio viene toccato dal campo Plutone-Chirone di Nives',
        punti: ['Giove G apice', 'Marte G', 'Plutone G', 'Plutone/Chirone N Sagittario'],
        testo:
          'Il lato plutonico dello Yod di Giulio trova risonanza nel Plutone-Chirone di Nives. Non e una congiunzione strettissima in ogni punto, ma e lo stesso campo sagittariano: potere, ferita, verita e trasformazione pratica entrano nel modo in cui Giulio deve ricalibrare Giove, fiducia e protezione.',
      },
      {
        titolo: 'Lo Yod Luna-Saturno-Fortuna di Nives viene pressato dal Sole di Giulio',
        punti: ['Luna N Scorpione', 'Saturno N Toro', 'Fortuna N Pesci', 'Sole G Scorpione'],
        testo:
          'Il Sole di Giulio opposto a Saturno di Nives entra in uno dei vertici piu delicati del suo tema. La geometria emotiva di Nives riceve pressione: responsabilita, paura, desiderio di sicurezza e bisogno di lasciarsi andare vengono messi tutti sul tavolo.',
      },
      {
        titolo: 'Il Rettangolo Mistico di Nives aggancia Marte e Fortuna di Giulio',
        punti: ['AC/DC N', 'IC/MC N', 'Urano N', 'Marte/Fortuna G'],
        testo:
          'Gli assi di Nives e Urano al MC creano una struttura gia elettrica; Marte e Fortuna di Giulio entrano con trigoni e sestili. Questa e una delle parti piu funzionali della sinastria: quando la tensione viene mossa con sincerita, il sistema trova canali di scarico e soluzione.',
      },
    ],
    stelleFisseIncrociate: [
      {
        titolo: 'Saturno Nives sulle Pleiadi opposto al Sole di Giulio',
        punti: ['Saturno N 29deg45 Toro', 'Pleiadi', 'Sole G 29deg56 Scorpione'],
        testo:
          'Qui una stella fissa di Nives entra direttamente nella firma karmica principale. Le Pleiadi su Saturno parlano di memoria, perdita, maturita e attaccamento; l opposizione esatta al Sole di Giulio rende questo campo una prova identitaria per entrambi.',
      },
      {
        titolo: 'Venere Nives su Regolo quadrata al Sole di Giulio',
        punti: ['Venere N 29deg05 Leone', 'Regolo', 'Sole G 29deg56 Scorpione'],
        testo:
          'Regolo nobilita e amplifica la Venere di Nives: cuore fiero, magnetismo, bisogno di integrita. Il quadrato al Sole di Giulio fa si che questa stella non resti decorativa: diventa il punto dove desiderio, orgoglio e trasformazione si scontrano.',
      },
      {
        titolo: 'Plutone/Chirone Nives su Antares in risonanza con Plutone Giulio',
        punti: ['Plutone/Chirone N Sagittario', 'Antares', 'Plutone G Sagittario'],
        testo:
          'Antares e una stella di intensita radicale. Nives la porta su Plutone e Chirone; Giulio ha Plutone nello stesso segno e campo generazionale vicino. Questo crea una risonanza di ferita-potere-guarigione: non necessariamente facile, ma molto trasformativa.',
      },
      {
        titolo: 'Sirio di Giulio come sostegno al campo emotivo',
        punti: ['Giove G su Sirio', 'Mercurio N Cancro', 'Nodo N Cancro'],
        testo:
          'Sirio su Giove di Giulio non fa una congiunzione esatta ai punti di Nives, ma parla la stessa lingua cancerina di Mercurio e Nodo Nord di lei. Qui il contatto e di tono: protezione, memoria, parola emotiva e crescita attraverso cura.',
      },
      {
        titolo: 'Betelgeuse di Giulio e la parola come destino',
        punti: ['Nodo Nord G su Betelgeuse', 'AC N Gemelli', 'Giove N Gemelli'],
        testo:
          'Betelgeuse sul Nodo Nord di Giulio sottolinea successo e coraggio mentale. Anche se non cade esattamente sull Ascendente di Nives, resta in Gemelli: la relazione amplifica il tema della parola, del nome, della narrazione e del coraggio di dire.',
      },
    ],
    stelliumIncrociati: [
      {
        titolo: 'Scorpione di Giulio contro Leone di Nives',
        punti: ['Sole/Mercurio/Venere G Scorpione', 'Sole/Marte/Venere N Leone'],
        testo:
          'E il nucleo della tensione fissa: Giulio porta profondita, controllo e verita nascosta; Nives porta cuore, luce, espressione e orgoglio. La relazione deve imparare a non svalutare nessuno dei due linguaggi: lo Scorpione non deve spegnere il Leone, il Leone non deve semplificare lo Scorpione.',
      },
      {
        titolo: 'Acquario condiviso come circuito mentale',
        punti: ['Luna/Marte/Urano/IC G', 'Urano/Nettuno/MC N'],
        testo:
          'Entrambi hanno un forte campo acquariano. Questo crea comprensione mentale, intuizioni rapide e senso di diversita condivisa. Ma puo anche generare distacco, fughe improvvise o bisogno di spazio proprio nei momenti emotivamente piu intensi.',
      },
      {
        titolo: 'Case 3 forti: relazione che vive di parola',
        punti: ['Giulio casa 3 Acquario', 'Nives casa 3 Leone/Cancro'],
        testo:
          'La relazione ha bisogno di linguaggio. Silenzi, mezze frasi o test emotivi possono diventare esplosivi perche entrambi hanno un sistema mentale molto attivo. Quando parlano bene, si accendono; quando parlano male, si polarizzano.',
      },
      {
        titolo: 'Case 12 reciproche: inconscio e memoria',
        punti: ['Saturno G in H12 N', 'Luna N in H12 G'],
        testo:
          'La casa 12 reciproca rende il legame permeabile. Ci si sente senza sapere sempre perche. Questo puo dare telepatia emotiva, sogni, coincidenze e compassione; ma anche proiezioni, paure non dette e difficolta a capire cosa appartiene a chi.',
      },
    ],
    geometrieCondiviseIds: [
      'geo_inter_fixed_grand_cross_macro',
      'geo_inter_tsquare_sun_saturn_venus',
      'geo_inter_yod_venus_lilith_ac',
      'geo_inter_grand_trine_sun_mercury_fortune',
      'geo_inter_rectangle_mars_fortune_acdc',
      'geo_inter_golden_yod_node_mercury_neptune',
    ],
    attivazioniGeometrieNatali: [
      {
        titolo: 'Nives attiva il T-Square Mercurio-IC/MC di Giulio',
        testo:
          'Il suo asse IC/MC cade quasi esattamente sull asse IC/MC di Giulio. Questo riaccende la tensione natale di Giulio tra parola, radice e direzione pubblica.',
      },
      {
        titolo: 'Giulio attiva il campo fisso e venusiano di Nives',
        testo:
          'Il Sole a 29 Scorpione di Giulio si oppone al Saturno a 29 Toro di Nives e quadra Venere a 29 Leone. La Venere di Nives diventa punto di scarico.',
      },
      {
        titolo: 'Marte di Giulio accende Urano/MC di Nives',
        testo:
          'Marte in Acquario di Giulio si congiunge a Urano di Nives e sta vicino al suo MC. Azione, imprevisto e vocazione diventano un circuito unico.',
      },
    ],
    stelliumRelazionali: [
      {
        titolo: 'Scorpione di Giulio dentro la casa 6 di Nives',
        testo:
          'Sole, Mercurio e Venere di Giulio entrano nella quotidianita di Nives: routine, corpo, lavoro e gestione concreta diventano campo relazionale.',
      },
      {
        titolo: 'Leone di Nives contro lo Scorpione di Giulio',
        testo:
          'Lo stellium leonino di Nives forma tensione fissa con lo Scorpione di Giulio: cuore, orgoglio, desiderio e controllo si sfidano.',
      },
      {
        titolo: 'Acquario condiviso come circuito elettrico',
        testo:
          'Luna/Marte/Urano/IC di Giulio incontrano Urano/MC/Nettuno di Nives. Qui nasce il campo elettrico e mentale della relazione.',
      },
    ],
    croceFissa: {
      titolo: '3. Le Geometrie Inter-Tema (La Sinastria)',
      sottotitolo: 'La Grande Croce Inter-Tema sui Segni Fissi',
      testo:
        'Quando sovrapponiamo le mappe, i pezzi mancanti dei rispettivi campi fissi si uniscono. La figura non e tutta stretta al minuto: e una macro-croce fissa, con un asse karmico esatto e un asse Leone-Acquario piu largo ma visivamente dominante.',
      quadranti: [
        {
          segno: 'Leone',
          tono: 'Fuoco fisso',
          punti: ['Venere Nives 29deg', 'Sole Nives 13deg', 'Marte Nives 3deg', 'IC Nives 19deg'],
        },
        {
          segno: 'Scorpione',
          tono: 'Acqua fissa',
          punti: ['Sole Giulio 29deg', 'Mercurio Giulio 22deg', 'Venere Giulio 17deg', 'Luna Nives 1deg'],
        },
        {
          segno: 'Toro',
          tono: 'Terra fissa',
          punti: ['Saturno Nives 29deg', 'Discendente Giulio 10deg'],
        },
        {
          segno: 'Acquario',
          tono: 'Aria fissa',
          punti: ['Marte Giulio 17deg', 'Luna Giulio 21deg', 'Urano Giulio 21deg', 'Urano Nives 19deg', 'MC Nives 19deg'],
        },
      ],
      interazioni: [
        {
          titolo: 'Asse del destino',
          formula: 'Sole Giulio 29deg56 Scorpione OPP Saturno Nives 29deg45 Toro',
          orb: '0deg11',
          testo:
            'Tiro alla fune millimetrico: Giulio espone identita e intensita, Nives risponde con struttura, limite e memoria karmica.',
        },
        {
          titolo: 'Punto di scarico su Venere',
          formula: 'Sole Giulio / Saturno Nives QUAD Venere Nives 29deg Leone',
          orb: '0deg40-0deg51',
          testo:
            'La tensione dell opposizione si scarica su Venere: cuore, valore, desiderio e orgoglio diventano il punto piu sensibile.',
        },
        {
          titolo: 'Cortocircuito elettrico',
          formula: 'Marte Giulio 17deg54 Acquario CONG Urano Nives 19deg03 Acquario',
          orb: '1deg09',
          testo:
            'Azione e imprevisto si fondono. E il trigger della passione improvvisa e dei colpi di fulmine mentali.',
        },
        {
          titolo: 'Analisi dinamica della Grande Croce',
          formula: 'Leone - Scorpione - Toro - Acquario',
          orb: 'macro',
          testo:
            'La relazione si auto-sostiene attraverso tensione strutturale: segni fissi, resistenza, attrazione e lati d ombra che chiedono evoluzione consapevole.',
        },
      ],
    },
    stelleFisseCondivise: [
      {
        titolo: 'Nessuna risonanza doppia esatta sulla stessa stella',
        testo:
          'Le stelle fisse sono molto attive nei singoli temi, ma non emerge una stessa stella attivata in modo stretto da entrambi. Questo va segnalato senza forzare.',
      },
      {
        titolo: 'Punti stellari sensibili nella relazione',
        testo:
          'Giulio porta Sirio/Betelgeuse; Nives porta Pleiadi, Regolo, Antares e Scheat. La relazione tocca soprattutto Venere-Saturno e Plutone-Chirone di Nives.',
      },
    ],
  },
  aspettiChiave: [
    {
      tipo: 'karmico',
      titolo: 'Sole Giulio opposto Saturno Nives',
      formula: 'Sole Giu OPP Saturno Niv',
      orb: '0.18deg',
      forza: 5,
      testo:
        'Aspetto portante della sinastria: Saturno mette prova, tempo e responsabilita sull identita di Giulio. E una firma karmica netta.',
    },
    {
      tipo: 'asse',
      titolo: 'Asse IC/MC incrociato',
      formula: 'IC Giu CONG MC Niv / MC Giu CONG IC Niv',
      orb: '1.45deg',
      forza: 5,
      testo:
        'Le radici interiori di uno toccano la direzione pubblica dell altra. E raro e rende il legame biografico, non solo emotivo.',
    },
    {
      tipo: 'attrazione',
      titolo: 'Sole Giulio quadrato Venere Nives',
      formula: 'Sole Giu QUAD Venere Niv',
      orb: '0.85deg',
      forza: 5,
      testo:
        'Attrazione forte ma non lineare: gusto, desiderio e identita si sfidano. La tensione e magnetica, non accomodante.',
    },
    {
      tipo: 'elettrico',
      titolo: 'Marte Giulio congiunto Urano Nives',
      formula: 'Marte Giu CONG Urano Niv',
      orb: '1.15deg',
      forza: 5,
      testo:
        'Aspetto elettrico: accensione improvvisa, nervo vivo, imprevedibilita. Fa muovere il rapporto, ma puo destabilizzarlo.',
    },
    {
      tipo: 'vocazione',
      titolo: 'Luna Giulio congiunta MC Nives',
      formula: 'Luna Giu CONG MC Niv',
      orb: '1.75deg',
      forza: 4,
      testo:
        'La Luna di Giulio tocca la vocazione di Nives: nutrimento emotivo, visibilita e impatto sulla direzione di vita.',
    },
    {
      tipo: 'profondo',
      titolo: 'Plutone Giulio vicino al DC Nives',
      formula: 'Plutone Giu CONG DC Niv',
      orb: '2.63deg',
      forza: 4,
      testo:
        'Plutone cade quasi sul Discendente di Nives: relazione trasformativa, intensa, a tratti totalizzante.',
    },
  ],
  overlay: [
    {
      direzione: 'Giulio nei campi di Nives',
      punti: [
        'Sole, Mercurio e Venere di Giulio in casa 6 di Nives: presenza quotidiana, servizio, attrito pratico.',
        'Luna di Giulio congiunta al MC di Nives: impatto emotivo sulla direzione pubblica e vocazionale.',
        'Saturno di Giulio in casa 12 di Nives: lezione inconscia, karma sottile, paure antiche che emergono.',
        'Nodo Nord di Giulio in casa 1 di Nives: attivazione dell identita e della traiettoria personale di Nives.',
      ],
    },
    {
      direzione: 'Nives nei campi di Giulio',
      punti: [
        'Luna di Nives in casa 12 di Giulio: emotivita nascosta, sogni, memoria inconscia e vulnerabilita.',
        'Sole, Mercurio e Marte di Nives in casa 9 di Giulio: visione, crescita, confronto filosofico.',
        'Venere di Nives in casa 10 di Giulio: valore, fascino e immagine pubblica vengono stimolati.',
        'Giove e Saturno di Nives in casa 7 di Giulio: espansione e responsabilita dentro il campo di relazione.',
      ],
    },
  ],
  geometrie: [
    {
      id: 'geo_inter_fixed_grand_cross_macro',
      ambito: 'Inter-tema',
      tipo: 'Grande Croce macro',
      titolo: 'Grande Croce Inter-Tema sui segni fissi',
      color: '#f0c981',
      punti: [
        P('g_sun', 'Giulio', 'Sole', 'Scorpione', 29, 56, 1, 239.93),
        P('n_saturn', 'Nives', 'Saturno', 'Toro', 29, 45, 12, 59.75),
        P('n_venus', 'Nives', 'Venere', 'Leone', 29, 5, 4, 149.08),
        P('g_moon', 'Giulio', 'Luna', 'Acquario', 21, 30, 4, 321.5),
        P('g_uranus', 'Giulio', 'Urano', 'Acquario', 21, 7, 3, 321.12),
      ],
      aspetti: [
        { from: 'g_sun', to: 'n_saturn', tipo: 'OPP', orb: '0.18deg' },
        { from: 'g_sun', to: 'n_venus', tipo: 'QUAD', orb: '0.85deg' },
        { from: 'n_saturn', to: 'n_venus', tipo: 'QUAD', orb: '0.67deg' },
        { from: 'n_venus', to: 'g_moon', tipo: 'OPP', orb: '7.58deg largo' },
        { from: 'n_venus', to: 'g_uranus', tipo: 'OPP', orb: '7.97deg largo' },
      ],
      descrizione:
        'Questa e la macro-geometria dei segni fissi: Leone, Scorpione, Toro e Acquario vengono tutti occupati da punti sensibili dei due temi.',
      interpretazione:
        'Il cuore della figura e strettissimo tra Sole di Giulio, Saturno di Nives e Venere di Nives; il polo Acquario di Giulio completa il contenitore come asse largo/energetico. Per questo va letta come Croce Fissa inter-tema, non come Grand Cross stretta in ogni lato.',
    },
    {
      id: 'geo_inter_tsquare_sun_saturn_venus',
      ambito: 'Inter-tema',
      tipo: 'T-Square',
      titolo: 'T-Square karmico Sole-Saturno-Venere',
      apexId: 'n_venus',
      color: '#ff6b4a',
      punti: [
        P('g_sun', 'Giulio', 'Sole', 'Scorpione', 29, 56, 1, 239.93),
        P('n_saturn', 'Nives', 'Saturno', 'Toro', 29, 45, 12, 59.75),
        P('n_venus', 'Nives', 'Venere', 'Leone', 29, 5, 4, 149.08),
      ],
      aspetti: [
        { from: 'g_sun', to: 'n_saturn', tipo: 'OPP', orb: '0.18deg' },
        { from: 'g_sun', to: 'n_venus', tipo: 'QUAD', orb: '0.85deg' },
        { from: 'n_saturn', to: 'n_venus', tipo: 'QUAD', orb: '0.67deg' },
      ],
      descrizione:
        'La geometria piu pesante del rapporto: identita di Giulio, Saturno di Nives e Venere di Nives formano una pressione fissa.',
      interpretazione:
        'Venere di Nives e apice: amore, desiderio e valore personale diventano il punto dove si scarica la tensione Sole-Saturno. Questo spiega attrazione forte ma anche sensazione di prova.',
    },
    {
      id: 'geo_inter_yod_venus_lilith_ac',
      ambito: 'Inter-tema',
      tipo: 'Yod',
      titolo: 'Dito del Destino: Venere verso Ascendente',
      apexId: 'n_ac',
      color: '#a855f7',
      punti: [
        P('n_ac', 'Nives', 'AC', 'Gemelli', 17, 9, 1, 77.15),
        P('g_venus', 'Giulio', 'Venere', 'Scorpione', 17, 5, 1, 227.08),
        P('n_lilith', 'Nives', 'Lilith', 'Capricorno', 17, 36, 8, 287.6),
      ],
      aspetti: [
        { from: 'g_venus', to: 'n_ac', tipo: 'QUINC', orb: '0.07deg' },
        { from: 'n_lilith', to: 'n_ac', tipo: 'QUINC', orb: '0.45deg' },
        { from: 'g_venus', to: 'n_lilith', tipo: 'SEST', orb: '0.52deg' },
      ],
      descrizione:
        'Yod molto stretto: la Venere di Giulio e la Lilith di Nives puntano entrambe all Ascendente di Nives. Il quinconce Venere-AC e quasi esatto.',
      interpretazione:
        'Il modo di amare di Giulio scava sotto la maschera gemellina di Nives. E una figura da destino relazionale: non dice stabilita, dice trasformazione dell immagine di se.',
    },
    {
      id: 'geo_inter_grand_trine_sun_mercury_fortune',
      ambito: 'Inter-tema',
      tipo: 'Grande Trigono',
      titolo: 'Grande Trigono acqua tra Sole, Mercurio e Fortuna',
      color: '#22d3ee',
      punti: [
        P('g_sun', 'Giulio', 'Sole', 'Scorpione', 29, 56, 1, 239.93),
        P('n_mercury', 'Nives', 'Mercurio', 'Cancro', 27, 49, 3, 117.82),
        P('n_fortune', 'Nives', 'Fortuna', 'Pesci', 29, 32, 11, 359.53),
      ],
      aspetti: [
        { from: 'g_sun', to: 'n_mercury', tipo: 'TRIG', orb: '2.12deg' },
        { from: 'g_sun', to: 'n_fortune', tipo: 'TRIG', orb: '0.40deg' },
        { from: 'n_mercury', to: 'n_fortune', tipo: 'TRIG', orb: '1.72deg' },
      ],
      descrizione:
        'Figura armonica in acqua: identita di Giulio, parola di Nives e Parte di Fortuna di Nives comunicano in modo fluido.',
      interpretazione:
        'Questo e il lato nutriente della sinastria. Dentro tanta tensione, qui c e capacita di capirsi, raccontarsi e trovare un filo di fiducia.',
    },
    {
      id: 'geo_inter_rectangle_mars_fortune_acdc',
      ambito: 'Inter-tema',
      tipo: 'Rettangolo Mistico',
      titolo: 'Rettangolo Mistico su Marte, Fortuna e asse AC/DC',
      color: '#dba85a',
      punti: [
        P('g_mars', 'Giulio', 'Marte', 'Acquario', 17, 54, 3, 317.9),
        P('g_fortune', 'Giulio', 'Fortuna', 'Leone', 19, 23, 9, 139.38),
        P('n_ac', 'Nives', 'AC', 'Gemelli', 17, 9, 1, 77.15),
        P('n_dc', 'Nives', 'DC', 'Sagittario', 17, 9, 7, 257.15),
      ],
      aspetti: [
        { from: 'g_mars', to: 'g_fortune', tipo: 'OPP', orb: '1.48deg' },
        { from: 'n_ac', to: 'n_dc', tipo: 'OPP', orb: '0.00deg' },
        { from: 'g_mars', to: 'n_ac', tipo: 'TRIG', orb: '0.75deg' },
        { from: 'g_fortune', to: 'n_dc', tipo: 'TRIG', orb: '2.23deg' },
        { from: 'g_mars', to: 'n_dc', tipo: 'SEST', orb: '0.75deg' },
        { from: 'g_fortune', to: 'n_ac', tipo: 'SEST', orb: '2.23deg' },
      ],
      descrizione:
        'Figura autoriparante: due opposizioni sono tenute insieme da trigoni e sestili tra Marte di Giulio, Fortuna di Giulio e l asse relazionale di Nives.',
      interpretazione:
        'C e una dinamica azione-relazione molto attiva. Il rapporto puo trovare soluzioni quando il conflitto viene mosso, non trattenuto.',
    },
    {
      id: 'geo_inter_golden_yod_node_mercury_neptune',
      ambito: 'Inter-tema',
      tipo: 'Yod d Oro',
      titolo: 'Yod d Oro sul Nodo Nord di Giulio',
      apexId: 'g_node',
      color: '#f0c981',
      punti: [
        P('g_node', 'Giulio', 'Nodo Nord', 'Gemelli', 28, 27, 8, 88.45),
        P('g_mercury', 'Giulio', 'Mercurio', 'Scorpione', 22, 45, 1, 232.75),
        P('n_neptune', 'Nives', 'Nettuno', 'Acquario', 4, 56, 9, 304.93),
      ],
      aspetti: [
        { from: 'g_mercury', to: 'g_node', tipo: 'BIQUINT', orb: '0.30deg' },
        { from: 'n_neptune', to: 'g_node', tipo: 'BIQUINT', orb: '0.48deg' },
        { from: 'g_mercury', to: 'n_neptune', tipo: 'QUINT', orb: '0.18deg' },
      ],
      descrizione:
        'Figura creativa molto fine: Mercurio di Giulio e Nettuno di Nives convergono sul Nodo Nord di Giulio.',
      interpretazione:
        'La relazione puo aprire linguaggi, intuizioni e visioni non ordinarie. E meno pesante dello Yod classico, piu ispirato e mentale-spirituale.',
    },
    {
      id: 'geo_giulio_yod_giove_marte_plutone',
      ambito: 'Tema Giulio',
      tipo: 'Yod natale largo',
      titolo: 'Yod Giove, Marte e Plutone',
      apexId: 'g_jupiter',
      color: '#f0c981',
      punti: [
        P('g_jupiter', 'Giulio', 'Giove', 'Cancro', 15, 3, 9, 105.05),
        P('g_mars', 'Giulio', 'Marte', 'Acquario', 17, 54, 3, 317.9),
        P('g_pluto', 'Giulio', 'Plutone', 'Sagittario', 14, 31, 2, 254.52),
      ],
      aspetti: [
        { from: 'g_mars', to: 'g_jupiter', tipo: 'QUINC', orb: '2.85deg' },
        { from: 'g_pluto', to: 'g_jupiter', tipo: 'QUINC', orb: '0.53deg' },
        { from: 'g_mars', to: 'g_pluto', tipo: 'SEST', orb: '3.38deg largo' },
      ],
      descrizione:
        'Questo e lo Yod planetario di Giulio se si accetta un orb largo per il sestile di base: Marte e Plutone convergono su Giove in Cancro.',
      interpretazione:
        'Giove e apice: crescita, fede, visione e protezione emotiva vengono continuamente ricalibrate da azione acquariana e potere plutonico. Non era comparso nello scanner stretto perche il sestile Marte-Plutone e largo.',
    },
    {
      id: 'geo_giulio_yod_saturno_ac_midpoint',
      ambito: 'Tema Giulio',
      tipo: 'Yod tecnico con punto medio',
      titolo: 'Yod Saturno, Ascendente e punto medio Sole/Luna',
      apexId: 'g_saturn',
      color: '#a855f7',
      punti: [
        P('g_saturn', 'Giulio', 'Saturno', 'Gemelli', 12, 24, 8, 72.4),
        P('g_ac', 'Giulio', 'AC', 'Scorpione', 10, 57, 1, 220.95),
        P('g_sun_moon_midpoint', 'Giulio', 'Punto medio Sole/Luna', 'Capricorno', 10, 43, 2, 280.72),
      ],
      aspetti: [
        { from: 'g_ac', to: 'g_saturn', tipo: 'QUINC', orb: '1.45deg' },
        { from: 'g_sun_moon_midpoint', to: 'g_saturn', tipo: 'QUINC', orb: '1.68deg' },
        { from: 'g_ac', to: 'g_sun_moon_midpoint', tipo: 'SEST', orb: '0.23deg' },
      ],
      descrizione:
        'Questo Yod e tecnicamente molto stretto, ma usa un punto medio: Ascendente e punto medio Sole/Luna formano la base, Saturno e apice.',
      interpretazione:
        'Saturno apice in casa 8 concentra responsabilita, paura, controllo e maturazione. Lo segnalo separatamente perche non e uno Yod planetario puro.',
    },
    {
      id: 'geo_giulio_tsquare_mercury_angles',
      ambito: 'Tema Giulio',
      tipo: 'T-Square natale',
      titolo: 'T-Square Mercurio, IC/MC e Luna-Urano',
      apexId: 'g_mercury',
      color: '#a855f7',
      punti: [
        P('g_mercury', 'Giulio', 'Mercurio', 'Scorpione', 22, 45, 1, 232.75),
        P('g_ic', 'Giulio', 'IC', 'Acquario', 21, 12, 4, 321.2),
        P('g_mc', 'Giulio', 'MC', 'Leone', 21, 12, 10, 141.2),
        P('g_moon', 'Giulio', 'Luna', 'Acquario', 21, 30, 4, 321.5),
      ],
      aspetti: [
        { from: 'g_ic', to: 'g_mc', tipo: 'OPP', orb: '0.00deg' },
        { from: 'g_mercury', to: 'g_ic', tipo: 'QUAD', orb: '1.55deg' },
        { from: 'g_mercury', to: 'g_mc', tipo: 'QUAD', orb: '1.55deg' },
        { from: 'g_mercury', to: 'g_moon', tipo: 'QUAD', orb: '1.25deg' },
      ],
      descrizione:
        'Nel tema di Giulio, Mercurio in Scorpione e apice di una tensione tra profondita mentale, radice emotiva e direzione pubblica.',
      interpretazione:
        'In sinastria questa configurazione viene riaccesa dall asse IC/MC di Nives. La relazione non tocca solo il cuore: tocca linguaggio, memoria e identita narrativa.',
    },
    {
      id: 'geo_nives_yod_moon_saturn_fortune',
      ambito: 'Tema Nives',
      tipo: 'Yod natale',
      titolo: 'Yod Luna, Saturno e Fortuna',
      apexId: 'n_moon',
      color: '#22d3ee',
      punti: [
        P('n_moon', 'Nives', 'Luna', 'Scorpione', 1, 26, 5, 211.43),
        P('n_saturn', 'Nives', 'Saturno', 'Toro', 29, 45, 12, 59.75),
        P('n_fortune', 'Nives', 'Fortuna', 'Pesci', 29, 32, 11, 359.53),
      ],
      aspetti: [
        { from: 'n_saturn', to: 'n_moon', tipo: 'QUINC', orb: '1.68deg' },
        { from: 'n_fortune', to: 'n_moon', tipo: 'QUINC', orb: '1.90deg' },
        { from: 'n_saturn', to: 'n_fortune', tipo: 'SEST', orb: '0.22deg' },
      ],
      descrizione:
        'Nel tema di Nives, la Luna in Scorpione riceve due quinconce: emotivita intensa, controllo saturnino e bisogno di trovare un punto di fortuna piu sottile.',
      interpretazione:
        'Giulio attiva questa zona perche molti suoi punti toccano gradi fissi e acquariani vicini all asse di Nives. La relazione puo portare a galla emozioni profonde ma utili.',
    },
    {
      id: 'geo_giulio_tsquare_venus_mars_fortune',
      ambito: 'Tema Giulio',
      tipo: 'T-Square natale',
      titolo: 'T-Square Venere, Marte e Fortuna',
      apexId: 'g_venus',
      color: '#ff6b4a',
      punti: [
        P('g_venus', 'Giulio', 'Venere', 'Scorpione', 17, 5, 1, 227.08),
        P('g_mars', 'Giulio', 'Marte', 'Acquario', 17, 54, 3, 317.9),
        P('g_fortune', 'Giulio', 'Fortuna', 'Leone', 19, 23, 9, 139.38),
      ],
      aspetti: [
        { from: 'g_mars', to: 'g_fortune', tipo: 'OPP', orb: '1.48deg' },
        { from: 'g_venus', to: 'g_mars', tipo: 'QUAD', orb: '0.82deg' },
        { from: 'g_venus', to: 'g_fortune', tipo: 'QUAD', orb: '2.30deg' },
      ],
      descrizione:
        'Venere in Scorpione e apice di una tensione tra Marte in Acquario e Fortuna in Leone: desiderio, azione e gioia vitale non si lasciano addomesticare.',
      interpretazione:
        'E una geometria relazionale gia dentro Giulio: in sinastria Nives la riattiva con il suo campo leonino e acquariano.',
    },
    {
      id: 'geo_nives_yod_fortune_moon_venus',
      ambito: 'Tema Nives',
      tipo: 'Yod natale',
      titolo: 'Yod Fortuna, Luna e Venere',
      apexId: 'n_fortune',
      color: '#f0c981',
      punti: [
        P('n_fortune', 'Nives', 'Fortuna', 'Pesci', 29, 32, 11, 359.53),
        P('n_moon', 'Nives', 'Luna', 'Scorpione', 1, 26, 5, 211.43),
        P('n_venus', 'Nives', 'Venere', 'Leone', 29, 5, 4, 149.08),
      ],
      aspetti: [
        { from: 'n_moon', to: 'n_fortune', tipo: 'QUINC', orb: '1.90deg' },
        { from: 'n_venus', to: 'n_fortune', tipo: 'QUINC', orb: '0.45deg' },
        { from: 'n_moon', to: 'n_venus', tipo: 'SEST', orb: '2.35deg' },
      ],
      descrizione:
        'La Parte di Fortuna a 29 Pesci diventa apice: Luna e Venere cercano una via di sintesi emotiva e affettiva.',
      interpretazione:
        'Qui Nives ha un talento sottile ma delicato: trasformare intensita emotiva e cuore leonino in ispirazione, senza perdersi.',
    },
    {
      id: 'geo_nives_rectangle_angles_uranus',
      ambito: 'Tema Nives',
      tipo: 'Rettangolo Mistico natale',
      titolo: 'Rettangolo Mistico sugli assi con Urano',
      color: '#22d3ee',
      punti: [
        P('n_uranus', 'Nives', 'Urano', 'Acquario', 19, 3, 9, 319.05),
        P('n_ac', 'Nives', 'AC', 'Gemelli', 17, 9, 1, 77.15),
        P('n_dc', 'Nives', 'DC', 'Sagittario', 17, 9, 7, 257.15),
        P('n_ic', 'Nives', 'IC', 'Leone', 19, 45, 4, 139.75),
        P('n_mc', 'Nives', 'MC', 'Acquario', 19, 45, 10, 319.75),
      ],
      aspetti: [
        { from: 'n_ac', to: 'n_dc', tipo: 'OPP', orb: '0.00deg' },
        { from: 'n_ic', to: 'n_mc', tipo: 'OPP', orb: '0.00deg' },
        { from: 'n_uranus', to: 'n_ic', tipo: 'OPP', orb: '0.70deg' },
        { from: 'n_uranus', to: 'n_ac', tipo: 'TRIG', orb: '1.90deg' },
        { from: 'n_uranus', to: 'n_dc', tipo: 'SEST', orb: '1.90deg' },
        { from: 'n_ac', to: 'n_mc', tipo: 'TRIG', orb: '2.60deg' },
        { from: 'n_dc', to: 'n_ic', tipo: 'TRIG', orb: '2.60deg' },
      ],
      descrizione:
        'Gli assi di Nives formano una figura armonica con tensione integrata. Urano vicino al MC rende tutto piu elettrico e vocazionale.',
      interpretazione:
        'Questa configurazione spiega perche gli assi IC/MC di Giulio colpiscono cosi forte: entrano in una struttura gia sensibile e attiva.',
    },
  ],
  sezioni: [
    {
      tipo: 'relazioneKarmica',
      ordine: 1,
      titolo: 'Relazione Karmica',
      icona: 'scale',
      punti: 93,
      definizione:
        'Legame con debito evolutivo: Saturno, case 12, Plutone e geometrie di pressione rendono la relazione difficile da vivere in modo superficiale.',
      livello: 'Relazione karmica dominante',
      ombra: [
        'Senso di dovere, peso o responsabilita che puo sostituirsi alla scelta libera.',
        'Paure inconsce attivate da Saturno e dalla casa 12 reciproca.',
        'Rischio di ripetere dinamiche di controllo, distanza o prova emotiva.',
      ],
      dono: [
        'Maturazione profonda se entrambi smettono di proiettare e iniziano a nominare.',
        'Capacita di chiudere pattern antichi legati a fiducia, tempo e valore.',
        'Relazione che obbliga a crescere, non solo a desiderare.',
      ],
      indicatori: [
        {
          titolo: 'Sole opposto Saturno esatto',
          aspetto: 'Sole Giu OPP Saturno Niv',
          orb: '0.18deg',
          peso: 20,
          forza: 5,
          testo:
            'Firma karmica fortissima: Saturno di Nives mette limite, tempo e responsabilita sul Sole di Giulio.',
        },
        {
          titolo: 'Saturno in H12',
          aspetto: 'Saturno Giu in H12 Niv',
          orb: '-',
          peso: 12,
          forza: 5,
          testo:
            'Saturno di Giulio cade nella casa 12 di Nives: lezioni inconsce, paure non dette, memoria profonda.',
        },
        {
          titolo: 'Luna in H12',
          aspetto: 'Luna Niv in H12 Giu',
          orb: '-',
          peso: 12,
          forza: 4,
          testo:
            'La Luna di Nives tocca l inconscio di Giulio: empatia e vulnerabilita, ma anche confusione emotiva.',
        },
        {
          titolo: 'Plutone sul Discendente',
          aspetto: 'Plutone Giu CONG DC Niv',
          orb: '2.63deg',
          peso: 12,
          forza: 4,
          testo:
            'Plutone di Giulio e vicino al Discendente di Nives: attrazione trasformativa, difficile da neutralizzare.',
        },
        {
          titolo: 'Saturno su pianeta personale',
          aspetto: 'Saturno Niv OPP Sole Giu',
          orb: '0.18deg',
          peso: 8,
          forza: 5,
          testo:
            'Responsabilita e prova toccano direttamente l identita solare. E un aspetto di legame, ma non leggero.',
        },
        {
          titolo: 'Yod inter-tema',
          aspetto: 'Venere Giu / Lilith Niv -> AC Niv',
          orb: '0.07-0.52deg',
          peso: 15,
          forza: 5,
          testo:
            'Bonus geometrico: Yod preciso sull Ascendente di Nives, con funzione karmica-identitaria.',
        },
      ],
    },
    {
      tipo: 'fiammaGemella',
      ordine: 2,
      titolo: 'Fiamma Gemella',
      icona: 'flame',
      punti: 102,
      definizione:
        'Connessione a specchio: asse IC/MC quasi esatto, doppio quadrato Sole/Venere, Marte-Urano e T-Square rendono la firma intensa.',
      livello: 'Fiamma gemella genuina',
      ombra: [
        'Attrazione e repulsione possono alternarsi, soprattutto quando il bisogno di controllo cresce.',
        'La tensione Sole-Saturno-Venere puo far sentire amore e prova nello stesso punto.',
        'Marte-Urano rende il ritmo elettrico: rapido, improvviso, non sempre stabile.',
      ],
      dono: [
        'Specchio potentissimo: ciascuno vede parti di se che normalmente restano fuori campo.',
        'Trasformazione dell identita relazionale e del modo di desiderare.',
        'Energia creativa se la tensione viene canalizzata invece di essere agita.',
      ],
      indicatori: [
        {
          titolo: 'Asse IC/MC sovrapposto',
          aspetto: 'IC Giu CONG MC Niv / MC Giu CONG IC Niv',
          orb: '1.45deg',
          peso: 20,
          forza: 5,
          testo:
            'Radici e vocazione si incrociano. Questo rende la connessione biografica, come se uno toccasse la traiettoria dell altra.',
        },
        {
          titolo: 'Sole opposto Luna',
          aspetto: 'Sole Niv OPP Luna Giu',
          orb: '7.68deg',
          peso: 15,
          forza: 3,
          testo:
            'Orb largo ma ancora leggibile per Sole/Luna: polarita tra identita di Nives e mondo emotivo di Giulio.',
        },
        {
          titolo: 'Doppio quadrato Sole/Venere',
          aspetto: 'Sole Giu QUAD Venere Niv / Sole Niv QUAD Venere Giu',
          orb: '0.85deg / 3.27deg',
          peso: 12,
          forza: 5,
          testo:
            'Attrazione e attrito reciproco: desiderio, valore e identita si cercano senza combaciare comodamente.',
        },
        {
          titolo: 'Plutone sul Discendente',
          aspetto: 'Plutone Giu CONG DC Niv',
          orb: '2.63deg',
          peso: 12,
          forza: 4,
          testo:
            'Trasformazione attraverso la relazione. Nives puo percepire Giulio come presenza magnetica e non neutra.',
        },
        {
          titolo: 'Marte congiunto Urano',
          aspetto: 'Marte Giu CONG Urano Niv',
          orb: '1.15deg',
          peso: 7,
          forza: 5,
          testo:
            'Elettricita pura: accensione, sorpresa, ritmo discontinuo. Bello se c e spazio, difficile se serve controllo.',
        },
        {
          titolo: 'T-Square con apice personale',
          aspetto: 'Sole Giu / Saturno Niv / Venere Niv',
          orb: '0.18-0.85deg',
          peso: 8,
          forza: 5,
          testo:
            'Bonus geometrico: la Venere di Nives diventa apice della tensione, quindi amore e valore sono il punto di scarica.',
        },
      ],
    },
    {
      tipo: 'animaGemella',
      ordine: 3,
      titolo: 'Anima Gemella',
      icona: 'heart',
      punti: 52,
      definizione:
        'La componente armonica esiste, ma e secondaria rispetto a karma e intensita: sostiene il rapporto senza renderlo semplice.',
      livello: 'Buona armonia',
      ombra: [
        'Le parti fluide possono essere coperte dalla tensione karmica e fiamma.',
        'Rischio di cercare pace immediata in una relazione che chiede lavoro profondo.',
        'L armonia mentale/spirituale non basta se il corpo emotivo resta in allarme.',
      ],
      dono: [
        'Grande Trigono d acqua: capacita di capirsi quando si parla con sincerita.',
        'Luna di Giulio sul MC di Nives: nutrimento emotivo e riconoscimento.',
        'Marte di Giulio trigono AC Nives: energia fluida, desiderio e movimento naturale.',
      ],
      indicatori: [
        {
          titolo: 'Marte trigono Ascendente',
          aspetto: 'Marte Giu TRIG AC Niv',
          orb: '0.75deg',
          peso: 12,
          forza: 5,
          testo:
            'Energia fisica fluida: Giulio attiva Nives in modo diretto, vitale, spontaneo.',
        },
        {
          titolo: 'Luna su MC',
          aspetto: 'Luna Giu CONG MC Niv',
          orb: '1.75deg',
          peso: 12,
          forza: 4,
          testo:
            'Nutrimento emotivo sulla vocazione: Giulio tocca un punto pubblico e direzionale di Nives.',
        },
        {
          titolo: 'Stellium di casa 3',
          aspetto: 'Entrambi con forte casa 3',
          orb: '-',
          peso: 8,
          forza: 4,
          testo:
            'Risonanza mentale: entrambi hanno una forte impronta comunicativa, nervosa, simbolica.',
        },
        {
          titolo: 'Grande Trigono inter-tema',
          aspetto: 'Sole Giu / Mercurio Niv / Fortuna Niv',
          orb: '0.40-2.12deg',
          peso: 10,
          forza: 4,
          testo:
            'Bonus geometrico: flusso acqua che porta comprensione, parola emotiva e senso di protezione.',
        },
        {
          titolo: 'Pianeti in H9 reciproci',
          aspetto: 'Nives in H9 Giu / Giulio in H9 Niv',
          orb: '-',
          peso: 5,
          forza: 3,
          testo:
            'Crescita, visione e confronto sul significato. Buono per evolvere insieme, meno per restare fermi.',
        },
        {
          titolo: 'Saturno-Giove',
          aspetto: 'Saturno Giu CONG Giove Niv',
          orb: '5.68deg',
          peso: 5,
          forza: 2,
          testo:
            'Congiunzione larga: struttura ed espansione possono collaborare, ma non e la firma dominante.',
        },
      ],
    },
  ],
  sintesi: {
    titolo: 'Sintesi finale',
    testo:
      'La sinastria Giulio-Nives e molto piu karmica e fiamma che semplicemente armonica. L opposizione Sole-Saturno quasi esatta, il doppio incrocio IC/MC e il T-Square su Venere creano una relazione che pesa, attrae e trasforma. La parte anima gemella c e, soprattutto nel Grande Trigono d acqua e nella Luna di Giulio sul MC di Nives, ma funziona come balsamo dentro una dinamica intensa.',
    letturaCombinata:
      'Karmica + Fiamma Gemella alta: relazione di trasformazione, specchio e prova. La quota Anima Gemella aiuta a non ridurre tutto a conflitto.',
    indiceEvoluzione: 86,
  },
};
