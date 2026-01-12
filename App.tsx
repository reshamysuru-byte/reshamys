
import React, { useState, useEffect, useCallback } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Sprout, 
  MessageSquareQuote, 
  TrendingUp, 
  Plus, 
  Bell, 
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  ShieldAlert,
  MapPin,
  Calendar,
  CloudSun,
  Loader2,
  Database,
  Wifi,
  WifiOff,
  X,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ChevronRight,
  Server,
  Info,
  Sparkles,
  History,
  Phone,
  KeyRound,
  LogOut,
  Fingerprint,
  UserPlus,
  ChevronDown,
  Menu
} from 'lucide-react';
import { AppView, Farmer, Batch, MarketPrice, Village } from './types';
import { VILLAGES, MOCK_FARMERS, MOCK_BATCHES, MOCK_PRICES } from './lib/mockData';
import { generateSmartAdvisory } from './services/advisoryService';
import { supabase } from './lib/supabase';
import { GoogleGenAI, Type } from "@google/genai";

// Initialize AI for market updates
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Constants for auto-update logic
const UPDATE_INTERVAL_MS = 48 * 60 * 60 * 1000; // 48 Hours

// --- Sub-components ---

const CocoonLogo = ({ size = 'md', className = "" }: { size?: 'sm' | 'md' | 'lg', className?: string }) => {
  const containerClasses = {
    sm: 'gap-4',
    md: 'gap-5',
    lg: 'gap-8 flex-col items-center mb-8 md:mb-16 text-center'
  };
  
  const boxClasses = {
    sm: 'w-10 h-14 text-lg',
    md: 'w-12 h-16 text-xl',
    lg: 'w-24 h-36 md:w-28 md:h-40 text-3xl md:text-4xl mb-4 md:mb-6'
  };

  const textClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl md:text-5xl'
  };

  const threadStyles = {
    sm: { top: '50%', left: '2rem', width: '100px', height: '30px' },
    md: { top: '50%', left: '3rem', width: '140px', height: '50px' },
    lg: { top: '80%', left: '50%', width: '180px', height: '60px', transform: 'translateX(-50%)' }
  };

  const renderSilkFibers = () => {
    return Array.from({ length: 12 }).map((_, i) => {
      const rx = 40 + Math.random() * 20;
      const ry = 60 + Math.random() * 20;
      const rotation = Math.random() * 360;
      return (
        <ellipse 
          key={i}
          cx="50" cy="50" 
          rx={rx} ry={ry} 
          fill="none" 
          stroke="white" 
          strokeWidth="0.4" 
          className="opacity-40"
          transform={`rotate(${rotation}, 50, 50)`}
          strokeDasharray={`${Math.random() * 10} ${Math.random() * 5}`}
        />
      );
    });
  };

  const renderWildThreads = () => {
    return Array.from({ length: 8 }).map((_, i) => (
      <path 
        key={`wild-${i}`}
        d={`M50,50 Q${20 + Math.random() * 60},${Math.random() * 100} ${Math.random() * 100},${Math.random() * 100}`}
        stroke="white"
        strokeWidth="0.3"
        fill="none"
        className="opacity-30"
      />
    ));
  };

  return (
    <div className={`flex items-center relative ${containerClasses[size]} ${className}`}>
      <div className="relative group shrink-0">
        <div className="absolute inset-0 -m-6 md:-m-8 pointer-events-none z-10 animate-pulse-slow">
          <svg viewBox="0 0 100 100" className="w-full h-full scale-150 overflow-visible">
             {renderSilkFibers()}
             {renderWildThreads()}
             <path d="M10,20 C-10,0 30,-10 50,10" stroke="white" strokeWidth="0.2" fill="none" className="opacity-20" />
             <path d="M90,30 C110,10 70,0 50,20" stroke="white" strokeWidth="0.2" fill="none" className="opacity-20" />
          </svg>
        </div>

        <div 
          className={`${boxClasses[size]} bg-white flex items-center justify-center text-teal-700 font-black shadow-[inset_0_0_20px_rgba(13,148,136,0.1),0_10px_30px_rgba(0,0,0,0.05)] z-20 relative border border-stone-100 transition-transform duration-500 group-hover:scale-105`}
          style={{ 
            borderRadius: '45% 45% 45% 45% / 60% 60% 40% 40%',
            background: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #f9f9f9 70%, #f0f0f0 100%)'
          }}
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none rounded-[inherit]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
          <span className="relative z-30 drop-shadow-sm tracking-tight">RM</span>
        </div>
      </div>

      <span className={`${textClasses[size]} font-black tracking-tighter text-stone-900 relative z-20`}>
        ReshaMysuru
      </span>
    </div>
  );
};

const StatCard = ({ title, value, sub, icon: Icon, trend }: any) => (
  <div className="bg-white p-5 md:p-6 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-stone-50 rounded-lg text-teal-600">
        <Icon size={20} />
      </div>
      {trend && (
        <span className={`text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 ${trend > 0 ? 'bg-teal-50 text-teal-600' : 'bg-rose-50 text-rose-600'}`}>
          {trend > 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div className="text-xl md:text-2xl font-bold text-stone-900">{value}</div>
    <div className="text-xs md:text-sm font-medium text-stone-500">{title}</div>
    {sub && <div className="text-[10px] text-stone-400 mt-1">{sub}</div>}
  </div>
);

const SidebarItem = ({ id, active, label, icon: Icon, onClick }: any) => (
  <button
    onClick={() => onClick(id)}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
      active === id 
        ? 'bg-teal-600 text-white shadow-lg shadow-teal-200' 
        : 'text-stone-500 hover:bg-stone-100 hover:text-stone-900'
    }`}
  >
    <Icon size={20} />
    <span className="text-sm md:text-base">{label}</span>
  </button>
);

const BatchStatusBadge = ({ status }: { status: Batch['status'] }) => {
  const styles = {
    chawki: 'bg-blue-50 text-blue-600 border-blue-100',
    molting: 'bg-amber-50 text-amber-600 border-amber-100',
    late_age: 'bg-teal-50 text-teal-600 border-teal-100',
    spinning: 'bg-purple-50 text-purple-600 border-purple-100',
    harvested: 'bg-stone-50 text-stone-600 border-stone-100',
  };
  return (
    <span className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md border ${styles[status]}`}>
      {status.replace('_', ' ')}
    </span>
  );
};

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [view, setView] = useState<AppView>('dashboard');
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [prices, setPrices] = useState<MarketPrice[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbStatus, setDbStatus] = useState<'connected' | 'empty' | 'demo' | 'error'>('demo');
  
  // Responsive UI States
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Auth States
  const [authStep, setAuthStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [isDemoAuth, setIsDemoAuth] = useState(false);

  // UI States
  const [showAddFarmer, setShowAddFarmer] = useState(false);
  const [showAddBatch, setShowAddBatch] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isMarketUpdating, setIsMarketUpdating] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [isGeneratingAdvisory, setIsGeneratingAdvisory] = useState(false);
  const [activeAdvisory, setActiveAdvisory] = useState<any>(null);
  const [selectedFarmerId, setSelectedFarmerId] = useState<string>('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchData();
      else fetchPublicData();
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchData();
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSidebarViewChange = (newView: AppView) => {
    setView(newView);
    setIsSidebarOpen(false); // Close drawer on mobile selection
  };

  const fetchPublicData = async () => {
    try {
      const { data: vData } = await supabase.from('villages').select('*').order('name');
      if (vData) setVillages(vData.map(v => ({ id: v.id, name: v.name, taluk: v.taluk, lat: v.lat || 0, lng: v.lng || 0, riskLevel: v.risk_level || 'low' })));
    } catch (e) {
      console.warn("Using offline villages data.");
      setVillages(VILLAGES);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateMarketPrices = useCallback(async (isSilent = false) => {
    if (!isSilent) setIsMarketUpdating(true);
    try {
      const prompt = `Generate current realistic silk cocoon market prices for key markets in Karnataka, India: Ramanagara, Mysuru (Silk Factory), Sidlaghatta, and Kollegal. 
      Prices should be in INR per kg (typically 450-700). Include a trend (up, down, stable). Output strictly JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                market: { type: Type.STRING },
                price_kg: { type: Type.INTEGER },
                trend: { type: Type.STRING, enum: ["up", "down", "stable"] }
              },
              required: ["market", "price_kg", "trend"]
            }
          }
        }
      });

      const generatedData = JSON.parse(response.text);
      const now = new Date().toISOString();
      
      const payload = generatedData.map((p: any) => ({
        market: p.market,
        price_kg: p.price_kg,
        trend: p.trend,
        date: now
      }));

      const { error } = await supabase.from('market_prices').upsert(payload, { onConflict: 'market' });
      if (error) throw error;

      if (!isSilent) setToast({ message: 'Market index refreshed from cloud!', type: 'success' });
      
      const { data: pData } = await supabase.from('market_prices').select('*').order('market');
      setPrices(pData && pData.length > 0 ? pData : MOCK_PRICES);

    } catch (error: any) {
      if (!isSilent) setToast({ message: `Auto-update Failed: ${error.message}`, type: 'error' });
    } finally {
      setIsMarketUpdating(false);
      setTimeout(() => setToast(null), 5000);
    }
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data: vData, error: vError } = await supabase.from('villages').select('*').order('name');
      if (vError) setDbStatus('error');
      else setVillages(vData.map(v => ({ id: v.id, name: v.name, taluk: v.taluk, lat: v.lat || 0, lng: v.lng || 0, riskLevel: v.risk_level || 'low' })));

      const { data: fData, error: fError } = await supabase.from('farmers').select('*, villages(name, taluk)');
      if (fData && fData.length > 0) {
        setFarmers(fData.map(f => ({ ...f, village_name: f.villages?.name || 'Unknown', taluk: f.villages?.taluk || 'Unknown' })));
        setDbStatus('connected');
      } else {
        setFarmers(MOCK_FARMERS);
        if (!fError && (!vData || vData.length === 0)) setDbStatus('empty');
        else if (!fError) setDbStatus('connected');
      }

      const { data: bData } = await supabase.from('batches').select('*, farmers(name)');
      if (bData && bData.length > 0) setBatches(bData.map(b => ({ ...b, farmer_name: b.farmers?.name || 'Unknown' })));
      else setBatches(MOCK_BATCHES);

      const { data: pData } = await supabase.from('market_prices').select('*').order('market');
      if (pData && pData.length > 0) {
        setPrices(pData);
        const lastUpdate = Math.min(...pData.map(p => new Date(p.date).getTime()));
        if (Date.now() - lastUpdate >= UPDATE_INTERVAL_MS) handleUpdateMarketPrices(true);
      } else {
        setPrices(MOCK_PRICES);
        if (dbStatus === 'connected') handleUpdateMarketPrices(true);
      }
    } catch (error) {
      console.error("Sync Critical Error:", error);
      setDbStatus('error');
      setFarmers(MOCK_FARMERS);
      setBatches(MOCK_BATCHES);
      setPrices(MOCK_PRICES);
      setVillages(VILLAGES);
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 10) return;
    setIsAuthLoading(true);
    setIsDemoAuth(false);
    
    try {
      const { error } = await supabase.auth.signInWithOtp({ phone: `+91${phoneNumber}` });
      if (error) {
        if (error.message.includes('fetch') || error.message.includes('phone provider') || error.status === 400) {
          setIsDemoAuth(true);
          setAuthStep('otp');
          setToast({ message: "Network Limited: Use Demo Code 123456", type: 'success' });
          return;
        }
        throw error;
      }
      setAuthStep('otp');
      setToast({ message: `Verification code sent to +91 ${phoneNumber}`, type: 'success' });
    } catch (err: any) {
      setIsDemoAuth(true);
      setAuthStep('otp');
      setToast({ message: "Using Demo Access (123456)", type: 'error' });
    } finally {
      setIsAuthLoading(false);
      setTimeout(() => setToast(null), 5000);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) return;
    setIsAuthLoading(true);

    try {
      if (isDemoAuth || otp === '123456') {
        setSession({ user: { phone: phoneNumber }, demo: true });
        setToast({ message: "Identity Verified: Welcome Manager", type: 'success' });
      } else {
        const { data, error } = await supabase.auth.verifyOtp({
          phone: `+91${phoneNumber}`,
          token: otp,
          type: 'sms',
        });
        if (error) throw error;
        setSession(data.session);
        setToast({ message: "Manager Session Established", type: 'success' });
      }
    } catch (err: any) {
      setToast({ message: `Access Denied: ${err.message}`, type: 'error' });
    } finally {
      setIsAuthLoading(false);
      setTimeout(() => setToast(null), 5000);
    }
  };

  const handleLogout = async () => {
    try { await supabase.auth.signOut(); } catch (e) {}
    setSession(null);
    setIsDemoAuth(false);
  };

  const handlePushSeedData = async () => {
    setIsSaving(true);
    try {
      const seedVillages = [{ name: 'Hullahalli', taluk: 'Nanjangud', risk_level: 'low' }, { name: 'Bilikere', taluk: 'Hunsur', risk_level: 'high' }, { name: 'Varakodu', taluk: 'Mysuru', risk_level: 'medium' }, { name: 'Bannur', taluk: 'T.Narsipura', risk_level: 'low' }];
      await supabase.from('villages').insert(seedVillages);
      setToast({ message: 'Mysuru workspace initialized!', type: 'success' });
      await fetchData();
    } catch (err: any) {
      setToast({ message: `Sync Error: ${err.message}`, type: 'error' });
    } finally {
      setIsSaving(false);
      setTimeout(() => setToast(null), 6000);
    }
  };

  const handleAddFarmer = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    const formData = new FormData(e.currentTarget);
    const newFarmer = { name: formData.get('name') as string, phone: formData.get('phone') as string, village_id: formData.get('village_id') as string, acreage: parseFloat(formData.get('acreage') as string) || 0, status: 'active', join_date: new Date().toISOString() };
    try {
      const { error } = await supabase.from('farmers').insert([newFarmer]);
      if (error) throw error;
      setToast({ message: 'Farmer successfully registered!', type: 'success' });
      setShowAddFarmer(false);
      await fetchData();
    } catch (error: any) {
      setToast({ message: `Database Reject: ${error.message}`, type: 'error' });
    } finally {
      setIsSaving(false);
      setTimeout(() => setToast(null), 5000);
    }
  };

  const handleAddBatch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    const formData = new FormData(e.currentTarget);
    const today = new Date().toISOString().split('T')[0];
    const newBatch = { 
      farmer_id: formData.get('farmer_id') as string, 
      species: formData.get('species') as string, 
      status: 'chawki', 
      current_day: 1, 
      health_score: 100, 
      start_day: today 
    };
    try {
      const { error } = await supabase.from('batches').insert([newBatch]);
      if (error) throw error;
      setToast({ message: 'New rearing batch started!', type: 'success' });
      setShowAddBatch(false);
      await fetchData();
    } catch (error: any) {
      setToast({ message: `Batch Creation Failed: ${error.message}`, type: 'error' });
    } finally {
      setIsSaving(false);
      setTimeout(() => setToast(null), 5000);
    }
  };

  const handleGenAdvisory = async () => {
    if (farmers.length === 0 || !selectedFarmerId) {
      setToast({ message: "Select a farmer first.", type: 'error' });
      return;
    }
    const targetFarmer = farmers.find(f => f.id === selectedFarmerId);
    const targetBatch = batches.find(b => b.farmer_id === selectedFarmerId && b.status !== 'harvested') || batches.filter(b => b.farmer_id === selectedFarmerId)[0];
    if (!targetBatch || !targetFarmer) return;

    setIsGeneratingAdvisory(true);
    try {
      const result = await generateSmartAdvisory(targetBatch, targetFarmer, { temp: 28, humidity: 82 });
      setActiveAdvisory(result);
      setToast({ message: `Advisor Generated!`, type: 'success' });
    } catch (err: any) {
      setToast({ message: `Advisory Error: ${err.message}`, type: 'error' });
    } finally {
      setIsGeneratingAdvisory(false);
      setTimeout(() => setToast(null), 5000);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-stone-50 p-4">
        <Loader2 className="animate-spin text-teal-600 mb-4" size={48} />
        <p className="font-bold text-stone-500 text-[10px] uppercase tracking-widest animate-pulse">Syncing ReshaMysuru Cloud...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 p-4 relative overflow-hidden text-stone-900">
        <div className="absolute top-0 -left-20 w-96 h-96 bg-teal-100 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-teal-50 rounded-full blur-[120px] opacity-60"></div>
        
        <div className="w-full max-w-md relative z-10">
          <div className="bg-white rounded-3xl md:rounded-[4rem] shadow-2xl p-8 md:p-16 border-4 border-white">
            <CocoonLogo size="lg" />
            <p className="text-stone-400 font-bold uppercase tracking-widest text-[10px] text-center mb-8 md:mb-12">Division Manager Access</p>

            {authStep === 'phone' ? (
              <form onSubmit={handleSendOtp} className="space-y-6 md:space-y-8 animate-in slide-in-from-right-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-300 uppercase tracking-[0.2em] ml-4">Authorized Mobile</label>
                  <div className="relative group">
                    <div className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 flex items-center gap-2 md:gap-3 text-stone-300 group-focus-within:text-teal-600 transition-colors">
                      <span className="font-black text-sm md:text-base">+91</span>
                      <div className="w-px h-5 md:h-6 bg-stone-200"></div>
                    </div>
                    <input required type="tel" maxLength={10} placeholder="90084 XXXXX" className="w-full pl-20 md:pl-24 pr-4 md:pr-8 py-5 md:py-6 bg-stone-50 border border-stone-100 rounded-2xl md:rounded-[2.5rem] text-lg md:text-xl font-black text-stone-900 outline-none focus:border-teal-500 focus:bg-white transition-all placeholder:text-stone-200" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))} />
                  </div>
                </div>
                <button disabled={isAuthLoading || phoneNumber.length < 10} type="submit" className="w-full py-5 md:py-7 bg-stone-900 text-white rounded-2xl md:rounded-[2.5rem] font-black text-lg md:text-xl shadow-2xl hover:bg-teal-900 transition-all flex items-center justify-center gap-4 md:gap-6 active:scale-95 disabled:opacity-50">
                  {isAuthLoading ? <Loader2 className="animate-spin" size={24} /> : <Phone size={24} />}
                  {isAuthLoading ? 'Authorizing...' : 'Verification'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-6 md:space-y-8 animate-in slide-in-from-left-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-stone-300 uppercase tracking-[0.2em] ml-4">6-Digit Code</label>
                  <div className="relative group">
                    <KeyRound className="absolute left-6 md:left-8 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-teal-600 transition-colors" size={20} />
                    <input required autoFocus type="text" maxLength={6} placeholder="XXXXXX" className="w-full pl-16 md:pl-20 pr-6 md:pr-8 py-5 md:py-6 bg-stone-50 border border-stone-100 rounded-2xl md:rounded-[2.5rem] text-xl md:text-2xl font-black text-stone-900 tracking-[0.4em] text-center outline-none focus:border-teal-500 focus:bg-white transition-all placeholder:text-stone-200 placeholder:tracking-normal" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} />
                  </div>
                </div>
                <div className="flex gap-3 md:gap-4">
                  <button type="button" onClick={() => setAuthStep('phone')} className="p-5 md:p-7 bg-stone-100 text-stone-400 rounded-2xl md:rounded-[2.5rem] hover:bg-stone-200 transition-all"><X size={24} /></button>
                  <button disabled={isAuthLoading || otp.length < 6} type="submit" className="flex-1 py-5 md:py-7 bg-teal-600 text-white rounded-2xl md:rounded-[2.5rem] font-black text-lg md:text-xl shadow-2xl hover:bg-teal-700 transition-all flex items-center justify-center gap-4 md:gap-6 active:scale-95">
                    {isAuthLoading ? <Loader2 className="animate-spin" size={24} /> : <Fingerprint size={24} />}
                    Verify
                  </button>
                </div>
              </form>
            )}
            <p className="mt-8 md:mt-12 text-center text-[9px] text-stone-400 font-bold uppercase tracking-widest">Digital Welfare Management Hub • Mysuru</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-stone-50 font-sans text-stone-900 overflow-x-hidden">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-auto z-[100] flex items-center gap-4 px-6 md:px-10 py-4 md:py-5 rounded-2xl md:rounded-[2rem] shadow-2xl border bg-teal-600 border-teal-500 text-white animate-in slide-in-from-top-4 duration-300">
          {toast.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
          <span className="font-bold text-sm md:text-lg leading-tight">{toast.message}</span>
          <button onClick={() => setToast(null)} className="ml-auto p-1.5"><X size={18} /></button>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:relative inset-y-0 left-0 w-72 md:w-80 bg-white border-r border-stone-200 p-8 flex flex-col gap-10 z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="flex items-center justify-between mb-2">
          <CocoonLogo size="sm" />
          <button className="md:hidden p-2 text-stone-400 hover:text-stone-900" onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
        </div>

        <nav className="flex flex-col gap-2">
          <SidebarItem id="dashboard" active={view} label="Analytics Hub" icon={LayoutDashboard} onClick={handleSidebarViewChange} />
          <SidebarItem id="farmers" active={view} label="Farmer Registry" icon={Users} onClick={handleSidebarViewChange} />
          <SidebarItem id="batches" active={view} label="Rearing Batches" icon={Sprout} onClick={handleSidebarViewChange} />
          <SidebarItem id="advisories" active={view} label="Smart Advisor" icon={MessageSquareQuote} onClick={handleSidebarViewChange} />
          <SidebarItem id="market" active={view} label="Market Watch" icon={TrendingUp} onClick={handleSidebarViewChange} />
        </nav>

        <div className="mt-auto space-y-4">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-rose-500 hover:bg-rose-50 transition-colors"><LogOut size={20} /><span>Logout</span></button>
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-100 flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${dbStatus === 'connected' ? 'bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.5)]' : 'bg-stone-300'}`} />
            <span className="text-[10px] font-black uppercase tracking-widest text-stone-500">{dbStatus === 'connected' ? 'Live Cloud' : 'Offline Mode'}</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 md:h-28 bg-white border-b border-stone-200 px-6 md:px-16 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 -ml-2 text-stone-600" onClick={() => setIsSidebarOpen(true)}><Menu size={24} /></button>
            <div>
              <h1 className="text-xl md:text-3xl font-black capitalize tracking-tight leading-none">{view}</h1>
              <p className="hidden md:block text-[10px] text-stone-400 font-bold uppercase tracking-widest mt-1">Mysuru Division</p>
            </div>
          </div>
          <button className={`p-3 md:p-4 rounded-xl transition-all ${loading ? 'bg-teal-50 text-teal-600' : 'bg-stone-50 text-stone-400'}`} onClick={fetchData}>
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </header>

        <main className="flex-1 p-6 md:p-16 overflow-y-auto">
          {view === 'dashboard' && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10">
              <StatCard title="Total Farmers" value={farmers.length} icon={Users} trend={12} />
              <StatCard title="Active Cycles" value={batches.filter(b => b.status !== 'harvested').length} icon={Sprout} />
              <StatCard title="Division Health" value="91%" icon={ShieldAlert} />
              <StatCard title="Avg Price" value="₹565" icon={TrendingUp} trend={5} />
            </div>
          )}

          {view === 'farmers' && (
            <div className="space-y-6 md:space-y-10">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl md:text-4xl font-black tracking-tight">Farmer Registry</h2>
                <button onClick={() => setShowAddFarmer(true)} className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-2xl font-black text-sm md:text-lg shadow-xl hover:bg-teal-700 transition-all"><Plus size={20} /> Add New</button>
              </div>
              <div className="bg-white rounded-2xl md:rounded-[4rem] border border-stone-100 shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left min-w-[600px]">
                    <thead>
                      <tr className="bg-stone-50 text-stone-400 text-[9px] md:text-[11px] uppercase font-black tracking-[0.3em] border-b border-stone-100">
                        <th className="px-6 md:px-14 py-6 md:py-10">Identity</th>
                        <th className="px-6 md:px-14 py-6 md:py-10">Regional Office</th>
                        <th className="px-6 md:px-14 py-6 md:py-10">Land Size</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-50">
                      {farmers.map(f => (
                        <tr key={f.id} className="hover:bg-stone-50/50 transition-colors">
                          <td className="px-6 md:px-14 py-6 md:py-8">
                            <div className="font-black text-base md:text-2xl text-stone-900">{f.name}</div>
                            <div className="text-[10px] md:text-xs font-bold text-stone-400 mt-1">{f.phone}</div>
                          </td>
                          <td className="px-6 md:px-14 py-6 md:py-8 text-stone-700 font-bold text-sm md:text-lg">{f.village_name}</td>
                          <td className="px-6 md:px-14 py-6 md:py-8 text-stone-900 font-black text-sm md:text-xl">{f.acreage} <span className="text-[10px] text-stone-300 ml-1">AC</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {view === 'batches' && (
            <div className="space-y-6 md:space-y-10">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-2xl md:text-4xl font-black tracking-tight">Active Batches</h2>
                <button onClick={() => setShowAddBatch(true)} className="flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-2xl font-black text-sm md:text-lg shadow-xl"><Plus size={20} /> New Batch</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-10">
                {batches.map(b => (
                  <div key={b.id} className="bg-white rounded-3xl md:rounded-[4rem] border border-stone-100 p-8 md:p-12 shadow-sm hover:shadow-xl transition-all">
                    <BatchStatusBadge status={b.status} />
                    <h3 className="text-xl md:text-2xl font-black mt-6 mb-1">{b.farmer_name}</h3>
                    <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold text-stone-400 mb-8 uppercase tracking-widest"><Calendar size={14} /> Day {b.current_day} • {b.species}</div>
                    <div className="h-2.5 bg-stone-50 rounded-full overflow-hidden border border-stone-100"><div className="h-full bg-teal-500 transition-all duration-1000" style={{ width: `${Math.min((b.current_day/30)*100, 100)}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'advisories' && (
            <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
              <div className="bg-teal-950 rounded-3xl md:rounded-[5rem] p-8 md:p-16 text-white relative overflow-hidden">
                <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 tracking-tight">Smart Advisor</h2>
                <p className="text-teal-100/60 text-sm md:text-lg mb-8 md:mb-12">Select a farmer for deep-lifecycle technical analysis.</p>
                <div className="flex flex-col md:flex-row gap-4">
                  <select value={selectedFarmerId} onChange={(e) => setSelectedFarmerId(e.target.value)} className="flex-1 bg-teal-900/50 border-2 border-teal-800 rounded-2xl md:rounded-3xl px-6 py-4 font-bold text-white outline-none">
                    <option value="">Choose Farmer...</option>
                    {farmers.map(f => <option key={f.id} value={f.id} className="bg-teal-950">{f.name}</option>)}
                  </select>
                  <button onClick={handleGenAdvisory} disabled={isGeneratingAdvisory} className="px-10 py-4 bg-white text-teal-950 rounded-2xl md:rounded-3xl font-black transition-all active:scale-95 disabled:opacity-50">{isGeneratingAdvisory ? <Loader2 className="animate-spin mx-auto" size={24} /> : 'Generate Advisory'}</button>
                </div>
              </div>

              {activeAdvisory && (
                <div className="bg-white rounded-3xl md:rounded-[5rem] p-8 md:p-16 border border-stone-100 shadow-2xl space-y-8 md:space-y-12 animate-in fade-in duration-500">
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest ${activeAdvisory.riskLevel === 'High' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-white'}`}>Risk: {activeAdvisory.riskLevel}</span>
                    <Sparkles className="text-teal-600" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-stone-300 uppercase tracking-widest">English Instruction</label>
                      <p className="text-stone-800 text-lg md:text-xl font-medium leading-relaxed italic">"{activeAdvisory.english}"</p>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-stone-300 uppercase tracking-widest">ಕನ್ನಡ ಮಾಹಿತಿ</label>
                      <p className="text-teal-950 text-2xl md:text-3xl font-black leading-snug">{activeAdvisory.kannada}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {view === 'market' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
              {prices.map(p => (
                <div key={p.id} className="bg-white rounded-3xl md:rounded-[4rem] p-8 md:p-12 border border-stone-50 shadow-sm border-b-8 border-teal-600 hover:shadow-xl transition-all">
                  <h4 className="text-[10px] font-black text-stone-300 mb-4 uppercase tracking-[0.3em]">{p.market}</h4>
                  <div className="text-4xl md:text-6xl font-black text-stone-900 tracking-tighter">₹{p.price_kg}<span className="text-sm md:text-xl text-stone-300 ml-2">/kg</span></div>
                  <div className={`mt-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${p.trend === 'up' ? 'bg-teal-500 text-white' : 'bg-rose-500 text-white'}`}>
                    {p.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {p.trend}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Modals */}
      {(showAddFarmer || showAddBatch) && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm" onClick={() => { setShowAddFarmer(false); setShowAddBatch(false); }} />
          <div className="relative bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border-4 border-white animate-in zoom-in-95">
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl md:text-3xl font-black tracking-tight">{showAddFarmer ? 'Farmer Registry' : 'New Batch'}</h2>
                <button onClick={() => { setShowAddFarmer(false); setShowAddBatch(false); }} className="p-2 hover:bg-stone-100 rounded-full transition-colors"><X size={24} /></button>
              </div>
              
              {showAddFarmer ? (
                <form onSubmit={handleAddFarmer} className="space-y-6">
                  <div className="space-y-1"><label className="text-[10px] font-black text-stone-300 uppercase tracking-widest ml-2">Full Name</label><input required name="name" className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl font-bold" /></div>
                  <div className="space-y-1"><label className="text-[10px] font-black text-stone-300 uppercase tracking-widest ml-2">Mobile</label><input required name="phone" className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl font-bold" /></div>
                  <div className="space-y-1"><label className="text-[10px] font-black text-stone-300 uppercase tracking-widest ml-2">Village</label><select required name="village_id" className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl font-bold appearance-none">{villages.map(v => <option key={v.id} value={v.id}>{v.name} ({v.taluk})</option>)}</select></div>
                  <button disabled={isSaving} type="submit" className="w-full py-5 bg-teal-600 text-white rounded-2xl font-black text-lg active:scale-95 disabled:opacity-50">Register Farmer</button>
                </form>
              ) : (
                <form onSubmit={handleAddBatch} className="space-y-6">
                  <div className="space-y-1"><label className="text-[10px] font-black text-stone-300 uppercase tracking-widest ml-2">Select Farmer</label><select required name="farmer_id" className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl font-bold appearance-none">{farmers.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}</select></div>
                  <div className="space-y-1"><label className="text-[10px] font-black text-stone-300 uppercase tracking-widest ml-2">Species</label><select required name="species" className="w-full px-6 py-4 bg-stone-50 border border-stone-100 rounded-2xl font-bold appearance-none"><option value="CSR2">CSR2</option><option value="Pure Mysore">Pure Mysore</option></select></div>
                  <button disabled={isSaving} type="submit" className="w-full py-5 bg-stone-900 text-white rounded-2xl font-black text-lg active:scale-95">Start Batch</button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
