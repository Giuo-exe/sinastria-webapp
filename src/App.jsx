import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronDown,
  Compass,
  Copy,
  Database,
  Download,
  Eye,
  FileDown,
  Flame,
  HeartHandshake,
  MapPin,
  RotateCcw,
  Scale,
  Sparkles,
  Star,
} from 'lucide-react';
import { fixedStarCatalog, zodiacConstellations } from './data/skyCatalog';
import { reportCatalog } from './data/reportCatalog';
import { SCORE_MAX, connectionColors, zodiacSigns } from './data/synastryReport';

const iconMap = {
  fiammaGemella: Flame,
  relazioneKarmica: Scale,
  animaGemella: HeartHandshake,
};

const orderedTypes = ['relazioneKarmica', 'fiammaGemella', 'animaGemella'];

const zodiacMeta = {
  Ariete: { code: 'ARI', element: 'Fuoco', color: '#ff6b4a' },
  Leone: { code: 'LEO', element: 'Fuoco', color: '#f0c981' },
  Sagittario: { code: 'SAG', element: 'Fuoco', color: '#ff9f43' },
  Toro: { code: 'TOR', element: 'Terra', color: '#74b36b' },
  Vergine: { code: 'VER', element: 'Terra', color: '#a3c76d' },
  Capricorno: { code: 'CAP', element: 'Terra', color: '#5fa078' },
  Gemelli: { code: 'GEM', element: 'Aria', color: '#7dd3fc' },
  Bilancia: { code: 'BIL', element: 'Aria', color: '#a7f3d0' },
  Acquario: { code: 'ACQ', element: 'Aria', color: '#22d3ee' },
  Cancro: { code: 'CAN', element: 'Acqua', color: '#60a5fa' },
  Scorpione: { code: 'SCO', element: 'Acqua', color: '#38bdf8' },
  Pesci: { code: 'PES', element: 'Acqua', color: '#2dd4bf' },
};

const zodiacGlyphPaths = {
  Ariete: [
    'M12 21V10',
    'M12 10C12 5 9 2.5 6 3.2C2.8 4 2.5 8.1 5.4 10',
    'M12 10C12 5 15 2.5 18 3.2C21.2 4 21.5 8.1 18.6 10',
  ],
  Toro: ['M5 3C5.7 7 8.2 8.2 12 8.2C15.8 8.2 18.3 7 19 3', 'M18 14A6 6 0 1 1 6 14A6 6 0 1 1 18 14'],
  Gemelli: ['M6 4C9.5 5.8 14.5 5.8 18 4', 'M6 20C9.5 18.2 14.5 18.2 18 20', 'M8.2 5.3V18.7', 'M15.8 5.3V18.7'],
  Cancro: ['M4 9C7 4.5 14 4 19 7', 'M8 6.5A3 3 0 1 1 8 12.5A3 3 0 1 1 8 6.5', 'M20 15C17 19.5 10 20 5 17', 'M16 11.5A3 3 0 1 1 16 17.5A3 3 0 1 1 16 11.5'],
  Leone: ['M5 15A4 4 0 1 1 13 15A4 4 0 1 1 5 15', 'M12 13C12 7 14.5 3 18 4.5C21 5.8 19.6 10.5 17 13.5C15 15.8 15.4 19.2 18.5 20'],
  Vergine: ['M4 5V19', 'M4 7C6 3.8 9 4.2 9 8V19', 'M9 7C11 3.8 14 4.2 14 8V18', 'M14 7C16 3.8 19 4.4 19 8C19 12 17.4 15.3 14 18', 'M14 18C17 21 20 19.5 21 17'],
  Bilancia: ['M3 19H21', 'M4 15H20', 'M7 15C7 11 9 8.5 12 8.5C15 8.5 17 11 17 15'],
  Scorpione: ['M3 5V19', 'M3 7C5 3.8 8 4.2 8 8V19', 'M8 7C10 3.8 13 4.2 13 8V19', 'M13 7C15 3.8 18 4.2 18 8V17', 'M18 17L21 14', 'M18 17L21 18'],
  Sagittario: ['M5 19L19 5', 'M12 5H19V12', 'M8 11L13 16'],
  Capricorno: ['M3 6C5 3.5 8 4 8 8V17', 'M8 8C10 4 13 4 14 8L16 14', 'M16 14C18 10 22 11 21 15C20 20 13 21 10 17'],
  Acquario: ['M3 9L7 6L10 9L14 6L17 9L21 6', 'M3 16L7 13L10 16L14 13L17 16L21 13'],
  Pesci: ['M7 3C12 7 12 17 7 21', 'M17 3C12 7 12 17 17 21', 'M4 12H20'],
};

const DEFAULT_OBSERVER = {
  lat: 41.9028,
  lon: 12.4964,
  label: 'Roma fallback',
  source: 'fallback',
};

const HORIZONTAL_FOV = 92;
const VERTICAL_FOV = 68;
const REPORT_API_URL = import.meta.env.VITE_REPORT_API_URL?.replace(/\/$/, '');

function isCompactViewport() {
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches;
}

function createSectionOpenState(sections) {
  const shouldOpen = !isCompactViewport();
  return Object.fromEntries(sections.map((sezione) => [sezione.tipo, shouldOpen]));
}

const tonePalettes = {
  identity: { base: '#f0c981', light: '#ffe0a3', copy: '#f2dfc6', bg: '#17120c' },
  depth: { base: '#38bdf8', light: '#a5e8ff', copy: '#cceffc', bg: '#07141a' },
  heart: { base: '#ff9f43', light: '#ffd08a', copy: '#ffe2c5', bg: '#1a0f07' },
  mind: { base: '#7dd3fc', light: '#c2ecff', copy: '#d6f3ff', bg: '#07131a' },
  roots: { base: '#74b36b', light: '#bee7a9', copy: '#dcefd0', bg: '#0a160c' },
  karma: { base: '#d8a7ff', light: '#ead1ff', copy: '#eadcf7', bg: '#120d18' },
  star: { base: '#f7d87c', light: '#fff0b8', copy: '#f4e8c1', bg: '#161309' },
  fusion: { base: '#22d3ee', light: '#a5f3fc', copy: '#d5f7f7', bg: '#071517' },
};

function normalizeScore(points) {
  return Math.min(100, Math.round((points / SCORE_MAX) * 100));
}

function buildDatabasePayload(report) {
  return {
    id: report.id,
    schemaVersion: report.schemaVersion,
    reportType: report.reportType ?? 'synastry_full',
    stato: report.stato,
    metadata: report.metadata,
    inputQuality: report.inputQuality,
    scoringModelVersion: report.scoringModelVersion,
    sourceInput: report.sourceInput,
    calculationEvidence: report.calculationEvidence,
    persone: report.persone,
    temi: report.temi,
    temiNatali: report.temiNatali,
    sinastria: report.sinastria,
    aspettiChiave: report.aspettiChiave,
    overlay: report.overlay,
    geometrie: report.geometrie,
    calcolo: report.calcolo,
    sezioni: report.sezioni.map((sezione) => ({
      ...sezione,
      punteggio: normalizeScore(sezione.punti),
    })),
    connessioni: report.sezioni.map((sezione) => ({
      ...sezione,
      puntiRaw: sezione.punti,
      punteggio: normalizeScore(sezione.punti),
    })),
    sintesi: report.sintesi,
    generatedAt: new Date().toISOString(),
  };
}

function App() {
  const [reports, setReports] = useState(reportCatalog);
  const [reportId, setReportId] = useState(reportCatalog[0].id);
  const [viewMode, setViewMode] = useState('all');
  const [openSections, setOpenSections] = useState(() => createSectionOpenState(reportCatalog[0].sezioni));
  const [showPayload, setShowPayload] = useState(false);
  const [copyState, setCopyState] = useState('Copia JSON');
  const report = useMemo(
    () => reports.find((candidate) => candidate.id === reportId) ?? reports[0] ?? reportCatalog[0],
    [reportId, reports]
  );
  const [themeA, themeB] = report.temiNatali;

  const sezioni = useMemo(
    () => [...report.sezioni].sort((a, b) => orderedTypes.indexOf(a.tipo) - orderedTypes.indexOf(b.tipo)),
    [report.sezioni]
  );
  const databasePayload = useMemo(() => buildDatabasePayload(report), [report]);
  const payloadJson = useMemo(() => JSON.stringify(databasePayload, null, 2), [databasePayload]);

  useEffect(() => {
    setOpenSections(createSectionOpenState(report.sezioni));
    setShowPayload(false);
    setCopyState('Copia JSON');
  }, [report]);

  useEffect(() => {
    if (!REPORT_API_URL) return undefined;

    const controller = new AbortController();

    async function loadRemoteReports() {
      try {
        const response = await fetch(`${REPORT_API_URL}/reports`, { signal: controller.signal });
        if (!response.ok) return;
        const payload = await response.json();
        const candidates = Array.isArray(payload) ? payload : payload.reports;
        if (!Array.isArray(candidates)) return;

        const validReports = candidates.filter(isUiReport);
        if (!validReports.length) return;

        setReports((current) => {
          const byId = new Map([...current, ...validReports].map((item) => [item.id, item]));
          return [...byId.values()];
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.warn('Report API non raggiungibile:', error);
        }
      }
    }

    loadRemoteReports();
    return () => controller.abort();
  }, []);

  function toggleSection(tipo) {
    setOpenSections((current) => ({ ...current, [tipo]: !current[tipo] }));
  }

  function exportJson() {
    const blob = new Blob([payloadJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${report.id}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function exportPdf() {
    const previousViewMode = viewMode;
    const previousOpenSections = openSections;
    const allSectionsOpen = Object.fromEntries(report.sezioni.map((sezione) => [sezione.tipo, true]));

    setViewMode('all');
    setOpenSections(allSectionsOpen);
    document.body.classList.add('pdf-export');

    const cleanup = () => {
      document.body.classList.remove('pdf-export');
      setViewMode(previousViewMode);
      setOpenSections(previousOpenSections);
    };

    window.addEventListener('afterprint', cleanup, { once: true });
    window.setTimeout(() => window.print(), 350);
  }

  async function copyJson() {
    await navigator.clipboard.writeText(payloadJson);
    setCopyState('Copiato');
    window.setTimeout(() => setCopyState('Copia JSON'), 1400);
  }

  return (
    <main className={viewMode === 'sky' ? 'app-shell sky-app-shell' : 'app-shell'}>
      <Header report={report} onExport={exportJson} onPdf={exportPdf} />
      <ReportSelector reports={reports} reportId={reportId} onChange={setReportId} />
      <DataQualityNotice inputQuality={report.inputQuality} />
      <ViewSelector value={viewMode} onChange={setViewMode} report={report} />

      {viewMode === 'sky' && <SkyWalkMode report={report} />}

      {viewMode !== 'sky' && (viewMode === 'all' || viewMode === 'natalA') && (
        <NatalChartsSection report={report} visibleKeys={[themeA.key]} />
      )}
      {viewMode !== 'sky' && (viewMode === 'all' || viewMode === 'natalB') && (
        <NatalChartsSection report={report} visibleKeys={[themeB.key]} />
      )}
      {viewMode !== 'sky' && (viewMode === 'all' || viewMode === 'synastry') && (
        <SynastryReportSection
          report={report}
          sezioni={sezioni}
          openSections={openSections}
          onToggleSection={toggleSection}
        />
      )}

      {viewMode !== 'sky' && (
        <>
          <section className="payload-card" aria-label="Payload database">
            <button className="payload-header" type="button" onClick={() => setShowPayload((value) => !value)}>
              <span>
                <Database size={18} aria-hidden="true" />
                Payload database
              </span>
              <ChevronDown className={showPayload ? 'chevron open' : 'chevron'} size={18} aria-hidden="true" />
            </button>
            {showPayload && (
              <div className="payload-body">
                <div className="payload-actions">
                  <button className="tool-button ghost" type="button" onClick={copyJson}>
                    <Copy size={16} aria-hidden="true" />
                    {copyState}
                  </button>
                  <button className="tool-button ghost" type="button" onClick={exportJson}>
                    <Download size={16} aria-hidden="true" />
                    Esporta JSON
                  </button>
                </div>
                <pre>{payloadJson}</pre>
              </div>
            )}
          </section>

          <footer>SINASTRIA PLACIDUS - ANALISI ASTROLOGICA</footer>
        </>
      )}
    </main>
  );
}

function ReportSelector({ reports, reportId, onChange }) {
  return (
    <label className="report-selector">
      <span>
        <Database size={16} aria-hidden="true" />
        Report attivo
      </span>
      <select value={reportId} onChange={(event) => onChange(event.target.value)}>
        {reports.map((report) => (
          <option value={report.id} key={report.id}>
            {report.persone.map((persona) => persona.nome).join(' & ')}
          </option>
        ))}
      </select>
    </label>
  );
}

function isUiReport(value) {
  return Boolean(
    value &&
      typeof value.id === 'string' &&
      Array.isArray(value.persone) &&
      value.persone.length === 2 &&
      Array.isArray(value.temiNatali) &&
      value.temiNatali.length === 2 &&
      Array.isArray(value.geometrie) &&
      Array.isArray(value.sezioni) &&
      value.sinastria &&
      value.sintesi
  );
}

function DataQualityNotice({ inputQuality }) {
  if (!inputQuality?.warnings?.length) return null;

  return (
    <aside className="data-quality-notice" aria-label="Qualita dei dati del report">
      <strong>{inputQuality.status === 'partial' ? 'Dati parziali dichiarati' : 'Nota sui dati'}</strong>
      <ul>
        {inputQuality.warnings.map((warning) => (
          <li key={warning}>{warning}</li>
        ))}
      </ul>
    </aside>
  );
}

function ViewSelector({ value, onChange, report }) {
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const frameRef = useRef(0);
  const viewOptions = [
    { id: 'all', label: 'Tutto', description: 'Report completo' },
    { id: 'natalA', label: 'Tema natale A', description: `Solo ${report.persone[0].nome}` },
    { id: 'natalB', label: 'Tema natale B', description: `Solo ${report.persone[1].nome}` },
    { id: 'synastry', label: 'Sinastria', description: 'Solo relazione' },
    { id: 'sky', label: 'Cielo AR', description: 'Camera e stelle' },
  ];

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    function handleScroll() {
      if (frameRef.current) return;

      frameRef.current = window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        if (!isCompactViewport() || currentY < 72) {
          setIsHidden(false);
        } else if (delta > 9) {
          setIsHidden(true);
        } else if (delta < -9) {
          setIsHidden(false);
        }

        lastScrollY.current = currentY;
        frameRef.current = 0;
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => setIsHidden(false), [value, report.id]);

  return (
    <nav
      className={isHidden ? 'view-selector view-selector-hidden' : 'view-selector'}
      aria-label="Seleziona vista report"
    >
      {viewOptions.map((option) => (
        <button
          key={option.id}
          type="button"
          className={value === option.id ? 'active' : ''}
          onClick={() => onChange(option.id)}
          aria-pressed={value === option.id}
        >
          <span>{option.label}</span>
          <small>{option.description}</small>
        </button>
      ))}
    </nav>
  );
}

function NatalChartsSection({ report, visibleKeys }) {
  const visibleThemes = report.temiNatali.filter((tema) => visibleKeys.includes(tema.key));

  return (
    <section className="natal-section" aria-label="Temi natali separati">
      <PanelHeading
        eyebrow="Prima fase"
        title={visibleThemes.length === 1 ? visibleThemes[0].ruolo : 'Temi natali separati'}
        text="Ogni tema viene letto senza l altro: struttura personale, stellium, geometrie natali e stelle fisse quando il catalogo e disponibile."
      />
      <div className="natal-stack">
        {visibleThemes.map((tema) => (
          <NatalChartCard key={tema.key} tema={tema} geometrie={getGeometriesById(report.geometrie, tema.geometrieIds)} />
        ))}
      </div>
    </section>
  );
}

function NatalChartCard({ tema, geometrie }) {
  const themeStyle = natalThemeStyle(tema);
  const isThemeB = tema.ruolo.toLowerCase().includes('b');

  return (
    <article className={`natal-card natal-card-${tema.key}`} style={themeStyle}>
      <div className="natal-card-header">
        <span>{tema.ruolo}</span>
        <h2>{tema.nome}</h2>
        <strong>
          <ZodiacIcon sign={tema.ascendente} size={24} />
          AC {tema.ascendente}
        </strong>
      </div>
      <div className="natal-profile-grid">
        <InfoPanel title="Profilo base" text={tema.profilo} tone={isThemeB ? 'heart' : 'depth'} />
        <InfoPanel title="Dominante" text={tema.dominante} tone={isThemeB ? 'mind' : 'fusion'} />
      </div>
      <ListPanel title="Gradi critici" items={tema.gradiCritici} tone="identity" />
      <AnalysisGrid
        panels={[
          { title: 'Relazioni interne al tema', items: tema.relazioniInterne, tone: isThemeB ? 'heart' : 'depth' },
          { title: 'Case e assi personali', items: tema.caseAssi, tone: 'roots' },
          { title: 'Nodi e ferite evolutive', items: tema.nodiFerite, tone: 'karma' },
        ]}
      />
      <StructuredListPanel title="Stellium" items={tema.stellium} tone={isThemeB ? 'heart' : 'depth'} />
      {tema.stelleFisse?.length > 0 && <FixedStarsList title="Stelle fisse" items={tema.stelleFisse} tone="star" />}
      <GeometryGallery
        geometrie={geometrie}
        eyebrow="Geometrie natali"
        title={`Figure geometriche di ${tema.nome}`}
        text="Queste figure appartengono al tema della persona prima della relazione. In sinastria possono essere attivate dall altro tema."
      />
    </article>
  );
}

function SynastryReportSection({ report, sezioni, openSections, onToggleSection }) {
  const [showFullAnalysis, setShowFullAnalysis] = useState(() => !isCompactViewport());
  const analysisBeforePrint = useRef(showFullAnalysis);
  const synastryGeometries = getGeometriesById(report.geometrie, report.sinastria.geometrieCondiviseIds);
  const essentialPanels = [
    { title: 'Matrice pianeti e assi', items: report.sinastria.matriceRelazionale?.slice(0, 3), tone: 'fusion' },
    { title: 'Case attivate nella relazione', items: report.sinastria.caseRelazionali?.slice(0, 3), tone: 'roots' },
    { title: 'Stelle fisse nelle case dell altro', items: report.sinastria.stelleFisseCase?.slice(0, 4), tone: 'star' },
    { title: 'Geometrie A-B e B-A', items: report.sinastria.geometrieIncrociate?.slice(0, 2), tone: 'karma' },
  ];
  const completePanels = [
    { title: 'Matrice pianeti e assi', items: report.sinastria.matriceRelazionale, tone: 'fusion' },
    { title: 'Ascendente, Discendente e nodi', items: report.sinastria.pianetiAssiNodi, tone: 'identity' },
    { title: 'Case attivate nella relazione', items: report.sinastria.caseRelazionali, tone: 'roots' },
    { title: 'Stelle fisse nelle case dell altro', items: report.sinastria.stelleFisseCase, tone: 'star' },
    { title: 'Geometrie A-B e B-A', items: report.sinastria.geometrieIncrociate, tone: 'karma' },
    { title: 'Stelle fisse incrociate', items: report.sinastria.stelleFisseIncrociate, tone: 'star' },
    { title: 'Stellium contro stellium', items: report.sinastria.stelliumIncrociati, tone: 'heart' },
  ];

  useEffect(() => {
    setShowFullAnalysis(!isCompactViewport());
  }, [report.id]);

  useEffect(() => {
    if (!document.body.classList.contains('pdf-export')) {
      analysisBeforePrint.current = showFullAnalysis;
    }
  }, [showFullAnalysis]);

  useEffect(() => {
    function preparePrint() {
      analysisBeforePrint.current = showFullAnalysis;
      setShowFullAnalysis(true);
    }

    function restoreAfterPrint() {
      setShowFullAnalysis(analysisBeforePrint.current);
    }

    window.addEventListener('beforeprint', preparePrint);
    window.addEventListener('afterprint', restoreAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', preparePrint);
      window.removeEventListener('afterprint', restoreAfterPrint);
    };
  }, [showFullAnalysis]);

  return (
    <section className="synastry-report" aria-label="Sinastria completa">
      <PanelHeading eyebrow="Terza fase" title={report.sinastria.titolo} text={report.sinastria.introduzione} />

      <SynastryNatalOverview report={report} />

      <section className="summary-grid" aria-label="Punteggi di connessione">
        {sezioni.map((sezione) => (
          <ScoreCard key={sezione.tipo} sezione={sezione} />
        ))}
      </section>

      <SynastryHighlights report={report} limit={showFullAnalysis ? undefined : 6} />

      <div className="synastry-depth-control">
        <div>
          <strong>{showFullAnalysis ? 'Analisi completa' : 'Lettura essenziale'}</strong>
          <span>
            {showFullAnalysis
              ? 'Sono visibili tutti gli incroci tecnici e le geometrie.'
              : 'Punti portanti, case, stelle fisse e geometrie principali.'}
          </span>
        </div>
        <button type="button" className="tool-button ghost" onClick={() => setShowFullAnalysis((value) => !value)}>
          <ChevronDown className={showFullAnalysis ? 'chevron open' : 'chevron'} size={18} aria-hidden="true" />
          {showFullAnalysis ? 'Riduci' : 'Approfondisci'}
        </button>
      </div>

      <AnalysisGrid panels={showFullAnalysis ? completePanels : essentialPanels} />
      <FixedCrossPanel croce={report.sinastria.croceFissa} />

      {showFullAnalysis && (
        <div className="synastry-info-grid">
          <StructuredListPanel title="Stellium in relazione" items={report.sinastria.stelliumRelazionali} tone="heart" />
          <StructuredListPanel title="Attivazioni delle geometrie natali" items={report.sinastria.attivazioniGeometrieNatali} tone="karma" />
          <StructuredListPanel title="Stelle fisse nella sinastria" items={report.sinastria.stelleFisseCondivise} tone="star" />
        </div>
      )}

      <GeometryGallery
        geometrie={showFullAnalysis ? synastryGeometries : synastryGeometries.slice(0, 3)}
        eyebrow="Geometrie condivise"
        title="Figure inter-tema"
        text="Qui la ruota mostra le figure nate dall incrocio tra i due temi, incluse attivazioni e geometrie miste."
      />
      {showFullAnalysis && <OverlayPanel overlay={report.overlay} />}

      <section className="report-stack" aria-label="Dettaglio tipi di connessione">
        {sezioni.map((sezione) => (
          <ConnectionSection
            key={sezione.tipo}
            sezione={sezione}
            isOpen={openSections[sezione.tipo]}
            onToggle={() => onToggleSection(sezione.tipo)}
          />
        ))}
      </section>

      <Synthesis report={report} />
    </section>
  );
}

function SynastryNatalOverview({ report }) {
  return (
    <section className="natal-overview" aria-label="Temi natali completi prima della sovrapposizione">
      <PanelHeading
        eyebrow="Prima della sovrapposizione"
        title="Le due mappe complete"
        text="Pianeti, punti sensibili, cuspidi Placidus e aspetti principali: due strutture autonome che la sinastria mette in dialogo."
      />
      <div className="natal-wheel-grid">
        {report.temiNatali.map((theme) => (
          <article className={`natal-wheel-card natal-wheel-card-${theme.key}`} key={theme.key}>
            <header>
              <span>{theme.ruolo}</span>
              <h3>{theme.nome}</h3>
              <strong>
                <ZodiacIcon sign={theme.ascendente} size={20} />
                AC {theme.ascendente}
              </strong>
            </header>
            <FullNatalWheel theme={theme} chart={report.temi[theme.key]} />
          </article>
        ))}
      </div>
    </section>
  );
}

function SkyWalkMode({ report }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraStatus, setCameraStatus] = useState('Camera spenta');
  const [orientationStatus, setOrientationStatus] = useState('Orientamento simulato');
  const [locationStatus, setLocationStatus] = useState('Roma fallback');
  const [observer, setObserver] = useState(DEFAULT_OBSERVER);
  const [skyTime, setSkyTime] = useState(() => new Date());
  const [manualHeading, setManualHeading] = useState(180);
  const [manualAltitude, setManualAltitude] = useState(35);
  const [orientation, setOrientation] = useState({ alpha: 180, beta: 0, gamma: 0, active: false });
  const [sensorsEnabled, setSensorsEnabled] = useState(false);
  const [showFixedStars, setShowFixedStars] = useState(true);
  const [showAspects, setShowAspects] = useState(true);
  const [showZodiac, setShowZodiac] = useState(true);
  const skyModel = useMemo(() => buildSkyModel(report, observer, skyTime), [report, observer, skyTime]);

  const heading = orientation.active ? orientation.alpha : manualHeading;
  const centerAltitude = orientation.active ? devicePitchToAltitude(orientation.beta) : manualAltitude;

  const constellationViews = useMemo(
    () =>
      skyModel.constellations.map((constellation, index) =>
        buildConstellationView(constellation, heading, centerAltitude, index)
      ),
    [centerAltitude, heading, skyModel.constellations]
  );

  const fixedStarViews = useMemo(
    () =>
      skyModel.fixedStars.map((starPoint, index) => ({
        ...starPoint,
        screen: projectHorizontalPoint(starPoint.horizontal, heading, centerAltitude, index, 4 + (index % 3) * 4),
      })),
    [centerAltitude, heading, skyModel.fixedStars]
  );

  const importantPositions = useMemo(
    () =>
      Object.fromEntries(
        skyModel.important.map((point, index) => [
          point.id,
          projectHorizontalPoint(point.horizontal, heading, centerAltitude, index),
        ])
      ),
    [centerAltitude, heading, skyModel.important]
  );

  useEffect(
    () => () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    },
    []
  );

  useEffect(() => {
    const timer = window.setInterval(() => setSkyTime(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!sensorsEnabled) return undefined;

    function handleOrientation(event) {
      const compassHeading = Number.isFinite(event.webkitCompassHeading) ? event.webkitCompassHeading : event.alpha;
      const alpha = Number.isFinite(compassHeading) ? compassHeading : manualHeading;
      const beta = Number.isFinite(event.beta) ? event.beta : 0;
      const gamma = Number.isFinite(event.gamma) ? event.gamma : 0;
      setOrientation({ alpha, beta, gamma, active: true });
      setOrientationStatus('Giroscopio attivo');
    }

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation, true);
  }, [manualHeading, sensorsEnabled]);

  async function startSky() {
    await Promise.allSettled([startCamera(), requestOrientation(), requestLocation()]);
  }

  async function startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraStatus('Camera non disponibile');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'environment' } },
      });
      streamRef.current = stream;
      setCameraOn(true);
      setCameraStatus('Camera attiva');

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
    } catch {
      setCameraOn(false);
      setCameraStatus('Camera bloccata');
    }
  }

  async function requestOrientation() {
    if (!('DeviceOrientationEvent' in window)) {
      setOrientationStatus('Orientamento simulato');
      return;
    }

    try {
      const OrientationEvent = window.DeviceOrientationEvent;
      if (typeof OrientationEvent.requestPermission === 'function') {
        const permission = await OrientationEvent.requestPermission();
        const granted = permission === 'granted';
        setSensorsEnabled(granted);
        setOrientationStatus(granted ? 'Giroscopio pronto' : 'Orientamento simulato');
        return;
      }

      setSensorsEnabled(true);
      setOrientationStatus('Giroscopio pronto');
    } catch {
      setSensorsEnabled(false);
      setOrientationStatus('Orientamento simulato');
    }
  }

  async function requestLocation() {
    if (!navigator.geolocation) {
      setLocationStatus('Roma fallback');
      return;
    }

    setLocationStatus('Posizione in lettura');

    await new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude, accuracy } = position.coords;
          setObserver({
            lat: latitude,
            lon: longitude,
            accuracy,
            label: `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`,
            source: 'gps',
          });
          setLocationStatus(`GPS ${Math.round(accuracy ?? 0)}m`);
          resolve();
        },
        () => {
          setObserver(DEFAULT_OBSERVER);
          setLocationStatus('Roma fallback');
          resolve();
        },
        {
          enableHighAccuracy: true,
          timeout: 9000,
          maximumAge: 600000,
        }
      );
    });
  }

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraOn(false);
    setCameraStatus('Camera spenta');
  }

  function resetView() {
    setManualHeading(180);
    setManualAltitude(35);
    setSensorsEnabled(false);
    setOrientation({ alpha: 180, beta: 0, gamma: 0, active: false });
    setOrientationStatus('Orientamento simulato');
  }

  function updateManualHeading(value) {
    setManualHeading(value);
    setOrientation((current) => ({ ...current, active: false }));
  }

  return (
    <section className="sky-mode" aria-label="Cielo AR sinastrico">
      <div className="sky-toolbar">
        <div>
          <span>Cielo sinastrico</span>
          <h2>{report.persone.map((persona) => persona.nome).join(' & ')}</h2>
        </div>
        <div className="sky-status-grid" aria-label="Stato cielo">
          <span>
            <Camera size={15} aria-hidden="true" />
            {cameraStatus}
          </span>
          <span>
            <Compass size={15} aria-hidden="true" />
            {orientationStatus}
          </span>
          <span>
            <MapPin size={15} aria-hidden="true" />
            {locationStatus}
          </span>
          <span>{Math.round(heading)}deg</span>
          <span>{Math.round(centerAltitude)}deg alt</span>
        </div>
      </div>

      <div className={cameraOn ? 'sky-viewport camera-on' : 'sky-viewport'}>
        <video ref={videoRef} className="sky-camera" muted playsInline aria-label="Camera del cielo" />
        <div className="sky-fallback" aria-hidden="true" />
        <div className="sky-vignette" aria-hidden="true" />

        {showZodiac && (
          <svg className="sky-constellation-map" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {constellationViews.flatMap((constellation) =>
              constellation.lines.map((line) => (
                <line
                  key={`${constellation.sign}-${line.from}-${line.to}`}
                  x1={line.fromPoint.x}
                  y1={line.fromPoint.y}
                  x2={line.toPoint.x}
                  y2={line.toPoint.y}
                  stroke={signColor(constellation.sign)}
                  opacity={line.opacity}
                />
              ))
            )}
          </svg>
        )}

        {showAspects && (
          <svg className="sky-aspect-map" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {skyModel.aspectLinks.map((aspect) => {
              const from = importantPositions[aspect.from];
              const to = importantPositions[aspect.to];
              if (!from || !to) return null;

              return (
                <line
                  key={`${aspect.from}-${aspect.to}-${aspect.tipo}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={aspectColor(aspect.tipo)}
                  strokeDasharray={aspectDash(aspect.tipo)}
                  opacity={Math.min(from.opacity, to.opacity)}
                />
              );
            })}
          </svg>
        )}

        {showZodiac &&
          constellationViews.flatMap((constellation) =>
            constellation.stars.map((starPoint) => (
              <div
                className="sky-real-star"
                key={`${constellation.sign}-${starPoint.id}`}
                style={{
                  '--sky-x': `${starPoint.screen.x}%`,
                  '--sky-y': `${starPoint.screen.y}%`,
                  '--sky-opacity': starPoint.screen.opacity,
                  '--sky-delay': `${starPoint.delay}s`,
                  '--star-size': `${starSize(starPoint.mag)}px`,
                  '--sign-color': signColor(constellation.sign),
                }}
                title={`${starPoint.name} - ${constellation.sign}`}
              >
                <span aria-hidden="true" />
              </div>
            ))
          )}

        {showZodiac &&
          constellationViews.map((constellation) => (
            <div
              className={
                constellation.solarOwners.length
                  ? `sky-zodiac-marker solar-active sign-${constellation.sign.toLowerCase()}`
                  : `sky-zodiac-marker sign-${constellation.sign.toLowerCase()}`
              }
              key={constellation.sign}
              style={{
                '--sky-x': `${constellation.label.x}%`,
                '--sky-y': `${constellation.label.y}%`,
                '--sky-opacity': constellation.label.opacity,
                '--sky-delay': `${constellation.delay}s`,
                '--sign-color': signColor(constellation.sign),
              }}
            >
              {constellation.solarOwners.map((owner) => (
                <em key={owner}>{owner}</em>
              ))}
              <ZodiacIcon sign={constellation.sign} size={34} />
              <b>{signCode(constellation.sign)}</b>
              <small>{constellation.sign}</small>
            </div>
          ))}

        {showFixedStars &&
          fixedStarViews.map((starPoint, index) => (
            <div
              className={`sky-fixed-star ${starPoint.owner.toLowerCase()}`}
              key={`${starPoint.owner}-${starPoint.name}`}
              style={{
                '--sky-x': `${starPoint.screen.x}%`,
                '--sky-y': `${starPoint.screen.y}%`,
                '--sky-opacity': starPoint.screen.opacity,
                '--sky-delay': `${index * 0.11}s`,
              }}
            >
              <span aria-hidden="true" />
              <strong>{starPoint.name}</strong>
              <small>
                {starPoint.owner} - {starPoint.point}
              </small>
            </div>
          ))}

        {showAspects &&
          skyModel.important.map((point, index) => {
            const position = importantPositions[point.id] ?? projectHorizontalPoint(point.horizontal, heading, centerAltitude, index);

            return (
              <div
                className={`sky-body-marker ${point.owner.toLowerCase()}`}
                key={point.id}
                style={{
                  '--sky-x': `${position.x}%`,
                  '--sky-y': `${position.y}%`,
                  '--sky-opacity': position.opacity,
                  '--sky-delay': `${index * 0.09}s`,
                }}
              >
                <span>{shortPoint(point)}</span>
                <small>
                  {signCode(point.sign)} {point.degree}deg{String(point.minute).padStart(2, '0')}
                </small>
              </div>
            );
          })}

        <div className="sky-reticle" aria-hidden="true">
          <span />
        </div>
      </div>

      <div className="sky-controls" aria-label="Controlli cielo">
        <button className="tool-button" type="button" onClick={startSky}>
          <Camera size={17} aria-hidden="true" />
          Attiva cielo
        </button>
        <button className="tool-button ghost" type="button" onClick={stopCamera}>
          <Eye size={17} aria-hidden="true" />
          Spegni camera
        </button>
        <button
          className={showFixedStars ? 'sky-toggle active' : 'sky-toggle'}
          type="button"
          onClick={() => setShowFixedStars((value) => !value)}
          aria-pressed={showFixedStars}
        >
          <Star size={16} aria-hidden="true" />
          Stelle fisse
        </button>
        <button
          className={showAspects ? 'sky-toggle active' : 'sky-toggle'}
          type="button"
          onClick={() => setShowAspects((value) => !value)}
          aria-pressed={showAspects}
        >
          <Sparkles size={16} aria-hidden="true" />
          Aspetti
        </button>
        <button
          className={showZodiac ? 'sky-toggle active' : 'sky-toggle'}
          type="button"
          onClick={() => setShowZodiac((value) => !value)}
          aria-pressed={showZodiac}
        >
          <Compass size={16} aria-hidden="true" />
          Zodiaco
        </button>
        <label className="sky-range heading-range">
          <span>Rotazione cielo</span>
          <input
            type="range"
            min="0"
            max="359"
            value={Math.round(manualHeading)}
            onChange={(event) => updateManualHeading(Number(event.target.value))}
            onInput={(event) => updateManualHeading(Number(event.target.value))}
          />
        </label>
        <label className="sky-range altitude-range">
          <span>Altezza vista</span>
          <input
            type="range"
            min="-15"
            max="85"
            value={Math.round(manualAltitude)}
            onChange={(event) => setManualAltitude(Number(event.target.value))}
            onInput={(event) => setManualAltitude(Number(event.target.value))}
            disabled={orientation.active}
          />
        </label>
        <button className="sky-icon-button" type="button" onClick={resetView} aria-label="Reimposta cielo">
          <RotateCcw size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="sky-legend" aria-label="Legenda cielo">
        {skyModel.solarLabels.map((label) => (
          <span key={label.owner} style={{ '--sign-color': signColor(label.sign) }}>
            <b>{label.owner}</b>
            <ZodiacIcon sign={label.sign} size={20} />
            Sole in {label.sign}
          </span>
        ))}
        <span>
          <b>Cielo</b>
          {observer.label} - {skyTime.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </section>
  );
}

function FixedCrossPanel({ croce }) {
  return (
    <section className="fixed-cross-panel" aria-label="Croce fissa inter-tema">
      <PanelHeading eyebrow={croce.sottotitolo} title={croce.titolo} text={croce.testo} />
      <div className="fixed-cross-layout">
        <div className="fixed-cross-diagram" aria-hidden="true">
          {croce.quadranti.map((quadrante) => (
            <div
              className={`fixed-sign ${quadrante.segno.toLowerCase()}`}
              key={quadrante.segno}
              style={{ '--sign-color': signColor(quadrante.segno) }}
            >
              <span>
                <ZodiacIcon sign={quadrante.segno} size={26} />
                {quadrante.segno}
              </span>
              <small>{quadrante.tono}</small>
              {quadrante.punti.map((point) => (
                <strong key={point}>{point}</strong>
              ))}
            </div>
          ))}
          <div className="cross-line vertical" />
          <div className="cross-line horizontal" />
          <div className="cross-core" />
        </div>
        <div className="fixed-cross-details">
          {croce.interazioni.map((interazione) => (
            <article key={interazione.titolo}>
              <span>{interazione.orb}</span>
              <h3>{interazione.titolo}</h3>
              <strong>{interazione.formula}</strong>
              <p>{interazione.testo}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoPanel({ title, text, tone = 'identity' }) {
  return (
    <article className="info-panel" style={toneStyle(tone)}>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function ListPanel({ title, items, tone = 'identity' }) {
  return (
    <section className="list-panel" style={toneStyle(tone)}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function AnalysisGrid({ panels }) {
  const visiblePanels = panels.filter((panel) => panel.items?.length);

  if (!visiblePanels.length) return null;

  return (
    <div className="analysis-grid">
      {visiblePanels.map((panel) => (
        <StructuredListPanel key={panel.title} title={panel.title} items={panel.items} tone={panel.tone} />
      ))}
    </div>
  );
}

function StructuredListPanel({ title, items, tone = 'identity' }) {
  return (
    <section className="list-panel structured" style={toneStyle(tone)}>
      <h3>{title}</h3>
      <div className="structured-list">
        {items.map((item) => (
          <article key={item.titolo}>
            <strong>{item.titolo}</strong>
            {item.punti && <span>{item.punti.join(' - ')}</span>}
            <p>{item.testo}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FixedStarsList({ title, items, tone = 'star' }) {
  return (
    <section className="list-panel fixed-stars" style={toneStyle(tone)}>
      <h3>{title}</h3>
      <div className="star-list">
        {items.map((item) => (
          <article key={`${item.stella}-${item.punto}`}>
            <span>{item.orb}</span>
            <strong>{item.stella}</strong>
            <small>{item.punto} - {item.posizione}</small>
            <p>{item.testo}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SynastryHighlights({ report, limit }) {
  const aspects = Number.isFinite(limit) ? report.aspettiChiave.slice(0, limit) : report.aspettiChiave;

  return (
    <section className="insight-panel" aria-label="Aspetti principali">
      <PanelHeading
        eyebrow="Aspetti principali"
        title="Nodi tecnici della sinastria"
        text="Gli aspetti sotto guidano la lettura: orb stretti, assi coinvolti e contatti relazionali forti."
      />
      <div className="aspect-card-grid">
        {aspects.map((aspetto) => (
          <article className={`aspect-card ${aspetto.tipo}`} key={aspetto.titolo}>
            <div>
              <strong>{aspetto.titolo}</strong>
              <span>{aspetto.formula}</span>
            </div>
            <div className="aspect-card-meta">
              <span>{aspetto.orb}</span>
              <ForceDots value={aspetto.forza} />
            </div>
            <p>{aspetto.testo}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function GeometryGallery({
  geometrie,
  eyebrow = 'Geometrie',
  title = 'Ruote zodiacali delle figure',
  text = 'Ogni disegno mostra solo i punti coinvolti nella figura, cosi la geometria resta leggibile dentro la ruota.',
}) {
  return (
    <section className="geometry-section" aria-label="Geometrie della sinastria">
      <PanelHeading eyebrow={eyebrow} title={title} text={text} />
      <div className="geometry-grid">
        {geometrie.map((geometria) => (
          <GeometryCard geometria={geometria} key={geometria.id} />
        ))}
      </div>
    </section>
  );
}

function GeometryCard({ geometria }) {
  return (
    <article className="geometry-card" style={{ '--geo-color': geometria.color }}>
      <div className="geometry-copy">
        <span className="geometry-meta">
          {geometria.ambito} - {geometria.tipo}
        </span>
        <h2>{geometria.titolo}</h2>
        <p>{geometria.descrizione}</p>
        <strong>{geometria.interpretazione}</strong>
        <div className="aspect-chip-list">
          {geometria.aspetti.map((aspetto) => (
            <span key={`${aspetto.from}-${aspetto.to}-${aspetto.tipo}`}>
              {pointName(geometria, aspetto.from)} {aspetto.tipo} {pointName(geometria, aspetto.to)} - {aspetto.orb}
            </span>
          ))}
        </div>
      </div>
      <ZodiacWheel geometria={geometria} />
    </article>
  );
}

function FullNatalWheel({ theme, chart }) {
  const center = 180;
  const outerRadius = 154;
  const innerRadius = 124;
  const points = chart?.punti ?? [];
  const houseCusps = chart?.houseCusps ?? [];
  const placements = useMemo(() => layoutNatalPoints(points), [points]);
  const natalAspects = useMemo(() => calculateNatalAspects(points), [points]);
  const pointById = Object.fromEntries(placements.map((point) => [point.id, point]));

  const coord = (longitude, radius) => {
    const angle = ((longitude - 90) * Math.PI) / 180;
    return {
      x: center + Math.cos(angle) * radius,
      y: center + Math.sin(angle) * radius,
    };
  };

  return (
    <div className="full-natal-wheel-wrap">
      <svg
        className="zodiac-wheel full-natal-wheel"
        viewBox="0 0 360 360"
        role="img"
        aria-label={`Tema natale completo di ${theme.nome}`}
      >
        <circle className="wheel-bg" cx={center} cy={center} r={outerRadius} />
        <circle className="wheel-inner" cx={center} cy={center} r={innerRadius} />

        {zodiacSigns.map((sign, index) => {
          const mark = coord(index * 30, outerRadius);
          const markInner = coord(index * 30, innerRadius);
          const label = coord(index * 30 + 15, 166);

          return (
            <g key={sign} style={{ '--sign-color': signColor(sign) }}>
              <line
                className="wheel-mark"
                x1={markInner.x}
                y1={markInner.y}
                x2={mark.x}
                y2={mark.y}
                stroke={signColor(sign)}
              />
              <ZodiacSvgGlyph sign={sign} x={label.x} y={label.y} size={13} />
            </g>
          );
        })}

        {houseCusps.map((longitude, index) => {
          const outside = coord(longitude, innerRadius);
          const inside = coord(longitude, 45);
          const label = coord(longitude + 4, 55);

          return (
            <g key={`house-${index + 1}`}>
              <line
                className={index % 3 === 0 ? 'natal-house-line axis' : 'natal-house-line'}
                x1={inside.x}
                y1={inside.y}
                x2={outside.x}
                y2={outside.y}
              />
              <text className="natal-house-label" x={label.x} y={label.y} textAnchor="middle">
                H{index + 1}
              </text>
            </g>
          );
        })}

        {natalAspects.map((aspect) => {
          const fromPoint = pointById[aspect.from];
          const toPoint = pointById[aspect.to];
          if (!fromPoint || !toPoint) return null;
          const from = coord(fromPoint.lon, fromPoint.radius);
          const to = coord(toPoint.lon, toPoint.radius);

          return (
            <line
              key={`${aspect.from}-${aspect.to}-${aspect.tipo}`}
              className="wheel-aspect natal-aspect"
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={aspectColor(aspect.tipo)}
              strokeDasharray={aspectDash(aspect.tipo)}
              opacity={Math.max(0.36, 0.84 - aspect.orb * 0.12)}
            />
          );
        })}

        {placements.map((point) => {
          const dot = coord(point.lon, point.radius);
          const label = coord(point.lon, point.labelRadius);
          const isAngle = ['AC', 'DC', 'IC', 'MC'].includes(point.name);

          return (
            <g key={point.id}>
              <line className="wheel-pointer natal-pointer" x1={dot.x} y1={dot.y} x2={label.x} y2={label.y} />
              <circle
                className={isAngle ? 'wheel-point natal-point angle' : 'wheel-point natal-point'}
                cx={dot.x}
                cy={dot.y}
                r={isAngle ? 5.8 : 4.8}
              >
                <title>
                  {point.name} {point.degree}deg{String(point.minute).padStart(2, '0')} {point.sign}, casa {point.house}
                </title>
              </circle>
              <text className="wheel-point-label natal-point-label" x={label.x} y={label.y} textAnchor="middle">
                {shortNatalPoint(point)}
              </text>
            </g>
          );
        })}

        <circle className="natal-center-disc" cx={center} cy={center} r="32" />
        <text className="natal-center-name" x={center} y={center - 2} textAnchor="middle">
          {theme.nome}
        </text>
        <text className="natal-center-meta" x={center} y={center + 12} textAnchor="middle">
          PLACIDUS
        </text>
      </svg>
      <div className="natal-wheel-legend">
        <span>{points.length} punti</span>
        <span>{houseCusps.length || 4} cuspidi/assi</span>
        <span>{natalAspects.length} aspetti stretti</span>
      </div>
    </div>
  );
}

function ZodiacWheel({ geometria }) {
  const center = 180;
  const outerRadius = 154;
  const innerRadius = 124;
  const pointRadius = 112;
  const labelRadius = 141;
  const signRadius = 166;
  const pointsById = Object.fromEntries(geometria.punti.map((point) => [point.id, point]));

  const coord = (longitude, radius) => {
    const angle = ((longitude - 90) * Math.PI) / 180;
    return {
      x: center + Math.cos(angle) * radius,
      y: center + Math.sin(angle) * radius,
    };
  };

  return (
    <svg className="zodiac-wheel" viewBox="0 0 360 360" role="img" aria-label={`Ruota zodiacale: ${geometria.titolo}`}>
      <circle className="wheel-bg" cx={center} cy={center} r={outerRadius} />
      <circle className="wheel-inner" cx={center} cy={center} r={innerRadius} />
      {zodiacSigns.map((sign, index) => {
        const mark = coord(index * 30, outerRadius);
        const markInner = coord(index * 30, innerRadius);
        const label = coord(index * 30 + 15, signRadius);
        const labelCode = coord(index * 30 + 15, signRadius - 13);

        return (
          <g key={sign} style={{ '--sign-color': signColor(sign) }}>
            <line
              className="wheel-mark"
              x1={markInner.x}
              y1={markInner.y}
              x2={mark.x}
              y2={mark.y}
              stroke={signColor(sign)}
            />
            <ZodiacSvgGlyph sign={sign} x={label.x} y={label.y} size={13} />
            <text className="wheel-sign element" x={labelCode.x} y={labelCode.y} textAnchor="middle" dominantBaseline="middle">
              {signElement(sign)}
            </text>
          </g>
        );
      })}
      {geometria.aspetti.map((aspetto) => {
        const from = coord(pointsById[aspetto.from].lon, pointRadius);
        const to = coord(pointsById[aspetto.to].lon, pointRadius);

        return (
          <line
            key={`${aspetto.from}-${aspetto.to}-${aspetto.tipo}`}
            className="wheel-aspect"
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={aspectColor(aspetto.tipo)}
            strokeDasharray={aspectDash(aspetto.tipo)}
          />
        );
      })}
      {geometria.punti.map((point) => {
        const dot = coord(point.lon, pointRadius);
        const label = coord(point.lon, labelRadius);
        const isApex = point.id === geometria.apexId;

        return (
          <g key={point.id}>
            <line className="wheel-pointer" x1={dot.x} y1={dot.y} x2={label.x} y2={label.y} />
            <circle
              className={isApex ? 'wheel-point apex' : 'wheel-point'}
              cx={dot.x}
              cy={dot.y}
              r={isApex ? 7 : 5.5}
              data-owner={point.owner}
            />
            <text className="wheel-point-label" x={label.x} y={label.y} textAnchor="middle" dominantBaseline="middle">
              {shortPoint(point)}
            </text>
          </g>
        );
      })}
      <circle className="wheel-core" cx={center} cy={center} r="4" />
    </svg>
  );
}

function OverlayPanel({ overlay }) {
  return (
    <section className="overlay-panel" aria-label="Overlay delle case">
      <PanelHeading
        eyebrow="Overlay Placidus"
        title="Dove cadono i pianeti dell altro"
        text="Sintesi delle case piu attive: sono punti gia pronti per diventare campi strutturati nel database."
      />
      <div className="overlay-grid">
        {overlay.map((group) => (
          <article className="overlay-column" key={group.direzione}>
            <h2>{group.direzione}</h2>
            <ul>
              {group.punti.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function PanelHeading({ eyebrow, title, text }) {
  return (
    <div className="panel-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function Header({ report, onExport, onPdf }) {
  const [prima, seconda] = report.persone;

  return (
    <header className="hero-header">
      <div className="seal" aria-hidden="true">
        <Sparkles size={28} />
      </div>
      <div className="person-block">
        <span>{prima.ruolo}</span>
        <strong>{prima.nome}</strong>
        <small>
          <ZodiacIcon sign={prima.ascendente} size={18} />
          AC {prima.ascendente}
        </small>
      </div>
      <div className="title-block">
        <p>Report di sinastria</p>
        <h1>
          {prima.nome} &amp; {seconda.nome}
        </h1>
      </div>
      <div className="person-block align-right">
        <span>{seconda.ruolo}</span>
        <strong>{seconda.nome}</strong>
        <small>
          <ZodiacIcon sign={seconda.ascendente} size={18} />
          AC {seconda.ascendente}
        </small>
      </div>
      <div className="header-actions">
        <button className="tool-button export-button" type="button" onClick={onPdf}>
          <FileDown size={17} aria-hidden="true" />
          Esporta PDF
        </button>
        <button className="tool-button export-button ghost" type="button" onClick={onExport}>
          <Database size={17} aria-hidden="true" />
          JSON
        </button>
      </div>
    </header>
  );
}

function ScoreCard({ sezione }) {
  const score = normalizeScore(sezione.punti);
  const colors = connectionColors[sezione.tipo];
  const Icon = iconMap[sezione.tipo];

  return (
    <article className="score-card" style={{ '--accent': colors.base, '--accent-light': colors.chiaro, '--tint': colors.bg }}>
      <div className="score-icon" aria-hidden="true">
        <Icon size={28} />
      </div>
      <div className="score-content">
        <div className="score-topline">
          <h2>{sezione.titolo}</h2>
          <strong>
            {score}
            <span>/100</span>
          </strong>
        </div>
        <div className="score-bar" aria-hidden="true">
          <span style={{ width: `${score}%` }} />
        </div>
        <p>{sezione.livello}</p>
      </div>
    </article>
  );
}

function ConnectionSection({ sezione, isOpen, onToggle }) {
  const score = normalizeScore(sezione.punti);
  const colors = connectionColors[sezione.tipo];
  const Icon = iconMap[sezione.tipo];

  return (
    <article
      className="connection-section"
      style={{ '--accent': colors.base, '--accent-light': colors.chiaro, '--tint': colors.bg }}
    >
      <button className="section-toggle" type="button" onClick={onToggle} aria-expanded={isOpen}>
        <span className="section-title">
          <span className="section-icon" aria-hidden="true">
            <Icon size={22} />
          </span>
          <span>
            <small>#{sezione.ordine}</small>
            {sezione.titolo}
          </span>
        </span>
        <span className="section-score">
          {score}
          <small>/100</small>
          <ChevronDown className={isOpen ? 'chevron open' : 'chevron'} size={20} aria-hidden="true" />
        </span>
      </button>

      {isOpen && (
        <div className="section-body">
          <p className="definition">{sezione.definizione}</p>
          <div className="indicator-list">
            {sezione.indicatori.map((indicatore) => (
              <IndicatorRow key={`${sezione.tipo}-${indicatore.titolo}`} indicatore={indicatore} />
            ))}
          </div>
          <ShadowGift ombra={sezione.ombra} dono={sezione.dono} />
        </div>
      )}
    </article>
  );
}

function IndicatorRow({ indicatore }) {
  return (
    <div className="indicator-row">
      <div>
        <strong>{indicatore.titolo}</strong>
        <span>{indicatore.aspetto}</span>
      </div>
      <div className="metric">
        <small>Orb</small>
        <span>{indicatore.orb}</span>
      </div>
      <div className="metric">
        <small>Peso</small>
        <span>+{indicatore.peso}</span>
      </div>
      <ForceDots value={indicatore.forza} />
      <p>{indicatore.testo}</p>
    </div>
  );
}

function ForceDots({ value }) {
  return (
    <div className="force-dots" aria-label={`Forza ${value} su 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className={index < value ? 'filled' : ''} />
      ))}
    </div>
  );
}

function ShadowGift({ ombra, dono }) {
  return (
    <div className="shadow-gift">
      <InfoBox title="Ombra" items={ombra} tone="shadow" />
      <InfoBox title="Dono" items={dono} tone="gift" />
    </div>
  );
}

function InfoBox({ title, items, tone }) {
  return (
    <div className={`info-box ${tone}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Synthesis({ report }) {
  const scores = Object.fromEntries(report.sezioni.map((sezione) => [sezione.tipo, normalizeScore(sezione.punti)]));

  return (
    <section className="synthesis-card" aria-label="Sintesi finale">
      <div className="synthesis-mark" aria-hidden="true">
        <Sparkles size={34} />
      </div>
      <div>
        <p className="section-kicker">
          Karmica {scores.relazioneKarmica} - Fiamma {scores.fiammaGemella} - Anima {scores.animaGemella}
        </p>
        <h2>{report.sintesi.titolo}</h2>
        <p>{report.sintesi.testo}</p>
        <strong>{report.sintesi.letturaCombinata}</strong>
      </div>
      <aside>
        <span>Indice evolutivo</span>
        <strong>
          {report.sintesi.indiceEvoluzione}
          <small>/100</small>
        </strong>
      </aside>
    </section>
  );
}

function buildSkyModel(report, observer, date) {
  const themePoints = Object.values(report.temi).flatMap((theme) => theme.punti);
  const pointsById = Object.fromEntries(themePoints.map((point) => [point.id, point]));
  const solarLabels = Object.values(report.temi)
    .map((theme) => theme.punti.find((point) => point.name === 'Sole'))
    .filter(Boolean)
    .map((point) => ({ owner: point.owner, sign: point.sign, lon: point.lon }));

  const constellations = zodiacConstellations.map((constellation, index) => ({
    ...constellation,
    delay: index * 0.08,
    solarOwners: solarLabels.filter((label) => label.sign === constellation.sign).map((label) => label.owner),
    stars: constellation.stars.map((star) => ({
      ...star,
      horizontal: equatorialToHorizontal(star, observer, date),
    })),
  }));

  const fixedStars = report.temiNatali.flatMap((tema) =>
    (tema.stelleFisse ?? []).flatMap((starPoint) => {
      const catalogStar = fixedStarCatalog[starPoint.stella];
      if (!catalogStar) return [];
      const firstPointName = starPoint.punto.split('/')[0].trim();
      const activatedPoint = report.temi[tema.key]?.punti.find((point) => point.name === firstPointName);

      return [{
        name: catalogStar.name,
        owner: tema.nome,
        point: starPoint.punto,
        activatedBy: activatedPoint?.label,
        horizontal: equatorialToHorizontal(catalogStar, observer, date),
      }];
    })
  );

  const fixedCross = report.geometrie.find((geometria) => geometria.id === 'geo_inter_fixed_grand_cross_macro');
  const important = fixedCross?.punti ?? [
    pointsById.g_sun,
    pointsById.n_sun,
    pointsById.n_venus,
    pointsById.n_saturn,
    pointsById.g_moon,
  ].filter(Boolean);

  return {
    constellations,
    solarLabels,
    fixedStars,
    important: important.map((point) => ({
      ...point,
      horizontal: equatorialToHorizontal(eclipticLongitudeToEquatorial(point.lon), observer, date),
    })),
    aspectLinks: fixedCross?.aspetti ?? [],
  };
}

function buildConstellationView(constellation, heading, centerAltitude, index) {
  const stars = constellation.stars.map((starPoint, starIndex) => ({
    ...starPoint,
    screen: projectHorizontalPoint(starPoint.horizontal, heading, centerAltitude, starIndex),
    delay: index * 0.08 + starIndex * 0.025,
  }));
  const starsById = Object.fromEntries(stars.map((starPoint) => [starPoint.id, starPoint]));
  const lines = constellation.lines.flatMap(([from, to]) => {
    const fromStar = starsById[from];
    const toStar = starsById[to];
    if (!fromStar || !toStar) return [];
    const opacity = Math.min(fromStar.screen.opacity, toStar.screen.opacity) * 0.82;
    if (opacity < 0.04) return [];

    return [{
      from,
      to,
      fromPoint: fromStar.screen,
      toPoint: toStar.screen,
      opacity,
    }];
  });
  const label = constellationLabelPosition(stars);

  return {
    ...constellation,
    stars,
    lines,
    label,
    delay: `${index * 0.08}s`,
  };
}

function constellationLabelPosition(stars) {
  const visibleStars = stars.filter((starPoint) => starPoint.screen.opacity > 0.08);
  const usableStars = visibleStars.length ? visibleStars : stars;
  const x = average(usableStars.map((starPoint) => starPoint.screen.x));
  const y = average(usableStars.map((starPoint) => starPoint.screen.y)) - 8;
  const opacity = Math.max(...usableStars.map((starPoint) => starPoint.screen.opacity), 0.06);

  return {
    x: clamp(x, -15, 115),
    y: clamp(y, -10, 110),
    opacity,
  };
}

function projectHorizontalPoint(horizontal, heading, centerAltitude, index = 0, verticalOffset = 0) {
  const deltaAz = shortestAngle(horizontal.az - heading);
  const deltaAlt = horizontal.alt - centerAltitude;
  const x = 50 + (deltaAz / HORIZONTAL_FOV) * 100;
  const y = 50 - (deltaAlt / VERTICAL_FOV) * 100 + verticalOffset;
  const azFade = Math.max(0, 1 - Math.max(0, Math.abs(deltaAz) - HORIZONTAL_FOV * 0.45) / (HORIZONTAL_FOV * 0.62));
  const altFade = Math.max(0, 1 - Math.max(0, Math.abs(deltaAlt) - VERTICAL_FOV * 0.45) / (VERTICAL_FOV * 0.62));
  const horizonFade = horizontal.alt < -8 ? Math.max(0, 1 + (horizontal.alt + 8) / 16) : 1;
  const opacity = clamp(azFade * altFade * horizonFade, 0, 1);

  return {
    x,
    y,
    opacity,
  };
}

function equatorialToHorizontal(point, observer, date) {
  const lat = degToRad(observer.lat);
  const dec = degToRad(point.dec);
  const hourAngle = degToRad(shortestAngle(localSiderealTime(date, observer.lon) - point.ra));
  const sinAlt = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(hourAngle);
  const alt = Math.asin(clamp(sinAlt, -1, 1));
  const cosAlt = Math.max(Math.cos(alt), 0.000001);
  const sinAz = (-Math.cos(dec) * Math.sin(hourAngle)) / cosAlt;
  const cosAz = (Math.sin(dec) - Math.sin(alt) * Math.sin(lat)) / (cosAlt * Math.cos(lat));

  return {
    az: normalizeDegrees(radToDeg(Math.atan2(sinAz, cosAz))),
    alt: radToDeg(alt),
  };
}

function eclipticLongitudeToEquatorial(lon) {
  const lambda = degToRad(lon);
  const epsilon = degToRad(23.439291);
  const ra = normalizeDegrees(radToDeg(Math.atan2(Math.sin(lambda) * Math.cos(epsilon), Math.cos(lambda))));
  const dec = radToDeg(Math.asin(Math.sin(lambda) * Math.sin(epsilon)));

  return { ra, dec };
}

function localSiderealTime(date, longitude) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const days = jd - 2451545.0;
  return normalizeDegrees(280.46061837 + 360.98564736629 * days + longitude);
}

function devicePitchToAltitude(beta) {
  if (!Number.isFinite(beta)) return 35;
  return clamp(90 - Math.abs(beta), -15, 85);
}

function starSize(mag) {
  return clamp(5.2 - mag * 0.75, 1.8, 6.4);
}

function pointName(geometria, id) {
  return geometria.punti.find((point) => point.id === id)?.label ?? id;
}

function getGeometriesById(geometrie, ids) {
  const idSet = new Set(ids);
  return geometrie.filter((geometria) => idSet.has(geometria.id));
}

function toneStyle(tone) {
  const palette = tonePalettes[tone] ?? tonePalettes.identity;
  return {
    '--panel-color': palette.base,
    '--panel-light': palette.light,
    '--panel-copy': palette.copy,
    '--panel-bg': palette.bg,
  };
}

function natalThemeStyle(tema) {
  const primaryTone = tema.key === 'nives' ? tonePalettes.heart : tonePalettes.depth;
  const secondaryTone = tema.key === 'nives' ? tonePalettes.mind : tonePalettes.fusion;

  return {
    '--theme-color': primaryTone.base,
    '--theme-light': primaryTone.light,
    '--theme-copy': primaryTone.copy,
    '--theme-secondary': secondaryTone.base,
  };
}

function average(values) {
  if (!values.length) return 50;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function normalizeDegrees(value) {
  return ((value % 360) + 360) % 360;
}

function shortestAngle(value) {
  return ((value + 540) % 360) - 180;
}

function degToRad(value) {
  return (value * Math.PI) / 180;
}

function radToDeg(value) {
  return (value * 180) / Math.PI;
}

function signCode(sign) {
  return zodiacMeta[sign]?.code ?? sign?.slice(0, 3).toUpperCase() ?? '';
}

function ZodiacIcon({ sign, size = 22, className = '' }) {
  const paths = zodiacGlyphPaths[sign] ?? [];

  return (
    <svg
      className={`zodiac-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label={sign}
      style={{ color: signColor(sign) }}
    >
      {paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

function ZodiacSvgGlyph({ sign, x, y, size = 14 }) {
  const paths = zodiacGlyphPaths[sign] ?? [];
  const scale = size / 24;

  return (
    <g
      className="wheel-zodiac-glyph"
      transform={`translate(${x - size / 2} ${y - size / 2}) scale(${scale})`}
      style={{ color: signColor(sign) }}
    >
      {paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </g>
  );
}

function signElement(sign) {
  return zodiacMeta[sign]?.element ?? '';
}

function signColor(sign) {
  return zodiacMeta[sign]?.color ?? '#f0c981';
}

function shortPoint(point) {
  const names = {
    Sole: 'Sol',
    Luna: 'Lun',
    Mercurio: 'Mer',
    Venere: 'Ven',
    Marte: 'Mar',
    Giove: 'Gio',
    Saturno: 'Sat',
    Urano: 'Ura',
    Nettuno: 'Net',
    Plutone: 'Plu',
    'Nodo Nord': 'Nodo',
    Lilith: 'Lil',
    Chirone: 'Chi',
    Fortuna: 'For',
  };

  return `${point.owner.slice(0, 1)} ${names[point.name] ?? point.name}`;
}

function shortNatalPoint(point) {
  const names = {
    Sole: 'Sol',
    Luna: 'Lun',
    Mercurio: 'Mer',
    Venere: 'Ven',
    Marte: 'Mar',
    Giove: 'Gio',
    Saturno: 'Sat',
    Urano: 'Ura',
    Nettuno: 'Net',
    Plutone: 'Plu',
    'Nodo Nord': 'NN',
    Lilith: 'Lil',
    Chirone: 'Chi',
    Fortuna: 'For',
  };

  return names[point.name] ?? point.name;
}

function layoutNatalPoints(points) {
  const sorted = [...points].sort((a, b) => a.lon - b.lon);
  let tier = 0;

  return sorted.map((point, index) => {
    const previous = sorted[index - 1];
    const gap = previous ? point.lon - previous.lon : 30;
    tier = gap < 7 ? (tier + 1) % 3 : 0;
    const radius = 113 - tier * 17;

    return {
      ...point,
      radius,
      labelRadius: radius - 10,
    };
  });
}

function calculateNatalAspects(points) {
  const excluded = new Set(['AC', 'DC', 'IC', 'MC']);
  const candidates = points.filter((point) => !excluded.has(point.name));
  const targets = [
    { tipo: 'CONG', angle: 0 },
    { tipo: 'SEST', angle: 60 },
    { tipo: 'QUAD', angle: 90 },
    { tipo: 'TRIG', angle: 120 },
    { tipo: 'OPP', angle: 180 },
  ];
  const aspects = [];

  for (let firstIndex = 0; firstIndex < candidates.length; firstIndex += 1) {
    for (let secondIndex = firstIndex + 1; secondIndex < candidates.length; secondIndex += 1) {
      const first = candidates[firstIndex];
      const second = candidates[secondIndex];
      const distance = Math.abs(shortestAngle(first.lon - second.lon));
      const match = targets
        .map((target) => ({ ...target, orb: Math.abs(distance - target.angle) }))
        .sort((a, b) => a.orb - b.orb)[0];

      if (match.orb <= 2.5) {
        aspects.push({
          from: first.id,
          to: second.id,
          tipo: match.tipo,
          orb: match.orb,
        });
      }
    }
  }

  return aspects.sort((a, b) => a.orb - b.orb).slice(0, 24);
}

function aspectColor(type) {
  return {
    CONG: '#f0c981',
    OPP: '#ff6b4a',
    QUAD: '#a855f7',
    TRIG: '#22d3ee',
    SEST: '#2fbf7a',
    QUINC: '#dba85a',
    QUINT: '#7dd3fc',
    BIQUINT: '#f0c981',
    SESQ: '#ff8a4c',
  }[type] ?? '#f0c981';
}

function aspectDash(type) {
  return ['QUINC', 'QUINT', 'BIQUINT', 'SESQ'].includes(type) ? '7 5' : '0';
}

export default App;
