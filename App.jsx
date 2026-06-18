```react
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Menu, X, Home, Phone, Info, Settings, 
  Search, Trash2, PlusCircle, Building2, 
  Map, Camera, ChevronRight, Globe, Loader2 
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

// --- CONFIGURATION-KA SUPABASE ---
// Ku beddel kuwan URL-ka iyo furaha (Key) aad ka soo qaadatay Supabase-kaaga si uu u kaydiyo xogta rasmiga ah.
const SUPABASE_URL = window.env?.REACT_APP_SUPABASE_URL || "https://your-project.supabase.co"; 
const SUPABASE_ANON_KEY = window.env?.REACT_APP_SUPABASE_ANON_KEY || "your-anon-key";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- Component-ka Logo-da Rasmiga ah (Muuqaalka sawirkii 4351.png) ---
const BrandLogo = () => (
  <div className="flex flex-col items-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm mt-auto w-full">
    <svg viewBox="0 0 500 500" className="w-28 h-28 mb-2">
      {/* Wareegga Dahabiga ah ee Gadaal ku yaal */}
      <circle cx="250" cy="220" r="180" fill="none" stroke="#d4af37" strokeWidth="4" strokeDasharray="500 100" transform="rotate(-40 250 220)" />
      
      {/* Dhismooyinka Dhaadheer */}
      {/* Dhismaha Bidix */}
      <rect x="170" y="150" width="35" height="150" fill="#0b2240" />
      <path d="M170 150 L205 130 L205 300 L170 300 Z" fill="#d4af37" opacity="0.8" />
      {/* Dhismaha Dhexe */}
      <rect x="215" y="100" width="45" height="200" fill="#0b2240" />
      <path d="M215 100 L260 80 L260 300 L215 300 Z" fill="#d4af37" />
      {/* Dhismaha Midig */}
      <rect x="270" y="140" width="35" height="160" fill="#0b2240" />
      <path d="M270 140 L305 120 L305 300 L270 300 Z" fill="#d4af37" opacity="0.8" />
      
      {/* Dariishadaha dhismaha bidix */}
      <line x1="175" y1="170" x2="195" y2="170" stroke="white" strokeWidth="2" />
      <line x1="175" y1="185" x2="195" y2="185" stroke="white" strokeWidth="2" />
      <line x1="175" y1="200" x2="195" y2="200" stroke="white" strokeWidth="2" />
      <line x1="175" y1="215" x2="195" y2="215" stroke="white" strokeWidth="2" />
      
      {/* Saqafyada Guryaha ee Hore */}
      {/* Guriga Bidix */}
      <path d="M110 280 L180 220 L250 280" fill="none" stroke="#0b2240" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M110 280 L180 220 L250 280" fill="none" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Guriga Midig */}
      <path d="M250 280 L320 220 L390 280" fill="none" stroke="#0b2240" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M250 280 L320 220 L390 280" fill="none" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Guriga Dhexe ee ugu weyn */}
      <path d="M160 280 L250 200 L340 280" fill="none" stroke="#0b2240" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M160 280 L250 200 L340 280" fill="none" stroke="#d4af37" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Dariishada guriga dhexe */}
      <rect x="238" y="240" width="24" height="24" rx="4" fill="#d4af37" />
      <line x1="250" y1="240" x2="250" y2="264" stroke="#0b2240" strokeWidth="2" />
      <line x1="238" y1="252" x2="262" y2="252" stroke="#0b2240" strokeWidth="2" />
      
      {/* Xariiqda hirarka leh ee hoosta */}
      <path d="M100 320 Q250 350 400 310" fill="none" stroke="#0b2240" strokeWidth="8" strokeLinecap="round" />
      <path d="M100 320 Q250 350 400 310" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" />
      
      {/* Furaha Dahabiga ah */}
      <g transform="translate(235, 345) scale(0.7)">
        <circle cx="20" cy="20" r="15" fill="none" stroke="#d4af37" strokeWidth="4" />
        <path d="M15 22 L20 17 L25 22 Z" fill="#d4af37" />
        <rect x="18" y="32" width="4" height="25" fill="#d4af37" />
        <rect x="22" y="45" width="8" height="4" fill="#d4af37" />
        <rect x="22" y="52" width="8" height="4" fill="#d4af37" />
      </g>
    </svg>
    <span className="text-[#0b2240] font-black text-lg tracking-wider text-center leading-tight">SUUQA KIRADA</span>
    <span className="text-[#d4af37] font-semibold text-xs tracking-[0.2em] text-center mt-0.5">IYO DHULALKA</span>
    <span className="text-slate-400 text-[9px] text-center mt-1 border-t border-slate-100 pt-1 w-full">KIRADA FUDUD, DHULKAAGA MUSTAQBAL</span>
  </div>
);

export default function App() {
  // Navigation State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [view, setView] = useState('home'); // home, kiro-choice, dhul-choice, kiree-form, gad-form, kirayso-feed, gado-feed, my-posts
  
  // Data State
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState('Somali');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    price: '',
    city: '',
    district: '',
    neighborhood: '',
    beds: '',
    baths: '',
    extra: '',
    image_url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800'
  });

  // --- SOO AKHRINTA XOGTA SUPABASE ---
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error("Khalad ayaa dhacay markii xogta la soo akhrinayay:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // --- KAYDINTA POST CUSUB (SUPABASE) ---
  const handlePost = async (e, type) => {
    e.preventDefault();
    setLoading(true);
    
    const postData = {
      name: formData.name,
      type: formData.type,
      price: parseFloat(formData.price),
      city: formData.city,
      district: formData.district,
      neighborhood: formData.neighborhood,
      beds: formData.beds || null,
      baths: formData.baths || null,
      extra: formData.extra || null,
      category: type, // 'rent' ama 'sale'
      image_url: formData.image_url
    };

    try {
      const { data, error } = await supabase
        .from('posts')
        .insert([postData])
        .select();

      if (error) throw error;

      if (data) {
        setPosts([data[0], ...posts]);
      }
      
      setView('my-posts');
      setFormData({
        name: '', type: '', price: '', city: '', district: '', neighborhood: '', beds: '', baths: '', extra: '',
        image_url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800'
      });
    } catch (error) {
      alert("Khalad ayaa dhacay: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // --- TIRTIRISTA POST-KA (SUPABASE) ---
  const deletePost = async (id) => {
    if (!window.confirm("Ma hubtaa inaad tirtirto post-gan?")) return;
    
    setLoading(true);
    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setPosts(posts.filter(post => post.id !== id));
    } catch (error) {
      alert("Tirtiristu ma guulaysan: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // --- Shaandhaynta ---
  const filteredPosts = useMemo(() => {
    const activeCategory = view === 'kirayso-feed' ? 'rent' : 'sale';
    return posts.filter(post => {
      const matchesSearch = 
        post.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.neighborhood?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.district?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.type?.toLowerCase().includes(searchQuery.toLowerCase());
      return post.category === activeCategory && (searchQuery === '' || matchesSearch);
    });
  }, [posts, searchQuery, view]);

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 font-sans">
      
      {/* --- Header --- */}
      <header className="bg-white border-b sticky top-0 z-40 px-4 py-3 flex justify-between items-center shadow-sm">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 hover:bg-gray-100 rounded-lg transition"
        >
          <Menu size={28} />
        </button>
        
        <div className="flex items-center gap-2">
          {loading && <Loader2 className="animate-spin text-blue-600" size={20} />}
          <button className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600">Login</button>
          <button className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition">Register</button>
        </div>
      </header>

      {/* --- Menu-da (Sidebar) --- */}
      <div className={`fixed inset-0 z-50 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
        <nav className="relative w-80 h-full bg-white shadow-2xl flex flex-col p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold">Menu-da Guud</h2>
            <button onClick={() => setIsSidebarOpen(false)} className="p-1 hover:bg-slate-100 rounded-lg"><X /></button>
          </div>

          <div className="space-y-4">
            <button onClick={() => {setView('home'); setIsSidebarOpen(false)}} className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-blue-50 text-slate-700 font-medium transition">
              <Home size={20} /> Home (Hoyga)
            </button>
            <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-blue-50 text-slate-700 font-medium transition">
              <Phone size={20} /> Contact (La xiriir)
            </button>
            <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-blue-50 text-slate-700 font-medium transition">
              <Info size={20} /> About (Nagu Saabsan)
            </button>
            
            <div className="pt-4 border-t">
              <div className="flex items-center gap-3 p-3 text-slate-500 font-bold text-xs uppercase tracking-widest">
                <Settings size={18} /> Settings (Luqadda)
              </div>
              <div className="px-3 py-2">
                <div className="flex flex-wrap gap-2">
                  {['English', 'Somali', 'Arabic'].map(lang => (
                    <button 
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-1.5 text-xs rounded-full border transition ${language === lang ? 'bg-[#0b2240] border-[#0b2240] text-white' : 'border-gray-200 hover:bg-gray-50'}`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <BrandLogo />
          </div>
        </nav>
      </div>

      {/* --- Qaybta dhexe --- */}
      <main className="max-w-6xl mx-auto p-4 md:p-8">
        
        {/* 1. Hoyga (Home) */}
        {view === 'home' && (
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div onClick={() => setView('kiro-choice')} className="group cursor-pointer bg-white p-8 rounded-3xl shadow-lg border-2 border-transparent hover:border-blue-500 transition-all text-center">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <Home size={40} />
              </div>
              <h2 className="text-3xl font-black text-slate-800">KIRO</h2>
              <p className="text-slate-500 mt-2 font-medium">Kiree guri ama Kirayso hanti tayo leh</p>
            </div>
            <div onClick={() => setView('dhul-choice')} className="group cursor-pointer bg-white p-8 rounded-3xl shadow-lg border-2 border-transparent hover:border-emerald-500 transition-all text-center">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition">
                <Map size={40} />
              </div>
              <h2 className="text-3xl font-black text-slate-800">DHUL</h2>
              <p className="text-slate-500 mt-2 font-medium">Iibi dhul ama Gado dhul ku habboon</p>
            </div>
          </div>
        )}

        {/* 2. Kiro Options */}
        {view === 'kiro-choice' && (
          <div className="max-w-4xl mx-auto">
            <button onClick={() => setView('home')} className="mb-6 text-blue-600 font-bold flex items-center gap-2">← Dib u noqo</button>
            <div className="grid md:grid-cols-2 gap-4">
              <div onClick={() => setView('kiree-form')} className="p-10 bg-white rounded-2xl shadow border hover:bg-slate-50 cursor-pointer transition">
                <h3 className="text-2xl font-bold text-[#0b2240]">Kiree</h3>
                <p className="text-slate-500">Soo geli guri aad kiraynayso</p>
              </div>
              <div onClick={() => setView('kirayso-feed')} className="p-10 bg-white rounded-2xl shadow border hover:bg-slate-50 cursor-pointer transition">
                <h3 className="text-2xl font-bold text-[#0b2240]">Kirayso</h3>
                <p className="text-slate-500">Raadi guryo banaan oo kiraysi ah</p>
              </div>
            </div>
          </div>
        )}

        {/* 3. Dhul Options */}
        {view === 'dhul-choice' && (
          <div className="max-w-4xl mx-auto">
            <button onClick={() => setView('home')} className="mb-6 text-emerald-600 font-bold flex items-center gap-2">← Dib u noqo</button>
            <div className="grid md:grid-cols-2 gap-4">
              <div onClick={() => setView('gad-form')} className="p-10 bg-white rounded-2xl shadow border hover:bg-slate-50 cursor-pointer transition">
                <h3 className="text-2xl font-bold text-emerald-700">Gad dhul</h3>
                <p className="text-slate-500">Iibi dhul ama guri aad leedahay</p>
              </div>
              <div onClick={() => setView('gado-feed')} className="p-10 bg-white rounded-2xl shadow border hover:bg-slate-50 cursor-pointer transition">
                <h3 className="text-2xl font-bold text-emerald-700">Gado dhul</h3>
                <p className="text-slate-500">Ka iibso dhulal iyo guryo halkan</p>
              </div>
            </div>
          </div>
        )}

        {/* 4. Foomamka (Kiree & Gad dhul) */}
        {(view === 'kiree-form' || view === 'gad-form') && (
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-xl">
            <button onClick={() => setView(view === 'kiree-form' ? 'kiro-choice' : 'dhul-choice')} className="mb-4 text-slate-500 font-bold block hover:underline">← Dib u noqo</button>
            <h2 className="text-2xl font-bold mb-6 text-slate-800">{view === 'kiree-form' ? 'Soo geli Guri Kiro ah' : 'Iibi Dhul/Guri'}</h2>
            
            <form onSubmit={(e) => handlePost(e, view === 'kiree-form' ? 'rent' : 'sale')} className="space-y-4">
              <input required placeholder={view === 'kiree-form' ? 'Magaca Kireeyaha' : 'Magaca Iibiyaha'} className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, name: e.target.value})} />
              
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="Nooca (e.g. Dabaq, Villa, Jiingad)" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, type: e.target.value})} />
                <input required placeholder="Qiimaha ($)" type="number" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, price: e.target.value})} />
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <input required placeholder="Magaalada" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, city: e.target.value})} />
                <input placeholder="Degmada" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, district: e.target.value})} />
                <input required placeholder="Xaafadda" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, neighborhood: e.target.value})} />
              </div>
              
              {view === 'kiree-form' ? (
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="Qolalka jiifka" type="number" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, beds: e.target.value})} />
                  <input placeholder="Musqulaha" type="number" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, baths: e.target.value})} />
                </div>
              ) : (
                <input placeholder="Macluumaad dheeraad ah (e.g. Labo jidle)" className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={e => setFormData({...formData, extra: e.target.value})} />
              )}
              
              <div>
                <label className="text-xs text-slate-400 block mb-1">Link-ga Sawirka (URL)</label>
                <input 
                  type="text" 
                  placeholder="Geli link-ga sawirka hantida" 
                  className="w-full p-3 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.image_url}
                  onChange={e => setFormData({...formData, image_url: e.target.value})}
                />
              </div>

              <button type="submit" disabled={loading} className="w-full py-4 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition shadow-lg flex items-center justify-center gap-2">
                {loading && <Loader2 className="animate-spin" size={18} />}
                Soo Post-garee Hadda
              </button>
            </form>
          </div>
        )}

        {/* 5. Feeds */}
        {(view === 'kirayso-feed' || view === 'gado-feed' || view === 'my-posts') && (
          <div className="flex flex-col items-center">
            <div className="w-full md:w-3/4">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter">
                  {view === 'my-posts' ? 'Kuwa aad soo dhigtay' : (view === 'kirayso-feed' ? 'Guryaha Kirada' : 'Dhulalka Iibka ah')}
                </h2>
                {view !== 'my-posts' && (
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                    <input 
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Raadi magaalada, degmada, xaafada..." 
                      className="w-full pl-10 pr-4 py-3 bg-white border rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                    />
                  </div>
                )}
   
