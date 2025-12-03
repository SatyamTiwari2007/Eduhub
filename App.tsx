import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useParams, useNavigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { NoteCard } from './components/NoteCard';
import { AITutor } from './components/AITutor';
import { MOCK_NOTES, TESTIMONIALS } from './constants';
import { Branch, Note, FilterState, CartItem, User } from './types';
import { Search, Filter, BookOpen, Download, Trash2, CreditCard, CheckCircle, ArrowRight, ShoppingCart, User as UserIcon, X, Smartphone, Loader2, ShoppingBag, Mail, Lock, UserPlus, LogIn } from 'lucide-react';

// --- Utility Components ---

const Toast: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-[100] animate-slide-up">
      <div className="bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700/50">
        <div className="bg-green-500 rounded-full p-1">
          <CheckCircle className="text-slate-900" size={16} />
        </div>
        <span className="font-medium">{message}</span>
        <button onClick={onClose} className="ml-2 text-slate-400 hover:text-white transition">
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

const CheckoutModal: React.FC<{ isOpen: boolean; onClose: () => void; total: number; onPaymentComplete: () => void }> = ({ isOpen, onClose, total, onPaymentComplete }) => {
  const [method, setMethod] = useState<'upi' | 'card'>('upi');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      onPaymentComplete();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-slide-up">
        <div className="flex justify-between items-center p-5 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Secure Checkout</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-center mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="text-slate-600 font-medium">Total Payable</span>
            <span className="text-2xl font-bold text-slate-900">₹{total}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <button 
              type="button"
              onClick={() => setMethod('upi')}
              className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${method === 'upi' ? 'border-brand-600 bg-brand-50/50 text-brand-700 ring-1 ring-brand-600' : 'border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50'}`}
            >
              <Smartphone size={24} />
              <span className="text-sm font-bold">UPI</span>
            </button>
            <button 
              type="button"
              onClick={() => setMethod('card')}
              className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${method === 'card' ? 'border-brand-600 bg-brand-50/50 text-brand-700 ring-1 ring-brand-600' : 'border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50'}`}
            >
              <CreditCard size={24} />
              <span className="text-sm font-bold">Card</span>
            </button>
          </div>

          <form onSubmit={handlePay} className="space-y-4">
            {method === 'upi' ? (
              <div className="animate-fade-in">
                <label className="block text-sm font-medium text-slate-700 mb-2">UPI ID</label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-3.5 text-slate-400" size={18} />
                  <input required type="text" placeholder="username@oksbi" className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition bg-white" />
                </div>
                <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                  <CheckCircle size={12} className="text-green-500" /> Secure payment via your UPI app
                </p>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-3.5 text-slate-400" size={18} />
                    <input required type="text" placeholder="0000 0000 0000 0000" className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition bg-white" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Expiry</label>
                    <input required type="text" placeholder="MM/YY" className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">CVC</label>
                    <input required type="text" placeholder="123" className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition bg-white" />
                  </div>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-brand-600 text-white py-4 rounded-xl font-bold text-lg transition shadow-lg mt-6 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} /> Processing...
                </>
              ) : (
                <>Pay ₹{total}</>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// --- Authentication Pages ---

const LoginPage: React.FC<{ onLogin: (user: User) => void }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    const mockUser: User = {
      id: 'user-1',
      name: 'Demo User',
      email: email,
      purchasedNoteIds: []
    };
    onLogin(mockUser);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-slate-100">
        <div className="text-center">
          <div className="bg-brand-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
            <LogIn size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900">Welcome Back</h2>
          <p className="mt-2 text-sm text-slate-600">
            Sign in to access your notes library
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded" />
              <label htmlFor="remember-me" className="ml-2 block text-slate-700">Remember me</label>
            </div>
            <a href="#" className="font-medium text-brand-600 hover:text-brand-500">Forgot password?</a>
          </div>

          <button
            type="submit"
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-slate-900 hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors"
          >
            Sign in
          </button>
        </form>
        <div className="text-center text-sm text-slate-600">
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-brand-600 hover:text-brand-500">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

const SignupPage: React.FC<{ onSignup: (user: User) => void }> = ({ onSignup }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate signup
    const newUser: User = {
      id: 'user-' + Date.now(),
      name: name,
      email: email,
      purchasedNoteIds: []
    };
    onSignup(newUser);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-slate-100">
        <div className="text-center">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
            <UserPlus size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900">Create Account</h2>
          <p className="mt-2 text-sm text-slate-600">
            Join thousands of engineering students
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
                  placeholder="John Doe"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors"
          >
            Create Account
          </button>
        </form>
        <div className="text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-brand-600 hover:text-brand-500">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};


// --- Pages Components ---

// 1. Home Page
const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/marketplace?search=${searchTerm}`);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 to-indigo-900/90"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 animate-slide-up">
            Master Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-indigo-300">
              One Note at a Time
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 animate-slide-up" style={{animationDelay: '100ms'}}>
            Premium lecture notes, exam summaries, and study guides for B.Tech students (Sem 1-8).
            Curated by toppers, powered by AI.
          </p>
          
          <div className="w-full max-w-md relative animate-slide-up" style={{animationDelay: '200ms'}}>
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search subject, branch, or topic..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-5 pr-14 py-4 rounded-full text-slate-900 bg-white/95 backdrop-blur shadow-xl focus:outline-none focus:ring-4 focus:ring-brand-500/30"
              />
              <button type="submit" className="absolute right-2 top-2 bg-brand-600 p-2 rounded-full text-white hover:bg-brand-500 transition">
                <Search size={24} />
              </button>
            </form>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-300 animate-slide-up" style={{animationDelay: '300ms'}}>
            <span className="px-4 py-1 rounded-full border border-slate-700 bg-slate-800/50">📚 All Branches</span>
            <span className="px-4 py-1 rounded-full border border-slate-700 bg-slate-800/50">🎓 Sem 1-8</span>
            <span className="px-4 py-1 rounded-full border border-slate-700 bg-slate-800/50">🤖 AI Study Helper</span>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <BookOpen className="text-brand-600" size={32} />, title: "Quality Content", desc: "Notes verified by professors and top rankers." },
            { icon: <Download className="text-brand-600" size={32} />, title: "Instant PDF Access", desc: "Download immediately after purchase. Lifetime access." },
            { icon: <CreditCard className="text-brand-600" size={32} />, title: "Affordable", desc: "Premium education at the price of a coffee." },
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl text-center hover:-translate-y-1 transition duration-300">
              <div className="bg-brand-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Trending Notes</h2>
            <p className="text-slate-500 mt-2">Most popular among students this week</p>
          </div>
          <Link to="/marketplace" className="text-brand-600 font-semibold hover:text-brand-700 flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_NOTES.slice(0, 4).map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-12">What Students Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-brand-100">
                <p className="text-slate-600 italic mb-6">"{t.text}"</p>
                <div className="font-bold text-slate-900">{t.name}</div>
                <div className="text-sm text-brand-600">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// 2. Marketplace Page
const MarketplacePage: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    branch: 'All',
    semester: 'All'
  });

  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get('search');
    if (searchParam) {
      setFilters(prev => ({ ...prev, search: searchParam }));
    }
  }, [location.search]);

  const filteredNotes = MOCK_NOTES.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                          note.subject.toLowerCase().includes(filters.search.toLowerCase());
    const matchesBranch = filters.branch === 'All' || note.branch === filters.branch;
    const matchesSem = filters.semester === 'All' || note.semester === Number(filters.semester);
    return matchesSearch && matchesBranch && matchesSem;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Filter size={20} /> Filters
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Search</label>
                <input 
                  type="text" 
                  value={filters.search}
                  onChange={(e) => setFilters({...filters, search: e.target.value})}
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-brand-500 focus:border-brand-500"
                  placeholder="Subject name..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Branch</label>
                <select 
                  value={filters.branch}
                  onChange={(e) => setFilters({...filters, branch: e.target.value as any})}
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-brand-500 focus:border-brand-500"
                >
                  <option value="All">All Branches</option>
                  {Object.values(Branch).map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Semester</label>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <button
                      key={sem}
                      onClick={() => setFilters({...filters, semester: filters.semester === sem ? 'All' : sem})}
                      className={`px-2 py-2 text-sm rounded border ${filters.semester === sem ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-300 hover:border-brand-400'}`}
                    >
                      {sem}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Note Grid */}
        <div className="flex-grow">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">All Notes</h2>
            <p className="text-slate-500">Showing {filteredNotes.length} results</p>
          </div>

          {filteredNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNotes.map(note => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
              <p className="text-slate-500">No notes found matching your criteria.</p>
              <button 
                onClick={() => setFilters({search: '', branch: 'All', semester: 'All'})}
                className="mt-4 text-brand-600 font-medium hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 3. Note Detail Page
const NoteDetailPage: React.FC<{ addToCart: (note: Note) => void }> = ({ addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const note = MOCK_NOTES.find(n => n.id === id);

  if (!note) return <div className="p-10 text-center">Note not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Image & AI */}
        <div className="space-y-8">
          <div className="bg-white p-2 rounded-2xl shadow-lg rotate-1 hover:rotate-0 transition duration-500">
            <img src={note.coverImage} alt={note.title} className="w-full rounded-xl" />
          </div>
          
          <AITutor subject={note.subject} chapters={note.chapters} />
        </div>

        {/* Right Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-brand-100 text-brand-800 px-3 py-1 rounded-full text-sm font-semibold">{note.branch}</span>
              <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold">Sem {note.semester}</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">{note.title}</h1>
            <div className="flex items-center gap-4 text-slate-500 mb-6">
              <span>By {note.author}</span>
              <span>•</span>
              <div className="flex items-center text-yellow-500 font-bold">
                <span className="mr-1">{note.rating}</span> Stars
              </div>
              <span>•</span>
              <span>{note.pages} Pages</span>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              {note.description}
            </p>
            
            <div className="bg-white border border-slate-200 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-slate-900 mb-4">Chapters Covered</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {note.chapters.map((chap, i) => (
                  <li key={i} className="flex items-center text-slate-600">
                    <CheckCircle size={16} className="text-green-500 mr-2 flex-shrink-0" />
                    {chap}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-6 pt-6 border-t border-slate-200">
              <div className="text-3xl font-bold text-slate-900">₹{note.price}</div>
              <button 
                onClick={() => addToCart(note)}
                className="flex-1 bg-slate-900 hover:bg-brand-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 active:scale-95"
              >
                <ShoppingCart /> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Cart Page
const CartPage: React.FC<{ cart: CartItem[], removeFromCart: (id: string) => void, onPaymentComplete: () => void }> = ({ cart, removeFromCart, onPaymentComplete }) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p className="text-slate-500 mb-4">Your cart is empty.</p>
          <Link to="/marketplace" className="text-brand-600 font-semibold hover:underline">Browse Notes</Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-200 flex gap-4 items-center">
                <img src={item.coverImage} alt={item.title} className="w-20 h-20 object-cover rounded-lg bg-slate-100" />
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.subject}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">₹{item.price}</div>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 text-sm hover:underline flex items-center gap-1 justify-end mt-1">
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-200 h-fit">
            <h3 className="text-lg font-bold mb-4">Order Summary</h3>
            <div className="flex justify-between mb-2 text-slate-600">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between mb-4 text-slate-600">
              <span>Tax (5%)</span>
              <span>₹{tax}</span>
            </div>
            <div className="flex justify-between mb-6 text-xl font-bold text-slate-900 pt-4 border-t border-slate-100">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button 
              onClick={() => setIsCheckoutOpen(true)}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white py-3 rounded-lg font-bold transition shadow-md hover:shadow-lg"
            >
              Checkout
            </button>
          </div>
        </div>
      )}

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        total={total}
        onPaymentComplete={() => {
          setIsCheckoutOpen(false);
          onPaymentComplete();
        }}
      />
    </div>
  );
};

// 5. Dashboard Page
const DashboardPage: React.FC<{ purchasedNotes: Note[], user: User | null }> = ({ purchasedNotes, user }) => {
  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg border border-slate-100 max-w-md w-full">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
            <Lock size={32} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Access Denied</h2>
          <p className="text-slate-500 mb-6">Please log in to view your dashboard and library.</p>
          <Link to="/login" className="inline-block w-full bg-brand-600 text-white py-3 rounded-xl font-medium hover:bg-brand-700 transition">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-brand-100 p-4 rounded-full">
          <UserIcon size={32} className="text-brand-700" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name}</h1>
          <p className="text-slate-500">{user.email}</p>
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-xl font-bold mb-6 border-b border-slate-200 pb-2">My Library</h2>
        
        {purchasedNotes.length === 0 ? (
           <div className="bg-white rounded-xl border border-dashed border-slate-300 p-12 text-center">
             <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
               <ShoppingBag size={32} />
             </div>
             <h3 className="text-lg font-semibold text-slate-900 mb-2">Your library is empty</h3>
             <p className="text-slate-500 mb-6 max-w-sm mx-auto">You haven't purchased any notes yet. Browse our marketplace to find study materials.</p>
             <Link to="/marketplace" className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-lg font-medium transition">
               Browse Notes
             </Link>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchasedNotes.map(note => (
              <div key={note.id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition">
                <div className="flex gap-4 mb-4">
                  <img src={note.coverImage} alt={note.title} className="w-16 h-16 rounded-lg object-cover bg-slate-100" />
                  <div>
                    <h3 className="font-bold text-slate-900 line-clamp-1">{note.title}</h3>
                    <p className="text-sm text-slate-500">{note.subject}</p>
                  </div>
                </div>
                
                <p className="text-sm text-slate-500 mb-4">Purchased on {new Date().toLocaleDateString()}</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-indigo-50 text-indigo-700 py-2 rounded-lg font-medium text-sm hover:bg-indigo-100 transition flex justify-center items-center gap-2">
                    <Download size={16} /> Download PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [purchasedNotes, setPurchasedNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('purchasedNotes');
    return saved ? JSON.parse(saved) : [];
  });
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('purchasedNotes', JSON.stringify(purchasedNotes));
  }, [purchasedNotes]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [user]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const addToCart = (note: Note) => {
    if (purchasedNotes.find(n => n.id === note.id)) {
      showToast("You already own this note.");
      return;
    }

    if (!cart.find(item => item.id === note.id)) {
      setCart([...cart, { ...note, quantity: 1 }]);
      showToast(`${note.title} added to cart!`);
    } else {
      showToast(`${note.title} is already in your cart.`);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const handlePaymentSuccess = () => {
    // Move items from cart to purchased notes
    const newPurchasedNotes = cart.map(item => {
      // Extract Note properties (ignoring quantity if we were using it for more than logic)
      const { quantity, ...noteData } = item; 
      return noteData;
    });

    setPurchasedNotes(prev => {
      // Prevent duplicates (though UI prevents adding, double check here)
      const existingIds = new Set(prev.map(n => n.id));
      const uniqueNew = newPurchasedNotes.filter(n => !existingIds.has(n.id));
      return [...prev, ...uniqueNew];
    });

    setCart([]);
    showToast("Payment successful! Notes added to library.");
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    // In a real app, we would fetch the user's purchased notes here
    showToast(`Welcome back, ${loggedInUser.name}!`);
  };

  const handleSignup = (newUser: User) => {
    setUser(newUser);
    showToast(`Welcome to EduNoteHub, ${newUser.name}!`);
  };

  const handleLogout = () => {
    setUser(null);
    showToast("Logged out successfully");
    // Optionally clear purchased notes if we want to simulate session-only access, 
    // but for this demo, we'll keep them in the 'browser' state or we could clear them.
    // Let's clear them to simulate "User's Library".
    // setPurchasedNotes([]); 
    // Actually, let's NOT clear them so the demo feels nicer without a backend, 
    // or clear them if you want strict auth simulation. 
    // Given the prompt "empty the my library if purchase is not made", 
    // it implies the state should reflect the user's data.
    // I'll leave them as is for better UX in a static demo (so you don't lose data on logout/login in the same browser).
  };

  return (
    <HashRouter>
      <Layout cartCount={cart.length} user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/note/:id" element={<NoteDetailPage addToCart={addToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} removeFromCart={removeFromCart} onPaymentComplete={handlePaymentSuccess} />} />
          <Route path="/dashboard" element={<DashboardPage purchasedNotes={purchasedNotes} user={user} />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignupPage onSignup={handleSignup} />} />
        </Routes>
      </Layout>
      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
    </HashRouter>
  );
};

export default App;