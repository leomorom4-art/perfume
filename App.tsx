import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Star, MapPin, Clock, Phone, ArrowRight, Instagram, Facebook, Filter, CheckCircle, Truck, Info, MessageCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { INITIAL_PRODUCTS, STORE_INFO } from './constants';
import { Product, CartItem, Gender, ViewState } from './types';
import { ChatWidget } from './components/ChatWidget';
import { VoiceAgent } from './components/VoiceAgent';

// --- Animation Components ---

const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string }> = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`${className} transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Shared Components ---

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' }> = ({ children, className, variant = 'primary', ...props }) => {
  const baseStyle = "px-6 py-3 rounded-md font-semibold transition-all duration-300 uppercase tracking-wider text-sm relative overflow-hidden group";
  const variants = {
    primary: "bg-brand-dark text-brand-gold hover:shadow-lg hover:shadow-brand-gold/20",
    secondary: "bg-brand-gold text-brand-dark hover:bg-white hover:shadow-lg",
    outline: "border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-brand-gold"
  };
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className || ''}`} {...props}>
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && <div className="absolute inset-0 bg-gray-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-0"></div>}
    </button>
  );
};

const Toast: React.FC<{ message: string, onClose: () => void }> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-24 right-4 md:right-8 z-[70] bg-white border-l-4 border-brand-gold shadow-2xl p-4 rounded-r-lg flex items-center gap-3 animate-slide-in-right max-w-sm">
      <CheckCircle className="text-green-500 w-6 h-6" />
      <div>
        <h4 className="font-bold text-sm text-brand-dark">Success</h4>
        <p className="text-sm text-gray-600">{message}</p>
      </div>
      <button onClick={onClose} className="ml-2 text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>
    </div>
  );
};

const PromoBanner: React.FC = () => {
  return (
    <div className="bg-brand-dark text-white text-xs py-2 overflow-hidden relative">
      <div className="flex animate-marquee whitespace-nowrap justify-center gap-12">
        <span className="flex items-center gap-2"><Truck className="w-3 h-3 text-brand-gold" /> Free Delivery in Dely Brahim</span>
        <span className="flex items-center gap-2"><Star className="w-3 h-3 text-brand-gold" /> 100% Original Guaranteed</span>
        <span className="flex items-center gap-2"><Clock className="w-3 h-3 text-brand-gold" /> Open Late: Until 11:00 PM</span>
        <span className="flex items-center gap-2 hidden md:flex"><Phone className="w-3 h-3 text-brand-gold" /> Call us: +213 776 70 35 41</span>
      </div>
    </div>
  );
};

// --- Pages ---

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-16 pb-16">
      {/* Hero */}
      <section className="relative h-[85vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Perfume" 
            className="w-full h-full object-cover brightness-[0.4] animate-zoom-slow"
          />
        </div>
        <div className="relative z-10 text-white px-4 max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="font-serif text-5xl md:text-8xl font-bold mb-6 text-brand-gold animate-fade-in-up drop-shadow-lg">
            The Perfume HQ
          </h1>
          <p className="text-xl md:text-2xl font-light mb-10 tracking-wide max-w-2xl animate-fade-in-up [animation-delay:200ms]">
            Elevate your presence with 100% original fragrances. The essence of luxury in Algiers.
          </p>
          <div className="flex flex-col md:flex-row gap-6 animate-fade-in-up [animation-delay:400ms]">
            <Button onClick={() => navigate('/shop')} variant="secondary" className="shadow-xl">Shop Collection</Button>
            <Button onClick={() => navigate('/pickup')} variant="outline" className="text-white border-white hover:bg-white hover:text-brand-dark">
              Reserve Pickup
            </Button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-subtle text-white/50">
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-brand-gold to-transparent mx-auto mb-2"></div>
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4">
        <FadeIn className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: <Star className="w-10 h-10 mx-auto text-brand-gold mb-4" />, title: "100% Original", desc: "Authenticity guaranteed. Verified sourcing. No copies, ever." },
            { icon: <MapPin className="w-10 h-10 mx-auto text-brand-gold mb-4" />, title: "Dely Brahim Store", desc: "Experience the scents in person. Curbside pickup available." },
            { icon: <Clock className="w-10 h-10 mx-auto text-brand-gold mb-4" />, title: "Late Hours", desc: "Open until 11PM or Midnight. Luxury on your schedule." }
          ].map((f, i) => (
            <div key={i} className="p-10 bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-xl group">
              <div className="transform group-hover:scale-110 transition-transform duration-300">{f.icon}</div>
              <h3 className="font-serif font-bold text-xl mb-3 text-brand-dark">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </FadeIn>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-8">
        <FadeIn>
          <div className="flex justify-between items-end mb-12 border-b border-gray-100 pb-4">
            <div>
              <span className="text-brand-gold font-bold text-sm tracking-widest uppercase mb-2 block">Curated Selection</span>
              <h2 className="font-serif text-4xl font-bold text-brand-dark">Bestsellers</h2>
            </div>
            <Link to="/shop" className="text-brand-dark hover:text-brand-gold transition-colors flex items-center gap-2 font-bold mb-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {INITIAL_PRODUCTS.slice(0, 4).map((p, idx) => (
            <FadeIn key={p.id} delay={idx * 100}>
              <div className="group cursor-pointer bg-white" onClick={() => navigate(`/product/${p.id}`)}>
                <div className="relative overflow-hidden mb-5 aspect-[3/4] rounded-lg bg-gray-100 shadow-inner">
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                  {!p.inStock && <div className="absolute top-3 right-3 bg-red-600 text-white text-xs px-3 py-1 font-bold uppercase tracking-wide shadow-sm">Sold Out</div>}
                  {p.inStock && <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 text-center text-sm font-bold text-brand-dark border-t border-brand-gold/20">View Details</div>}
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-lg mb-1 group-hover:text-brand-gold transition-colors">{p.brand}</h3>
                  <p className="text-gray-500 font-serif mb-2 text-sm">{p.name}</p>
                  <p className="text-brand-dark font-bold text-lg">{p.price.toLocaleString()} DZD</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

       {/* Banner Section */}
       <section className="bg-brand-dark text-white py-20 px-4 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold rounded-full filter blur-[100px] opacity-10 pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900 rounded-full filter blur-[80px] opacity-20 pointer-events-none"></div>
         
         <FadeIn className="container mx-auto text-center relative z-10 max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Find Your Signature Scent</h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Not sure what to choose? Our AI Concierge is trained to help you discover the perfect fragrance based on your personality and preferences.
            </p>
            <Button variant="secondary" onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}>
              Chat with AI Assistant
            </Button>
         </FadeIn>
       </section>
    </div>
  );
};

const ShopPage: React.FC = () => {
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [brandFilter, setBrandFilter] = useState<string>('All');
  const [scentFilter, setScentFilter] = useState<string>('All');
  const navigate = useNavigate();

  const brands = Array.from(new Set(INITIAL_PRODUCTS.map(p => p.brand))).sort();
  const scents = Array.from(new Set(INITIAL_PRODUCTS.map(p => p.scentType))).sort();

  const filteredProducts = INITIAL_PRODUCTS.filter(p => {
    const matchesGender = 
      genderFilter === 'All' ? true :
      genderFilter === Gender.UNISEX ? p.gender === Gender.UNISEX :
      (p.gender === genderFilter || p.gender === Gender.UNISEX);

    const matchesBrand = brandFilter === 'All' || p.brand === brandFilter;
    const matchesScent = scentFilter === 'All' || p.scentType === scentFilter;

    return matchesGender && matchesBrand && matchesScent;
  });

  const resetFilters = () => {
    setGenderFilter('All');
    setBrandFilter('All');
    setScentFilter('All');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <FadeIn>
        <h1 className="font-serif text-5xl font-bold mb-4 text-center">The Collection</h1>
        <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">Explore our exclusive range of 100% original perfumes. From timeless classics to modern masterpieces.</p>
      </FadeIn>
      
      {/* Advanced Filters */}
      <FadeIn delay={200}>
        <div className="bg-white p-8 rounded-xl shadow-sm mb-12 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-6 justify-center items-end md:items-center">
              
              <div className="w-full md:w-auto flex flex-col space-y-2 flex-1 max-w-xs">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Gender</label>
                  <select 
                      value={genderFilter} 
                      onChange={(e) => setGenderFilter(e.target.value)}
                      className="bg-gray-50 border-0 text-brand-dark text-sm rounded-lg focus:ring-2 focus:ring-brand-gold block w-full p-3 font-medium transition-shadow hover:bg-gray-100"
                  >
                      <option value="All">All Genders</option>
                      <option value={Gender.MALE}>Men</option>
                      <option value={Gender.FEMALE}>Women</option>
                      <option value={Gender.UNISEX}>Unisex</option>
                  </select>
              </div>

              <div className="w-full md:w-auto flex flex-col space-y-2 flex-1 max-w-xs">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Brand</label>
                  <select 
                      value={brandFilter} 
                      onChange={(e) => setBrandFilter(e.target.value)}
                      className="bg-gray-50 border-0 text-brand-dark text-sm rounded-lg focus:ring-2 focus:ring-brand-gold block w-full p-3 font-medium transition-shadow hover:bg-gray-100"
                  >
                      <option value="All">All Brands</option>
                      {brands.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
              </div>

              <div className="w-full md:w-auto flex flex-col space-y-2 flex-1 max-w-xs">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Scent Family</label>
                  <select 
                      value={scentFilter} 
                      onChange={(e) => setScentFilter(e.target.value)}
                      className="bg-gray-50 border-0 text-brand-dark text-sm rounded-lg focus:ring-2 focus:ring-brand-gold block w-full p-3 font-medium transition-shadow hover:bg-gray-100"
                  >
                      <option value="All">All Scents</option>
                      {scents.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
              </div>
              
              {(genderFilter !== 'All' || brandFilter !== 'All' || scentFilter !== 'All') && (
                  <div className="pb-1">
                    <button 
                        onClick={resetFilters}
                        className="text-sm font-bold text-brand-gold hover:text-yellow-600 underline transition-colors whitespace-nowrap px-4 py-2"
                    >
                        Reset
                    </button>
                  </div>
              )}
          </div>
        </div>
      </FadeIn>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((p, i) => (
            <FadeIn key={p.id} delay={i * 50}>
              <div className="bg-white p-5 rounded-lg shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 group hover:-translate-y-1">
                  <div className="relative aspect-square mb-6 bg-gray-50 overflow-hidden cursor-pointer rounded-md" onClick={() => navigate(`/product/${p.id}`)}>
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      {!p.inStock && <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider rounded">Sold Out</div>}
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{p.brand}</p>
                    <h3 className="font-serif text-xl font-bold mb-2 cursor-pointer hover:text-brand-gold transition-colors" onClick={() => navigate(`/product/${p.id}`)}>{p.name}</h3>
                    
                    <div className="flex justify-center gap-2 text-[10px] text-gray-400 mb-4 flex-wrap">
                        <span className="bg-gray-50 px-2 py-1 rounded-full uppercase tracking-wider">{p.gender}</span>
                        <span className="bg-gray-50 px-2 py-1 rounded-full uppercase tracking-wider">{p.scentType}</span>
                    </div>

                    <p className="text-brand-dark font-bold text-lg mb-4">{p.price.toLocaleString()} DZD</p>
                    <Button onClick={() => navigate(`/product/${p.id}`)} variant="outline" className="w-full text-xs py-2 border-gray-200 hover:border-brand-dark">View Product</Button>
                  </div>
              </div>
            </FadeIn>
            ))}
        </div>
      ) : (
          <FadeIn>
            <div className="text-center py-24 bg-gray-50 rounded-xl border-dashed border-2 border-gray-200">
                <Filter className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-400 font-serif mb-4">No perfumes match your criteria.</p>
                <button onClick={resetFilters} className="text-brand-gold font-bold hover:underline">Clear all filters</button>
            </div>
          </FadeIn>
      )}
    </div>
  );
};

const ProductPage: React.FC<{ addToCart: (p: Product) => void }> = ({ addToCart }) => {
  const location = useLocation();
  const productId = location.pathname.split('/').pop();
  const product = INITIAL_PRODUCTS.find(p => p.id === productId);
  const navigate = useNavigate();

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) return <div className="text-center py-20">Product not found</div>;

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        <FadeIn className="bg-gray-50 aspect-[4/5] flex items-center justify-center overflow-hidden rounded-lg shadow-lg relative group">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        </FadeIn>
        
        <div className="flex flex-col justify-center space-y-8 animate-fade-in-up [animation-delay:200ms]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-brand-gold font-bold tracking-widest text-xs uppercase">{product.brand}</span>
              {product.inStock ? 
                <span className="bg-green-100 text-green-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">In Stock</span> :
                <span className="bg-red-100 text-red-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">Out of Stock</span>
              }
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-brand-dark leading-tight">{product.name}</h1>
          </div>
          
          <div className="flex items-center gap-4 border-b border-gray-100 pb-8">
             <span className="text-3xl font-light text-brand-dark">{product.price.toLocaleString()} DZD</span>
             {product.originalPrice && (
               <span className="text-xl text-gray-400 line-through decoration-1">{product.originalPrice.toLocaleString()} DZD</span>
             )}
          </div>

          <p className="text-gray-600 leading-relaxed text-lg font-light">{product.description}</p>
          
          <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm text-gray-500 py-4">
             <div className="flex flex-col"><span className="font-bold text-brand-dark uppercase text-xs tracking-wide mb-1">Gender</span> {product.gender}</div>
             <div className="flex flex-col"><span className="font-bold text-brand-dark uppercase text-xs tracking-wide mb-1">Type</span> {product.scentType}</div>
             <div className="flex flex-col"><span className="font-bold text-brand-dark uppercase text-xs tracking-wide mb-1">Authenticity</span> 100% Original</div>
             <div className="flex flex-col"><span className="font-bold text-brand-dark uppercase text-xs tracking-wide mb-1">Store</span> Dely Brahim</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              disabled={!product.inStock} 
              onClick={() => { addToCart(product); }} 
              className="flex-1 text-base py-4"
            >
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
            <Button variant="secondary" onClick={() => navigate('/pickup')} className="flex-1 text-base py-4">Reserve for Pickup</Button>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 bg-gray-50 p-3 rounded">
            <Info className="w-4 h-4" />
            <span>Need help choosing? Use our AI Assistant or call {STORE_INFO.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info */}
          <div className="space-y-10">
            <div>
              <h1 className="font-serif text-5xl font-bold mb-4">Visit The Perfume HQ</h1>
              <p className="text-gray-600 text-lg">Experience our collection in person at our Dely Brahim boutique. We are here to help you find your signature scent.</p>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6 group hover:bg-gray-50 p-4 -mx-4 rounded-lg transition-colors">
                <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold group-hover:scale-110 transition-transform"><MapPin className="w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold mb-1 text-lg">Address</h3>
                  <p className="text-gray-600">{STORE_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group hover:bg-gray-50 p-4 -mx-4 rounded-lg transition-colors">
                <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold group-hover:scale-110 transition-transform"><Phone className="w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold mb-1 text-lg">Contact</h3>
                  <p className="text-gray-600">{STORE_INFO.phone}</p>
                  <p className="text-gray-600">{STORE_INFO.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group hover:bg-gray-50 p-4 -mx-4 rounded-lg transition-colors">
                <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold group-hover:scale-110 transition-transform"><Clock className="w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold mb-2 text-lg">Working Hours</h3>
                  <ul className="text-sm space-y-2 text-gray-600">
                    {Object.entries(STORE_INFO.hours).map(([day, hours]) => (
                      <li key={day} className="flex justify-between w-64 border-b border-gray-100 pb-1 last:border-0">
                        <span className="font-medium">{day}</span>
                        <span>{hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="h-[500px] rounded-2xl shadow-xl overflow-hidden border-4 border-white relative group">
            <iframe 
              title="Map"
              width="100%" 
              height="100%" 
              frameBorder="0" 
              marginHeight={0} 
              marginWidth={0} 
              src="https://maps.google.com/maps?q=Dely+Brahim+Algiers&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-inner shadow-[inset_0_0_50px_rgba(0,0,0,0.1)]"></div>
          </div>
        </div>
      </FadeIn>
    </div>
  );
};

const AdminPage: React.FC = () => {
  // Mock Data for Admin
  const salesData = [
    { name: 'Sun', sales: 40000 },
    { name: 'Mon', sales: 30000 },
    { name: 'Tue', sales: 20000 },
    { name: 'Wed', sales: 27800 },
    { name: 'Thu', sales: 18900 },
    { name: 'Fri', sales: 63900 },
    { name: 'Sat', sales: 54900 },
  ];

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-8">Store Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-bold mb-4">Weekly Revenue</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sales" fill="#d4af37" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm">
           <h2 className="text-lg font-bold mb-4">Pending Pickup Requests</h2>
           <ul className="space-y-4">
             <li className="flex justify-between p-3 bg-gray-50 rounded">
               <span>Ahmed B. - Bleu de Chanel</span>
               <span className="text-brand-gold font-bold">Today 5:00 PM</span>
             </li>
             <li className="flex justify-between p-3 bg-gray-50 rounded">
               <span>Sarah K. - La Vie Est Belle</span>
               <span className="text-brand-gold font-bold">Tomorrow 11:00 AM</span>
             </li>
           </ul>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-lg font-bold mb-4">Inventory Status</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2">Product</th>
                <th className="py-2">Stock</th>
                <th className="py-2">Price</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_PRODUCTS.map(p => (
                 <tr key={p.id} className="border-b last:border-0">
                   <td className="py-2">{p.name}</td>
                   <td className="py-2"><span className={`px-2 py-1 rounded text-xs ${p.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{p.inStock ? 'In Stock' : 'Out'}</span></td>
                   <td className="py-2">{p.price}</td>
                   <td className="py-2 text-blue-600 cursor-pointer hover:underline">Edit</td>
                 </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- Main Layout ---

const Navbar: React.FC<{ cartCount: number, toggleCart: () => void }> = ({ cartCount, toggleCart }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <PromoBanner />
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-white py-4'}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="font-serif text-2xl font-bold tracking-tighter text-brand-dark hover:opacity-80 transition-opacity">
            THE PERFUME HQ
          </Link>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10 text-xs font-bold uppercase tracking-widest text-gray-500">
            <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
            <Link to="/shop" className="hover:text-brand-gold transition-colors">Shop</Link>
            <Link to="/about" className="hover:text-brand-gold transition-colors">About</Link>
            <Link to="/contact" className="hover:text-brand-gold transition-colors">Contact</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={toggleCart} className="relative p-2 hover:bg-gray-100 rounded-full transition-colors group">
              <ShoppingBag className="w-6 h-6 text-gray-700 group-hover:text-brand-dark" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-gold text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-gray-700">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 p-6 shadow-xl animate-fade-in-up z-40">
             <div className="flex flex-col space-y-6 font-bold text-center text-lg">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-gold">Home</Link>
                <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-gold">Shop</Link>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-gold">Contact</Link>
             </div>
          </div>
        )}
      </nav>
    </>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-brand-dark text-white pt-20 pb-12 mt-auto">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
      <div>
        <h4 className="font-serif font-bold text-2xl mb-6 text-brand-gold">The Perfume HQ</h4>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Algiers' premier destination for 100% original fragrances. Experience the luxury of authentic scents at competitive prices.
        </p>
        <div className="flex space-x-4">
          <Instagram className="w-5 h-5 cursor-pointer hover:text-brand-gold transition-colors" />
          <Facebook className="w-5 h-5 cursor-pointer hover:text-brand-gold transition-colors" />
        </div>
      </div>
      <div>
        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-500">Collection</h4>
        <ul className="space-y-3 text-gray-300 text-sm font-light">
          <li className="hover:text-white cursor-pointer transition-colors">Men's Fragrances</li>
          <li className="hover:text-white cursor-pointer transition-colors">Women's Perfumes</li>
          <li className="hover:text-white cursor-pointer transition-colors">Unisex Scents</li>
          <li className="hover:text-white cursor-pointer transition-colors">New Arrivals</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-500">Customer Care</h4>
        <ul className="space-y-3 text-gray-300 text-sm font-light">
          <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
          <li className="hover:text-white cursor-pointer transition-colors">Shipping Policy</li>
          <li className="hover:text-white cursor-pointer transition-colors">Returns & Exchanges</li>
          <li className="hover:text-white cursor-pointer transition-colors">Pickup Information</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-gray-500">Visit Us</h4>
        <p className="text-gray-300 text-sm font-light mb-2">{STORE_INFO.address}</p>
        <p className="text-gray-300 text-sm font-light mb-4">{STORE_INFO.phone}</p>
        <p className="text-brand-gold text-xs font-bold uppercase tracking-wide">Open Daily until 11PM+</p>
      </div>
    </div>
    <div className="container mx-auto px-4 pt-8 text-center text-gray-600 text-xs">
      <p>© 2024 The Perfume HQ. All rights reserved.</p>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setToastMsg(`Added ${product.name} to your bag`);
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const generateWhatsAppLink = () => {
    const phone = STORE_INFO.phone.replace(/\D/g, ''); // Remove non-digits
    const itemsList = cart.map(item => `- ${item.quantity}x ${item.name}`).join('%0a');
    const total = cart.reduce((a, b) => a + (b.price * b.quantity), 0).toLocaleString();
    const text = `Hello The Perfume HQ, I would like to order:%0a${itemsList}%0a%0aTotal: ${total} DZD`;
    return `https://wa.me/${phone}?text=${text}`;
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-white">
        {toastMsg && <Toast message={toastMsg} onClose={() => setToastMsg(null)} />}
        
        <Navbar cartCount={cart.reduce((a, b) => a + b.quantity, 0)} toggleCart={() => setIsCartOpen(!isCartOpen)} />
        
        {/* Cart Drawer */}
        {isCartOpen && (
          <div className="fixed inset-0 z-[60] flex justify-end">
            <div className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)}></div>
            <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col p-8 animate-slide-in-right">
              <div className="flex justify-between items-center mb-8">
                 <div>
                   <h2 className="font-serif text-3xl font-bold">Your Bag</h2>
                   <p className="text-gray-400 text-sm mt-1">Free pickup available</p>
                 </div>
                 <button onClick={() => setIsCartOpen(false)} className="hover:rotate-90 transition-transform duration-300"><X className="w-6 h-6" /></button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
                {cart.length === 0 ? <div className="text-center text-gray-400 mt-20 flex flex-col items-center"><ShoppingBag className="w-12 h-12 mb-4 opacity-20" /><p>Your bag is empty.</p></div> : cart.map(item => (
                  <div key={item.id} className="flex gap-4 border-b border-gray-50 pb-6 group">
                    <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md shadow-sm" />
                    <div className="flex-1 flex flex-col justify-between">
                       <div>
                         <h3 className="font-bold text-lg leading-tight mb-1">{item.name}</h3>
                         <p className="text-brand-gold font-bold">{item.price.toLocaleString()} DZD</p>
                       </div>
                       <div className="flex justify-between items-center">
                         <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">Qty: {item.quantity}</span>
                         <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 text-xs font-bold uppercase tracking-wide transition-colors">Remove</button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-6 border-t border-gray-100">
                <div className="flex justify-between items-end font-bold text-2xl mb-6 text-brand-dark">
                  <span className="text-sm uppercase tracking-widest text-gray-400 mb-1">Total</span>
                  <span>{cart.reduce((a, b) => a + (b.price * b.quantity), 0).toLocaleString()} DZD</span>
                </div>
                <div className="space-y-3">
                  <a 
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    <button className="w-full px-6 py-4 rounded-md font-bold uppercase tracking-wider text-sm transition-all duration-300 bg-[#25D366] text-white hover:bg-[#128C7E] hover:shadow-lg flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" /> Order via WhatsApp
                    </button>
                  </a>
                  <a href={`tel:${STORE_INFO.phone.replace(/\s/g, '')}`} className="block w-full">
                    <Button variant="outline" className="w-full py-4 border-gray-300 hover:border-brand-dark">
                      <Phone className="w-4 h-4 inline mr-2" /> Call to Order
                    </Button>
                  </a>
                </div>
                <p className="text-center text-xs text-gray-400 mt-4 leading-relaxed">
                  Payment is made upon delivery or in-store pickup.<br/>No credit card required online.
                </p>
              </div>
            </div>
          </div>
        )}

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductPage addToCart={addToCart} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/pickup" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/about" element={<div className="container mx-auto py-20 text-center"><h1 className="text-4xl font-serif">Our Story</h1><p className="mt-4 text-gray-500">Coming soon.</p></div>} />
          </Routes>
        </main>
        
        <Footer />
        <ChatWidget />
        <VoiceAgent />
      </div>
    </HashRouter>
  );
};

export default App;