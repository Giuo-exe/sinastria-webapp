import { reportSeed } from '../synastryReport.js';

const houseCusps = {
  giulio: [
    220.95, 250.0167, 284.45, 321.2, 353.8667, 20.05,
    40.95, 70.0167, 104.45, 141.2, 173.8667, 200.05,
  ],
  nives: [
    77.15, 97.7167, 117.2167, 139.75, 170.1, 212.45,
    257.15, 277.7167, 297.2167, 319.75, 350.1, 32.45,
  ],
};

const fixedStarsByTheme = {
  giulio: [
    {
      stella: 'Sirio',
      punto: 'Giove',
      posizione: 'Sirio 14deg05 Cancro - Giove 15deg03 Cancro',
      orb: '0.97deg',
      testo:
        'Giove con Sirio rafforza generosita, visione e desiderio di proteggere. In casa 9 sostiene studio, ricerca di senso e capacita di trasmettere fiducia.',
    },
    {
      stella: 'Betelgeuse',
      punto: 'Nodo Nord',
      posizione: 'Betelgeuse 28deg45 Gemelli - Nodo 28deg27 Gemelli',
      orb: '0.30deg',
      testo:
        'Il Nodo Nord con Betelgeuse valorizza parola, coraggio mentale e capacita di aprire strade attraverso idee, nomi e narrazioni personali.',
    },
  ],
  nives: [
    {
      stella: 'Pleiadi',
      punto: 'Saturno',
      posizione: 'Alcyone 29deg59 Toro - Saturno 29deg45 Toro',
      orb: '0.24deg',
      testo:
        'Saturno vicino ad Alcyone rende sensibili ai temi di memoria e sicurezza. Il dono e trasformare una percezione finissima in maturita, costanza e cura concreta.',
    },
    {
      stella: 'Regolo',
      punto: 'Venere',
      posizione: 'Regolo 29deg50 Leone - Venere 29deg05 Leone',
      orb: '0.75deg',
      testo:
        'Venere con Regolo porta calore, dignita affettiva e forte presenza del cuore. La qualita migliore emerge quando fierezza e generosita procedono insieme.',
    },
    {
      stella: 'Antares',
      punto: 'Plutone / Chirone',
      posizione: 'Antares 9deg46 Sagittario - Plutone 10deg12 - Chirone 11deg04',
      orb: '0.44deg / 1.30deg',
      testo:
        'Antares intensifica il nucleo Plutone-Chirone: grande forza di rigenerazione, sincerita radicale e capacita di trasformare una ferita in consapevolezza.',
    },
    {
      stella: 'Scheat',
      punto: 'Fortuna',
      posizione: 'Scheat 29deg22 Pesci - Fortuna 29deg32 Pesci',
      orb: '0.16deg',
      testo:
        'Fortuna con Scheat amplifica immaginazione e sensibilita. Quando l ispirazione trova un contenitore concreto, puo diventare una risorsa creativa molto personale.',
    },
  ],
};

const geometryUpdates = {
  geo_inter_fixed_grand_cross_macro: {
    titolo: 'Croce Fissa macro: il contenitore della relazione',
    descrizione:
      'Leone, Scorpione, Toro e Acquario sono tutti occupati da punti sensibili. Il nucleo Sole-Saturno-Venere e strettissimo; il polo Acquario e piu largo e agisce come campo di attivazione.',
    interpretazione:
      'Il punto forte e la tenuta: i segni fissi non abbandonano facilmente cio che riconoscono come importante. La relazione puo trasformare tensione e orgoglio in lealta, profondita e capacita di costruire nel tempo, pur richiedendo flessibilita.',
  },
  geo_inter_tsquare_sun_saturn_venus: {
    titolo: 'T-Square Sole-Saturno-Venere: amore che prende forma',
    descrizione:
      'Il Sole di Giulio e Saturno di Nives formano l asse portante; Venere di Nives e il punto focale su cui convergono entrambi.',
    interpretazione:
      'Il punto forte e che il sentimento non resta astratto. Venere riceve intensita dal Sole e struttura da Saturno: se responsabilita e affetto non vengono confusi con controllo, la figura sostiene dedizione, chiarezza sui valori e una scelta amorosa molto consapevole.',
  },
  geo_inter_yod_venus_lilith_ac: {
    titolo: 'Yod Venere-Lilith-Ascendente: autenticita magnetica',
    descrizione:
      'Venere di Giulio e Lilith di Nives formano una base in sestile e convergono con due quinconce quasi perfetti sull Ascendente di Nives.',
    interpretazione:
      'Il punto forte e la precisione con cui il rapporto invita Nives a mostrarsi davvero. Giulio porta profondita affettiva, Nives porta un istinto corporeo molto netto: insieme possono affinare desiderio, immagine e autenticita senza perdere leggerezza.',
  },
  geo_inter_grand_trine_sun_mercury_fortune: {
    titolo: 'Grande Trigono d acqua: comprensione e protezione',
    descrizione:
      'Sole di Giulio, Mercurio di Nives e Fortuna di Nives chiudono una figura armonica nei tre segni d acqua.',
    interpretazione:
      'Questo e uno dei punti piu forti e nutrienti della sinastria. Identita, parola emotiva e senso di fiducia scorrono insieme: nei momenti intensi esiste una via naturale per capirsi, proteggersi e ritrovare un significato condiviso.',
  },
  geo_inter_rectangle_mars_fortune_acdc: {
    titolo: 'Rettangolo Mistico: la capacita di riparare',
    descrizione:
      'Marte e Fortuna di Giulio dialogano con l asse Ascendente-Discendente di Nives attraverso opposizioni, trigoni e sestili.',
    interpretazione:
      'Il punto forte e la resilienza relazionale. La tensione non resta bloccata: azione, identita e partnership possiedono canali armonici di uscita. Quando uno dei due fa un passo concreto, il sistema tende a ritrovare movimento e cooperazione.',
  },
  geo_inter_golden_yod_node_mercury_neptune: {
    titolo: 'Yod d Oro: visione, parola e direzione comune',
    descrizione:
      'Mercurio di Giulio e Nettuno di Nives convergono creativamente sul Nodo Nord di Giulio attraverso quintile e biquintili molto stretti.',
    interpretazione:
      'Il punto forte e la qualita creativa del pensiero condiviso. Il rapporto puo generare intuizioni, linguaggi e progetti che nessuno dei due svilupperebbe allo stesso modo da solo. La visione diventa evolutiva quando viene tradotta in parole semplici e azioni verificabili.',
  },
};

const soulmateIndicators = [
  {
    titolo: 'Marte trigono Ascendente',
    aspetto: 'Marte Giu TRIG AC Niv',
    orb: '0.75deg',
    peso: 12,
    forza: 5,
    testo:
      'Energia fisica fluida e immediata. Giulio attiva Nives con naturalezza, iniziativa e una sensazione di movimento condiviso.',
  },
  {
    titolo: 'Luna congiunta Medio Cielo',
    aspetto: 'Luna Giu CONG MC Niv',
    orb: '1.75deg',
    peso: 12,
    forza: 4,
    testo:
      'La sensibilita di Giulio sostiene la direzione di Nives. Lei puo sentirsi emotivamente riconosciuta anche nei propri obiettivi e nella propria vocazione.',
  },
  {
    titolo: 'Grande Trigono d acqua',
    aspetto: 'Sole Giu / Mercurio Niv / Fortuna Niv',
    orb: '0.40-2.12deg',
    peso: 10,
    forza: 5,
    testo:
      'Una figura armonica completa unisce identita, comunicazione emotiva e fiducia. E una risorsa reale per comprendersi e riparare.',
  },
  {
    titolo: 'Risonanza mentale di casa 3',
    aspetto: 'Entrambi con una forte impronta di casa 3',
    orb: '-',
    peso: 8,
    forza: 4,
    testo:
      'La relazione vive di parole, idee e scambio continuo. Quando il dialogo resta sincero, la mente diventa uno dei luoghi piu intimi della coppia.',
  },
  {
    titolo: 'Sole trigono Mercurio',
    aspetto: 'Sole Giu TRIG Mercurio Niv',
    orb: '2.12deg',
    peso: 8,
    forza: 4,
    testo:
      'Nives puo dare parole a parti profonde dell identita di Giulio. Lui sente che la sua complessita puo essere compresa senza essere semplificata.',
  },
  {
    titolo: 'Mercurio trigono Nodo Nord',
    aspetto: 'Mercurio Giu TRIG Nodo Niv',
    orb: '0.77deg',
    peso: 7,
    forza: 5,
    testo:
      'Le conversazioni possono orientare davvero il percorso di Nives. La parola di Giulio non e solo stimolo mentale: puo diventare direzione e consapevolezza.',
  },
  {
    titolo: 'Nodo Nord sestile Venere',
    aspetto: 'Nodo Giu SEST Venere Niv',
    orb: '0.63deg',
    peso: 5,
    forza: 5,
    testo:
      'Affetto e crescita collaborano. Il legame puo incoraggiare Giulio a procedere verso il proprio percorso senza dover rinunciare alla dolcezza.',
  },
  {
    titolo: 'Nettuno trigono Giove',
    aspetto: 'Nettuno Giu TRIG Giove Niv',
    orb: '0.38deg',
    peso: 5,
    forza: 5,
    testo:
      'Immaginazione e fiducia si amplificano a vicenda. E un contatto ispirante, adatto a sogni condivisi, creativita e comprensione spirituale non dogmatica.',
  },
  {
    titolo: 'Saturno sestile Sole',
    aspetto: 'Saturno Giu SEST Sole Niv',
    orb: '1.42deg',
    peso: 5,
    forza: 4,
    testo:
      'Giulio puo offrire struttura e continuita all espressione solare di Nives. Il sestile rende possibile costruire senza spegnere il calore.',
  },
  {
    titolo: 'Plutone trigono Sole',
    aspetto: 'Plutone Giu TRIG Sole Niv',
    orb: '0.70deg',
    peso: 5,
    forza: 5,
    testo:
      'La trasformazione puo avvenire con sostegno, non soltanto attraverso crisi. Giulio incoraggia Nives a esprimere una versione piu autentica e forte di se.',
  },
  {
    titolo: 'Fortuna sull asse IC/MC',
    aspetto: 'Fortuna Giu CONG IC Niv / OPP MC Niv',
    orb: '0.37deg',
    peso: 5,
    forza: 5,
    testo:
      'La Fortuna di Giulio tocca la radice di Nives con precisione. Il rapporto puo dare un senso di familiarita e creare terreno fertile per una casa interiore condivisa.',
  },
  {
    titolo: 'Rettangolo Mistico relazionale',
    aspetto: 'Marte/Fortuna Giu + asse AC/DC Niv',
    orb: '0.75-2.23deg',
    peso: 5,
    forza: 4,
    testo:
      'Bonus geometrico: la relazione possiede una struttura di compensazione che aiuta a trasformare opposizioni in movimento, dialogo e soluzione.',
  },
];

const updatedSections = reportSeed.sezioni.map((section) => {
  if (section.tipo === 'animaGemella') {
    return {
      ...section,
      punti: 87,
      definizione:
        'La componente armonica e molto piu ampia di quanto mostrasse il primo report: assi, comunicazione, nodi, Fortuna e due geometrie complete creano sostegno, comprensione e capacita di riparazione.',
      livello: 'Anima gemella genuina',
      ombra: [
        'La facilita mentale puo far credere che l altro abbia capito anche cio che non e stato espresso.',
        'Le geometrie armoniche funzionano meglio quando vengono scelte attivamente, non date per scontate.',
        'La protezione reciproca deve lasciare spazio anche a differenze e tempi personali.',
      ],
      dono: [
        'Grande Trigono d acqua: comprensione emotiva, parola sensibile e fiducia condivisa.',
        'Rettangolo Mistico: capacita concreta di ritrovare equilibrio dopo una tensione.',
        'Numerosi contatti stretti tra Sole, Mercurio, Nodo, Giove, Saturno, Plutone e Fortuna.',
      ],
      indicatori: soulmateIndicators,
    };
  }

  if (section.tipo === 'relazioneKarmica') {
    return {
      ...section,
      punti: 79,
      livello: 'Forte connotazione karmica',
      definizione:
        'Saturno, Plutone, gli assi e lo Yod rendono il legame evolutivo e memorabile. La forza della firma karmica non e una condanna: indica temi importanti che possono maturare attraverso scelte consapevoli.',
      ombra: [
        'Assumersi responsabilita che non sono state realmente concordate.',
        'Proteggersi con rigidita proprio quando servirebbe una parola semplice.',
        'Interpretare il peso emotivo come destino invece che come richiesta di maturazione.',
      ],
      dono: [
        'Capacita di dare durata e forma a un legame molto intenso.',
        'Possibilita di trasformare controllo e paura in fiducia verificabile.',
        'Incontro che rende visibili pattern profondi e offre strumenti per superarli insieme.',
      ],
    };
  }

  return {
    ...section,
    punti: 74,
    livello: 'Forte firma da fiamma gemella',
    definizione:
      'La componente a specchio e forte: assi incrociati, Marte-Urano, Plutone sul Discendente e geometrie fisse producono riconoscimento immediato e grande energia trasformativa.',
    ombra: [
      'Ritmi emotivi intensi possono richiedere pause e spazio prima di rispondere.',
      'Il bisogno di certezza puo irrigidire una relazione che ha anche una natura elettrica e creativa.',
      'Lo specchio funziona meglio quando viene usato per conoscersi, non per misurare chi ha ragione.',
    ],
    dono: [
      'Capacita di risvegliare autenticita e coraggio nell altro.',
      'Energia creativa e magnetica molto difficile da rendere superficiale.',
      'Trasformazione accelerata sostenuta anche da importanti figure armoniche.',
    ],
  };
});

const updatedNatalThemes = reportSeed.temiNatali.map((theme) => {
  if (theme.key === 'giulio') {
    return {
      ...theme,
      caseAssi: theme.caseAssi.map((item) =>
        item.titolo === 'Casa 9 Cancro-Leone: fede, Fortuna e visione'
          ? {
              ...item,
              testo:
                'La crescita passa da protezione, conoscenza, viaggio interiore e senso di destino personale. Giove in Cancro e Fortuna in Leone indicano che la visione non deve restare privata: quando Giulio crede in qualcosa, puo irradiarla.',
            }
          : item
      ),
      stelleFisse: fixedStarsByTheme.giulio,
    };
  }

  return {
    ...theme,
    relazioniInterne: theme.relazioniInterne.map((item) =>
      item.titolo === 'Plutone e Chirone in Sagittario casa 6'
        ? {
            ...item,
            punti: ['Plutone 10deg12', 'Chirone 11deg04', 'Casa 6'],
          }
        : item
    ),
    nodiFerite: theme.nodiFerite.map((item) => {
      if (item.titolo === 'Chirone con Plutone in Sagittario') {
        return {
          ...item,
          testo:
            'La ferita riguarda fiducia, verita, giudizio e trasformazione del quotidiano. La vicinanza tra Chirone e Plutone rende il nucleo intenso, ma offre anche una notevole capacita di guarire attraverso consapevolezza e cambiamenti concreti.',
        };
      }

      if (item.titolo === 'Fortuna a 29 Pesci su Scheat') {
        return {
          ...item,
          titolo: 'Fortuna a 29 Pesci',
          testo:
            'C e un talento ispirato e vulnerabile. La fortuna non arriva dalla rigidita, ma dalla capacita di canalizzare sensibilita senza disperdersi o assumersi il compito di salvare tutto e tutti.',
        };
      }

      return item;
    }),
    stelleFisse: fixedStarsByTheme.nives,
  };
});

const updatedGeometries = reportSeed.geometrie.map((geometry) => ({
  ...geometry,
  ...(geometryUpdates[geometry.id] ?? {}),
}));

const updatedThemes = Object.fromEntries(
  Object.entries(reportSeed.temi).map(([key, theme]) => [
    key,
    {
      ...theme,
      houseCusps: houseCusps[key],
    },
  ])
);

const fixedStarHouseConnections = [
  {
    titolo: 'Giove-Sirio di Giulio nella casa 2 di Nives',
    punti: ['Sirio 14deg05 Cancro', 'Giove G 15deg03', 'Casa 2 Nives'],
    testo:
      'La visione protettiva di Giulio entra nel campo del valore di Nives. Puo incoraggiarla a riconoscere talenti, fiducia personale e una sicurezza costruita con generosita ma anche concretezza.',
  },
  {
    titolo: 'Nodo-Betelgeuse di Giulio nella casa 1 di Nives',
    punti: ['Betelgeuse 28deg45 Gemelli', 'Nodo G 28deg27', 'Casa 1 Nives'],
    testo:
      'La firma evolutiva di Giulio tocca direttamente identita, voce e presenza di Nives. La relazione puo aiutarla a nominarsi con piu coraggio e a sperimentare versioni nuove di se.',
  },
  {
    titolo: 'Saturno-Alcyone di Nives nella casa 7 di Giulio',
    punti: ['Alcyone 29deg59 Toro', 'Saturno N 29deg45', 'Casa 7 Giulio'],
    testo:
      'La sensibilita saturnina di Nives entra nella casa della partnership di Giulio. Porta serieta e memoria, ma anche il potenziale di costruire accordi solidi quando aspettative e responsabilita vengono dette con chiarezza.',
  },
  {
    titolo: 'Venere-Regolo di Nives nella casa 10 di Giulio',
    punti: ['Regolo 29deg50 Leone', 'Venere N 29deg05', 'Casa 10 Giulio'],
    testo:
      'Il cuore leonino di Nives illumina direzione, immagine pubblica e ambizione di Giulio. Lei puo sostenerlo nel mostrarsi con piu calore e nel dare una forma visibile a cio che ama.',
  },
  {
    titolo: 'Plutone-Antares di Nives nella casa 2 di Giulio',
    punti: ['Antares 9deg46 Sagittario', 'Plutone N 10deg12', 'Casa 2 Giulio'],
    testo:
      'Nives tocca in profondita il senso di valore e sicurezza di Giulio. Il contatto puo rendere piu consapevoli risorse, paure e desideri, favorendo una forza personale meno dipendente dal controllo.',
  },
  {
    titolo: 'Fortuna-Scheat di Nives nella casa 5 di Giulio',
    punti: ['Scheat 29deg22 Pesci', 'Fortuna N 29deg32', 'Casa 5 Giulio'],
    testo:
      'La sensibilita creativa di Nives cade nella casa del piacere, della passione e dell espressione di Giulio. E una firma fertile per immaginazione, gioco affettivo e ispirazione condivisa.',
  },
];

export const giulioNivesReport = {
  ...reportSeed,
  id: 'syn_giulio_nives_2026_06_06_v2',
  schemaVersion: '2.0.0',
  reportType: 'synastry_full',
  stato: 'calcolo_strutturato',
  scoringModelVersion: 'connection-criteria-1.2-positive-evidence',
  metadata: {
    title: 'Giulio & Nives',
    language: 'it',
    zodiac: 'tropical',
    houseSystem: 'Placidus',
    fixedStarFrame: 'Eclittica tropicale J2000',
    fixedStarOrb: '1.5deg',
    generatedFor: 'Hermes structured-output validation',
  },
  inputQuality: {
    status: 'partial',
    warnings: [
      'Posizioni planetarie, angoli e cuspidi Placidus sono completi per entrambi.',
      'Le stelle fisse sono calcolate dalle coordinate equatoriali del catalogo interno all epoca J2000 e trasformate in longitudine eclittica tropicale.',
      'Le date di nascita non sono presenti: per una precisione storica completa le stelle andranno precesse all epoca natale quando Hermes ricevera data, ora e luogo.',
      'La Croce Fissa principale e indicata come macro-geometria: il nucleo Sole-Saturno-Venere e esatto, mentre il polo Acquario usa orbi piu larghi.',
    ],
  },
  sourceInput: {
    subjectA: 'Giulio',
    subjectB: 'Nives',
    suppliedPositions: true,
    suppliedHouseSystem: 'Placidus',
    fixedStarsCatalogSupplied: true,
    fixedStarsEpoch: 'J2000',
    subjectAHouseCuspsComplete: true,
    subjectBHouseCuspsComplete: true,
  },
  calculationEvidence: {
    longitudeMethod: 'base segno + grado + minuto / 60',
    aspectDistanceMethod: 'distanza angolare minima su 360 gradi',
    geometryMaxOrb: 6,
    exactGeometryPreferredOrb: 3,
    fixedStarsStatus: 'calculated_j2000',
    strongestHarmoniousAspects: [
      'Nettuno Giulio trigono Giove Nives, orb 0.38deg',
      'Sole Giulio trigono Fortuna Nives, orb 0.40deg',
      'Nodo Nord Giulio sestile Venere Nives, orb 0.63deg',
      'Plutone Giulio trigono Sole Nives, orb 0.70deg',
      'Marte Giulio trigono Ascendente Nives, orb 0.75deg',
      'Mercurio Giulio trigono Nodo Nord Nives, orb 0.77deg',
      'Saturno Giulio sestile Sole Nives, orb 1.42deg',
      'Luna Giulio congiunta Medio Cielo Nives, orb 1.75deg',
      'Sole Giulio trigono Mercurio Nives, orb 2.12deg',
    ],
  },
  calcolo: {
    ...reportSeed.calcolo,
    note:
      'Ricalcolo v2 con indicatori armonici estesi e dichiarati. I bonus geometrici sono separati e ogni peso e collegato a un evidenza tecnica.',
  },
  temi: updatedThemes,
  temiNatali: updatedNatalThemes,
  sinastria: {
    ...reportSeed.sinastria,
    titolo: 'Sinastria completa Giulio-Nives',
    introduzione:
      'Giulio e Nives possiedono una sinastria intensa e ricca di risorse. Il nucleo fisso porta profondita e tenuta; il Grande Trigono d acqua, il Rettangolo Mistico e numerosi aspetti armonici stretti mostrano comprensione, ispirazione e capacita di ritrovarsi. La lettura essenziale mette subito in evidenza cio che sostiene il rapporto, lasciando disponibili tutti gli approfondimenti tecnici.',
    stelleFisseIncrociate: reportSeed.sinastria.stelleFisseIncrociate,
    stelleFisseCondivise: [
      {
        titolo: 'Asse Sole-Saturno custodito da Alcyone',
        testo:
          'Saturno di Nives, vicino alle Pleiadi, si oppone con grande precisione al Sole di Giulio. La forza non sta nel peso fine a se stesso, ma nella possibilita di trasformare memoria e cautela in affidabilita relazionale.',
      },
      {
        titolo: 'Venere-Regolo rende visibile il cuore',
        testo:
          'La Venere di Nives con Regolo cade nella casa 10 di Giulio e quadra il suo Sole. Il rapporto invita entrambi a un amore piu fiero, espresso e coerente con i propri valori.',
      },
      {
        titolo: 'Sirio e Betelgeuse sostengono valore e identita',
        testo:
          'Le stelle di Giulio entrano nelle case 2 e 1 di Nives: la sua fiducia e la sua parola possono incoraggiare autostima, presenza e una narrazione personale piu coraggiosa.',
      },
      {
        titolo: 'Antares e Scheat trasformano e ispirano',
        testo:
          'Le firme di Nives toccano le case 2 e 5 di Giulio. Una lavora sulla forza personale, l altra sulla creativita: insieme chiedono intensita con direzione, non intensita dispersa.',
      },
    ],
    stelleFisseCase: fixedStarHouseConnections,
    croceFissa: {
      ...reportSeed.sinastria.croceFissa,
      sottotitolo: 'Croce Fissa macro e nucleo T-Square esatto',
      testo:
        'I quattro segni fissi sono tutti attivati. Il triangolo Sole di Giulio, Saturno di Nives e Venere di Nives e quasi millimetrico; Luna, Marte, Urano e assi in Acquario ampliano la figura come campo energetico. Il punto forte e la tenuta: quando la rigidita lascia spazio all ascolto, questa struttura sostiene lealta, dedizione e trasformazione duratura.',
      interazioni: reportSeed.sinastria.croceFissa.interazioni.map((item) =>
        item.titolo === 'Analisi dinamica della Grande Croce'
          ? {
              ...item,
              titolo: 'Potenziale costruttivo della Croce Fissa',
              testo:
                'La grande presenza fissa rende il rapporto persistente e capace di attraversare passaggi intensi. Il dono e trasformare resistenza in affidabilita, orgoglio in rispetto e attrazione in un progetto condiviso.',
            }
          : item
      ),
    },
  },
  aspettiChiave: [
    {
      tipo: 'armonia',
      titolo: 'Nettuno Giulio trigono Giove Nives',
      formula: 'Nettuno Giu TRIG Giove Niv',
      orb: '0.38deg',
      forza: 5,
      testo:
        'Visione e fiducia si sostengono. E un contatto ispirante che favorisce immaginazione, comprensione e apertura reciproca.',
    },
    {
      tipo: 'destino',
      titolo: 'Fortuna Giulio congiunta IC Nives',
      formula: 'Fortuna Giu CONG IC Niv',
      orb: '0.37deg',
      forza: 5,
      testo:
        'La presenza di Giulio tocca la radice di Nives con un senso di familiarita, protezione e terreno fertile condiviso.',
    },
    {
      tipo: 'evoluzione',
      titolo: 'Nodo Giulio sestile Venere Nives',
      formula: 'Nodo Giu SEST Venere Niv',
      orb: '0.63deg',
      forza: 5,
      testo:
        'Affetto e crescita collaborano: il sentimento puo accompagnare il percorso personale invece di ostacolarlo.',
    },
    {
      tipo: 'profondo',
      titolo: 'Plutone Giulio trigono Sole Nives',
      formula: 'Plutone Giu TRIG Sole Niv',
      orb: '0.70deg',
      forza: 5,
      testo:
        'La trasformazione puo essere sostenitiva. Giulio incoraggia Nives a esprimere forza e autenticita con maggiore pienezza.',
    },
    {
      tipo: 'attrazione',
      titolo: 'Marte Giulio trigono Ascendente Nives',
      formula: 'Marte Giu TRIG AC Niv',
      orb: '0.75deg',
      forza: 5,
      testo:
        'Sintonia fisica e dinamica naturale. L energia di Giulio raggiunge il modo di essere di Nives con spontaneita.',
    },
    {
      tipo: 'vocazione',
      titolo: 'Luna Giulio congiunta MC Nives',
      formula: 'Luna Giu CONG MC Niv',
      orb: '1.75deg',
      forza: 4,
      testo:
        'Giulio tocca emotivamente la direzione di Nives e puo aiutarla a sentirsi vista anche nelle sue aspirazioni.',
    },
    {
      tipo: 'comunicazione',
      titolo: 'Sole Giulio trigono Mercurio Nives',
      formula: 'Sole Giu TRIG Mercurio Niv',
      orb: '2.12deg',
      forza: 4,
      testo:
        'Nives possiede parole capaci di raggiungere il centro di Giulio. Il dialogo puo diventare un luogo di riconoscimento profondo.',
    },
    {
      tipo: 'karmico',
      titolo: 'Sole Giulio opposto Saturno Nives',
      formula: 'Sole Giu OPP Saturno Niv',
      orb: '0.18deg',
      forza: 5,
      testo:
        'Aspetto di serieta e maturazione. Puo dare durata quando limite e responsabilita vengono vissuti come accordi, non come giudizi.',
    },
    {
      tipo: 'elettrico',
      titolo: 'Marte Giulio congiunto Urano Nives',
      formula: 'Marte Giu CONG Urano Niv',
      orb: '1.15deg',
      forza: 5,
      testo:
        'Scintilla, iniziativa e capacita di sorprendersi. Il rapporto resta vivo quando entrambi rispettano il bisogno di movimento.',
    },
  ],
  geometrie: updatedGeometries,
  sezioni: updatedSections,
  sintesi: {
    titolo: 'Una relazione che brucia, nutre e sa ricostruire',
    testo:
      'Giulio e Nives hanno una firma intensa e trasformativa, ma la parte armonica non e affatto secondaria. Il Grande Trigono d acqua offre comprensione emotiva; il Rettangolo Mistico mostra capacita di riparazione; Sole-Mercurio, Mercurio-Nodo, Nodo-Venere, Nettuno-Giove, Saturno-Sole e Plutone-Sole creano una rete di sostegno concreta. La forza fissa puo diventare rigidita, ma puo anche essere lealta, presenza e coraggio di attraversare insieme cio che conta.',
    letturaCombinata:
      'Karmica + Fiamma Gemella + Anima Gemella tutte alte: una relazione evolutiva e magnetica, con risorse reali per costruire, comprendere e trasformarsi senza perdere calore.',
    indiceEvoluzione: 91,
  },
};
