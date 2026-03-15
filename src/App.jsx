import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Clock, 
  Phone, 
  ShoppingBag, 
  Utensils, 
  Film, 
  ShieldCheck,
  ChevronRight,
  Menu,
  X,
  Facebook,
  Instagram
} from 'lucide-react';

// Mock Data for the Mall
const STORES = [
  { id: 1, name: "Center Department Store", category: "Shopping", floor: "1st Floor", icon: <ShoppingBag size={20} /> },
  { id: 2, name: "VTC Food Court", category: "Dining", floor: "2nd Floor", icon: <Utensils size={20} /> },
  { id: 3, name: "Cinema 1 & 2", category: "Entertainment", floor: "3rd Floor", icon: <Film size={20} /> },
  { id: 4, name: "Supermarket", category: "Shopping", floor: "Ground Floor", icon: <ShoppingBag size={20} /> },
  { id: 5, name: "Tech Zone", category: "Electronics", floor: "2nd Floor", icon: <ShieldCheck size={20} /> },
  { id: 6, name: "National Book Store", category: "Books", floor: "1st Floor", icon: <ShoppingBag size={20} /> },
];

const EVENTS = [
  { id: 1, title: "Summer Sale 2026", date: "March 20-30", desc: "Up to 50% off in all participating stores!" },
  { id: 2, title: "Grand E-Sports Tournament", date: "April 5", desc: "Join the battle at the Activity Center." },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect for Navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredStores = STORES.filter(store => 
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* --- Navigation --- */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5 text-white'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">V</div>
            <span className={`font-bold text-xl tracking-tight ${scrolled ? 'text-blue-900' : 'text-white'}`}>VTC</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 font-medium">
            <a href="#home" className="hover:text-blue-500 transition">Home</a>
            <a href="#directory" className="hover:text-blue-500 transition">Directory</a>
            <a href="#events" className="hover:text-blue-500 transition">Events</a>
            <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            {isMenuOpen ? <X /> : <Menu className={scrolled ? 'text-slate-900' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white text-slate-900 absolute w-full shadow-xl animate-in slide-in-from-top">
            <div className="flex flex-col p-6 gap-4 font-semibold">
              <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#directory" onClick={() => setIsMenuOpen(false)}>Directory</a>
              <a href="#events" onClick={() => setIsMenuOpen(false)}>Events</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0 opacity-60">
          <img 
            src="https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?auto=format&fit=crop&q=80&w=2000" 
            alt="Mall Interior" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg italic">
            VIRAC TOWN CENTER
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light text-slate-100 max-w-2xl mx-auto">
            The heart of shopping, dining, and entertainment in Catanduanes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#directory" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg flex items-center gap-2">
              Explore Stores <ChevronRight size={20} />
            </a>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-4 rounded-full border border-white/30">
              <Clock size={20} />
              <span>Open Today: 9:00 AM - 8:00 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Quick Info --- */}
      <section className="bg-white border-b">
        <div className="container mx-auto px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 p-4 hover:bg-slate-50 rounded-xl transition">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600"><MapPin /></div>
              <div>
                <h3 className="font-bold text-lg">Location</h3>
                <p className="text-slate-500">Gualing, Virac, Catanduanes</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 hover:bg-slate-50 rounded-xl transition">
              <div className="bg-green-100 p-3 rounded-full text-green-600"><Phone /></div>
              <div>
                <h3 className="font-bold text-lg">Contact Us</h3>
                <p className="text-slate-500">+63 (912) 345 6789</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 hover:bg-slate-50 rounded-xl transition">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600"><ShieldCheck /></div>
              <div>
                <h3 className="font-bold text-lg">Safety First</h3>
                <p className="text-slate-500">24/7 Security & CCTV Monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Interactive Directory --- */}
      <section id="directory" className="py-20 container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Store Directory</h2>
          <p className="text-slate-500">Find your favorite brands and local favorites.</p>
        </div>

        <div className="max-w-xl mx-auto mb-10 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search stores or categories (e.g. Dining)..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map(store => (
            <div key={store.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-200 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-slate-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {store.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                  {store.floor}
                </span>
              </div>
              <h3 className="font-bold text-xl mb-1">{store.name}</h3>
              <p className="text-slate-500">{store.category}</p>
            </div>
          ))}
        </div>
        
        {filteredStores.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <p className="text-lg italic">No stores found matching your search.</p>
          </div>
        )}
      </section>

      {/* --- Events & Promos --- */}
      <section id="events" className="bg-blue-900 py-20 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">Happening at VTC</h2>
              <p className="text-blue-200">Don't miss out on the latest events and exclusive offers.</p>
            </div>
            <button className="bg-white text-blue-900 px-6 py-2 rounded-lg font-bold hover:bg-blue-50 transition">View All Events</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {EVENTS.map(event => (
              <div key={event.id} className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl hover:bg-white/15 transition cursor-pointer">
                <span className="text-blue-300 font-bold mb-2 block">{event.date}</span>
                <h3 className="text-2xl font-bold mb-3">{event.title}</h3>
                <p className="text-slate-300 mb-6 leading-relaxed">{event.desc}</p>
                <button className="text-white font-bold flex items-center gap-2 group">
                  Learn More <ChevronRight className="group-hover:translate-x-1 transition" size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer id="contact" className="bg-slate-900 pt-20 pb-10 text-slate-300">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">V</div>
                <span className="text-2xl font-bold text-white tracking-tighter">VTC</span>
              </div>
              <p className="max-w-md mb-8 leading-relaxed">
                As the premiere shopping destination in Catanduanes, Virac Town Center provides a world-class experience to the local community and visitors alike.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition"><Facebook size={20} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-600 transition"><Instagram size={20} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Navigation</h4>
              <ul className="space-y-4">
                <li><a href="#home" className="hover:text-blue-400 transition">Home</a></li>
                <li><a href="#directory" className="hover:text-blue-400 transition">Store Directory</a></li>
                <li><a href="#events" className="hover:text-blue-400 transition">Events</a></li>
                <li><a href="#" className="hover:text-blue-400 transition">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Inquiries</h4>
              <p className="mb-2">Leasing: leasing@vtc.com</p>
              <p className="mb-2">Admin: (052) 811 1234</p>
              <p>Marketing: marketing@vtc.com</p>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-10 text-center text-sm text-slate-500">
            <p>&copy; 2026 Virac Town Center. All rights reserved.</p>
            <p className="mt-2">Designed with Security & Performance in mind by VTC IT Solutions.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <a href="tel:+639123456789" className="bg-blue-600 text-white p-4 rounded-full shadow-2xl block animate-bounce">
          <Phone />
        </a>
      </div>
    </div>
  );
}