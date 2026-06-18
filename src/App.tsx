import React, { useState, useEffect } from 'react';
import { 
  Droplets, 
  Zap, 
  Package, 
  Radio, 
  MapPin, 
  MessageSquare, 
  RefreshCw, 
  Database, 
  ShieldAlert, 
  X, 
  PlusCircle, 
  RadioTower, 
  Sliders, 
  User, 
  Bell, 
  Calendar,
  Layers,
  Map,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  FileText,
  Save,
  Trash2
} from 'lucide-react';

// Interfaces for our state elements
interface TacticalFile {
  id: string;
  name: string;
  size: string;
  type: 'qoraal' | 'tixraac' | 'shaxda'; // text, reference, layout/table
  updatedAt: string;
  content: string;
  operator: string;
}

interface LogEntry {
  id: string;
  time: string;
  title: string;
  desc: string;
  user: string;
  type: 'info' | 'warn' | 'success';
}

interface Message {
  id: string;
  from: string;
  to: string;
  text: string;
  time: string;
  channel: string;
  status: 'sent' | 'queued';
  urgency: 'NOLOL' | 'DIGTOONI' | 'FAHMAN'; // distress, alert, info
}

interface MapLocation {
  coord: string;
  name: string;
  type: 'water' | 'food' | 'energy' | 'military' | 'admin';
  status: string;
  reporter: string;
  metric: string;
}

export default function App() {
  // State variables in Somali
  const [biyaha, setBiyaha] = useState<number>(88);
  const [raashinka, setRaashinka] = useState<number>(62);
  const [tamarta, setTamarta] = useState<number>(41);

  // Active tab selection
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'MAP' | 'MESSAGES' | 'FILES'>('DASHBOARD');

  // Online/Offline Files storage state
  const [appFiles, setAppFiles] = useState<TacticalFile[]>([
    {
      id: 'file-1',
      name: 'Qorshaha_Biyaha_Garowe.txt',
      size: '2.4 KB',
      type: 'qoraal',
      updatedAt: '03:45 GMT+3',
      operator: 'Garaad Cali',
      content: 'HAB-DHISKA QAYBINTA BIYAHA DEGMOOYINKA BARI:\n\n1. Ceelka weyn ee Ceel-Dahir (B4) wuxuu bixiyaa biyo ku filan 80% gobolka.\n2. Haddii bamka ceelka 4 uu daciifo, u weeci qaybinta dhanka mishiinka Solar-ka ee F2 si loo kaydiyo korontada.\n3. Qorshaha qaybintu waa is-bedbedelayaa hadba heerka roobka iyo cimilada.'
    },
    {
      id: 'file-2',
      name: 'Habraaca_Kaydinta_Raashinka.txt',
      size: '1.8 KB',
      type: 'tixraac',
      updatedAt: '01:12 GMT+3',
      operator: 'Xaliimo Cilmi',
      content: 'PROTOKOLKA BAKHAARKA RASHINKA WEYN (D8):\n\n- Istihlaaka maalin laha ah ee hadhuudhka waa inuusan dhaafin 2.1 tan.\n- Isbaddallada heerka kaydka waxaa lala socdaa gacanta maalin kasta afarta galabnimo.\n- Diyaari xogta kaydka si SSB-raadiyow loogu gudbiyo xarumaha kale xilliga isku-dhaweynta.'
    },
    {
      id: 'file-3',
      name: 'Xogta_Mishiinka_Solar-ka.json',
      size: '1.2 KB',
      type: 'shaxda',
      updatedAt: '02:50 GMT+3',
      operator: 'Eng. Cabdi',
      content: '{\n  "station": "Bosaso Battery Bank Relay",\n  "panels_active": 18,\n  "battery_level": "41%",\n  "current_frequency": "50.1 Hz",\n  "inverter_temp": "38C",\n  "operational_mode": "SOLAR_HYBRID"\n}'
    }
  ]);

  // Selected file and edit state
  const [selectedFileId, setSelectedFileId] = useState<string>('file-1');
  const [newFileName, setNewFileName] = useState<string>('');
  const [newFileType, setNewFileType] = useState<'qoraal' | 'tixraac' | 'shaxda'>('qoraal');
  const [newFileContent, setNewFileContent] = useState<string>('');
  const [editedContent, setEditedContent] = useState<string>('');

  // Synchronizer simulation state values
  const [syncStatus, setSyncStatus] = useState<'OFFLINE' | 'SYNCING' | 'ONLINE'>('OFFLINE');
  const [syncLogs, setSyncLogs] = useState<string[]>([]);
  const [syncProgress, setSyncProgress] = useState<number>(0);
  const [lastSyncTime, setLastSyncTime] = useState<string>('04:12 GMT+3');

  // Selected cell coordinates for the map
  const [selectedCoord, setSelectedCoord] = useState<string>('B4');

  // Resource level adjusting overlay state
  const [adjustingResource, setAdjustingResource] = useState<'BIYAHA' | 'RAASHINKA' | 'TAMARTA' | null>(null);
  const [adjustmentValue, setAdjustmentValue] = useState<number>(0);
  const [adjustmentReason, setAdjustmentReason] = useState<string>('');
  const [operator, setOperator] = useState<string>('Garaad Cali');

  // Form states for creating custom map pin
  const [tempLocationName, setTempLocationName] = useState<string>('');
  const [tempLocationType, setTempLocationType] = useState<'water' | 'food' | 'energy' | 'military' | 'admin'>('water');
  const [tempLocationMetric, setTempLocationMetric] = useState<string>('');

  // Form states for composing radio dispatches
  const [draftTo, setDraftTo] = useState<string>('');
  const [draftText, setDraftText] = useState<string>('');
  const [draftUrgency, setDraftUrgency] = useState<'NOLOL' | 'DIGTOONI' | 'FAHMAN'>('FAHMAN');
  const [draftChannel, setDraftChannel] = useState<string>('SSB Radio 7.15 MHz');

  // Notification lists in Somali
  const [systemNotifications, setSystemNotifications] = useState<string[]>([
    'Adeegga mashiinka biyaha Ceel-Dahir waa mid deggan.',
    'Raashinka kaydka ah ee degmada waxaa hadda lagu kormeeray gacanta.'
  ]);

  // Operational logs store on-device
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: '1',
      time: '04:12 GMT+3',
      title: 'TAMAR LA HASSAAJIYAY',
      desc: 'Baaritaanka mishiinnada solar-ka ayaa la dhameeyay qaybta bari.',
      user: 'Xasan K.',
      type: 'success'
    },
    {
      id: '2',
      time: '03:45 GMT+3',
      title: 'KORMEERKA RASHINKA',
      desc: 'Bakhaarka hadhuudhka iyo bariiska ee weyn ayaa la xaqiijiyay.',
      user: 'Muxsin J.',
      type: 'info'
    },
    {
      id: '3',
      time: '02:10 GMT+3',
      title: 'BIYAHA HEERKA HOOSE',
      desc: 'Ceelka lambar 4 ayaa dhowaan soo bandhigay daciifnimo bamka ah.',
      user: 'Nidaamka',
      type: 'warn'
    },
  ]);

  // Radio transmitters list
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      from: 'Saldhiga Qardho',
      to: 'Xarunta Garowe',
      text: 'Miyaad haysaan baytariyo dheeraad ah oo qoraxda loogu talagalay?',
      time: '04:02 GMT+3',
      channel: 'SSB Radio 7.15 MHz',
      status: 'sent',
      urgency: 'DIGTOONI'
    },
    {
      id: '2',
      from: 'Ceelka Garowe Koofur',
      to: 'Maareynta Biyaha',
      text: 'Matoorku wuxuu ku shaqaynayaa shidaal xaddidan oo ku filan 12 maalmood oo kaliya.',
      time: '02:50 GMT+3',
      channel: 'VHF CH-16',
      status: 'sent',
      urgency: 'NOLOL'
    },
  ]);

  // Keep messages reference for the syncing interval
  const messagesRef = React.useRef(messages);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Synchronize dynamic text editor value when current selected file changes
  useEffect(() => {
    const activeFile = appFiles.find(f => f.id === selectedFileId);
    if (activeFile) {
      setEditedContent(activeFile.content);
    }
  }, [selectedFileId]);

  // Coordinate-based map telemetry registry
  const [mapLocations, setMapLocations] = useState<Record<string, MapLocation>>({
    'B4': { coord: 'B4', name: 'Ceelka weyn ee Ceel-Dahir', type: 'water', status: '88% awood ah - Caadi', reporter: 'Muxsin Jaamac', metric: 'Kaamil ah' },
    'D8': { coord: 'D8', name: 'Bakhaarka Hilibka & Badarka', type: 'food', status: '62% ku kaydsan - 12 cisho ku filan', reporter: 'Xaliimo Cilmi', metric: 'Badar iyo Saliid' },
    'F2': { coord: 'F2', name: 'Mishiinka Solar-ka', type: 'energy', status: '41% wax-soo-saar kumeelgaadh', reporter: 'Eng. Cabdi', metric: '14.2 kW/h dhalatay' },
    'C6': { coord: 'C6', name: 'Xafiiska Gobolka Bari Ops', type: 'admin', status: 'Khadka caadiga ah waa dhibco firfircoon', reporter: 'Garaad Cali', metric: 'Khadka Koowaad' },
    'G9': { coord: 'G9', name: 'Saldhiga Isgaarsiinta HF', type: 'military', status: 'Cilad-saaris mar dhow ayaa dhammaatay', reporter: 'Nadiira Cali', metric: 'VHF/HF Antenna' }
  });

  const playSoundEffect = (frequency = 600, duration = 0.1, type: OscillatorType = 'square') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Ignored browser context restrictions
    }
  };

  // Handles simulated HF Transceiver syncing loop
  const initiateSync = () => {
    if (syncStatus === 'SYNCING') return;
    setSyncStatus('SYNCING');
    setSyncProgress(0);
    setSyncLogs([
      '[BILAABAYAA CUSBOONAYSIINTA WIRELESS-KA...]',
      '-> Raadinayo mowjadaha HF/SSB ee isku xirka Gobolka...',
    ]);
    playSoundEffect(800, 0.15, 'triangle');
  };

  useEffect(() => {
    if (syncStatus !== 'SYNCING') return;

    const pulseInterval = setInterval(() => {
      setSyncProgress((prev) => {
        const next = prev + 10;
        playSoundEffect(650 + (next * 2), 0.08, 'sine');

        if (next === 20) {
          setSyncLogs(prevLogs => [...prevLogs, '✔ Mowjada raadiyaha HF waa la helay (Signal 9/10)']);
        } else if (next === 50) {
          setSyncLogs(prevLogs => [...prevLogs, '-> Isku xirka xogta SSD ee awoodaha gobolka...']);
        } else if (next === 80) {
          const queuedCount = messagesRef.current.filter(m => m.status === 'queued').length;
          setSyncLogs(prevLogs => [...prevLogs, `✔ Ku daraya fariimaha qorshaysan ee goobta (Tirada: ${queuedCount})`]);
          // Mark all queued messages as sent
          setMessages(msgs => msgs.map(m => m.status === 'queued' ? { ...m, status: 'sent' } : m));
        } else if (next >= 100) {
          clearInterval(pulseInterval);
          setSyncStatus('ONLINE');
          setSyncLogs(prevLogs => [...prevLogs, '✔ HAB-DHISKA WAA LA CUSBOONAYSIYYAY SI GUUL AH']);
          
          const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3';
          setLastSyncTime(nowStr);

          // Add a success entry to the operational logs
          const syncSuccessLog: LogEntry = {
            id: 'sync-' + Date.now().toString() + '-' + Math.random().toString(36).substring(2, 9),
            time: nowStr,
            title: 'CUSBOONAYSIIN GUUL AH',
            desc: 'Dhamaan xogta kaydka iyo fariimaha SSB waa la is dhex-geliyay maanta.',
            user: 'Nidaamka HF',
            type: 'success'
          };
          setLogs(prev => [syncSuccessLog, ...prev]);

          // Transition back to secure offline mode after showtime
          setTimeout(() => {
            setSyncStatus('OFFLINE');
          }, 6000);
          return 100;
        }

        return next;
      });
    }, 450);

    return () => clearInterval(pulseInterval);
  }, [syncStatus]);

  // Adjust resource modal triggers
  const handleOpenAdjustment = (resource: 'BIYAHA' | 'RAASHINKA' | 'TAMARTA') => {
    setAdjustingResource(resource);
    const currentValue = resource === 'BIYAHA' ? biyaha : resource === 'RAASHINKA' ? raashinka : tamarta;
    setAdjustmentValue(currentValue);
    setAdjustmentReason('');
    playSoundEffect(900, 0.12);
  };

  // Submit manual adjustments
  const commitAdjustmentValue = () => {
    if (!adjustingResource) return;
    const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3';

    if (adjustingResource === 'BIYAHA') {
      setBiyaha(adjustmentValue);
    } else if (adjustingResource === 'RAASHINKA') {
      setRaashinka(adjustmentValue);
    } else if (adjustingResource === 'TAMARTA') {
      setTamarta(adjustmentValue);
    }

    const newLog: LogEntry = {
      id: 'adjust-log-' + Date.now().toString() + '-' + Math.random().toString(36).substring(2, 9),
      time: nowStr,
      title: `${adjustingResource} GACANTA LA ISOO NOQDAY`,
      desc: adjustmentReason || `Isbaddel toos ah oo lagu sameeyay heerka ${adjustingResource.toLowerCase()}.`,
      user: operator,
      type: adjustmentValue < 50 ? 'warn' : 'info'
    };

    setLogs(prev => [newLog, ...prev]);
    setAdjustingResource(null);
    playSoundEffect(450, 0.3, 'sawtooth');
  };

  // Quick helper adjustment additions
  const applyQuickOffset = (amount: number) => {
    setAdjustmentValue(prev => Math.max(0, Math.min(100, prev + amount)));
    playSoundEffect(1100, 0.05);
  };

  // Message dispatch form handler
  const postNewMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftText.trim()) return;

    const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3';
    const newMsg: Message = {
      id: 'msg-' + Date.now().toString() + '-' + Math.random().toString(36).substring(2, 9),
      from: `Garowe HQ (${operator})`,
      to: draftTo || 'Dhamaan Xarumaha',
      text: draftText,
      time: nowStr,
      channel: draftChannel,
      status: 'queued',
      urgency: draftUrgency,
    };

    setMessages(prev => [newMsg, ...prev]);

    // Push into system logs too
    setLogs(prev => [
      {
        id: 'msg-log-' + Date.now().toString() + '-' + Math.random().toString(36).substring(2, 9),
        time: nowStr,
        title: 'FARRIIN REER GUURA LABA KA HELAY',
        desc: `Fariinta waxaa loo qorsheeyay is-gaarsiinta SSB (${draftChannel}) ee u socota ${newMsg.to}.`,
        user: operator,
        type: 'info'
      },
      ...prev
    ]);

    setDraftText('');
    setDraftTo('');
    playSoundEffect(800, 0.1, 'triangle');
  };

  // Add custom layout marker
  const registerNewCoordinateMarker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempLocationName.trim()) return;

    setMapLocations(prev => ({
      ...prev,
      [selectedCoord]: {
        coord: selectedCoord,
        name: tempLocationName,
        type: tempLocationType,
        status: 'Calaamad cusub oo lagu daray khariidada',
        reporter: operator,
        metric: tempLocationMetric || 'Firfircoon'
      }
    }));

    // Add entry to journal logs
    const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3';
    setLogs(prev => [
      {
        id: 'map-log-' + Date.now().toString() + '-' + Math.random().toString(36).substring(2, 9),
        time: nowStr,
        title: `MEEL GAAR AH LAKU DARAY [${selectedCoord}]`,
        desc: `Goobta cusub ee ${tempLocationName} ayaa hadda la geeyay nidaamka.`,
        user: operator,
        type: 'success'
      },
      ...prev
    ]);

    setTempLocationName('');
    setTempLocationMetric('');
    playSoundEffect(950, 0.15);
  };

  // Standard tactical grid lists
  const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const rows = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

  return (
    <div id="kayd-theme-container" className="min-h-screen bg-[#0F0F0F] text-[#F2F2F2] flex items-center justify-center p-0 md:p-8 select-none font-sans overflow-x-hidden antialiased selection:bg-[#FFD700] selection:text-black">
      
      {/* 
        This wrapper reproduces EXACTLY the layout rules and sizing from the Bold Typography Theme:
        - 1024px width, 768px height minimum boundary on desktop
        - Thick 8px yellow gold border (#FFD700)
        - Heavy text weights, uppercase tags, spacious padding, and high-impact margins
      */}
      <div 
        id="kayd-master-frame" 
        className="w-full max-w-[1024px] min-h-[768px] bg-[#0A0A0A] text-[#F2F2F2] flex flex-col justify-between overflow-hidden p-6 md:p-12 border-4 md:border-8 border-[#FFD700] shadow-[0_0_80px_rgba(255,215,0,0.12)] relative"
      >
        
        {/* HEADER SECTION (Reproduced identically from Design HTML but dynamic wrapper) */}
        <header id="kayd-header-component" className="flex flex-col md:flex-row justify-between items-start mb-10 md:mb-14 gap-6 border-b border-neutral-900 pb-6">
          <div className="flex flex-col">
            <h1 id="brand-heavy-title" className="text-7xl md:text-[140px] leading-[0.8] font-black uppercase tracking-tighter text-[#F2F2F2] flex items-baseline">
              KAYD
            </h1>
            <p id="brand-sub-badge" className="text-[#FFD700] text-sm md:text-xl font-bold tracking-[0.25em] md:tracking-[0.4em] mt-3 md:mt-4 uppercase">
              Kaydinta Macluumaadka Offline
            </p>
          </div>

          <div id="header-status-column" className="flex flex-col items-start md:items-end w-full md:w-auto">
            {/* Live Indicator simulating modern HF transceivers */}
            <div 
              id="wireless-status"
              onClick={initiateSync}
              className="flex items-center gap-3 bg-[#1A1A1A] border border-[#333] px-6 py-4 rounded-none mb-4 cursor-pointer transition-all hover:border-[#FFD700] select-none w-full md:w-auto justify-center"
            >
              {syncStatus === 'SYNCING' ? (
                <>
                  <div className="w-4 h-4 rounded-full bg-amber-500 animate-ping"></div>
                  <span className="text-sm md:text-xl font-mono uppercase tracking-widest text-amber-400 font-bold">CUSBOONAYSIINAYA...</span>
                </>
              ) : syncStatus === 'ONLINE' ? (
                <>
                  <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm md:text-xl font-mono uppercase tracking-widest text-[#22C55E] font-bold">KADKA WA LIVE</span>
                </>
              ) : (
                <>
                  <div className="w-4 h-4 rounded-full bg-red-600 animate-pulse"></div>
                  <span className="text-sm md:text-xl font-mono uppercase tracking-widest text-red-500 font-bold">KHADKA KA MAQAN</span>
                </>
              )}
            </div>

            <div id="metadata-header-text" className="text-left md:text-right w-full font-mono text-xs md:text-sm">
              <div className="flex items-center gap-1.5 justify-start md:justify-end text-gray-500 uppercase font-black">
                <span>Goobta: Gobolka Bari</span>
              </div>
              <p className="text-gray-500 uppercase italic">Garowe, Soomaaliya</p>
              
              {/* Operator control panel */}
              <div className="mt-1 flex items-center gap-1 justify-start md:justify-end text-[#FFD700] text-xs font-bold uppercase">
                <span className="opacity-60">Hawlwadeenka:</span>
                <select 
                  id="operator-dropdown"
                  value={operator}
                  onChange={(e) => { setOperator(e.target.value); playSoundEffect(1000, 0.08); }}
                  className="bg-[#1A1A1A] text-[#FFD700] border border-[#333] text-[11px] px-2 py-0.5 font-bold focus:outline-none focus:border-[#FFD700] cursor-pointer rounded-none uppercase"
                >
                  <option value="Garaad Cali">Garaad Cali</option>
                  <option value="Nadiira Cali">Nadiira Cali</option>
                  <option value="Eng. Cabdi">Eng. Cabdi</option>
                  <option value="Xasan Barre">Xasan Barre</option>
                </select>
              </div>
            </div>
          </div>
        </header>

        {/* ALERTS MESSAGE - Renders when any metric falls beneath 50% */}
        {(biyaha < 50 || raashinka < 50 || tamarta < 50) && (
          <div id="tactical-panic-ticker" className="bg-[#2A0606] border-2 border-[#EF4444] p-3 mb-6 flex items-center justify-between text-xs font-mono tracking-wider animate-pulse uppercase">
            <div className="flex items-center gap-2 text-red-400">
              <ShieldAlert size={18} className="shrink-0" />
              <span>
                <strong>Digniin muhiim ah:</strong>
                {biyaha < 50 && ' [Biyaha ayaa aad u hooseeya]'}
                {raashinka < 50 && ' [Kaydka sillo raashinka waa ku dhow yahay inuu dhamaado]'}
                {tamarta < 50 && ' [Mashiinnada solar-ku waxay u baahan yihiin dayactir]'}
              </span>
            </div>
            <span className="bg-[#EF4444] text-black font-black px-1.5 py-0.2 hidden md:inline">HEER CAS</span>
          </div>
        )}

        {/* TRANSCEIVER WIRELESS SYNC LOADER VIEW */}
        {syncStatus === 'SYNCING' && (
          <div id="wireless-sync-layer" className="bg-black border-4 border-[#FFD700] p-6 mb-8 font-mono relative z-20">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-sm font-bold text-[#FFD700] uppercase tracking-widest flex items-center gap-2 animate-pulse">
                <RadioTower size={16} />
                ISKU-DHAWEYNTA TELEMETRY DIIWAANKAL GOBLKA BARI
              </h4>
              <span className="text-lg font-black text-[#FFD700]">{syncProgress}%</span>
            </div>
            
            <div className="w-full bg-[#1A1A1A] h-3 mb-3 border border-neutral-805 relative overflow-hidden">
              <div 
                className="h-full bg-[#FFD700] transition-all duration-300"
                style={{ width: `${syncProgress}%` }}
              ></div>
            </div>
            
            <div className="bg-[#050505] p-3 border border-[#222] min-h-[80px] max-h-[140px] overflow-y-auto text-[11px] text-green-400 space-y-1">
              {syncLogs.map((log_item, index) => (
                <div key={index} className="font-mono">{log_item}</div>
              ))}
              <div className="animate-pulse">_</div>
            </div>
          </div>
        )}

        {/* MAIN DISPLAY REGION */}
        <main id="kayd-main-viewport" className="flex-grow flex flex-col justify-between">
          
          {/* TAB 1: CORE DASHBOARD (Identical to reference structure) */}
          {activeTab === 'DASHBOARD' && (
            <div id="tab-dashboard-container" className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 animate-fade-in mb-8">
              
              {/* SECTION 1: BIYAHA PANEL */}
              <section 
                id="dashboard-water-section" 
                onClick={() => handleOpenAdjustment('BIYAHA')}
                className="border-t-2 border-[#F2F2F2] pt-6 flex flex-col justify-between group cursor-pointer hover:border-[#FFD700] transition-all duration-250 min-h-[220px]"
              >
                <div>
                  <h2 className="text-7xl md:text-8xl font-black mb-2 text-[#F2F2F2] flex items-baseline">
                    {biyaha}<span className="text-4xl text-[#FFD700] ml-1">%</span>
                  </h2>
                  <h3 className="text-xl font-bold text-[#FFD700] uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Droplets size={18} className="text-sky-400" />
                    BIYAHA
                  </h3>
                </div>
                <div>
                  <div className="w-full bg-[#151515] h-3 border border-[#333] mb-3 relative overflow-hidden">
                    <div className="h-full bg-sky-500 transition-all duration-500" style={{ width: `${biyaha}%` }}></div>
                  </div>
                  <p className="text-sm leading-tight text-gray-400">
                    Kaydka biyo-mareenka ee degmada ayaa ku dhow inuu buuxsamo. Qorshaha qaybinta waa mid deggan.
                  </p>
                </div>
              </section>

              {/* SECTION 2: RAASHINKA PANEL */}
              <section 
                id="dashboard-food-section" 
                onClick={() => handleOpenAdjustment('RAASHINKA')}
                className="border-t-2 border-[#F2F2F2] pt-6 flex flex-col justify-between group cursor-pointer hover:border-[#FFD700] transition-all duration-250 min-h-[220px]"
              >
                <div>
                  <h2 className="text-7xl md:text-8xl font-black mb-2 text-[#F2F2F2] flex items-baseline">
                    {raashinka}<span className="text-4xl text-[#FFD700] ml-1">%</span>
                  </h2>
                  <h3 className="text-xl font-bold text-[#FFD700] uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Package size={18} className="text-amber-500" />
                    RAASHINKA
                  </h3>
                </div>
                <div>
                  <div className="w-full bg-[#151515] h-3 border border-[#333] mb-3 relative overflow-hidden">
                    <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: `${raashinka}%` }}></div>
                  </div>
                  <p className="text-sm leading-tight text-gray-400">
                    Keydka hadhuudhka iyo bariiska ee bakhaarka weyn. Keenista xigta ayaa la filayaa muddo 12 casho ah.
                  </p>
                </div>
              </section>

              {/* SECTION 3: TAMARTA PANEL */}
              <section 
                id="dashboard-energy-section" 
                onClick={() => handleOpenAdjustment('TAMARTA')}
                className="border-t-2 border-[#F2F2F2] pt-6 flex flex-col justify-between group cursor-pointer hover:border-[#FFD700] transition-all duration-250 min-h-[220px]"
              >
                <div>
                  <h2 className="text-7xl md:text-8xl font-black mb-2 text-[#F2F2F2] flex items-baseline">
                    {tamarta}<span className="text-4xl text-[#FFD700] ml-1">%</span>
                  </h2>
                  <h3 className="text-xl font-bold text-[#FFD700] uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Zap size={18} className="text-rose-500" />
                    TAMARTA
                  </h3>
                </div>
                <div>
                  <div className="w-full bg-[#151515] h-3 border border-[#333] mb-3 relative overflow-hidden">
                    <div className="h-full bg-rose-500 transition-all duration-500" style={{ width: `${tamarta}%` }}></div>
                  </div>
                  <p className="text-sm leading-tight text-gray-400">
                    Batariyada cadceedda waxay ku shaqaynayaan awood dhexdhexaad ah. Kaydka naaftada waa mid xadidan.
                  </p>
                </div>
              </section>

            </div>
          )}

          {/* TAB 2: INTERACTIVE COORDINATE MATRIX MAP MAP */}
          {activeTab === 'MAP' && (
            <div id="tab-map-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 animate-fade-in font-mono">
              
              {/* Map grid itself (8 cols spacing on desktop) */}
              <div className="lg:col-span-7 flex flex-col border-2 border-neutral-800 bg-[#0E0E0E] p-4">
                <div className="flex justify-between items-center pb-2 mb-3 border-b border-neutral-900">
                  <span className="text-xs font-black text-[#FFD700] uppercase tracking-widest flex items-center gap-1.5">
                    <Map size={14} />
                    KHAARIIDADA DHEGEYSIGA GIRIIDKA
                  </span>
                  <span className="text-[11px] bg-neutral-900 text-[#FFD700] px-2 py-0.5 border border-neutral-800">
                    KULANKA GIRIIDKA: [{selectedCoord}]
                  </span>
                </div>

                {/* 10x10 Tactical Grid Matrix representation */}
                <div id="tactical-matrix-body" className="grid grid-cols-10 gap-1 bg-[#121212] p-1.5 border border-neutral-800 select-none text-center">
                  {cols.flatMap((col_letter) => 
                    rows.map((row_num) => {
                      const calculatedCoord = `${col_letter}${row_num}`;
                      const matchedItem = mapLocations[calculatedCoord];
                      const isSelectedCell = selectedCoord === calculatedCoord;

                      return (
                        <div
                          key={calculatedCoord}
                          onClick={() => { setSelectedCoord(calculatedCoord); playSoundEffect(1200, 0.05); }}
                          className={`aspect-square relative cursor-pointer text-[10px] font-bold flex items-center justify-center border transition-all duration-120
                            ${isSelectedCell ? 'bg-[#FFD700] text-black border-white ring-2 ring-black font-extrabold' : 
                              matchedItem?.type === 'water' ? 'bg-[#1a2d3d] text-sky-400 border-sky-900 hover:bg-sky-900' :
                              matchedItem?.type === 'food' ? 'bg-[#2b2111] text-amber-500 border-amber-900 hover:bg-amber-900' :
                              matchedItem?.type === 'energy' ? 'bg-[#30161a] text-rose-500 border-rose-900 hover:bg-rose-900' :
                              matchedItem?.type === 'military' ? 'bg-[#221a30] text-purple-400 border-purple-900 hover:bg-purple-900' :
                              matchedItem?.type === 'admin' ? 'bg-[#122416] text-green-400 border-green-900 hover:bg-green-905' :
                              'bg-[#090909] text-neutral-700 border-neutral-900 hover:bg-neutral-800 hover:text-neutral-300'
                            }
                          `}
                          title={`${calculatedCoord}: ${matchedItem ? matchedItem.name : 'Ma jiro'}`}
                        >
                          <span className="tracking-tighter">{calculatedCoord}</span>
                          {matchedItem && !isSelectedCell && (
                            <span className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-pulse"></span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Grid legend indicators */}
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] text-gray-500 border-t border-neutral-900 pt-3 justify-center uppercase">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-sky-500 inline-block"></span> Biyo</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-amber-500 inline-block"></span> Rations</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-rose-500 inline-block"></span> Solar</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-green-500 inline-block"></span> Maareynta</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-purple-500 inline-block"></span> Isgaarsiin</span>
                </div>
              </div>

              {/* Coordinates details section (5 cols spacing on desktop) */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                
                {/* Specific selected coordinate details */}
                <div className="border-2 border-neutral-800 bg-[#0E0E0E] p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-black uppercase text-[#FFD700] tracking-widest border-b border-neutral-900 pb-2 mb-3 flex items-center gap-2">
                      <MapPin size={14} />
                      XOGTA GOOBTA DIGTOON-KA
                    </h4>

                    {mapLocations[selectedCoord] ? (
                      <div className="space-y-3">
                        <div className="flex justify-between border-b border-neutral-900 pb-1.5">
                          <span className="text-xs text-gray-500 uppercase">KULANKA:</span>
                          <span className="text-xs text-white font-black">{selectedCoord}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-500 uppercase block mb-1">MAGACA GOOBTA GOBOLEEDKA:</span>
                          <span className="text-sm text-white font-extrabold uppercase leading-tight">{mapLocations[selectedCoord].name}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 border-t border-neutral-900 pt-2 pb-2">
                          <div>
                            <span className="text-[10px] text-gray-500 block uppercase">NOOCA ASSET:</span>
                            <span className="text-xs text-[#FFD700] font-bold uppercase">{mapLocations[selectedCoord].type}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 block uppercase">QADARKA/METER-KA:</span>
                            <span className="text-xs text-[#FFD700] font-bold uppercase">{mapLocations[selectedCoord].metric}</span>
                          </div>
                        </div>
                        <div className="border-t border-neutral-900 pt-2 text-[11px]">
                          <span className="text-[10px] text-gray-500 block uppercase">WARBIXINTA XAALADDA:</span>
                          <p className="text-gray-300 italic">{mapLocations[selectedCoord].status}</p>
                        </div>
                        <p className="text-[10px] text-gray-600 border-t border-neutral-900 pt-2">
                          La xaqiijiyay dhowaan: <strong>{mapLocations[selectedCoord].reporter}</strong>
                        </p>
                      </div>
                    ) : (
                      <div className="py-12 text-center text-gray-600">
                        <p className="text-sm">Xogta Giriidhka [{selectedCoord}] waa madhan tahay.</p>
                        <p className="text-[11px] mt-1">Diiwaangeli calaamad cusub ama dooro goob kale.</p>
                      </div>
                    )}
                  </div>

                  {/* Remove pin trigger */}
                  {mapLocations[selectedCoord] && (
                    <button
                      onClick={() => {
                        const nextPins = { ...mapLocations };
                        delete nextPins[selectedCoord];
                        setMapLocations(nextPins);
                        playSoundEffect(250, 0.4, 'sawtooth');
                        // Log removal
                        const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3';
                        setLogs(prev => [
                          {
                            id: 'remove-log-' + Date.now().toString() + '-' + Math.random().toString(36).substring(2, 9),
                            time: nowStr,
                            title: `CALAAMAD LA TIRTIRAY [${selectedCoord}]`,
                            desc: 'Calaamadda ayaa laga saaray nidaamka offline-ka ah ee goobta.',
                            user: operator,
                            type: 'warn'
                          },
                          ...prev
                        ]);
                      }}
                      className="w-full bg-[#2a0c0c] hover:bg-red-950 text-red-400 hover:text-white border border-[#500] py-2 mt-4 text-[11px] font-bold uppercase tracking-widest cursor-pointer transition-all"
                    >
                      XAYAYSIINTA TIRTIR
                    </button>
                  )}
                </div>

                {/* Form to submit a new map coordinator beacon */}
                {!mapLocations[selectedCoord] && (
                  <form onSubmit={registerNewCoordinateMarker} className="border border-[#FFD700]/30 bg-[#0E0E0E] p-4 flex flex-col font-mono text-xs">
                    <h4 className="text-xs font-black text-[#FFD700] uppercase tracking-widest mb-3 flex items-center gap-1.5">
                      <PlusCircle size={14} />
                      DIIWAANGELI KULANKA [{selectedCoord}]
                    </h4>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-gray-500 uppercase mb-1">Magaca Goobta</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="t.b. Bakhaarka waqooyi"
                          value={tempLocationName}
                          onChange={(e) => setTempLocationName(e.target.value)}
                          className="w-full bg-[#1A1A1A] text-white border border-neutral-800 px-3 py-2 focus:outline-none focus:border-[#FFD700] uppercase placeholder-neutral-600 rounded-none text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] text-gray-500 uppercase mb-1">Nooca Qaybta</label>
                          <select 
                            value={tempLocationType}
                            onChange={(e) => setTempLocationType(e.target.value as any)}
                            className="w-full bg-[#1A1A1A] text-white border border-neutral-800 px-2 py-2 focus:outline-none focus:border-[#FFD700] uppercase rounded-none text-xs"
                          >
                            <option value="water">Biyo</option>
                            <option value="food">Rations</option>
                            <option value="energy">Solar</option>
                            <option value="military">Isgaarsiin</option>
                            <option value="admin">Maareynta</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] text-gray-500 uppercase mb-1">Meter Readout</label>
                          <input 
                            type="text" 
                            placeholder="t.b. 12,000L / CAADI"
                            value={tempLocationMetric}
                            onChange={(e) => setTempLocationMetric(e.target.value)}
                            className="w-full bg-[#1A1A1A] text-white border border-neutral-800 px-3 py-2 focus:outline-none focus:border-[#FFD700] uppercase placeholder-neutral-600 rounded-none text-xs"
                          />
                        </div>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full bg-[#FFD700] text-black hover:bg-white py-2.5 mt-2 font-black uppercase text-xs tracking-wider transition-colors cursor-pointer rounded-none"
                      >
                        XAQIJI COORDS KHARIIDADA
                      </button>
                    </div>
                  </form>
                )}

              </div>

            </div>
          )}

          {/* TAB 3: RADIO COMMS & P2P MESSAGES FEEDS */}
          {activeTab === 'MESSAGES' && (
            <div id="tab-messages-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 animate-fade-in font-mono">
              
              {/* Message Generator Form (5 columns) */}
              <form onSubmit={postNewMessage} className="lg:col-span-5 border-2 border-neutral-800 bg-[#0E0E0E] p-5 flex flex-col justify-between text-xs">
                <div>
                  <h4 className="text-xs font-black text-[#FFD700] uppercase tracking-widest border-b border-neutral-900 pb-2 mb-4 flex items-center gap-1.5">
                    <RadioTower size={16} className="animate-pulse" />
                    BILAAW FARRIIN RAADIYOW SSB
                  </h4>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] text-gray-500 uppercase mb-1">Mowjada Isgaarsiinta</label>
                      <select 
                        value={draftChannel} 
                        onChange={(e) => setDraftChannel(e.target.value)}
                        className="w-full bg-[#1A1A1A] text-white border border-neutral-800 p-2 focus:border-[#FFD700] focus:outline-none uppercase font-black rounded-none"
                      >
                        <option value="SSB Radio 7.15 MHz">SSB Radio 7.15 MHz (Local Net)</option>
                        <option value="VHF CH-16 (Coastguard)">VHF CH-16 (Maritime Guard)</option>
                        <option value="HF Military 14.225 MHz">HF Military 14.225 MHz (Tactical)</option>
                        <option value="SATELLITE EMERGENCY">SATELLITE (Emergency Emergency)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-gray-500 uppercase mb-1">Qaataha (Recipient)</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Qardho / Dhamaan" 
                          value={draftTo}
                          onChange={(e) => setDraftTo(e.target.value)}
                          className="w-full bg-[#1A1A1A] text-white border border-neutral-800 px-3 py-2 focus:border-[#FFD700] focus:outline-none placeholder-neutral-600 uppercase rounded-none text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-gray-500 uppercase mb-1">Heerka Degdegga</label>
                        <select 
                          value={draftUrgency} 
                          onChange={(e) => setDraftUrgency(e.target.value as any)}
                          className="w-full bg-[#1A1A1A] text-white border border-neutral-800 p-2 focus:border-[#FFD700] focus:outline-none uppercase font-black rounded-none"
                        >
                          <option value="FAHMAN" className="text-sky-400">FAHMAN / INFO</option>
                          <option value="DIGTOONI" className="text-amber-500">DIGTOONI / ALERT</option>
                          <option value="NOLOL" className="text-red-500">NOLOL / SOS</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-gray-500 uppercase mb-1">Fariinta (Max 140 Xaraf)</label>
                      <textarea 
                        maxLength={140}
                        rows={5}
                        required
                        placeholder="Qor halkan fariinta raadiyaha ee tactical-ka ah oo ku saabsan biyaha, cuntada ama amniga..."
                        value={draftText}
                        onChange={(e) => setDraftText(e.target.value)}
                        className="w-full bg-[#1A1A1A] text-white border border-neutral-800 p-3 focus:border-[#FFD700] focus:outline-none placeholder-neutral-605 uppercase leading-normal text-xs rounded-none"
                      ></textarea>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#FFD700] text-black hover:bg-white py-3.5 mt-6 font-black uppercase text-sm tracking-widest transition-all cursor-pointer rounded-none"
                >
                  DIR / KALA SHAANDHEE FARIINTA
                </button>
              </form>

              {/* Feed lists (7 columns) */}
              <div className="lg:col-span-7 flex flex-col justify-between border-2 border-neutral-800 bg-[#0A0A0A] p-5 min-h-[400px]">
                <div>
                  <div className="flex justify-between items-center border-b border-neutral-900 pb-2 mb-4">
                    <span className="text-xs font-black text-[#FFD700] uppercase tracking-widest flex items-center gap-1.5">
                      <MessageSquare size={14} />
                      WARBIXINNADA RAADIYAHA GOOBOLEEDKA
                    </span>
                    <span className="text-[10px] text-gray-500">Mowjad: HF Active</span>
                  </div>

                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                    {messages.map((item) => (
                      <div key={item.id} className="bg-[#0E0E0E] p-4 border border-neutral-800 text-xs text-left">
                        <div className="flex justify-between items-center mb-2 border-b border-neutral-900 pb-1.5">
                          <span className="text-[#FFD700] font-black uppercase text-xs">
                            {item.from} ➔ {item.to}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] px-2 py-0.5 font-bold uppercase ${
                              item.urgency === 'NOLOL' ? 'bg-[#EF4444] text-white' : 
                              item.urgency === 'DIGTOONI' ? 'bg-[#D97706] text-white' : 'bg-neutral-800 text-sky-400'
                            }`}>
                              {item.urgency}
                            </span>
                            
                            <span className={`text-[10px] font-bold uppercase ${item.status === 'sent' ? 'text-[#22C55E]' : 'text-amber-500 animate-pulse'}`}>
                              {item.status === 'sent' ? '✓ SENT' : '✦ OFF-BOX'}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-gray-300 uppercase font-mono tracking-wide leading-relaxed break-words">{item.text}</p>
                        
                        <div className="mt-3 text-[10px] text-gray-500 flex justify-between pt-1.5 border-t border-neutral-900">
                          <span>Khatka: {item.channel}</span>
                          <span>Saacada: {item.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-gray-600 text-center leading-relaxed mt-4">
                  * Fariimaha leh astaanta <strong className="text-amber-500">✦ OFF-BOX</strong> waxay u baahan yihiin inaad gujiso <strong>CUSBOONAYSIIN</strong> si loogu gudbiyo mowjadaha SSB.
                </p>
              </div>

            </div>
          )}

          {/* SHARED ASSET INDICATORS ROW (Renders on all views to make sure dashboard controls stay accessible info-dense!) */}
          <div id="logs-and-journal-block" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4 font-mono text-xs">
            
            {/* Real-time Logger Stream (7 cols spacing on desktop) */}
            <div className="lg:col-span-7 border-2 border-neutral-800 bg-[#0E0E0E] p-4 flex flex-col justify-between">
              <div className="flex justify-between items-center border-b border-neutral-900 pb-2 mb-3">
                <span className="text-xs font-black text-[#FFD700] uppercase tracking-widest flex items-center gap-2">
                  <Database size={14} />
                  KAYD_OPERATION_LOG_JOURNAL
                </span>
                <span className="text-[10px] text-gray-500">BUFFER: 256KB SECURE SSD</span>
              </div>

              <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1">
                {logs.map((log) => (
                  <div key={log.id} className="flex-col md:flex-row flex justify-between border-b border-neutral-900 pb-2 last:border-b-0 gap-1 md:gap-4 md:items-start text-[11px] text-left">
                    <div className="flex items-start gap-2.5">
                      <span className={`w-2 h-2 mt-1.5 rounded-none shrink-0 ${log.type === 'success' ? 'bg-[#22C55E]' : log.type === 'warn' ? 'bg-[#EF4444]' : 'bg-[#D97706]'}`}></span>
                      <div>
                        <span className="text-white font-extrabold uppercase block text-xs">{log.title}</span>
                        <p className="text-gray-400 text-[11px] leading-tight mt-0.5 uppercase">{log.desc}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 mt-1 md:mt-0 flex gap-2 justify-end items-center">
                      <span className="bg-neutral-900 text-neutral-400 px-1.5 text-[9px] uppercase font-bold">{log.user}</span>
                      <span className="text-gray-500 text-[10px]">{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-neutral-900 flex justify-between items-center text-[10px] text-gray-500">
                <span>Diiwaangelintaan waxaa lagu kaydiyaa gudaha unuggaan.</span>
                <button 
                  onClick={() => {
                    if (confirm('Ma rabtaa in aad nadiifiso diiwaanka xogta gacanta?')) {
                      setLogs([]);
                    }
                  }}
                  className="text-red-500 hover:underline hover:text-red-400 font-bold uppercase bg-transparent border-none cursor-pointer"
                >
                  NADIIFI LOGS
                </button>
              </div>
            </div>

            {/* Quick district switches (5 cols spacing on desktop) */}
            <div className="lg:col-span-5 border bg-[#0E0E0E] border-neutral-800 p-4 flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-[#FFD700] uppercase tracking-widest block mb-1">MOWJADAHA ISGAARSINTA GOBOLEEDKA</span>
                <p className="text-gray-500 leading-tight text-[11px] mb-4 uppercase">
                  Dooro degmada si aad u eegto heerarka kala duwan ee biyaha, cuntada iyo korontada loo xilsaaray.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button 
                  type="button"
                  onClick={() => { setBiyaha(88); setRaashinka(62); setTamarta(41); playSoundEffect(1500, 0.1); }}
                  className="bg-[#151515] hover:bg-neutral-800 text-white border border-neutral-800 py-2.5 font-bold uppercase text-[11px] cursor-pointer focus:border-[#FFD700] transition-all"
                >
                  GAROWE HQ
                </button>
                <button 
                  type="button"
                  onClick={() => { setBiyaha(35); setRaashinka(28); setTamarta(80); playSoundEffect(1500, 0.1); }}
                  className="bg-[#151515] hover:bg-neutral-800 text-white border border-neutral-800 py-2.5 font-bold uppercase text-[11px] cursor-pointer focus:border-[#FFD700] transition-all"
                >
                  QARDHO RIDGE
                </button>
                <button 
                  type="button"
                  onClick={() => { setBiyaha(92); setRaashinka(75); setTamarta(18); playSoundEffect(1500, 0.1); }}
                  className="bg-[#151515] hover:bg-neutral-800 text-white border border-neutral-800 py-2.5 font-bold uppercase text-[11px] cursor-pointer focus:border-[#FFD700] transition-all"
                >
                  BOSASO RELAY
                </button>
                <button 
                  type="button"
                  onClick={() => { setBiyaha(48); setRaashinka(90); setTamarta(55); playSoundEffect(1500, 0.1); }}
                  className="bg-[#151515] hover:bg-neutral-800 text-white border border-neutral-800 py-2.5 font-bold uppercase text-[11px] cursor-pointer focus:border-[#FFD700] transition-all"
                >
                  EYL SEAPORT
                </button>
              </div>
            </div>

          </div>

          {activeTab === 'FILES' && (
            <div id="tab-files-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 animate-fade-in font-mono text-xs">
              
              {/* Column 1: File Browser (4 cols) */}
              <div className="lg:col-span-4 border-2 border-neutral-800 bg-[#0E0E0E] p-4 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="text-xs font-black text-[#FFD700] uppercase tracking-widest border-b border-neutral-900 pb-2 mb-4 flex items-center gap-1.5">
                    <FolderOpen size={16} />
                    KAYDKA FIILYADA OPERATIONAL-KA
                  </h4>

                  {/* File List */}
                  <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                    {appFiles.map((file) => {
                      const isSelected = selectedFileId === file.id;
                      return (
                        <div
                          key={file.id}
                          onClick={() => { setSelectedFileId(file.id); playSoundEffect(1100, 0.08); }}
                          className={`p-3 border cursor-pointer select-none text-left transition-all relative ${
                            isSelected 
                              ? 'bg-[#FFD700] border-white text-black font-extrabold' 
                              : 'bg-[#090909] border-neutral-850 text-gray-300 hover:bg-neutral-800'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <FileText size={14} className={isSelected ? 'text-black' : 'text-[#FFD700]'} />
                            <span className="truncate uppercase font-bold tracking-tight text-[11px]">{file.name}</span>
                          </div>
                          
                          <div className="flex justify-between items-center text-[9px] opacity-70 border-t border-neutral-900/30 pt-1 mt-1">
                            <span>SAYSKA: {file.size}</span>
                            <span>SAACADDA: {file.updatedAt}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Form to create a new file */}
                <div className="border border-neutral-800 bg-[#070707] p-3 text-left">
                  <span className="text-[10px] font-black text-[#FFD700] uppercase tracking-widest block mb-1.5">MASHIINKA FAYLAL DEGEED</span>
                  
                  <div className="space-y-2">
                    <div>
                      <input 
                        type="text"
                        placeholder="magaca_faylka.txt"
                        value={newFileName}
                        onChange={(e) => setNewFileName(e.target.value)}
                        className="w-full bg-[#151515] text-white border border-neutral-800 px-2 py-1.5 text-xs focus:outline-none focus:border-[#FFD700] uppercase placeholder-neutral-700 rounded-none text-[11px]"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-1.5">
                      <select
                        value={newFileType}
                        onChange={(e) => setNewFileType(e.target.value as any)}
                        className="bg-[#151515] text-white border border-neutral-800 px-1.5 py-1.5 focus:outline-none focus:border-[#FFD700] uppercase rounded-none text-[10px]"
                      >
                        <option value="qoraal">TEXT (.TXT)</option>
                        <option value="tixraac">SOP (.TXT)</option>
                        <option value="shaxda">DATA (.JSON)</option>
                      </select>
                      
                      <button
                        type="button"
                        onClick={() => {
                          if (!newFileName.trim()) return;
                          let fixedName = newFileName.trim().replace(/\s+/g, '_');
                          if (!fixedName.includes('.')) {
                            fixedName += newFileType === 'shaxda' ? '.json' : '.txt';
                          }

                          const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3';
                          const sizeEst = `${(Math.random() * 2 + 0.5).toFixed(1)} KB`;
                          
                          const newFileObj: TacticalFile = {
                            id: 'file-' + Date.now().toString(),
                            name: fixedName,
                            size: sizeEst,
                            type: newFileType,
                            updatedAt: nowStr,
                            operator: operator,
                            content: newFileType === 'shaxda' ? '{\n  "station": "",\n  "status": "active"\n}' : 'DIIWAANKA MAAMULKA CUSUB:\n\nQor faahfaahinta ddiwanka la xiriira qorshayaasha offline-ka ah...'
                          };

                          setAppFiles(prev => [...prev, newFileObj]);
                          setSelectedFileId(newFileObj.id);
                          setNewFileName('');

                          setLogs(prev => [
                            {
                              id: 'create-file-' + Date.now().toString(),
                              time: nowStr,
                              title: `FAYL CUSUB CUSBOONAYSIYAY`,
                              desc: `Faylka ${fixedName} ayaa lagu kaydiyay nidaamka offline-ka ah.`,
                              user: operator,
                              type: 'success'
                            },
                            ...prev
                          ]);

                          playSoundEffect(1450, 0.2, 'sine');
                        }}
                        className="bg-[#FFD700] text-black hover:bg-white font-extrabold uppercase transition-colors text-[10px] rounded-none py-1.5"
                      >
                        XAQIIJI FAYL
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Column 2: File Editor (8 cols) */}
              <div className="lg:col-span-8 border-2 border-neutral-800 bg-[#0A0A0A] p-5 flex flex-col justify-between min-h-[460px]">
                {(() => {
                  const activeFile = appFiles.find(f => f.id === selectedFileId);
                  
                  if (!activeFile) {
                    return (
                      <div className="flex-grow flex flex-col justify-center items-center text-center text-gray-500 py-24">
                        <p className="text-sm">Faylna ma doorna ama fiilyadu waa madhan yihiin.</p>
                      </div>
                    );
                  }

                  return (
                    <div className="flex-grow flex flex-col justify-between h-full">
                      <div className="flex-grow flex flex-col mb-4">
                        <div className="flex justify-between items-center mb-3 pb-2 border-b border-neutral-900">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] bg-neutral-900 border border-neutral-800 text-[#FFD700] px-2 py-0.5 uppercase font-bold">
                              {activeFile.type === 'qoraal' ? 'TEXT' : activeFile.type === 'tixraac' ? 'PROTOCOL' : 'DATA'}
                            </span>
                            <span className="text-white font-black uppercase text-xs tracking-tight">{activeFile.name}</span>
                          </div>
                          <span className="text-[10px] text-gray-500 uppercase">La diyaariyay: {activeFile.operator}</span>
                        </div>

                        {/* Live Text Area editor */}
                        <div className="flex-grow relative border border-neutral-800 bg-[#070707] p-2">
                          <textarea
                            value={editedContent}
                            onChange={(e) => setEditedContent(e.target.value)}
                            className="w-full h-[280px] bg-transparent text-green-400 font-mono text-xs focus:outline-none resize-none leading-relaxed p-2 uppercase placeholder-neutral-800"
                            placeholder="Qor ama wax ka badal qoraallada faylka..."
                          />
                        </div>
                      </div>

                      {/* Action trigger buttons */}
                      <div className="flex justify-between items-center border-t border-neutral-900 pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`Ma hubtaa in aad rabto in aad tirtirto faylka ${activeFile.name}?`)) {
                              const nextFiles = appFiles.filter(f => f.id !== activeFile.id);
                              setAppFiles(nextFiles);
                              
                              if (nextFiles.length > 0) {
                                setSelectedFileId(nextFiles[0].id);
                              }
                              
                              const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3';
                              setLogs(prev => [
                                {
                                  id: 'delete-file-' + Date.now().toString(),
                                  time: nowStr,
                                  title: `FAYL LA TIRTIRAY`,
                                  desc: `Faylka ${activeFile.name} la tirtiray nidaamka unugga.`,
                                  user: operator,
                                  type: 'warn'
                                },
                                ...prev
                              ]);

                              playSoundEffect(200, 0.4, 'sawtooth');
                            }
                          }}
                          className="bg-transparent text-red-500 hover:text-red-400 font-bold uppercase tracking-wider text-[11px] hover:underline cursor-pointer border-none flex items-center gap-1.5"
                        >
                          <Trash2 size={13} />
                          TIRTIR FAYLKA
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            // Save file
                            setAppFiles(prev => prev.map(f => f.id === activeFile.id ? { 
                              ...f, 
                              content: editedContent,
                              updatedAt: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3',
                              operator: operator
                            } : f));

                            const nowStr = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }) + ' GMT+3';
                            setLogs(prev => [
                              {
                                  id: 'save-file-' + Date.now().toString(),
                                  time: nowStr,
                                  title: `FAYL LA BADALAY`,
                                  desc: `Isbaddel kumeelgaar ah ayaa lagu sameeyay faylka ${activeFile.name}.`,
                                  user: operator,
                                  type: 'info'
                              },
                              ...prev
                            ]);

                            playSoundEffect(1200, 0.15, 'triangle');
                          }}
                          className="bg-[#FFD700] text-black hover:bg-white px-6 py-2.5 font-black uppercase text-xs tracking-wider transition-colors cursor-pointer rounded-none flex items-center gap-1.5"
                        >
                          <Save size={13} />
                          KAYDI FAYLKA
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>
          )}

        </main>

        {/* BRUTALIST GRID FOOTER INTERACTS (Perfect reproduction of Design HTML layout!) */}
        <footer id="kayd-footer-view" className="mt-10 md:mt-12 flex flex-col md:flex-row justify-between items-stretch md:items-end border-t border-[#333] pt-6 md:pt-8 gap-6">
          
          {/* Tabs navigation controls */}
          <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-start">
            
            <div 
              onClick={() => { setActiveTab('DASHBOARD'); playSoundEffect(400, 0.15, 'triangle'); }}
              className={`group cursor-pointer select-none transition-all ${activeTab === 'DASHBOARD' ? 'opacity-100 scale-100' : 'opacity-40 hover:opacity-80'}`}
            >
              <p className="text-xs text-gray-500 mb-1 tracking-widest font-mono">01</p>
              <p className="text-2xl font-black uppercase text-[#F2F2F2] group-hover:text-[#FFD700] transition-colors tracking-tight">DASHBOORKA</p>
            </div>

            <div 
              onClick={() => { setActiveTab('MAP'); playSoundEffect(400, 0.15, 'triangle'); }}
              className={`group cursor-pointer select-none transition-all ${activeTab === 'MAP' ? 'opacity-100 scale-100' : 'opacity-40 hover:opacity-80'}`}
            >
              <p className="text-xs text-gray-500 mb-1 tracking-widest font-mono">02</p>
              <p className="text-2xl font-black uppercase text-[#F2F2F2] group-hover:text-[#FFD700] transition-colors tracking-tight">KHARIIDADA</p>
            </div>

            <div 
              onClick={() => { setActiveTab('MESSAGES'); playSoundEffect(400, 0.15, 'triangle'); }}
              className={`group cursor-pointer select-none transition-all ${activeTab === 'MESSAGES' ? 'opacity-100 scale-100' : 'opacity-40 hover:opacity-80'}`}
            >
              <p className="text-xs text-gray-500 mb-1 tracking-widest font-mono">03</p>
              <p className="text-2xl font-black uppercase text-[#F2F2F2] group-hover:text-[#FFD700] transition-colors tracking-tight">
                FARRIIMAHA
                {messages.filter(m => m.status === 'queued').length > 0 && (
                  <span className="ml-1.5 text-xs bg-[#FFD700] text-black px-1.5 font-bold font-mono">
                    {messages.filter(m => m.status === 'queued').length}
                  </span>
                )}
              </p>
            </div>

            <div 
              onClick={() => { setActiveTab('FILES'); playSoundEffect(400, 0.15, 'triangle'); }}
              className={`group cursor-pointer select-none transition-all ${activeTab === 'FILES' ? 'opacity-100 scale-100' : 'opacity-40 hover:opacity-80'}`}
            >
              <p className="text-xs text-gray-500 mb-1 tracking-widest font-mono">04</p>
              <p className="text-2xl font-black uppercase text-[#F2F2F2] group-hover:text-[#FFD700] transition-colors tracking-tight">FIILLYADA</p>
            </div>

          </div>

          {/* Sync control button and LATEST timestamp display */}
          <div className="text-left md:text-right flex flex-col md:flex-row items-start md:items-end md:justify-end gap-6">
            
            <div className="text-left md:text-right font-mono text-[11px] md:text-xs">
              <p className="text-[10px] text-gray-500 mb-1 tracking-widest uppercase">CUSBOONAYSIINTII UGU DAMBAYSAY</p>
              <p className="text-sm md:text-lg font-black text-white">{lastSyncTime}</p>
            </div>

            <button 
              onClick={initiateSync}
              disabled={syncStatus === 'SYNCING'}
              className="bg-[#FFD700] text-black hover:bg-white px-10 py-4 font-black text-lg uppercase tracking-tighter transition-all cursor-pointer rounded-none active:scale-95 disabled:bg-neutral-800 disabled:text-neutral-500 flex items-center justify-center gap-1.5 select-none w-full md:w-auto"
            >
              <RefreshCw className={syncStatus === 'SYNCING' ? 'animate-spin' : ''} size={18} />
              CUSBOONAYSIIN
            </button>

          </div>

        </footer>

      </div>

      {/* FLOATING DIALOG OVERLAY: Resource adjustments */}
      {adjustingResource && (
        <div id="adjustment-dialog-modal" className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 animate-fade-in backdrop-blur-sm">
          <div id="adjustment-inner-modal" className="w-full max-w-[440px] bg-[#0E0E0E] text-[#F2F2F2] border-4 border-[#FFD700] p-6 font-mono text-xs shadow-[0_0_80px_rgba(255,215,0,0.25)] text-left">
            
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3 mb-4">
              <h3 className="text-sm font-black text-[#FFD700] uppercase tracking-widest flex items-center gap-2">
                <Sliders size={16} />
                MAREYNTA REER {adjustingResource}
              </h3>
              <button 
                onClick={() => { setAdjustingResource(null); playSoundEffect(700, 0.1); }}
                className="text-neutral-500 hover:text-white border-none bg-transparent cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              
              <div className="bg-[#121212] p-4 text-center border border-neutral-900">
                <span className="text-[10px] text-gray-500 block uppercase mb-1">HEERKA HADA LA QORAY</span>
                <span className="text-5xl font-black text-white">{adjustmentValue}%</span>
              </div>

              {/* Slider selector input */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] text-gray-500">
                  <span>SULI / HOOSE</span>
                  <span>BUUXO / KAAMIL</span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={adjustmentValue}
                  onChange={(e) => { setAdjustmentValue(Number(e.target.value)); playSoundEffect(800 + (Number(e.target.value) * 3), 0.04); }}
                  className="w-full accent-[#FFD700] bg-neutral-800 cursor-pointer h-1.5"
                />
              </div>

              {/* Offset shortcuts */}
              <div className="grid grid-cols-4 gap-2">
                <button type="button" onClick={() => applyQuickOffset(-10)} className="bg-neutral-900 border border-neutral-800 py-2 hover:bg-neutral-800 text-red-400 font-extrabold cursor-pointer">-10%</button>
                <button type="button" onClick={() => applyQuickOffset(-2)} className="bg-neutral-900 border border-neutral-800 py-2 hover:bg-neutral-800 text-red-300 font-extrabold cursor-pointer">-2%</button>
                <button type="button" onClick={() => applyQuickOffset(2)} className="bg-neutral-900 border border-neutral-800 py-2 hover:bg-neutral-800 text-emerald-300 font-extrabold cursor-pointer">+2%</button>
                <button type="button" onClick={() => applyQuickOffset(10)} className="bg-neutral-900 border border-neutral-800 py-2 hover:bg-neutral-800 text-emerald-400 font-extrabold cursor-pointer">+10%</button>
              </div>

              {/* Reason edit */}
              <div>
                <label className="block text-[10px] text-gray-500 uppercase mb-1.5">SABABTA ISBEDELKA</label>
                <input 
                  type="text" 
                  placeholder="t.b. Baabuur siday cunto ayaa yimid"
                  value={adjustmentReason}
                  onChange={(e) => setAdjustmentReason(e.target.value)}
                  className="w-full bg-[#1A1A1A] text-white border border-neutral-800 px-3 py-2 text-xs focus:outline-none focus:border-[#FFD700] uppercase rounded-none"
                />
              </div>

              <div className="border-t border-neutral-900 pt-4 mt-2 flex gap-3">
                <button 
                  type="button"
                  onClick={() => { setAdjustingResource(null); playSoundEffect(600, 0.1); }}
                  className="w-1/3 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-gray-500 py-2.5 hover:text-white font-bold uppercase cursor-pointer"
                >
                  KA NOQO
                </button>
                <button 
                  type="button"
                  onClick={commitAdjustmentValue}
                  className="w-2/3 bg-[#FFD700] text-black hover:bg-white py-2.5 font-black uppercase tracking-widest cursor-pointer transition-colors"
                >
                  KAYDI ISBADDELKA
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
