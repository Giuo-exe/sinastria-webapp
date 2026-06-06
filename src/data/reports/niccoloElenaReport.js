import { SCORE_MAX } from '../synastryReport.js';

const P = (id, owner, name, sign, degree, minute, house, lon, retrograde = false) => ({
  id,
  owner,
  name,
  sign,
  degree,
  minute,
  house,
  lon,
  retrograde,
  label: `${owner.slice(0, 1)} ${name}`,
});

const niccoloPoints = [
  P('nic_sun', 'Niccolò', 'Sole', 'Scorpione', 7, 24, 12, 217.4),
  P('nic_moon', 'Niccolò', 'Luna', 'Capricorno', 25, 39, 3, 295.65),
  P('nic_mercury', 'Niccolò', 'Mercurio', 'Scorpione', 11, 7, 1, 221.1167),
  P('nic_venus', 'Niccolò', 'Venere', 'Scorpione', 26, 42, 1, 236.7),
  P('nic_mars', 'Niccolò', 'Marte', 'Pesci', 7, 1, 4, 337.0167),
  P('nic_jupiter', 'Niccolò', 'Giove', 'Vergine', 12, 57, 10, 162.95),
  P('nic_saturn', 'Niccolò', 'Saturno', 'Cancro', 13, 12, 9, 103.2, true),
  P('nic_uranus', 'Niccolò', 'Urano', 'Acquario', 28, 55, 4, 328.9167, true),
  P('nic_neptune', 'Niccolò', 'Nettuno', 'Acquario', 10, 25, 3, 310.4167),
  P('nic_pluto', 'Niccolò', 'Plutone', 'Sagittario', 18, 16, 2, 258.2667),
  P('nic_node', 'Niccolò', 'Nodo Nord', 'Toro', 20, 58, 7, 50.9667, true),
  P('nic_lilith', 'Niccolò', 'Lilith', 'Toro', 29, 8, 7, 59.1333),
  P('nic_chiron', 'Niccolò', 'Chirone', 'Capricorno', 13, 34, 3, 283.5667),
  P('nic_fortune', 'Niccolò', 'Fortuna', 'Capricorno', 28, 9, 3, 298.15),
  P('nic_ac', 'Niccolò', 'AC', 'Scorpione', 9, 53, 1, 219.8833),
  P('nic_dc', 'Niccolò', 'DC', 'Toro', 9, 53, 7, 39.8833),
  P('nic_ic', 'Niccolò', 'IC', 'Acquario', 19, 43, 4, 319.7167),
  P('nic_mc', 'Niccolò', 'MC', 'Leone', 19, 43, 10, 139.7167),
];

const elenaPoints = [
  P('ele_sun', 'Elena', 'Sole', 'Leone', 5, 9, 8, 125.15),
  P('ele_moon', 'Elena', 'Luna', 'Cancro', 27, 25, 8, 117.4167),
  P('ele_mercury', 'Elena', 'Mercurio', 'Leone', 27, 1, 8, 147.0167),
  P('ele_venus', 'Elena', 'Venere', 'Cancro', 29, 20, 8, 119.3333),
  P('ele_mars', 'Elena', 'Marte', 'Pesci', 10, 7, 3, 340.1167),
  P('ele_jupiter', 'Elena', 'Giove', 'Leone', 23, 33, 8, 143.55),
  P('ele_saturn', 'Elena', 'Saturno', 'Cancro', 6, 57, 7, 96.95),
  P('ele_uranus', 'Elena', 'Urano', 'Pesci', 1, 51, 2, 331.85, true),
  P('ele_neptune', 'Elena', 'Nettuno', 'Acquario', 11, 58, 2, 311.9667, true),
  P('ele_pluto', 'Elena', 'Plutone', 'Sagittario', 17, 29, 1, 257.4833, true),
  P('ele_node', 'Elena', 'Nodo Nord', 'Toro', 25, 58, 5, 55.9667, true),
  P('ele_lilith', 'Elena', 'Lilith', 'Toro', 18, 39, 5, 48.65),
  P('ele_chiron', 'Elena', 'Chirone', 'Capricorno', 13, 58, 1, 283.9667, true),
  P('ele_fortune', 'Elena', 'Fortuna', 'Sagittario', 9, 15, 12, 249.25),
  P('ele_ac', 'Elena', 'AC', 'Sagittario', 16, 59, 1, 256.9833),
  P('ele_dc', 'Elena', 'DC', 'Gemelli', 16, 59, 7, 76.9833),
  P('ele_ic', 'Elena', 'IC', 'Ariete', 10, 29, 4, 10.4833),
  P('ele_mc', 'Elena', 'MC', 'Bilancia', 10, 29, 10, 190.4833),
];

const findPoint = (id) => [...niccoloPoints, ...elenaPoints].find((point) => point.id === id);
const points = (...ids) => ids.map(findPoint);

export const niccoloElenaReport = {
  id: 'syn_niccolo_elena_2026_06_06',
  schemaVersion: '2.0.0',
  reportType: 'synastry_full',
  stato: 'calcolo_strutturato_preview',
  scoringModelVersion: 'connection-criteria-1.1-extended',
  metadata: {
    title: 'Niccolò & Elena',
    language: 'it',
    zodiac: 'tropical',
    houseSystem: 'Placidus',
    generatedFor: 'Hermes structured-output validation',
  },
  inputQuality: {
    status: 'partial',
    warnings: [
      'Nel tema di Niccolò non sono state fornite le cuspidi complete di casa 6 e 12: gli overlay usati qui non attraversano quei confini, ma il dato resta dichiarato incompleto.',
      'Non e stato fornito un catalogo di stelle fisse con epoca e longitudini: le congiunzioni stellari non vengono inventate e restano non calcolabili.',
      'I dati di nascita completi, luogo e fuso orario non sono presenti: il report usa esclusivamente le posizioni e le case incollate.',
    ],
  },
  sourceInput: {
    subjectA: 'Niccolò',
    subjectB: 'Elena',
    suppliedPositions: true,
    suppliedHouseSystem: 'Placidus',
    fixedStarsCatalogSupplied: false,
    subjectAHouseCuspsComplete: false,
    subjectBHouseCuspsComplete: true,
  },
  calculationEvidence: {
    longitudeMethod: 'base segno + grado + minuto / 60',
    aspectDistanceMethod: 'distanza angolare minima su 360 gradi',
    geometryMaxOrb: 6,
    exactGeometryPreferredOrb: 3,
    fixedStarsStatus: 'not_calculable',
    strongestCrossAspects: [
      'Marte Niccolò trigono Saturno Elena, orb 0.07deg',
      'Venere Niccolò quadrato Mercurio Elena, orb 0.32deg',
      'Chirone Niccolò congiunto Chirone Elena, orb 0.40deg',
      'Sole Niccolò trigono Saturno Elena, orb 0.45deg',
      'Venere Niccolò trigono Luna Elena, orb 0.72deg',
      'Venere Niccolò opposto Nodo Nord Elena, orb 0.73deg',
      'Plutone Niccolò congiunto Ascendente Elena, orb 1.28deg',
    ],
  },
  calcolo: {
    maxTeorico: SCORE_MAX,
    formula: '(punti / 130) * 100, cappato a 100',
    note:
      'Scoring trasparente sui criteri forniti, con bonus geometrici dichiarati. Le categorie sono descrittive e non deterministiche.',
  },
  persone: [
    {
      nome: 'Niccolò',
      ascendente: 'Scorpione',
      ruolo: 'Tema A',
      elementi: { fuoco: 1, terra: 2, aria: 2, acqua: 5 },
      midpointAscMc: 'Non fornito',
      midpointSoleLuna: 'Non fornito',
    },
    {
      nome: 'Elena',
      ascendente: 'Sagittario',
      ruolo: 'Tema B',
      elementi: { fuoco: 6, terra: 1, aria: 3, acqua: 5 },
      midpointAscMc: 'Scorpione 13deg44, casa 11',
      midpointSoleLuna: 'Leone 1deg17, casa 8',
    },
  ],
  temi: {
    niccolo: { punti: niccoloPoints },
    elena: { punti: elenaPoints },
  },
  temiNatali: [
    {
      key: 'niccolo',
      nome: 'Niccolò',
      ruolo: 'Tema natale A',
      ascendente: 'Scorpione',
      profilo:
        'Sole e Ascendente in Scorpione rendono il tema concentrato, percettivo e poco disposto alla superficialita. Il Sole in casa 12 aggiunge una parte privata e sensibile, mentre Mercurio quasi sull Ascendente porta la mente in primo piano: Niccolò osserva, collega e registra molto prima di esporsi. Marte in Pesci offre una via d azione intuitiva e morbida, capace di trasformare intensita in cura e immaginazione.',
      dominante:
        'L acqua domina il sistema e la modalita fissa e molto presente. Il nucleo Scorpione sostiene profondita e coerenza, ma il tema possiede anche una buona rete di aspetti armonici tra Mercurio, Giove, Saturno e Chirone. Non e soltanto un tema intenso: ha strumenti concreti per comprendere, organizzare e integrare cio che sente.',
      gradiCritici: [
        'Urano a 28deg55 Acquario e Lilith a 29deg08 Toro: la tensione tra liberta interiore e sicurezza relazionale arriva a fine segno.',
        'Venere a 26deg42 Scorpione e Nodo Nord a 20deg58 Toro costruiscono un asse fisso affettivo-evolutivo molto sensibile.',
        'Luna e Fortuna a fine Capricorno concentrano emozione e senso di riuscita nel campo della parola, dello studio e delle scelte concrete.',
      ],
      relazioniInterne: [
        {
          titolo: 'Sole congiunto Ascendente e trigono Marte',
          punti: ['Sole Scorpione', 'AC Scorpione', 'Marte Pesci', 'Orb 2.48deg / 0.38deg'],
          testo:
            'Identita, presenza e azione parlano la stessa lingua d acqua. Il Sole vicino all Ascendente rende Niccolò riconoscibile e intenso, mentre il trigono quasi esatto a Marte permette di agire con intuito. Quando si fida della propria percezione, il movimento diventa naturale e molto efficace.',
        },
        {
          titolo: 'Mercurio sull Ascendente quadrato Nettuno',
          punti: ['Mercurio 11deg07 Scorpione', 'AC 9deg53 Scorpione', 'Nettuno 10deg25 Acquario'],
          testo:
            'Mercurio e una lente potentissima: legge sottotesti e incongruenze. Il quadrato quasi esatto a Nettuno puo confondere impressione e certezza, ma e anche una firma immaginativa. La via costruttiva e verificare le intuizioni senza spegnerle.',
        },
        {
          titolo: 'Venere quadrata Urano',
          punti: ['Venere Scorpione', 'Urano Acquario', 'Orb 2.22deg'],
          testo:
            'Il bisogno di fusione incontra un bisogno altrettanto vero di liberta e autenticita. In amore Niccolò puo desiderare profondita senza tollerare formule vuote. Questa tensione non nega la stabilita: chiede una relazione viva, sincera e capace di respirare.',
        },
        {
          titolo: 'Luna sestile Venere e congiunta Fortuna',
          punti: ['Luna Capricorno', 'Venere Scorpione', 'Fortuna Capricorno'],
          testo:
            'Sotto la riservatezza c e una buona alleanza tra sentimento e affetto. La Luna capricornina sa contenere, Venere sa approfondire e Fortuna vicina alla Luna suggerisce che la calma cresce quando le emozioni prendono una forma concreta, nominabile e affidabile.',
        },
        {
          titolo: 'Saturno opposto Chirone con Giove mediatore',
          punti: ['Saturno Cancro', 'Chirone Capricorno', 'Giove Vergine'],
          testo:
            'Saturno e Chirone descrivono una tensione tra protezione emotiva, responsabilita e vulnerabilita. Giove crea sestile e trigono quasi esatti ai due poli: comprensione, metodo e disponibilita a imparare possono trasformare una ferita in competenza relazionale.',
        },
        {
          titolo: 'Nodo Nord in Toro quadrato asse IC/MC',
          punti: ['Nodo Nord casa 7', 'IC Acquario', 'MC Leone', 'Orb 1.25deg'],
          testo:
            'La direzione evolutiva verso stabilita, presenza e semplicita relazionale entra in tensione con radici indipendenti e bisogno di riconoscimento. Il tema invita a costruire legami solidi senza rinunciare alla propria originalita.',
        },
      ],
      caseAssi: [
        {
          titolo: 'Asse 1-7 Scorpione-Toro',
          punti: ['Sole/Mercurio in prossimita AC', 'Nodo Nord/Lilith casa 7'],
          testo:
            'Identita e relazione sono un unico laboratorio. Niccolò porta intensita nel modo di esserci, mentre il campo di coppia chiede stabilita, fiducia e contatto con il presente. Gli incontri importanti insegnano a passare dal controllo alla costruzione.',
        },
        {
          titolo: 'Case 3-4 tra Capricorno e Acquario',
          punti: ['Luna', 'Chirone', 'Fortuna', 'Nettuno', 'Urano', 'Marte'],
          testo:
            'Mente, memoria e radici sono molto abitate. Il pensiero cerca struttura, ma il mondo interiore e anche intuitivo e non convenzionale. La comunicazione funziona meglio quando unisce precisione e spazio emotivo.',
        },
        {
          titolo: 'Asse 4-10 Acquario-Leone',
          punti: ['Urano/Marte in casa 4', 'Giove in casa 10'],
          testo:
            'Le radici chiedono liberta e movimento; la vocazione chiede utilita, competenza e riconoscimento. Giove in Vergine casa 10 puo dare crescita quando Niccolò trasforma intuizioni complesse in qualcosa di utile per gli altri.',
        },
        {
          titolo: 'Sole in casa 12 e Mercurio in casa 1',
          punti: ['Sole casa 12', 'Mercurio casa 1'],
          testo:
            'Una parte dell identita lavora dietro le quinte, mentre la mente appare subito. Questo contrasto spiega perche puo sembrare leggibile e misterioso insieme: parla con intensita, ma protegge il centro piu sensibile.',
        },
      ],
      nodiFerite: [
        {
          titolo: 'Nodo Nord in Toro casa 7',
          testo:
            'La crescita passa da relazioni stabili, scelte semplici e fiducia costruita nel tempo. Il Nodo Sud dedotto in Scorpione casa 1 mostra una competenza antica nel reggere crisi; ora il passo e non aver bisogno della crisi per sentirsi vivo.',
        },
        {
          titolo: 'Chirone in Capricorno opposto Saturno',
          testo:
            'La ferita puo riguardare il sentirsi abbastanza solido, capace o affidabile. Saturno opposto rende seria la domanda, ma Giove la sostiene: imparare, organizzare e accettare aiuto sono parti della guarigione.',
        },
        {
          titolo: 'Lilith in Toro quadrata Urano',
          testo:
            'Corpo, desiderio e sicurezza non accettano imposizioni. La tensione puo diventare ostinazione, ma offre anche un istinto molto chiaro su cio che e autentico e su quali confini meritano rispetto.',
        },
      ],
      stellium: [
        {
          titolo: 'Cluster Scorpione tra casa 12 e casa 1',
          punti: ['Sole', 'Mercurio', 'Venere', 'Ascendente'],
          testo:
            'Un nucleo di percezione profonda, identita magnetica e affettivita selettiva. Ombra: proteggersi troppo o leggere ogni sfumatura come prova. Dono: autenticita, resistenza emotiva e capacita di trasformare i rapporti.',
        },
        {
          titolo: 'Cluster Capricorno in casa 3',
          punti: ['Luna', 'Chirone', 'Fortuna'],
          testo:
            'Le emozioni cercano parole precise e una struttura affidabile. Ombra: trattenere finche tutto sembra sotto controllo. Dono: dare forma a vissuti complessi e renderli comprensibili.',
        },
        {
          titolo: 'Nucleo Acquario-Pesci in casa 4',
          punti: ['Urano', 'Marte', 'IC'],
          testo:
            'La radice personale unisce indipendenza e sensibilita. Una relazione futura lo attiva quando offre casa senza chiudere, vicinanza senza cancellare il bisogno di spazio.',
        },
      ],
      stelleFisse: [],
      geometrieIds: ['geo_nic_tsquare_angles_neptune', 'geo_nic_wedge_saturn_chiron_jupiter'],
    },
    {
      key: 'elena',
      nome: 'Elena',
      ruolo: 'Tema natale B',
      ascendente: 'Sagittario',
      profilo:
        'Elena ha un Sole Leone in casa 8 e Ascendente Sagittario: calore, franchezza e bisogno di significato convivono con una vita emotiva molto piu profonda di quanto appaia. Luna e Venere congiunte in Cancro rendono il cuore protettivo e ricettivo. Plutone quasi esatto sull Ascendente aggiunge intensita, presenza e una forte capacita di rigenerarsi.',
      dominante:
        'Fuoco e acqua sono entrambi forti. Il fuoco porta slancio, creativita e desiderio di esprimersi; l acqua porta memoria, cura e profondita. La casa 8 concentra Sole, Luna, Mercurio, Venere e Giove: Elena vive i legami come luoghi di verita, fiducia e trasformazione, non come semplici cornici sociali.',
      gradiCritici: [
        'Luna 27deg25 Cancro e Venere 29deg20 Cancro: la congiunzione affettiva arriva alla fine del segno e amplifica memoria e sensibilita.',
        'Mercurio 27deg01 Leone e Nodo Nord 25deg58 Toro: quadrato fisso stretto tra parola personale e direzione evolutiva.',
        'Plutone 17deg29 Sagittario e Ascendente 16deg59 Sagittario: congiunzione di soli 0deg30.',
      ],
      relazioniInterne: [
        {
          titolo: 'Luna congiunta Venere in Cancro',
          punti: ['Luna 27deg25', 'Venere 29deg20', 'Casa 8', 'Orb 1.92deg'],
          testo:
            'Sentire e amare sono molto vicini. Elena percepisce il legame attraverso cura, memoria e protezione, ma in casa 8 desidera anche verita emotiva. Il dono e una grande capacita di accoglienza; l attenzione e non farsi carico di tutto.',
        },
        {
          titolo: 'Sole, Mercurio e Giove in Leone',
          punti: ['Sole 5deg09', 'Mercurio 27deg01', 'Giove 23deg33', 'Casa 8'],
          testo:
            'Il Leone vuole espressione e dignita, la casa 8 vuole profondita e fiducia. Mercurio vicino a Giove amplia il pensiero e la voce: Elena puo nominare con calore temi che altri evitano, pur avendo bisogno di sentirsi rispettata.',
        },
        {
          titolo: 'Plutone congiunto Ascendente',
          punti: ['Plutone Sagittario', 'AC Sagittario', 'Orb 0.50deg'],
          testo:
            'La presenza e intensa e trasformativa. Elena puo cambiare pelle piu volte e lasciare un impronta forte negli incontri. La maturazione consiste nell usare questo magnetismo per essere vera, non per dover controllare come viene percepita.',
        },
        {
          titolo: 'Mercurio opposto Urano con Nodo al quadrato',
          punti: ['Mercurio Leone', 'Urano Pesci', 'Nodo Toro'],
          testo:
            'La figura e larga sul lato Mercurio-Urano ma molto chiara sul quadrato Mercurio-Nodo. Mente creativa, intuizioni improvvise e bisogno di dire la propria possono entrare in tensione con la ricerca di stabilita. La soluzione non e tacere: e trovare un ritmo che renda la verita ricevibile.',
        },
        {
          titolo: 'Nettuno armonico all asse IC/MC',
          punti: ['Nettuno Acquario', 'IC Ariete', 'MC Bilancia'],
          testo:
            'Nettuno forma sestile all IC e trigono al MC. Immaginazione, sensibilita collettiva e intuizione possono sostenere sia la vita privata sia la direzione pubblica, soprattutto quando Elena da una forma concreta alla propria ispirazione.',
        },
        {
          titolo: 'Marte in Pesci quinconce MC',
          punti: ['Marte 10deg07 Pesci', 'MC 10deg29 Bilancia', 'Orb 0.37deg'],
          testo:
            'Azione intuitiva e direzione sociale richiedono continui aggiustamenti. Elena puo sentire prima di sapere come agire; il potenziale e imparare a tradurre sensibilita in una decisione chiara, senza perdere delicatezza.',
        },
      ],
      caseAssi: [
        {
          titolo: 'Casa 8 dominante',
          punti: ['Sole', 'Luna', 'Mercurio', 'Venere', 'Giove'],
          testo:
            'La casa della fiducia, dell intimita e della trasformazione e il centro del tema. Elena cresce attraverso legami profondi, condivisione e capacita di attraversare cambiamenti emotivi senza perdere dignita.',
        },
        {
          titolo: 'Asse 1-7 Sagittario-Gemelli',
          punti: ['Plutone su AC', 'Saturno casa 7'],
          testo:
            'Elena appare franca e intensa, mentre il campo di relazione chiede dialogo, tempo e responsabilita. Saturno in casa 7 non chiude l amore: rende importante scegliere rapporti che possano sostenere verita e continuita.',
        },
        {
          titolo: 'Asse 2-8 Capricorno-Cancro',
          punti: ['Urano/Nettuno casa 2', 'Cluster casa 8'],
          testo:
            'Sicurezza personale e fusione emotiva devono restare in equilibrio. Elena ha bisogno di profondita, ma anche di valori propri e autonomia. Quando entrambe le cose sono presenti, la relazione diventa nutriente invece che assorbente.',
        },
        {
          titolo: 'Asse 4-10 Ariete-Bilancia',
          punti: ['IC Ariete', 'MC Bilancia', 'Nettuno armonico'],
          testo:
            'La radice privata desidera iniziativa; la vocazione cerca armonia e cooperazione. Elena rende meglio quando puo iniziare qualcosa di suo e poi portarlo in uno spazio condiviso, estetico o relazionale.',
        },
      ],
      nodiFerite: [
        {
          titolo: 'Nodo Nord in Toro casa 5',
          testo:
            'La direzione evolutiva invita a creare con semplicita, piacere e continuita. Il Nodo Sud dedotto in Scorpione casa 11 conosce intensita collettive e legami totalizzanti; ora il centro e coltivare una gioia personale che non dipenda dalla crisi.',
        },
        {
          titolo: 'Chirone in Capricorno casa 1',
          testo:
            'La ferita tocca immagine, competenza e diritto di occupare spazio. Con il tempo puo diventare autorevolezza gentile: Elena non deve apparire perfetta per essere affidabile.',
        },
        {
          titolo: 'Saturno in Cancro casa 7',
          testo:
            'Le relazioni sono un campo serio di maturazione emotiva. Saturno chiede confini, reciprocita e tempi realistici; vissuto bene, offre una grande capacita di restare e prendersi cura senza annullarsi.',
        },
      ],
      stellium: [
        {
          titolo: 'Stellium di casa 8',
          punti: ['Sole', 'Luna', 'Mercurio', 'Venere', 'Giove'],
          testo:
            'Concentrazione eccezionale su intimita, fiducia, trasformazione e risorse condivise. Ombra: leggere ogni legame come tutto o niente. Dono: profondita affettiva, coraggio emotivo e capacita di accompagnare i passaggi difficili.',
        },
        {
          titolo: 'Cluster Leone in casa 8',
          punti: ['Sole', 'Mercurio', 'Giove'],
          testo:
            'Il cuore leonino vuole esprimersi anche nelle zone piu private. Elena porta luce dove c e paura o silenzio; una relazione futura lo attiva quando riconosce la sua voce senza teatralizzare il dolore.',
        },
        {
          titolo: 'Cluster Cancro tra casa 7 e 8',
          punti: ['Saturno', 'Luna', 'Venere'],
          testo:
            'Protezione, impegno e fusione emotiva sono collegati. Il dono e costruire casa nel rapporto; il confine sano e ricordare che cura e reciprocita devono procedere insieme.',
        },
      ],
      stelleFisse: [],
      geometrieIds: ['geo_ele_pluto_axis', 'geo_ele_fixed_tsquare_loose'],
    },
  ],
  sinastria: {
    titolo: 'Sinastria completa Niccolò-Elena',
    introduzione:
      'La relazione combina una forte tensione fissa con un circuito d acqua sorprendentemente protettivo. La Grande Croce inter-tema mette in movimento desiderio, parola, liberta e direzione evolutiva; il Grande Trigono d acqua offre invece una base di sostegno, sensibilita e capacita di maturare insieme. Il punto centrale non e scegliere tra intensita e serenita, ma imparare a farle collaborare.',
    matriceRelazionale: [
      {
        titolo: 'Sole quadrato Sole',
        punti: ['Sole Niccolò Scorpione', 'Sole Elena Leone', 'Orb 2.25deg'],
        testo:
          'Due identita fisse, entrambe orgogliose della propria verita. Niccolò cerca profondita e coerenza; Elena cerca espressione e dignita. Il quadrato crea attrito, ma anche una forte capacita di motivarsi a vicenda quando il confronto resta rispettoso.',
      },
      {
        titolo: 'Luna opposta Luna',
        punti: ['Luna Niccolò Capricorno', 'Luna Elena Cancro', 'Orb 1.77deg'],
        testo:
          'I bisogni emotivi sono complementari: Niccolò contiene e struttura, Elena sente e protegge. L opposizione puo farli percepire lontani proprio quando cercano sicurezza, ma offre un asse completo se imparano a tradurre i rispettivi linguaggi.',
      },
      {
        titolo: 'Venere di Niccolò trigona Luna e Venere di Elena',
        punti: ['Venere Niccolò Scorpione', 'Luna/Venere Elena Cancro', 'Orb 0.72deg / 2.63deg'],
        testo:
          'Qui il legame si addolcisce. L affettivita profonda di Niccolò incontra la sensibilita cancerina di Elena con naturalezza. E una firma di cura, attrazione emotiva e capacita di sentirsi accolti senza dover spiegare tutto.',
      },
      {
        titolo: 'Marte congiunto Marte',
        punti: ['Marte Niccolò Pesci', 'Marte Elena Pesci', 'Orb 3.10deg'],
        testo:
          'Il ritmo d azione e simile: intuitivo, sensibile, spesso mosso dall atmosfera. Possono collaborare molto bene quando condividono un intento; nei momenti confusi devono evitare di aspettare che sia l altro a dare una direzione.',
      },
      {
        titolo: 'Mercurio quadrato Nettuno e trigono Marte',
        punti: ['Mercurio Niccolò', 'Nettuno Elena', 'Marte Elena'],
        testo:
          'La parola di Niccolò puo ispirare Elena ma anche essere interpretata oltre il significato reale. Il trigono a Marte aiuta: parlare in modo diretto e concreto trasforma la nebbia in movimento condiviso.',
      },
      {
        titolo: 'Chirone congiunto Chirone',
        punti: ['Chirone Niccolò 13deg34 Capricorno', 'Chirone Elena 13deg58 Capricorno', 'Orb 0.40deg'],
        testo:
          'Condividono una ferita generazionale molto precisa su competenza, controllo e diritto di sentirsi abbastanza. Questo puo creare riconoscimento profondo; la via positiva e non diventare giudici reciproci proprio nel punto in cui entrambi hanno bisogno di incoraggiamento.',
      },
    ],
    pianetiAssiNodi: [
      {
        titolo: 'Plutone di Niccolò sull Ascendente di Elena',
        punti: ['Plutone Niccolò 18deg16 Sagittario', 'AC Elena 16deg59 Sagittario', 'Orb 1.28deg'],
        testo:
          'Niccolò attiva direttamente il modo in cui Elena entra nel mondo. La presenza puo essere magnetica e trasformativa; vissuta con consapevolezza, questa energia aiuta Elena a riconoscere forza e verita senza sentirsi invasa.',
      },
      {
        titolo: 'Venere di Niccolò opposta al Nodo Nord di Elena',
        punti: ['Venere Niccolò 26deg42 Scorpione', 'Nodo Elena 25deg58 Toro', 'Orb 0.73deg'],
        testo:
          'Il modo di amare di Niccolò incontra l asse evolutivo di Elena. La relazione mette a confronto intensita e semplicita, fusione e stabilita. Non e un verdetto karmico: e un invito molto chiaro a scegliere forme affettive che siano profonde e sostenibili.',
      },
      {
        titolo: 'Nodo Nord di Niccolò in casa 5 di Elena',
        punti: ['Nodo Niccolò Toro', 'Casa 5 Elena'],
        testo:
          'Niccolò stimola creativita, piacere, espressione affettiva e desiderio di Elena. La relazione puo ricordarle che l amore non deve essere soltanto prova o responsabilita: puo anche essere costruzione gioiosa.',
      },
      {
        titolo: 'Nodo Nord di Elena in casa 7 di Niccolò',
        punti: ['Nodo Elena Toro', 'Casa 7 Niccolò'],
        testo:
          'Elena entra direttamente nel campo evolutivo relazionale di Niccolò. Il suo modo di cercare stabilita e piacere tocca la lezione di coppia di lui: scegliere, restare presenti e dare valore alla continuita.',
      },
      {
        titolo: 'Nettuno di Elena quadrato asse AC/DC di Niccolò',
        punti: ['Nettuno Elena 11deg58 Acquario', 'AC/DC Niccolò 9deg53 Scorpione/Toro', 'Orb 2.08deg'],
        testo:
          'Elena puo amplificare immaginazione, idealizzazione e sensibilita nel modo in cui Niccolò percepisce se stesso e il rapporto. La trasparenza e essenziale: quando le aspettative vengono nominate, questo contatto diventa creativo invece che confusivo.',
      },
    ],
    caseRelazionali: [
      {
        titolo: 'Niccolò nella casa 11 di Elena',
        punti: ['Sole', 'Mercurio', 'Venere'],
        testo:
          'Niccolò entra nei progetti, nelle amicizie e nella visione futura di Elena. Il legame ha bisogno di una direzione condivisa e puo funzionare meglio quando la coppia conserva anche una base di amicizia e alleanza.',
      },
      {
        titolo: 'Niccolò nella casa 1 di Elena',
        punti: ['Plutone', 'Chirone'],
        testo:
          'Plutone e Chirone di Niccolò toccano identita e presenza di Elena. Lui puo aiutarla a vedere forza e vulnerabilita con maggiore onesta; serve delicatezza, perche l impatto non e neutro.',
      },
      {
        titolo: 'Elena nelle case 9 e 10 di Niccolò',
        punti: ['Sole/Luna/Venere casa 9', 'Mercurio/Giove casa 10'],
        testo:
          'Elena amplia visione, studio, viaggio e significato, ma entra anche nella vocazione e nell immagine pubblica di Niccolò. Puo incoraggiarlo a portare nel mondo idee che altrimenti resterebbero private.',
      },
      {
        titolo: 'Marte reciproco in casa 4',
        punti: ['Marte Elena in H4 Niccolò', 'Marte Niccolò in H3 Elena'],
        testo:
          'Elena muove direttamente le radici e lo spazio domestico di Niccolò; lui attiva invece la sua comunicazione quotidiana. Il rapporto ha energia per costruire, spostarsi e cambiare abitudini, pur dovendo gestire reazioni rapide in casa.',
      },
      {
        titolo: 'Saturno di Elena in casa 8 di Niccolò',
        punti: ['Saturno Elena Cancro', 'Casa 8 Niccolò'],
        testo:
          'Fiducia, intimita e condivisione richiedono tempo. Elena puo portare serieta e contenimento nelle zone piu vulnerabili di Niccolò. Se il limite viene spiegato e non imposto, diventa sicurezza.',
      },
      {
        titolo: 'Pianeti di entrambi nelle case 2 e 7',
        punti: ['Urano/Nettuno di Niccolò in H2 Elena', 'Nodo/Lilith Elena in H7 Niccolò'],
        testo:
          'Valori personali e scelta di coppia si toccano continuamente. La relazione chiede di chiarire denaro, sicurezza, desideri, confini e aspettative, trasformandoli in accordi reali.',
      },
    ],
    geometrieIncrociate: [
      {
        titolo: 'Grande Croce fissa esatta',
        punti: ['Urano Niccolò', 'Mercurio Elena', 'Venere Niccolò', 'Nodo Elena'],
        testo:
          'Quattro punti chiudono i segni fissi con orbi molto stretti. La figura rende il rapporto dinamico e persistente: parola, desiderio, liberta e direzione evolutiva non possono essere trattati separatamente.',
      },
      {
        titolo: 'Grande Trigono d acqua',
        punti: ['Sole Niccolò', 'Marte Niccolò', 'Saturno Elena'],
        testo:
          'Elena completa con Saturno il trigono natale Sole-Marte di Niccolò. La relazione offre contenimento e capacita di costruire: l intensita trova una forma quando responsabilita e sensibilita collaborano.',
      },
      {
        titolo: 'Yod con Nettuno di Elena all apice',
        punti: ['Giove Niccolò', 'Saturno Niccolò', 'Nettuno Elena'],
        testo:
          'Il sestile quasi esatto Giove-Saturno di Niccolò viene puntato da Nettuno di Elena. Il rapporto chiede di ricalibrare metodo e protezione attraverso immaginazione, empatia e fiducia, evitando promesse vaghe.',
      },
      {
        titolo: 'T-Square asse di Niccolò con Nettuno di Elena',
        punti: ['AC Niccolò', 'DC Niccolò', 'Nettuno Elena'],
        testo:
          'Nettuno diventa apice sull asse identita-relazione di Niccolò. Elena attiva un punto gia sensibile del suo tema, perche anche Mercurio e Nettuno natali sono in quadrato. La coppia rende visibile il bisogno di distinguere intuizione e supposizione.',
      },
      {
        titolo: 'Yod relazionale con MC di Elena all apice',
        punti: ['DC Niccolò', 'Marte Elena', 'MC Elena'],
        testo:
          'Discendente di Niccolò e Marte di Elena formano una base in sestile quasi perfetta e convergono sul MC di Elena. La relazione puo chiedere aggiustamenti concreti tra coppia, azione e direzione pubblica.',
      },
    ],
    stelleFisseIncrociate: [
      {
        titolo: 'Calcolo stelle fisse sospeso',
        punti: ['Stato: not_calculable'],
        testo:
          'Non e stato fornito un catalogo stellare con longitudini ed epoca. Hermes deve lasciare questo blocco esplicito invece di associare nomi di stelle sulla sola vicinanza di segno.',
      },
    ],
    stelliumIncrociati: [
      {
        titolo: 'Scorpione di Niccolò contro Leone di Elena',
        punti: ['Sole/Mercurio/Venere Niccolò', 'Sole/Mercurio/Giove Elena'],
        testo:
          'I due cluster fissi si sfidano e si attraggono. Niccolò porta profondita e selezione; Elena porta calore e visibilita. La relazione cresce quando nessuno dei due usa il proprio linguaggio per invalidare quello dell altro.',
      },
      {
        titolo: 'Casa 8 di Elena incontra il Sole in casa 12 di Niccolò',
        punti: ['Stellium H8 Elena', 'Sole H12 Niccolò'],
        testo:
          'Entrambi conoscono zone profonde e non immediatamente visibili. Elena tende a viverle nel legame; Niccolò prima nel proprio spazio interno. Il rapporto puo creare una confidenza rara, rispettando tempi diversi di apertura.',
      },
      {
        titolo: 'Cluster Cancro Elena e asse Saturno-Chirone Niccolò',
        punti: ['Luna/Venere/Saturno Elena', 'Saturno/Chirone Niccolò'],
        testo:
          'La cura di Elena tocca il tema di responsabilita e vulnerabilita di Niccolò. Puo essere un grande sostegno, a patto che l accudimento non diventi controllo o obbligo.',
      },
      {
        titolo: 'Pesci condiviso come modo di agire',
        punti: ['Marte Niccolò', 'Marte Elena', 'Urano Elena'],
        testo:
          'Entrambi agiscono per percezione e atmosfera. C e sintonia intuitiva e creativa; per realizzare progetti comuni serve aggiungere scadenze, ruoli e parole chiare.',
      },
    ],
    geometrieCondiviseIds: [
      'geo_inter_fixed_grand_cross_ne',
      'geo_inter_water_grand_trine_ne',
      'geo_inter_yod_neptune_ne',
      'geo_inter_tsquare_venus_node_mercury_ne',
      'geo_inter_tsquare_nic_angles_neptune',
      'geo_inter_yod_elena_mc',
    ],
    attivazioniGeometrieNatali: [
      {
        titolo: 'Elena completa il circuito d acqua di Niccolò',
        testo:
          'Saturno di Elena si collega con precisione al trigono Sole-Marte di Niccolò. Una risorsa personale diventa una struttura condivisa capace di contenere emozione e azione.',
      },
      {
        titolo: 'Nettuno di Elena entra nel T-Square di Niccolò',
        testo:
          'Nettuno di Elena cade quasi sul Nettuno natale di Niccolò e quadra il suo asse AC/DC. La relazione amplifica intuizione e immaginazione, chiedendo anche verifiche e confini.',
      },
      {
        titolo: 'Niccolò chiude il T-Square fisso di Elena',
        testo:
          'Venere e Urano di Niccolò occupano i poli mancanti della tensione Mercurio-Nodo-Urano di Elena, trasformandola in una Grande Croce inter-tema molto piu precisa.',
      },
      {
        titolo: 'Plutone di Niccolò rinforza l asse plutonico di Elena',
        testo:
          'Elena ha Plutone sull Ascendente; anche Plutone di Niccolò cade sul suo Ascendente. Il tema della trasformazione personale diventa relazionale e va vissuto con rispetto dei confini.',
      },
    ],
    stelliumRelazionali: [
      {
        titolo: 'Niccolò attiva la casa 11 di Elena',
        testo:
          'Il cluster Scorpione di Niccolò entra nei progetti e nella visione futura di Elena. La relazione ha bisogno di uno scopo condiviso oltre all attrazione.',
      },
      {
        titolo: 'Elena illumina case 9 e 10 di Niccolò',
        testo:
          'Il suo cluster di casa 8 cade tra visione e vocazione di lui. Elena puo aiutare Niccolò a rendere pubblica una parte profonda del proprio pensiero.',
      },
      {
        titolo: 'Acqua condivisa come contenitore affettivo',
        testo:
          'Scorpione, Cancro e Pesci sono collegati da Venere-Luna, Venere-Venere, Sole-Marte-Saturno e Marte reciproci. Questa rete offre tenerezza e possibilita concreta di riparazione.',
      },
    ],
    croceFissa: {
      titolo: 'La geometria inter-tema dominante',
      sottotitolo: 'Grande Croce sui segni fissi',
      testo:
        'A differenza di una semplice occupazione dei quattro segni, qui i lati sono realmente chiusi con orbi stretti. La figura unisce due punti di Niccolò e due di Elena: e una geometria condivisa nel senso piu tecnico.',
      quadranti: [
        {
          segno: 'Leone',
          tono: 'Fuoco fisso',
          punti: ['Mercurio Elena 27deg01', 'Giove Elena 23deg33'],
        },
        {
          segno: 'Scorpione',
          tono: 'Acqua fissa',
          punti: ['Venere Niccolò 26deg42'],
        },
        {
          segno: 'Toro',
          tono: 'Terra fissa',
          punti: ['Nodo Nord Elena 25deg58'],
        },
        {
          segno: 'Acquario',
          tono: 'Aria fissa',
          punti: ['Urano Niccolò 28deg55'],
        },
      ],
      interazioni: [
        {
          titolo: 'Asse parola-liberta',
          formula: 'Mercurio Elena OPP Urano Niccolò',
          orb: '1.90deg',
          testo:
            'Le parole accendono cambiamenti rapidi. Il dono e una conversazione brillante; l attenzione e non usare sorpresa o silenzio come difesa.',
        },
        {
          titolo: 'Asse amore-evoluzione',
          formula: 'Venere Niccolò OPP Nodo Nord Elena',
          orb: '0.73deg',
          testo:
            'L attrazione incontra una scelta di crescita. Il rapporto chiede di trasformare intensita in valore quotidiano.',
        },
        {
          titolo: 'Quadrati di chiusura',
          formula: 'Mercurio Elena QUAD Venere Niccolò / Nodo Elena',
          orb: '0.32deg / 1.05deg',
          testo:
            'La voce di Elena tocca direttamente desiderio e direzione. Parlare con calore e precisione e uno strumento centrale della coppia.',
        },
        {
          titolo: 'Polo uraniano',
          formula: 'Urano Niccolò QUAD Venere Niccolò / Nodo Elena',
          orb: '2.22deg / 2.95deg',
          testo:
            'Liberta e stabilita devono trovare un accordo reale. La figura non impone instabilita: rende indispensabile una forma di relazione autentica.',
        },
      ],
    },
    stelleFisseCondivise: [
      {
        titolo: 'Nessun risultato senza catalogo',
        testo:
          'Il campo e pronto per essere popolato da Hermes quando ricevera un catalogo esplicito con epoca, longitudine e orb. In questa analisi resta correttamente vuoto.',
      },
    ],
  },
  aspettiChiave: [
    {
      tipo: 'struttura',
      titolo: 'Marte Niccolò trigono Saturno Elena',
      formula: 'Marte Nic TRIG Saturno Ele',
      orb: '0.07deg',
      forza: 5,
      testo:
        'Azione e responsabilita collaborano con precisione. Elena puo dare forma all energia di Niccolò; lui puo rendere piu viva e praticabile la sua capacita di impegno.',
    },
    {
      tipo: 'attrazione',
      titolo: 'Venere Niccolò trigona Luna Elena',
      formula: 'Venere Nic TRIG Luna Ele',
      orb: '0.72deg',
      forza: 5,
      testo:
        'Contatto affettivo naturale e profondo. Il modo di amare di Niccolò raggiunge con delicatezza il bisogno emotivo di Elena.',
    },
    {
      tipo: 'karmico',
      titolo: 'Venere Niccolò opposta Nodo Elena',
      formula: 'Venere Nic OPP Nodo Ele',
      orb: '0.73deg',
      forza: 5,
      testo:
        'Il legame affettivo tocca direttamente la direzione evolutiva di Elena e chiede un equilibrio tra intensita e stabilita.',
    },
    {
      tipo: 'profondo',
      titolo: 'Plutone Niccolò congiunto AC Elena',
      formula: 'Plutone Nic CONG AC Ele',
      orb: '1.28deg',
      forza: 5,
      testo:
        'Niccolò attiva la presenza e il potere personale di Elena. Il contatto e magnetico e richiede rispetto, sincerita e confini chiari.',
    },
    {
      tipo: 'emotivo',
      titolo: 'Luna opposta Luna',
      formula: 'Luna Nic OPP Luna Ele',
      orb: '1.77deg',
      forza: 4,
      testo:
        'Bisogni emotivi complementari: contenimento e cura devono imparare a riconoscersi come due forme diverse di sicurezza.',
    },
    {
      tipo: 'elettrico',
      titolo: 'Urano Niccolò opposto Mercurio Elena',
      formula: 'Urano Nic OPP Mercurio Ele',
      orb: '1.90deg',
      forza: 4,
      testo:
        'Conversazione rapida, idee impreviste e forte stimolo mentale. La coppia beneficia di pause consapevoli quando il ritmo diventa troppo acceso.',
    },
    {
      tipo: 'identita',
      titolo: 'Sole quadrato Sole',
      formula: 'Sole Nic QUAD Sole Ele',
      orb: '2.25deg',
      forza: 4,
      testo:
        'Due identita forti si incontrano senza fondersi automaticamente. La relazione cresce attraverso riconoscimento reciproco, non attraverso vittoria.',
    },
    {
      tipo: 'guarigione',
      titolo: 'Chirone congiunto Chirone',
      formula: 'Chirone Nic CONG Chirone Ele',
      orb: '0.40deg',
      forza: 5,
      testo:
        'Una ferita condivisa puo diventare un linguaggio di comprensione. La cura passa dal non chiedere perfezione proprio nel punto piu sensibile.',
    },
  ],
  overlay: [
    {
      direzione: 'Niccolò nei campi di Elena',
      punti: [
        'Sole, Mercurio e Venere in casa 11: amicizia, progetti e futuro condiviso diventano centrali.',
        'Plutone e Chirone in casa 1: impatto diretto sull identita, sul corpo e sulla capacita di Elena di mostrarsi.',
        'Giove in casa 9: Niccolò amplia studio, visione e ricerca di senso di Elena.',
        'Nodo Nord in casa 5: creativita, piacere e affettivita vengono stimolati in chiave evolutiva.',
        'Saturno in casa 7: serieta e responsabilita entrano direttamente nel campo di coppia di Elena.',
      ],
    },
    {
      direzione: 'Elena nei campi di Niccolò',
      punti: [
        'Sole, Luna e Venere in casa 9: Elena amplia visione, viaggio, fede e significato personale.',
        'Mercurio e Giove in casa 10: voce, incoraggiamento e idee di Elena toccano vocazione e visibilita di Niccolò.',
        'Marte in casa 4: Elena muove casa, radici, memoria e bisogno di protezione.',
        'Saturno in casa 8: fiducia, intimita e condivisione chiedono tempo e accordi chiari.',
        'Nodo Nord e Lilith in casa 7: Elena attiva scelta relazionale, desiderio e confini di Niccolò.',
      ],
    },
  ],
  geometrie: [
    {
      id: 'geo_nic_tsquare_angles_neptune',
      ambito: 'Tema Niccolò',
      tipo: 'T-Square natale',
      titolo: 'T-Square Nettuno sull asse identita-relazione',
      apexId: 'nic_neptune',
      color: '#38bdf8',
      punti: points('nic_ac', 'nic_dc', 'nic_neptune', 'nic_mercury'),
      aspetti: [
        { from: 'nic_ac', to: 'nic_dc', tipo: 'OPP', orb: '0.00deg' },
        { from: 'nic_neptune', to: 'nic_ac', tipo: 'QUAD', orb: '0.53deg' },
        { from: 'nic_neptune', to: 'nic_dc', tipo: 'QUAD', orb: '0.53deg' },
        { from: 'nic_mercury', to: 'nic_ac', tipo: 'CONG', orb: '1.23deg' },
        { from: 'nic_mercury', to: 'nic_neptune', tipo: 'QUAD', orb: '0.70deg' },
      ],
      descrizione:
        'Nettuno e apice sull asse AC/DC; Mercurio, quasi congiunto all Ascendente, rinforza il lato identitario della figura.',
      interpretazione:
        'Il tema chiede di distinguere intuizione, immaginazione e dati reali soprattutto nei rapporti. La sensibilita e un talento quando viene accompagnata da domande chiare e confini leggibili.',
    },
    {
      id: 'geo_nic_wedge_saturn_chiron_jupiter',
      ambito: 'Tema Niccolò',
      tipo: 'Wedge natale',
      titolo: 'Triangolo di integrazione Saturno-Chirone-Giove',
      apexId: 'nic_jupiter',
      color: '#74b36b',
      punti: points('nic_saturn', 'nic_chiron', 'nic_jupiter'),
      aspetti: [
        { from: 'nic_saturn', to: 'nic_chiron', tipo: 'OPP', orb: '0.37deg' },
        { from: 'nic_jupiter', to: 'nic_saturn', tipo: 'SEST', orb: '0.25deg' },
        { from: 'nic_jupiter', to: 'nic_chiron', tipo: 'TRIG', orb: '0.62deg' },
      ],
      descrizione:
        'Giove media un opposizione molto stretta tra Saturno e Chirone attraverso un sestile e un trigono.',
      interpretazione:
        'Metodo, apprendimento e utilita concreta sono la via con cui Niccolò integra vulnerabilita e responsabilita. E una figura di riparazione piu che di blocco.',
    },
    {
      id: 'geo_ele_pluto_axis',
      ambito: 'Tema Elena',
      tipo: 'Asse plutonico',
      titolo: 'Plutone sull asse Ascendente-Discendente',
      apexId: 'ele_pluto',
      color: '#ff9f43',
      punti: points('ele_ac', 'ele_dc', 'ele_pluto'),
      aspetti: [
        { from: 'ele_ac', to: 'ele_dc', tipo: 'OPP', orb: '0.00deg' },
        { from: 'ele_pluto', to: 'ele_ac', tipo: 'CONG', orb: '0.50deg' },
        { from: 'ele_pluto', to: 'ele_dc', tipo: 'OPP', orb: '0.50deg' },
      ],
      descrizione:
        'Plutone aderisce quasi esattamente all Ascendente e si oppone al Discendente.',
      interpretazione:
        'Elena porta trasformazione e intensita nella propria presenza e nei rapporti. Il dono e una grande forza rigenerativa; l integrazione consiste nel lasciare che il legame trasformi senza diventare una lotta di potere.',
    },
    {
      id: 'geo_ele_fixed_tsquare_loose',
      ambito: 'Tema Elena',
      tipo: 'T-Square natale largo',
      titolo: 'T-Square fisso Mercurio-Urano-Nodo',
      apexId: 'ele_node',
      color: '#f0c981',
      punti: points('ele_mercury', 'ele_uranus', 'ele_node'),
      aspetti: [
        { from: 'ele_mercury', to: 'ele_uranus', tipo: 'OPP', orb: '4.83deg largo' },
        { from: 'ele_mercury', to: 'ele_node', tipo: 'QUAD', orb: '1.05deg' },
        { from: 'ele_uranus', to: 'ele_node', tipo: 'QUAD', orb: '5.88deg largo' },
      ],
      descrizione:
        'Figura larga ma coerente sui segni fissi: Mercurio e Urano polarizzano pensiero e intuizione, mentre il Nodo in Toro funge da apice.',
      interpretazione:
        'Elena e invitata a trasformare idee brillanti e reazioni improvvise in qualcosa di stabile e creativo. La sinastria con Niccolò rendera questa figura molto piu precisa.',
    },
    {
      id: 'geo_inter_fixed_grand_cross_ne',
      ambito: 'Inter-tema',
      tipo: 'Grande Croce',
      titolo: 'Grande Croce Fissa condivisa',
      color: '#e8472a',
      punti: points('nic_uranus', 'ele_mercury', 'nic_venus', 'ele_node'),
      aspetti: [
        { from: 'nic_uranus', to: 'ele_mercury', tipo: 'OPP', orb: '1.90deg' },
        { from: 'nic_venus', to: 'ele_node', tipo: 'OPP', orb: '0.73deg' },
        { from: 'nic_uranus', to: 'nic_venus', tipo: 'QUAD', orb: '2.22deg' },
        { from: 'nic_uranus', to: 'ele_node', tipo: 'QUAD', orb: '2.95deg' },
        { from: 'ele_mercury', to: 'nic_venus', tipo: 'QUAD', orb: '0.32deg' },
        { from: 'ele_mercury', to: 'ele_node', tipo: 'QUAD', orb: '1.05deg' },
      ],
      descrizione:
        'Urano di Niccolò, Mercurio di Elena, Venere di Niccolò e Nodo di Elena chiudono tutti i lati di una Grande Croce sui segni fissi.',
      interpretazione:
        'E il motore principale: la relazione non resta ferma, anche quando entrambi cercano stabilita. Il compito e creare accordi che tengano insieme parola, desiderio, liberta e continuita.',
    },
    {
      id: 'geo_inter_water_grand_trine_ne',
      ambito: 'Inter-tema',
      tipo: 'Grande Trigono',
      titolo: 'Grande Trigono d acqua di sostegno',
      color: '#22d3ee',
      punti: points('nic_sun', 'nic_mars', 'ele_saturn'),
      aspetti: [
        { from: 'nic_sun', to: 'nic_mars', tipo: 'TRIG', orb: '0.38deg' },
        { from: 'nic_sun', to: 'ele_saturn', tipo: 'TRIG', orb: '0.45deg' },
        { from: 'nic_mars', to: 'ele_saturn', tipo: 'TRIG', orb: '0.07deg' },
      ],
      descrizione:
        'Saturno di Elena completa con precisione il trigono natale tra Sole e Marte di Niccolò.',
      interpretazione:
        'Questa figura e il contenitore buono della relazione: sensibilita, identita, azione e responsabilita possono sostenersi. La coppia possiede una reale capacita di costruire dopo il confronto.',
    },
    {
      id: 'geo_inter_yod_neptune_ne',
      ambito: 'Inter-tema',
      tipo: 'Yod',
      titolo: 'Yod con Nettuno di Elena all apice',
      apexId: 'ele_neptune',
      color: '#a855f7',
      punti: points('nic_jupiter', 'nic_saturn', 'ele_neptune'),
      aspetti: [
        { from: 'nic_jupiter', to: 'nic_saturn', tipo: 'SEST', orb: '0.25deg' },
        { from: 'nic_jupiter', to: 'ele_neptune', tipo: 'QUINC', orb: '0.98deg' },
        { from: 'nic_saturn', to: 'ele_neptune', tipo: 'QUINC', orb: '1.23deg' },
      ],
      descrizione:
        'La base Giove-Saturno di Niccolò converge su Nettuno di Elena con due quinconce stretti.',
      interpretazione:
        'Elena porta immaginazione e sensibilita dentro il sistema di crescita e responsabilita di Niccolò. Il dono e dare anima alla struttura; la cura e trasformare intuizioni e sogni in parole e passi verificabili.',
    },
    {
      id: 'geo_inter_tsquare_venus_node_mercury_ne',
      ambito: 'Inter-tema',
      tipo: 'T-Square',
      titolo: 'T-Square Venere-Nodo con Mercurio apice',
      apexId: 'ele_mercury',
      color: '#f0c981',
      punti: points('nic_venus', 'ele_node', 'ele_mercury'),
      aspetti: [
        { from: 'nic_venus', to: 'ele_node', tipo: 'OPP', orb: '0.73deg' },
        { from: 'ele_mercury', to: 'nic_venus', tipo: 'QUAD', orb: '0.32deg' },
        { from: 'ele_mercury', to: 'ele_node', tipo: 'QUAD', orb: '1.05deg' },
      ],
      descrizione:
        'Il contatto Venere-Nodo scarica la propria tensione su Mercurio di Elena.',
      interpretazione:
        'La parola e il punto di trasformazione del legame. Elena ha il compito di nominare cio che cambia; Niccolò puo contribuire ascoltando il contenuto senza leggere ogni frase come giudizio sul sentimento.',
    },
    {
      id: 'geo_inter_tsquare_nic_angles_neptune',
      ambito: 'Inter-tema',
      tipo: 'T-Square',
      titolo: 'Nettuno di Elena sull asse AC/DC di Niccolò',
      apexId: 'ele_neptune',
      color: '#7dd3fc',
      punti: points('nic_ac', 'nic_dc', 'ele_neptune'),
      aspetti: [
        { from: 'nic_ac', to: 'nic_dc', tipo: 'OPP', orb: '0.00deg' },
        { from: 'ele_neptune', to: 'nic_ac', tipo: 'QUAD', orb: '2.08deg' },
        { from: 'ele_neptune', to: 'nic_dc', tipo: 'QUAD', orb: '2.08deg' },
      ],
      descrizione:
        'Il Nettuno di Elena entra esattamente nella stessa zona occupata dal Nettuno natale di Niccolò e riattiva il suo asse relazionale.',
      interpretazione:
        'La coppia puo vivere una grande sensibilita reciproca. Per proteggerla, occorre evitare letture mentali non verificate e rendere espliciti desideri, limiti e tempi.',
    },
    {
      id: 'geo_inter_yod_elena_mc',
      ambito: 'Inter-tema',
      tipo: 'Yod',
      titolo: 'Yod relazionale sul Medio Cielo di Elena',
      apexId: 'ele_mc',
      color: '#74b36b',
      punti: points('nic_dc', 'ele_mars', 'ele_mc'),
      aspetti: [
        { from: 'nic_dc', to: 'ele_mars', tipo: 'SEST', orb: '0.23deg' },
        { from: 'nic_dc', to: 'ele_mc', tipo: 'QUINC', orb: '0.60deg' },
        { from: 'ele_mars', to: 'ele_mc', tipo: 'QUINC', orb: '0.37deg' },
      ],
      descrizione:
        'Il Discendente di Niccolò e Marte di Elena formano la base; il Medio Cielo di Elena e il punto di convergenza.',
      interpretazione:
        'La relazione puo modificare la direzione pubblica o professionale di Elena. Il cambiamento funziona quando azione e scelta di coppia non vengono vissute come rivali.',
    },
  ],
  sezioni: [
    {
      tipo: 'relazioneKarmica',
      ordine: 1,
      titolo: 'Relazione Karmica',
      icona: 'scale',
      punti: 58,
      definizione:
        'La firma karmica nasce soprattutto dall asse nodale toccato da Venere, da Saturno in aspetti stretti, da Plutone sull asse relazionale di Elena e dalla congiunzione Chirone-Chirone.',
      livello: 'Legame karmico presente',
      ombra: [
        'Confondere intensita o responsabilita con obbligo a restare identici nel tempo.',
        'Toccare involontariamente la ferita condivisa su competenza, controllo e valore personale.',
        'Idealizzare cio che non viene ancora detto, soprattutto nei passaggi nettuniani.',
      ],
      dono: [
        'Imparare una forma di stabilita che non cancelli profondita e liberta.',
        'Trasformare vulnerabilita condivise in comprensione e sostegno concreto.',
        'Costruire fiducia attraverso parole, accordi e responsabilita scelte.',
      ],
      indicatori: [
        {
          titolo: 'Nodo coinvolto con pianeta personale',
          aspetto: 'Venere Nic OPP Nodo Nord Ele',
          orb: '0.73deg',
          peso: 10,
          forza: 5,
          testo:
            'L affettivita di Niccolò tocca in modo diretto la direzione evolutiva di Elena.',
        },
        {
          titolo: 'Saturno su pianeti personali',
          aspetto: 'Saturno Ele TRIG Marte/Sole Nic',
          orb: '0.07deg / 0.45deg',
          peso: 16,
          forza: 5,
          testo:
            'Saturno non blocca: struttura identita e azione con due trigoni molto precisi.',
        },
        {
          titolo: 'Plutone sull asse relazionale',
          aspetto: 'Plutone Nic CONG AC Ele / OPP DC Ele',
          orb: '1.28deg',
          peso: 12,
          forza: 5,
          testo:
            'La presenza di Niccolò entra nella geometria identita-relazione di Elena con forza trasformativa.',
        },
        {
          titolo: 'Chirone su Chirone',
          aspetto: 'Chirone Nic CONG Chirone Ele',
          orb: '0.40deg',
          peso: 8,
          forza: 5,
          testo:
            'La stessa area di vulnerabilita viene riconosciuta da entrambi e puo diventare spazio di guarigione.',
        },
        {
          titolo: 'Pianeti nelle case 4 e 8',
          aspetto: 'Marte Ele H4 Nic / Saturno Ele H8 Nic',
          orb: '-',
          peso: 6,
          forza: 4,
          testo:
            'Elena attiva radici, intimita, fiducia e condivisione profonda nel tema di Niccolò.',
        },
        {
          titolo: 'Bonus Yod inter-tema',
          aspetto: 'Giove-Saturno Nic -> Nettuno Ele',
          orb: '0.25-1.23deg',
          peso: 6,
          forza: 4,
          testo:
            'Il rapporto obbliga a integrare struttura e sensibilita senza ricorrere a promesse vaghe.',
        },
      ],
    },
    {
      tipo: 'fiammaGemella',
      ordine: 2,
      titolo: 'Fiamma Gemella',
      icona: 'flame',
      punti: 44,
      definizione:
        'La componente a specchio e intensa ma non domina tutto il rapporto. Grande Croce fissa, Luna opposta Luna e Plutone sull asse di Elena producono riconoscimento e forte attivazione.',
      livello: 'Connessione intensa con elementi FG',
      ombra: [
        'Entrare in una logica di resistenza quando parola, desiderio e liberta sembrano incompatibili.',
        'Usare distanza o controllo per proteggersi dalla vulnerabilita.',
        'Scambiare l attivazione emotiva per una prova assoluta sul destino del rapporto.',
      ],
      dono: [
        'Specchio molto chiaro sui bisogni di stabilita, autonomia e autenticita.',
        'Grande energia trasformativa se il confronto resta rispettoso.',
        'Capacita di cambiare schemi affettivi rigidi senza perdere il legame.',
      ],
      indicatori: [
        {
          titolo: 'Plutone sull asse dell altro',
          aspetto: 'Plutone Nic CONG AC Ele',
          orb: '1.28deg',
          peso: 12,
          forza: 5,
          testo:
            'Niccolò attiva identita e potere personale di Elena in modo immediato e non neutro.',
        },
        {
          titolo: 'Luna opposta Luna',
          aspetto: 'Luna Nic OPP Luna Ele',
          orb: '1.77deg',
          peso: 10,
          forza: 4,
          testo:
            'La polarita emotiva crea riconoscimento e differenza: contenimento e cura si guardano faccia a faccia.',
        },
        {
          titolo: 'Grande Croce inter-tema',
          aspetto: 'Urano/Mercurio/Venere/Nodo sui segni fissi',
          orb: '0.32-2.95deg',
          peso: 12,
          forza: 5,
          testo:
            'Bonus geometrico: una struttura condivisa precisa sostiene attrazione, attrito e trasformazione.',
        },
        {
          titolo: 'Marte congiunto Marte',
          aspetto: 'Marte Nic CONG Marte Ele',
          orb: '3.10deg',
          peso: 5,
          forza: 3,
          testo:
            'I due sistemi d azione si accendono insieme e condividono un ritmo intuitivo.',
        },
        {
          titolo: 'Gradi speculari e risonanti',
          aspetto: 'Chirone 13deg / Marte 7-10deg / Plutone 17-18deg',
          orb: '0.40-3.10deg',
          peso: 5,
          forza: 3,
          testo:
            'La ripetizione di gradi crea eco tecnica, soprattutto su Chirone e Plutone.',
        },
      ],
    },
    {
      tipo: 'animaGemella',
      ordine: 3,
      titolo: 'Anima Gemella',
      icona: 'heart',
      punti: 74,
      definizione:
        'La componente armonica e la piu forte: Venere-Luna, Venere-Venere, Marte-Ascendente, case 9-11 e il Grande Trigono d acqua offrono nutrimento e possibilita di costruzione.',
      livello: 'Forte connessione da anima gemella',
      ombra: [
        'Dare per scontata la sintonia emotiva senza chiarire le differenze tra le due Lune.',
        'Lasciare che la fluidita dei Pesci rimandi decisioni pratiche.',
        'Usare la cura per evitare un confronto necessario.',
      ],
      dono: [
        'Affettivita profonda e naturale tra Venere di Niccolò e Luna/Venere di Elena.',
        'Capacita di dare struttura all azione attraverso Saturno e il Grande Trigono.',
        'Crescita condivisa su visione, futuro, creativita e vocazione.',
      ],
      indicatori: [
        {
          titolo: 'Marte trigono Ascendente',
          aspetto: 'Marte Ele TRIG AC Nic',
          orb: '0.23deg',
          peso: 12,
          forza: 5,
          testo:
            'L energia di Elena attiva Niccolò in modo fluido, vitale e immediato.',
        },
        {
          titolo: 'Venere su Luna',
          aspetto: 'Venere Nic TRIG Luna Ele',
          orb: '0.72deg',
          peso: 10,
          forza: 5,
          testo:
            'Amore e bisogno emotivo comunicano con naturalezza e profondita.',
        },
        {
          titolo: 'Venere armonica a Venere',
          aspetto: 'Venere Nic TRIG Venere Ele',
          orb: '2.63deg',
          peso: 8,
          forza: 4,
          testo:
            'I linguaggi affettivi sono diversi ma compatibili: Scorpione e Cancro comprendono intensita e cura.',
        },
        {
          titolo: 'Sole in casa 11',
          aspetto: 'Sole Nic in H11 Ele',
          orb: '-',
          peso: 10,
          forza: 4,
          testo:
            'Niccolò sostiene progetti, amicizia e visione futura di Elena.',
        },
        {
          titolo: 'Pianeti in casa 9',
          aspetto: 'Sole/Luna/Venere Ele in H9 Nic; Giove Nic in H9 Ele',
          orb: '-',
          peso: 10,
          forza: 4,
          testo:
            'La relazione amplia orizzonti e invita entrambi a cercare un significato condiviso.',
        },
        {
          titolo: 'Grande Trigono d acqua',
          aspetto: 'Sole/Marte Nic + Saturno Ele',
          orb: '0.07-0.45deg',
          peso: 14,
          forza: 5,
          testo:
            'Bonus geometrico: una figura armonica quasi perfetta offre sostegno, maturita e capacita di riparare.',
        },
        {
          titolo: 'Marte congiunto Marte',
          aspetto: 'Marte Nic CONG Marte Ele',
          orb: '3.10deg',
          peso: 5,
          forza: 3,
          testo:
            'Ritmo, desiderio di agire e sensibilita corporea condividono la stessa qualita Pesci.',
        },
        {
          titolo: 'Sole sostenuto da Saturno',
          aspetto: 'Sole Nic TRIG Saturno Ele',
          orb: '0.45deg',
          peso: 5,
          forza: 5,
          testo:
            'Elena puo offrire continuita all identita di Niccolò senza soffocarla.',
        },
      ],
    },
  ],
  sintesi: {
    titolo: 'Una relazione intensa con un vero contenitore affettivo',
    testo:
      'Niccolò ed Elena non hanno una sinastria semplicemente facile, ma possiedono qualcosa di prezioso: le figure tese e quelle armoniche sono entrambe molto precise. La Grande Croce fissa rende indispensabile lavorare su parola, liberta, desiderio e stabilita; il Grande Trigono d acqua mostra che esiste anche una base concreta di cura, responsabilita e sostegno. Luna opposta Luna chiede traduzione emotiva, mentre Venere-Luna e Venere-Venere ricordano che il cuore sa gia riconoscere il linguaggio dell altro.',
    letturaCombinata:
      'Anima Gemella forte + componente karmica presente + elementi Fiamma Gemella: una relazione che puo nutrire e trasformare, soprattutto quando la chiarezza viene scelta prima della supposizione.',
    indiceEvoluzione: 81,
  },
};
