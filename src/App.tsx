import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag,
  Search,
  Sparkles,
  Cpu,
  Shield,
  Rocket,
  Plus,
  Minus,
  Trash2,
  Instagram,
  X,
  Headphones,
  Tv,
  Hand,
  Glasses,
  Star,
  Check,
  CheckCircle,
  MessageSquare,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  CreditCard,
  Building2,
  Smartphone,
  Info,
  Clock,
  HelpCircle,
  ArrowUpRight,
  Bot,
  Send,
  Skull,
  Terminal,
  Activity,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Video,
  VideoOff
} from 'lucide-react';

import BackgroundEffects from './components/BackgroundEffects';
import AudioSynthesizer from './components/AudioSynthesizer';
import CursorTrail from './components/CursorTrail';
import PacmanTrack from './components/PacmanTrack';
import { PRODUCTS, CATEGORIES, REVIEWS, BRANDING } from './data';
import { Product, CartItem, ChatMessage, PaymentMethod } from './types';

const PixelMarioIcon = ({ className = "w-6 h-6" }: { className?: string }) => {
  const grid = [
    [0,0,0,1,1,1,1,1,0,0,0], // Row 0: Hat
    [0,0,1,1,1,1,1,1,1,1,0], // Row 1: Hat
    [0,0,3,3,3,2,2,3,2,0,0], // Row 2: Hair (3), Skin (2)
    [0,3,2,3,2,2,2,3,2,2,2], // Row 3: Hair, Skin
    [0,3,2,3,3,2,2,2,3,2,2], // Row 4: Hair, Skin
    [0,3,3,2,2,2,2,3,3,3,3], // Row 5: Hair, Skin
    [0,0,0,2,2,2,2,2,2,2,0], // Row 6: Skin
    [0,0,1,1,4,1,1,4,1,1,0], // Row 7: Shirt (1), Overalls (4)
    [0,1,1,1,4,1,1,4,1,1,1], // Row 8: Shirt/Overalls
    [1,1,1,1,4,4,4,4,1,1,1], // Row 9: Shirt/Overalls
    [0,0,4,4,4,4,4,4,4,4,0], // Row 10: Overalls
  ];
  // Classic original Mario colors
  const colors = [
    "transparent", // 0
    "#E52521",     // 1: Classic Red (Hat & Shirt)
    "#FDC39A",     // 2: Classic Peach (Skin)
    "#7D4C1D",     // 3: Classic Brown (Hair/Mustache)
    "#002FBE"      // 4: Classic Blue (Overalls)
  ];

  return (
    <div className="relative flex items-center justify-center p-1.5 shrink-0">
      {/* Surrounding floating neon sparks */}
      <span className="absolute -top-1.5 -right-1.5 text-[9px] text-[#00E5FF] animate-ping" style={{ animationDuration: '1.2s' }}>✦</span>
      <span className="absolute -bottom-1.5 -left-1.5 text-[9px] text-[#00FF55] animate-pulse" style={{ animationDuration: '0.8s' }}>✦</span>
      <span className="absolute top-1/2 -left-2 text-[7px] text-yellow-300 animate-bounce">★</span>
      <span className="absolute top-1 -right-2 text-[7px] text-[#FF007F] animate-pulse">✦</span>

      <svg 
        viewBox="0 0 11 11" 
        className={`${className} drop-shadow-[0_0_6px_#E52521] drop-shadow-[0_0_12px_#002FBE] filter`} 
        style={{ shapeRendering: "crispEdges" }}
      >
        {/* Render a dark outline offset contour layer behind */}
        {grid.map((row, r) =>
          row.map((val, c) => {
            if (val === 0) return null;
            return (
              <rect
                key={`outline-${r}-${c}`}
                x={c - 0.15}
                y={r - 0.15}
                width="1.3"
                height="1.3"
                fill="#02040a"
                opacity="0.9"
              />
            );
          })
        )}
        
        {/* Standard foreground pixel layer */}
        {grid.map((row, r) =>
          row.map((val, c) => {
            if (val === 0) return null;
            return (
              <rect
                key={`pixel-${r}-${c}`}
                x={c}
                y={r}
                width="1"
                height="1"
                fill={colors[val]}
              />
            );
          })
        )}
      </svg>
    </div>
  );
};

export default function App() {
  // Navigation active tab tracking
  const [activeTab, setActiveTab] = useState('#inicio');

  // Products and Category Filters
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Shopping Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pse');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [pseBank, setPseBank] = useState('bancolombia');

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // NOVA Interactive Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'nova',
      text: '¡Conexión neural establecida! Hola, soy NOVA, tu guía holográfica de inteligencia artificial. ¿Te interesa optimizar tu puerto retinal hoy con el Neural Vision X o prefieres comparar los audífonos con feedback craneal?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Reviews carousel state
  const [currentReviewIdx, setCurrentReviewIdx] = useState(0);

  // Background Video State & Ref
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoMuted, setVideoMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Products Section Background Video States & Ref
  const [productsVideoPlaying, setProductsVideoPlaying] = useState(true);
  const [productsVideoMuted, setProductsVideoMuted] = useState(true);
  const [productsVideoVolume, setProductsVideoVolume] = useState(30);
  const productsVideoRef = useRef<HTMLVideoElement | null>(null);

  // Active Section Spy Scroll tracking state
  const [activeSection, setActiveSection] = useState<string>('inicio');

  // Cyber Click Spark State
  const [clickSparks, setClickSparks] = useState<{ id: number; x: number; y: number }[]>([]);

  // Toggle handlers for background video panel
  const toggleVideoPlayback = () => {
    if (!videoRef.current) return;
    if (videoPlaying) {
      videoRef.current.pause();
      setVideoPlaying(false);
    } else {
      videoRef.current.play().catch(err => console.log("Video playback error:", err));
      setVideoPlaying(true);
    }
  };

  const toggleVideoMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoMuted;
    setVideoMuted(!videoMuted);
  };

  // Products video handlers
  const toggleProductsVideoPlayback = () => {
    if (!productsVideoRef.current) return;
    if (productsVideoPlaying) {
      productsVideoRef.current.pause();
      setProductsVideoPlaying(false);
    } else {
      productsVideoRef.current.play().catch(err => console.log("Products video playback error:", err));
      setProductsVideoPlaying(true);
    }
  };

  const toggleProductsVideoMute = () => {
    if (!productsVideoRef.current) return;
    const newMute = !productsVideoMuted;
    productsVideoRef.current.muted = newMute;
    setProductsVideoMuted(newMute);
  };

  const handleProductsVolumeChange = (newVolume: number) => {
    setProductsVideoVolume(newVolume);
    if (productsVideoRef.current) {
      productsVideoRef.current.volume = newVolume / 100;
      if (newVolume > 0 && productsVideoMuted) {
        productsVideoRef.current.muted = false;
        setProductsVideoMuted(false);
      } else if (newVolume === 0 && !productsVideoMuted) {
        productsVideoRef.current.muted = true;
        setProductsVideoMuted(true);
      }
    }
  };

  useEffect(() => {
    if (productsVideoRef.current) {
      productsVideoRef.current.volume = productsVideoVolume / 100;
      productsVideoRef.current.muted = productsVideoMuted;
    }
  }, [productsVideoVolume, productsVideoMuted]);

  // Section scroll spy effect
  useEffect(() => {
    const sections = ['inicio', 'productos', 'acondicionamiento', 'resenas', 'nosotros', 'contacto'];
    const handleScroll = () => {
      let current = 'inicio';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once initially
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const id = Date.now() + Math.random();
      setClickSparks(prev => [...prev, { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setClickSparks(prev => prev.filter(spark => spark.id !== id));
      }, 600);
    };

    window.addEventListener('mousedown', handleGlobalClick);
    return () => {
      window.removeEventListener('mousedown', handleGlobalClick);
    };
  }, []);

  // User input states inside checkout
  const [fullName, setFullName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userAddress, setUserAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');

  // Sincronizar chat scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isChatOpen]);

  // Load cart from localStorage on init
  useEffect(() => {
    const savedCart = localStorage.getItem('wizavs_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("No se pudo cargar el carro de compras:", e);
      }
    }
  }, []);

  // Save cart to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('wizavs_cart', JSON.stringify(newCart));
  };

  // Add Item to Cart
  const handleAddToCart = (product: Product) => {
    const existing = cart.find(item => item.product.id === product.id);
    let updated: CartItem[];
    if (existing) {
      updated = cart.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
          : item
      );
    } else {
      updated = [...cart, { product, quantity: 1 }];
    }
    saveCart(updated);
    
    // Automatically open the cart layout to show feedback
    setIsCartOpen(true);
  };

  // Update Cart Quantity
  const updateQuantity = (productId: string, delta: number) => {
    const updated = cart.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return null;
        return { ...item, quantity: Math.min(newQty, item.product.stock) };
      }
      return item;
    }).filter(Boolean) as CartItem[];
    saveCart(updated);
  };

  // Remove from Cart
  const handleRemoveFromCart = (productId: string) => {
    const updated = cart.filter(item => item.product.id !== productId);
    saveCart(updated);
  };

  // Format numbers to COP currency
  const formatCOP = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  // Calculate pricing
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountRate = paymentMethod === 'transfer' ? 0.05 : 0; // 5% bank transfer discount
  const discountAmount = subtotal * discountRate;
  const deliveryCost = subtotal >= 250000 ? 0 : 12000; // Free delivery for orders from 250k COP
  const finalTotal = subtotal - discountAmount + deliveryCost;

  // Handle Checkout Submit
  const handleConfirmCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !userPhone || !userAddress) {
      setCheckoutError("Por favor completa todos los campos de entrega neural.");
      return;
    }
    setCheckoutError('');
    setCheckoutStep('success');
    // Save order simulation tracking or reset cart on success
  };

  // Reset Cart after success
  const finishOrder = () => {
    setCart([]);
    localStorage.removeItem('wizavs_cart');
    setIsCartOpen(false);
    setCheckoutStep('cart');
    setFullName('');
    setUserPhone('');
    setUserAddress('');
    setCheckoutError('');
  };

  // Support for Newsletter Subscription
  const handleSubscribeNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setIsSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
      }, 3000);
    }
  };

  // Send message to Gemini /api/chat
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      // Setup payload matching backend route
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history: chatMessages
        })
      });

      const data = await response.json();
      
      const novaMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'nova',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, novaMsg]);
    } catch (error) {
      console.error("Error communicating with cyber-backend:", error);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        sender: 'nova',
        text: '⚠️ Enlace neural interrumpido temporalmente. Por seguridad de tus chips, he cargado mi memoria caché local de asistencia offline. Cuéntame qué producto te interesa.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Trigger quick actions in NOVA chatbot
  const handleQuickAction = (actionText: string) => {
    if (actionText === "Ver productos VR") {
      setSelectedCategory("casco");
      document.getElementById("productos")?.scrollIntoView({ behavior: 'smooth' });
      handleSendMessage("Muéstrame los productos de realidad virtual de alta densidad.");
    } else if (actionText === "Comparar audífonos") {
      setSelectedCategory("auriculares");
      document.getElementById("productos")?.scrollIntoView({ behavior: 'smooth' });
      handleSendMessage("¿Cuál es la diferencia entre el Titan Audio X y el Vortex Spatial Audio Stream?");
    } else if (actionText === "Consultar garantías") {
      handleSendMessage("Explícame cómo funciona la garantía oficial de 2 años en WIZAVS.");
    } else if (actionText === "Hablar con un asesor") {
      window.open("https://wa.me/573227142196", "_blank");
      handleSendMessage("Quiero conectarme vía WhatsApp con un asesor humano directo.");
    }
  };

  // Category Selector Rendering Helper
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'gafas': return <Glasses className="w-5 h-5 text-cyber-pink" />;
      case 'casco': return <Tv className="w-5 h-5 text-cyber-cyan" />;
      case 'auriculares': return <Headphones className="w-5 h-5 text-cyber-purple" />;
      case 'guante': return <Hand className="w-5 h-5 text-cyber-pink" />;
      default: return <Cpu className="w-5 h-5" />;
    }
  };

  // Filter products by category and active search query
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === 'todos' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.specs.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative min-h-screen selection:bg-cyber-pink selection:text-white pb-12" id="root-canvas">
      {/* 1. Futuristic Background Effects Layer */}
      <BackgroundEffects />

      {/* 2. Interactive Cursor Matrix Trail */}
      <CursorTrail />

      {/* 3. Global Scanner Accent Bar */}
      <div className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00E5FF] via-[#0051FF] to-[#00A2FF] z-50 shadow-[0_0_20px_rgba(0,229,255,0.9)]" />

      {/* 4. Glassmorphism Sticky Header */}
      <header className="sticky top-1.5 z-40 w-full glass-panel border-b border-white/5 transition-all duration-300 overflow-hidden" id="main-header">
        {/* Retro Pac-Man animated blurred ghost track */}
        <PacmanTrack />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 relative z-10">
          
          {/* Glowing Brand Logo & Title */}
          <a href="#inicio" className="flex items-center gap-3 group shrink-0" onClick={() => setActiveTab('#inicio')}>
            <div className="relative w-12 h-12 bg-gradient-to-tr from-[#00E5FF] via-[#0051FF] to-blue-500 rounded-xl p-0.5 flex items-center justify-center shadow-[0_0_20px_rgba(0,229,255,0.6)] group-hover:scale-105 transition-transform" id="cyber-brand-badge">
              <div className="bg-[#050816] w-full h-full rounded-[10px] flex items-center justify-center relative overflow-hidden">
                <Skull className="w-5 h-5 text-cyber-cyan animate-pulse relative z-10" />
                <Activity className="w-8 h-8 text-[#00E5FF]/20 absolute animate-[pulse_1.5s_infinite]" />
              </div>
              <div className="absolute inset-0 rounded-xl bg-cyber-cyan filter blur-md opacity-25 group-hover:opacity-60 transition-opacity animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black font-orbitron tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-[#00E5FF] to-blue-500 neon-glow-cyan">
                {BRANDING.title}
              </span>
              <span className="text-[10px] tracking-widest text-cyber-secondary font-mono leading-none flex items-center gap-1 uppercase">
                <span>SYSTEM v{BRANDING.version}</span>
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              </span>
            </div>
          </a>

          {/* Symmetrical Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 font-mono uppercase text-xs" id="desktop-nav">
            {[
              { label: 'Inicio', target: '#inicio' },
              { label: 'Productos', target: '#productos' },
              { label: 'Acondicionamiento', target: '#acondicionamiento' },
              { label: 'Comunidad', target: '#resenas' },
              { label: 'Sobre Nosotros', target: '#nosotros' },
              { label: '¡Me lo llevo!', target: '#contacto' }
            ].map((link) => (
              <a
                key={link.target}
                href={link.target}
                onClick={() => setActiveTab(link.target)}
                className={`relative px-4 py-2 rounded-full transition-all tracking-wider ${
                  activeTab === link.target 
                    ? 'text-cyber-cyan bg-white/5 border border-white/10' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                {activeTab === link.target && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-cyber-cyan rounded-full shadow-[0_0_8px_#00E5FF]" />
                )}
              </a>
            ))}
          </nav>

          {/* Action Hub (Search Bar + Synthesizer + Cart trigger) */}
          <div className="flex items-center gap-4">
            
            {/* Desktop Quick Search Input */}
            <div className="hidden md:flex items-center relative max-w-xs" id="quick-search">
              <input
                type="text"
                placeholder="Introducir implante o especificación..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-cyber-dark/80 text-white font-mono text-xs px-4 py-2 pl-9 rounded-full border border-white/10 focus:outline-none focus:border-cyber-cyan transition-colors"
              />
              <Search className="absolute left-3 w-3.5 h-3.5 text-cyber-secondary" />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 text-red-400 hover:text-red-300">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Audio synth relocated to floating cockpit below */}

            {/* Glowing Shopping Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 bg-cyber-purple/10 hover:bg-cyber-purple/20 text-white rounded-xl border border-cyber-purple/20 hover:border-cyber-cyan transition-all transform hover:scale-105 group"
              id="shopping-cart-button"
            >
              <ShoppingBag className="w-5 h-5 text-cyber-cyan group-hover:text-cyber-pink transition-colors" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-cyber-pink to-cyber-purple text-white text-[10px] font-bold font-mono h-5 w-5 rounded-full flex items-center justify-center border border-white/20 animate-bounce">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Mobile/Tablet Sub-Header Search */}
        <div className="md:hidden px-4 pb-3 flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Buscar implantes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-cyber-dark/95 text-white font-mono text-xs px-4 py-2.5 pl-9 rounded-lg border border-white/10 focus:outline-none focus:border-cyber-cyan"
            />
            <Search className="absolute left-3 top-3 w-3.5 h-3.5 text-cyber-secondary" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-3.5 text-red-400">
                <X className="w-3" />
              </button>
            )}
          </div>
        </div>

      </header>

      {/* 5. HERO PANEL (Year 2026 Immersive Experience Portal) */}
      <section 
        id="inicio"
        className="relative min-h-[90vh] md:min-h-screen py-20 flex items-center text-left overflow-hidden"
      >
        {/* Cinematic Background Video Layer */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={videoMuted}
            playsInline
            className="w-full h-full object-cover scale-[1.05]"
          >
            <source src="https://hgbaemkbxfnmxeedgaxg.supabase.co/storage/v1/object/sign/Videos%20o%20imagenes/Video%20J.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kMDMzMWNlZi0xOGRlLTQxOTEtYjBlMC04ZTc4YTUwNWUxYWUiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJWaWRlb3MgbyBpbWFnZW5lcy9WaWRlbyBKLm1wNCIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODIyNjA5NTcsImV4cCI6MTgxMzc5Njk1N30.SdoG5Bhabu9iMVgp76nZgwz4YDIlCJs9jNChcX3k_bk" type="video/mp4" />
          </video>
          {/* Futuristic overlays to ensure deep dark accessibility contrast and cyberpunk atmosphere */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050816]/95 via-[#050816]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-[#050816]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#050816_95%)]" />
          {/* Cyber-scanline for screen effect */}
          <div className="absolute inset-0 cyber-scanline opacity-10" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Metadata with High Density Layout */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            
            <div className="inline-flex items-center gap-2 bg-cyber-pink/10 border border-cyber-pink/30 px-3 py-1 rounded-full text-cyber-pink font-mono text-[10px] uppercase tracking-widest leading-none">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>PROTOCOLO WIZAVS ACTIVO</span>
            </div>

            <h1 
              className="text-4xl sm:text-5xl md:text-6xl font-black font-orbitron tracking-tight text-white uppercase italic"
              style={{ fontFamily: 'Orbitron', fontStyle: 'italic', lineHeight: '54px' }}
            >
              EL FUTURO DEL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink neon-glow-pink" style={{ borderWidth: '6px' }}>GAMING</span> YA ESTÁ AQUÍ
            </h1>

            <p 
              className="text-base sm:text-lg text-cyber-secondary leading-relaxed max-w-xl font-orbitron italic font-bold"
              style={{ fontFamily: 'Orbitron', fontStyle: 'italic', fontWeight: 'bold' }}
            >
              En Wizavs, combinamos tecnología, diseño e innovación para ofrecer productos de alta calidad que elevan tu rendimiento y estilo. Desde visores gaming de última generación hasta cascos diseñados para brindar comodidad, seguridad y máximo desempeño, cada detalle está pensado para superar tus expectativas. Descubre una nueva forma de vivir la tecnología con productos confiables, modernos y creados para quienes buscan siempre ir un paso adelante.
            </p>

            {/* Glowing Action Buttons with customized Neon-Glass */}
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <a
                href="#productos"
                className="px-6 py-3.5 rounded-xl font-mono text-xs uppercase tracking-widest text-white hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(84,128,176,0.4)] flex items-center gap-2"
                style={{ backgroundColor: '#5480b0', backgroundImage: 'none' }}
                onClick={() => setSelectedCategory('todos')}
              >
                <span>Explorar Productos</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#acondicionamiento"
                className="px-6 py-3.5 rounded-xl font-mono text-xs uppercase tracking-widest bg-white/5 hover:bg-white/10 text-cyber-cyan border border-cyber-cyan/30 flex items-center gap-2 transition-all hover:border-cyber-cyan"
              >
                <span style={{ fontFamily: 'Orbitron' }}>Ver Parámetros Clínicos</span>
                <Info className="w-4 h-4 text-cyber-cyan" />
              </a>
            </div>

            {/* Neural Gear Real Statistics banner */}
            <div className="grid grid-cols-3 gap-6 sm:gap-8 bg-white/5 border border-white/10 p-6 rounded-2xl w-full max-w-lg mt-8 font-mono">
              {[
                { valor: '+10K', label: 'CLIENTES' },
                { valor: '+500', label: 'PRODUCTOS' },
                { valor: '4.9', label: 'VALORACIÓN' }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col text-left">
                  <span className="text-2xl sm:text-3xl font-black text-white font-orbitron">{stat.valor}</span>
                  <span className="text-[10px] text-cyber-secondary tracking-widest mt-1">{stat.label}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Interactive Floating Immersive Interactive Interface (Hero Right Column) */}
          <div className="lg:col-span-5 relative w-full flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyber-cyan to-cyber-pink rounded-3xl opacity-15 filter blur-3xl" />
              
              {/* Main Simulated Hologram dashboard */}
              <div className="relative glass-card border border-white/10 p-6 rounded-3xl flex flex-col gap-6 shadow-2xl">
                
                <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyber-pink animate-pulse" />
                    <span className="text-[10px] text-white tracking-wider">HOLO-DISPLAY REPRODUCTOR</span>
                  </div>
                  <span className="text-[10px] text-cyber-secondary">CONECTADO // SECURE_SSL_ID</span>
                </div>

                {/* Simulated product layout */}
                <div className="flex flex-col gap-4 text-left font-mono">
                  <div className="aspect-video w-full rounded-xl bg-cyber-dark flex flex-col items-center justify-center p-4 relative border border-white/5 overflow-hidden group">
                    <div className="absolute inset-0 cyber-grid opacity-30" />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-cyber-pink text-[#050816] font-black text-[8px] uppercase tracking-wider rounded shadow-[0_0_10px_#00FF55]">ANOMALÍA RETINAL DETECTADA</div>
                    
                    {/* High-tech Neon VR Visor SVG Visual */}
                    <div className="relative flex items-center justify-center w-full h-28 z-10 transition-transform duration-700 transform group-hover:scale-110">
                      {/* Interactive background pulse aura */}
                      <div className="absolute w-24 h-16 rounded-full bg-gradient-to-r from-cyber-cyan/15 to-cyber-pink/20 filter blur-xl animate-pulse" />
                      
                      {/* Floating cyber sparkles */}
                      <span className="absolute top-2 left-10 text-[8px] text-cyber-cyan animate-ping" style={{ animationDuration: '1.5s' }}>✦</span>
                      <span className="absolute bottom-4 right-12 text-[10px] text-cyber-pink animate-pulse" style={{ animationDuration: '2s' }}>✦</span>
                      <span className="absolute top-6 right-8 text-[7px] text-yellow-300 animate-bounce">★</span>

                      <svg viewBox="0 0 120 80" className="w-40 h-28 drop-shadow-[0_0_10px_rgba(0,255,85,0.7)] drop-shadow-[0_0_20px_rgba(0,229,255,0.5)]">
                        <defs>
                          <linearGradient id="visor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#00E5FF" />
                            <stop offset="40%" stopColor="#6A5CFF" />
                            <stop offset="100%" stopColor="#00FF55" />
                          </linearGradient>
                          <filter id="neon-glow-filter" x="-25%" y="-25%" width="150%" height="150%">
                            <feGaussianBlur stdDeviation="2.5" result="blur" />
                            <feMerge>
                              <feMergeNode in="blur" />
                              <feMergeNode in="SourceGraphic" />
                            </feMerge>
                          </filter>
                        </defs>
                        
                        {/* Headband / Strap elements */}
                        <path d="M12,35 C6,35 6,45 12,45" fill="none" stroke="#1d233d" strokeWidth="4" strokeLinecap="round" />
                        <path d="M108,35 C114,35 114,45 108,45" fill="none" stroke="#1d233d" strokeWidth="4" strokeLinecap="round" />
                        <path d="M18,31 L102,31 M18,49 L102,49" fill="none" stroke="#12172d" strokeWidth="2" opacity="0.8" />
                        
                        {/* Main outer chassis */}
                        <rect x="20" y="21" width="80" height="38" rx="12" fill="#080b16" stroke="#222c54" strokeWidth="2" />
                        
                        {/* Side attachment nodes */}
                        <rect x="16" y="28" width="5" height="24" rx="2" fill="#222c54" />
                        <rect x="99" y="28" width="5" height="24" rx="2" fill="#222c54" />
                        <circle cx="18.5" cy="40" r="1.5" fill="#00E5FF" />
                        <circle cx="101.5" cy="40" r="1.5" fill="#00FF55" />

                        {/* Visor screen (Vibrant gradient with gloss) */}
                        <rect x="24" y="25" width="72" height="30" rx="8" fill="url(#visor-grad)" stroke="#131936" strokeWidth="1.5" opacity="0.95" />
                        
                        {/* Internal neon reflection bands */}
                        <path d="M28,29 L92,29" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
                        <path d="M30,42 L90,42" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" filter="url(#neon-glow-filter)" />
                        <path d="M38,46 L82,46" fill="none" stroke="#00FF55" strokeWidth="1.5" strokeLinecap="round" filter="url(#neon-glow-filter)" opacity="0.9" />
                        
                        {/* External frame accent bars */}
                        <path d="M22,23 L34,23" fill="none" stroke="#00FF55" strokeWidth="2" strokeLinecap="round" />
                        <path d="M86,23 L98,23" fill="none" stroke="#00FF55" strokeWidth="2" strokeLinecap="round" />
                        <path d="M22,57 L34,57" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" />
                        <path d="M86,57 L98,57" fill="none" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" />

                        {/* HUD / Sci-fi targeting circle */}
                        <circle cx="60" cy="40" r="9" fill="none" stroke="#ffffff" strokeWidth="0.75" strokeDasharray="3,2" opacity="0.5" />
                        <circle cx="60" cy="40" r="2.5" fill="#ffffff" opacity="0.7" />
                        <path d="M60,28 L60,32 M60,48 L60,52 M48,40 L52,40 M68,40 L72,40" fill="none" stroke="#ffffff" strokeWidth="0.75" opacity="0.5" />
                        
                        {/* Corner technological brackets */}
                        <path d="M26,28 L29,28 L29,31" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
                        <path d="M94,28 L91,28 L91,31" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
                        <path d="M26,52 L29,52 L29,49" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
                        <path d="M94,52 L91,52 L91,49" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
                      </svg>
                    </div>

                    <span className="text-xs text-white uppercase font-bold tracking-widest mt-3 z-10 font-orbitron">NEURAL VISION X HUD</span>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[11px] text-cyber-secondary">Frecuencia recomendada</span>
                    <span className="text-xs text-cyber-cyan font-bold font-orbitron">240Hz RETINAL FREQ</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-cyber-secondary">Precio de liquidación</span>
                    <span className="text-sm text-cyber-pink font-bold font-orbitron">{formatCOP(289900)}</span>
                  </div>
                  
                  <button 
                    onClick={() => {
                      const item = PRODUCTS.find(p => p.id === 'neural-vision');
                      if (item) handleAddToCart(item);
                    }}
                    className="w-full mt-2 py-2.5 bg-cyber-cyan/10 hover:bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/30 hover:border-cyber-cyan text-xs font-bold uppercase rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>ANCLAR AL CARRO</span>
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. ADVANTAGES SECTION ("VENTAJAS" / ¿POR QUÉ ELEGIRNOS?) */}
      <section className="py-16 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black font-orbitron tracking-wider text-white uppercase">
            ¿POR QUÉ ELEGIRNOS?
          </h2>
          <div className="w-16 h-1 bg-cyber-pink mx-auto mt-2 shadow-[0_0_8px_#00FF55]" />
          <p className="text-sm text-cyber-secondary mt-4 font-mono">
            Sistemas biomédicos construidos bajo la norma Cyber-Space 4-0
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Cpu className="w-8 h-8 text-cyber-pink" />,
              title: "Tecnología de Punta",
              desc: "Implantes certificados de altísima velocidad y biofc."
            },
            {
              icon: <Shield className="w-8 h-8 text-cyber-cyan" />,
              title: "Garantía Oficial",
              desc: "2 Años de protección con recambio por drones express."
            },
            {
              icon: <Rocket className="w-8 h-8 text-cyber-purple" />,
              title: "Envíos Nacionales",
              desc: "Despacho inmediato a toda Colombia con transportadora VIP."
            },
            {
              icon: <MessageSquare className="w-8 h-8 text-cyber-pink" />,
              title: "Asistencia Inteligente",
              desc: "NOVA AI activa las 24/7 para calibración y soporte."
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="glass-card border border-white/5 p-6 rounded-2xl text-center flex flex-col items-center gap-4 hover:border-glow-purple transition-all hover:scale-[1.03]"
              id={`advantage-card-${idx}`}
            >
              <div className="p-3 bg-white/5 rounded-2xl border border-white/10 shrink-0">
                {item.icon}
              </div>
              <h3 className="text-md font-bold font-orbitron text-white">{item.title}</h3>
              <p className="text-xs text-cyber-secondary leading-relaxed font-mono">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. DYNAMIC CATEGORIES AND PRODUCT CATALOGUE */}
      <section id="productos" className="relative w-full border-t border-white/5 overflow-hidden">
        
        {/* Cinematic Background Video Layer for Products Section */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
          <video
            ref={productsVideoRef}
            autoPlay
            loop
            muted={productsVideoMuted}
            playsInline
            className="w-full h-full object-cover scale-[1.05]"
          >
            <source src="https://hgbaemkbxfnmxeedgaxg.supabase.co/storage/v1/object/sign/Videos%20o%20imagenes/Crea_un_video_con_la_202606231909.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kMDMzMWNlZi0xOGRlLTQxOTEtYjBlMC04ZTc4YTUwNWUxYWUiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJWaWRlb3MgbyBpbWFnZW5lcy9DcmVhX3VuX3ZpZGVvX2Nvbl9sYV8yMDI2MDYyMzE5MDkubXA0Iiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc4MjM0NTIyNywiZXhwIjoxODEzODgxMjI3fQ.DiHi8VsPigDnJ7wfp4YNnUb-JolzV6e4nLfGRT-TFyc" type="video/mp4" />
          </video>
          {/* Dark overlays for high contrast content accessibility */}
          <div className="absolute inset-0 bg-[#050816]/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-[#050816]/95" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050816_90%)]" />
          <div className="absolute inset-0 cyber-scanline opacity-5" />
        </div>

        <div className="py-20 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Hub */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <h2 className="text-3xl font-black font-orbitron tracking-wider text-white uppercase flex items-center gap-3">
              <span>TECNOLOGÍA PREMIUM</span>
              <span className="text-xs bg-cyber-pink/20 block border border-cyber-pink/40 px-2 py-0.5 rounded text-cyber-pink font-mono">EN OFERTA ECONÓMICA</span>
            </h2>
            <div className="w-20 h-1 bg-cyber-cyan mt-1.5 shadow-[0_0_8px_#00E5FF]" />
            <p className="text-sm text-cyber-secondary mt-3 font-mono">
              Frecuencia premium de audio inmersivo, VR 16K y sensores biónicos
            </p>
          </div>

          {/* Interactive Search Alert */}
          {searchQuery && (
            <div className="text-xs font-mono text-cyber-cyan bg-cyber-cyan/10 px-3 py-1.5 rounded border border-cyber-cyan/30">
              Mostrando resultados para: <span className="underline italic">"{searchQuery}"</span>
            </div>
          )}
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-10 overflow-x-auto pb-2" id="categories-tabs">
          <button
            onClick={() => setSelectedCategory('todos')}
            className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all border flex items-center gap-2 cursor-pointer ${
              selectedCategory === 'todos'
                ? 'bg-gradient-to-r from-cyber-purple to-cyber-pink text-white border-none shadow-md'
                : 'bg-white/5 text-cyber-secondary border-white/10 hover:border-white/2 hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>Todos los implantes</span>
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all border flex items-center gap-2 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-cyber-purple to-cyber-pink text-white border-none shadow-md'
                  : 'bg-white/5 text-cyber-secondary border-white/10 hover:border-white/20 hover:text-white'
              }`}
            >
              {getCategoryIcon(cat.id)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Empty Catalog Warning */}
        {filteredProducts.length === 0 && (
          <div className="glass-card border border-white/10 p-12 text-center rounded-3xl max-w-xl mx-auto my-12">
            <Info className="w-12 h-12 text-cyber-pink mx-auto mb-4 animate-pulse" />
            <h3 className="text-lg font-bold font-orbitron text-white">BÚSQUEDA INTERRUMPIDA</h3>
            <p className="text-xs text-cyber-secondary mt-2 font-mono">
              Ninguno de nuestros implantes activos coincide con "{searchQuery}". Sintoniza con NOVA para ver si podemos importarlo para ti en el nexo.
            </p>
            <button
              onClick={() => { setSelectedCategory('todos'); setSearchQuery(''); }}
              className="mt-6 px-4 py-2 bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/40 hover:bg-cyber-pink hover:text-white text-xs font-mono rounded transition-all"
            >
              RESTAURAR TODOS LOS PRODUCTOS
            </button>
          </div>
        )}

        {/* Responsive Catalog Cards Grid (Interactive Layout with 3D Tilt Hover Scale) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="group glass-card border border-white/5 rounded-3xl overflow-hidden flex flex-col hover:scale-[1.03] hover:border-glow-cyan transition-all duration-300 relative"
              id={`product-card-${p.id}`}
            >
              {/* Product Badge */}
              {p.badge && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-[10px] font-bold font-mono tracking-widest uppercase bg-gradient-to-r from-cyber-pink to-cyber-purple text-white px-3 py-1 rounded-full shadow-[0_0_10px_rgba(255,79,163,0.5)]">
                    {p.badge}
                  </span>
                </div>
              )}

              {/* Dynamic Cyber Reference Image Display (Matching Cyberpunk theme/banner) */}
              <div className="aspect-video w-full bg-cyber-dark relative overflow-hidden border-b border-white/5 group/img-container">
                {/* Real Reference Image with high-performance overlay */}
                <img 
                  src={p.image} 
                  alt={p.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 duration-700 transition-transform mix-blend-lighten filter saturate-[1.25] brightness-[0.9]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradients and grids */}
                <div className="absolute inset-0 cyber-grid opacity-15" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent opacity-90" />
                
                {/* Floating Glowing Icon Badge in the corner */}
                <div className="absolute top-4 right-4 z-15">
                  <div className="w-8 h-8 rounded-lg bg-[#050816]/90 border border-white/10 flex items-center justify-center shadow-[0_0_10px_rgba(0,229,255,0.25)] group-hover:border-cyber-cyan/50 transition-colors">
                    {p.category === 'gafas' && <Glasses className="w-4 h-4 text-cyber-pink" />}
                    {p.category === 'casco' && <Tv className="w-4 h-4 text-cyber-cyan" />}
                    {p.category === 'auriculares' && <Headphones className="w-4 h-4 text-cyber-purple" />}
                    {p.category === 'guante' && <Hand className="w-4 h-4 text-cyber-pink" />}
                  </div>
                </div>

                {/* Micro tech overlays */}
                <div className="absolute bottom-3 left-4 text-[8px] text-cyber-cyan/80 font-mono flex items-center gap-1.5 bg-[#050816]/75 px-2 py-0.5 rounded border border-cyber-cyan/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-ping" />
                  <span>REF: {p.id.toUpperCase()}</span>
                </div>

                {/* Cyberpunk details design */}
                <div className="absolute bottom-3 right-4 text-[8px] text-cyber-secondary font-mono bg-[#050816]/75 px-2 py-0.5 rounded border border-white/5">
                  SYS v{BRANDING.version}
                </div>
              </div>

              {/* Product Info Description Area */}
              <div className="p-6 flex-1 flex flex-col text-left gap-4 font-mono">
                
                {/* Category & Ratings row */}
                <div className="flex items-center justify-between text-[11px] text-cyber-secondary">
                  <span className="uppercase tracking-widest font-mono text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/5">
                    {p.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                    <span className="font-bold text-white">{p.rating}</span>
                  </div>
                </div>

                <div className="flex flex-col">
                  <h3 className="text-lg font-black tracking-wide text-white font-orbitron group-hover:text-cyber-cyan transition-colors uppercase">
                    {p.name}
                  </h3>
                  <p className="text-xs text-cyber-secondary leading-relaxed mt-2 line-clamp-3">
                    {p.description}
                  </p>
                </div>

                {/* Specs List Tags */}
                <div className="flex flex-wrap gap-1.5 my-1">
                  {p.specs.map((spec, i) => (
                    <span key={i} className="text-[9px] bg-cyber-dark/80 text-cyber-cyan border border-cyber-cyan/15 px-2 py-0.5 rounded uppercase">
                      • {spec}
                    </span>
                  ))}
                </div>

                {/* Price tags and Add trigger */}
                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-red-400 line-through tracking-wider">
                      {formatCOP(p.originalPrice)}
                    </span>
                    <span className="text-lg font-black text-white font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-white to-cyber-pink">
                      {formatCOP(p.price)}
                    </span>
                  </div>

                  <button
                    onClick={() => handleAddToCart(p)}
                    className="px-4 py-2.5 bg-gradient-to-r from-cyber-purple/20 to-cyber-pink/20 hover:from-cyber-purple hover:to-cyber-pink hover:text-white border border-cyber-purple/40 hover:border-transparent text-cyber-cyan hover:shadow-[0_0_15px_rgba(255,79,163,0.3)] text-xs font-bold uppercase rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>ANEXAR</span>
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>

      {/* 8. PROFESSIONAL NEXUS TIPS SECTION (Added value to boost E-commerce conversion) */}
      <section id="acondicionamiento" className="py-16 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5 text-left">
        <div className="glass-panel border border-cyber-pink/20 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyber-pink/5 rounded-full filter blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyber-cyan/5 rounded-full filter blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="px-3 py-1 bg-cyber-pink/10 border border-cyber-pink/30 text-cyber-pink text-[10px] uppercase tracking-widest font-mono rounded-full self-start">
                RECOMENDACIÓN DEL NEXO CLÍNICO
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-orbitron text-white leading-tight uppercase">
                TIPS DE COMODIDAD & SINCRONIZACIÓN NEURAL
              </h2>
              <p className="text-xs text-cyber-secondary font-mono leading-relaxed">
                Antes de activar tus parches de Realidad Aumentada o sumergirte en el audio inmersivo continuo, consulta la guía de overclocks sanitarios para tu puerto bionico.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex gap-4">
                <Clock className="w-10 h-10 text-cyber-cyan shrink-0" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-bold font-orbitron text-white text-sm uppercase">Pauta de Descanso 50-10</h3>
                  <p className="text-cyber-secondary leading-relaxed leading-5">
                    Por cada 50 minutos de conexión neural a 240Hz, descansa 10 minutos enfocando tu pupila en objetos físicos del mundo real a más de 5 metros.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex gap-4">
                <Shield className="w-10 h-10 text-cyber-pink shrink-0" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-bold font-orbitron text-white text-sm uppercase">Sincronización Háptica Térmica</h3>
                  <p className="text-cyber-secondary leading-relaxed leading-5">
                    Asegúrate de calibrar tus guantes Synapse en condiciones de temperatura templada. El modo bimetálico autolimpia impurezas dérmicas automáticamente.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex gap-4">
                <Cpu className="w-10 h-10 text-cyber-purple shrink-0" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-bold font-orbitron text-white text-sm uppercase">Actualizaciones de Firmware v3.7</h3>
                  <p className="text-cyber-secondary leading-relaxed leading-5">
                    Todos los audífonos Titan y Vortex reciben actualizaciones continuas. Sincronízalos con NOVA en el chat para descargar los codecs acústicos de invierno.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex gap-4">
                <HelpCircle className="w-10 h-10 text-cyber-cyan shrink-0" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-bold font-orbitron text-white text-sm uppercase">Métodos de Carga Segura</h3>
                  <p className="text-cyber-secondary leading-relaxed leading-5">
                    Carga tus cyberdecks mediante puertos de alimentación con toma a tierra certificada. Protege tus chips contra sobretensiones imprevistas.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 9. REVIEWS CAROUSEL WITH INTERACTIVE ACTION ("RESEÑAS") */}
      <section id="resenas" className="py-20 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black font-orbitron tracking-wider text-white uppercase">
            RESEÑAS DE LA COMUNIDAD
          </h2>
          <div className="w-16 h-1 bg-cyber-pink mx-auto mt-2 shadow-[0_0_8px_#00FF55]" />
          <p className="text-sm text-cyber-secondary mt-3 font-mono">
            Retroalimentación provista de la red directa del nexo
          </p>
        </div>

        {/* Carousel display layout */}
        <div className="relative glass-panel rounded-3xl max-w-4xl mx-auto p-8 border border-white/10 overflow-hidden text-left font-mono">
          <div className="absolute top-2 right-4 text-[9px] text-cyber-secondary">verified_user COMPROBADO EN BLOCKCHAIN</div>
          
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <img 
                src={REVIEWS[currentReviewIdx].avatar} 
                alt={REVIEWS[currentReviewIdx].user}
                className="w-16 h-16 rounded-2xl border-2 border-cyber-pink object-cover" 
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold font-orbitron text-white uppercase">{REVIEWS[currentReviewIdx].user}</span>
                <span className="text-[10px] text-cyber-cyan">REGISTRO: {REVIEWS[currentReviewIdx].date}</span>
                <div className="flex items-center gap-0.5 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(REVIEWS[currentReviewIdx].rating) 
                          ? 'text-amber-400 fill-current' 
                          : 'text-white/20'
                      }`} 
                    />
                  ))}
                  <span className="text-xs font-bold text-white ml-1">{REVIEWS[currentReviewIdx].rating}</span>
                </div>
              </div>
            </div>

            <p className="text-sm italic text-white/90 leading-relaxed leading-6 tracking-wide pl-2 border-l-2 border-cyber-cyan">
              "{REVIEWS[currentReviewIdx].comment}"
            </p>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-cyber-secondary">
                Holograma {currentReviewIdx + 1} de {REVIEWS.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentReviewIdx((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1))}
                  className="p-2 rounded-lg bg-white/5 hover:bg-cyber-cyan/20 text-white hover:text-cyber-cyan border border-white/5 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentReviewIdx((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1))}
                  className="p-2 rounded-lg bg-white/5 hover:bg-cyber-pink/20 text-white hover:text-cyber-pink border border-white/5 transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* 10. ABOUT US SECTION ("QUIÉNES SOMOS" / NEURAL GEAR CONNECTS FUTURE...) */}
      <section id="nosotros" className="py-16 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="text-2xl sm:text-3xl font-black font-orbitron tracking-wider text-white uppercase">
              QUIÉNES SOMOS
            </h2>
            <div className="w-20 h-1 bg-cyber-pink shadow-[0_0_8px_#00FF55]" />
            <p className="text-md font-bold text-cyber-cyan font-mono tracking-wide">
              MECANISMOS INMERSIVOS DE ALTO RENDIMIENTO EN COLOMBIA
            </p>
            <p className="text-sm text-cyber-secondary leading-relaxed font-mono">
              En WIZAVS conectamos el futuro con el presente mediante equipamiento inmersivo de alto rendimiento. Conectamos implantes retinales, decodificadores neuronales y audio feed progresivo a bio-receptores estables. Nuestro objetivo es transformar la experiencia digital de jugadores, creadores de contenido y profesionales del ciberespacio colombiano garantizando seguridad e interactividad directa.
            </p>
            <p className="text-sm text-cyber-secondary leading-relaxed font-mono">
              Bajo la dirección estratégica y tecnológica de nuestro CEO Javier Cris, nos hemos consolidado como pioneros en la ingeniería biometrónica y distribución de hardware inmersivo en el territorio nacional. Nuestra visión es democratizar el ciberespacio con periféricos de ultra-latencia cero, forjando una comunidad indestructible unida por el overclocking táctico, la estimulación sensorial segura y la pasión por el juego sin límites.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              <a
                href="https://wa.me/573227142196"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 rounded-xl font-mono text-xs flex items-center gap-2.5 justify-center transition-all group shadow-[0_0_15px_rgba(37,211,102,0.1)] hover:shadow-[0_0_20px_rgba(37,211,102,0.25)]"
              >
                <Smartphone className="w-4 h-4 animate-bounce" />
                <div className="flex flex-col items-start leading-tight">
                  <span className="font-bold text-white uppercase text-[10px]">WhatsApp del CEO</span>
                  <span className="text-[9px] text-cyber-secondary group-hover:text-white transition-colors">+57 322 714 2196</span>
                </div>
              </a>

              <a
                href="https://www.instagram.com/javcris98x/"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 bg-gradient-to-tr from-[#962fbf]/10 to-[#fa7e1e]/10 hover:from-[#962fbf]/20 hover:to-[#fa7e1e]/20 text-[#fbad50] border border-[#fbad50]/30 rounded-xl font-mono text-xs flex items-center gap-2.5 justify-center transition-all shadow-[0_0_15px_rgba(251,173,80,0.1)] hover:shadow-[0_0_20px_rgba(251,173,80,0.25)]"
              >
                <Instagram className="w-4 h-4" />
                <div className="flex flex-col items-start leading-tight">
                  <span className="font-bold text-white uppercase text-[10px]">Instagram del CEO</span>
                  <span className="text-[9px] text-cyber-secondary">@javcris98x</span>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap gap-4 mt-4">
              <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl font-mono text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-cyber-pink" />
                <span>Protocolo de Cripto-Seguridad</span>
              </div>
              <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl font-mono text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-cyber-cyan" />
                <span>Distribución Retinal Autorizada</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-sm rounded-3xl overflow-hidden aspect-square flex flex-col items-center justify-center bg-cyber-dark border border-cyber-cyan/30 shadow-[0_0_20px_rgba(0,229,255,0.2)] hover:border-cyber-pink/40 hover:shadow-[0_0_25px_rgba(0,255,85,0.35)] transition-all group">
              <div className="absolute inset-0 cyber-grid opacity-30" />
              
              {/* Generated CEO character image */}
              <img 
                src="/src/assets/images/ceo_javier_cris_chibi_1782430371572.jpg" 
                alt="CEO Javier Cris" 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              
              {/* Tech overlay scan lines and gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent opacity-80" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cyber-dark to-transparent" />
              
              {/* Sci-fi layout frame overlay */}
              <div className="absolute inset-3 border border-white/10 rounded-2xl pointer-events-none" />
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-cyber-pink" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-cyber-pink" />
              
              {/* Floating indicators */}
              <span className="absolute top-6 left-6 text-[8px] bg-cyber-pink/20 text-cyber-pink px-1.5 py-0.5 rounded font-mono border border-cyber-pink/30 shadow-[0_0_8px_#00FF55]">CEO LIVE FEED</span>
              <span className="absolute top-6 right-6 w-2 h-2 rounded-full bg-cyber-pink animate-pulse" />

              <span className="text-xs text-white font-bold font-orbitron tracking-widest uppercase mt-auto mb-6 block relative z-10 text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                CEO JAVIER CRIS <span className="text-cyber-cyan font-mono block text-[9px] mt-1 tracking-wider">WIZAVS CENTRAL CORE</span>
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 11. SOCIAL MEDIA & NEWSLETTER SUBSCRIPTION SECTION */}
      <section className="py-16 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Newsletter subscription form */}
          <div className="glass-panel border border-white/10 rounded-3xl p-8 relative overflow-hidden flex flex-col gap-5 font-mono">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-pink/5 rounded-full filter blur-2xl" />
            <h3 className="text-xl font-black font-orbitron text-white uppercase flex items-center gap-2">
              <span>SUSCRÍBETE AL BOLETÍN INFONEXO</span>
            </h3>
            <p className="text-xs text-cyber-secondary leading-relaxed">
              Recibe especificaciones clínicas, descuentos de liquidación, parches de actualización de controladores táctiles y la lista de overclocks de WIZAVS directamente en tu receptor electrónico.
            </p>

            {isSubscribed ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl flex items-center gap-3 text-emerald-400">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <div className="text-xs">
                  <span className="font-bold block uppercase font-orbitron">¡CONEXIÓN DE BOLETÍN SINTONIZADA!</span>
                  Pronto llegará un holo-correo con ofertas de invierno.
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribeNewsletter} className="flex flex-col sm:flex-row gap-2 mt-2">
                <input
                  type="email"
                  required
                  placeholder="Introduce tu dirección de holo-correo..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 bg-cyber-dark/80 text-white text-xs px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:border-cyber-pink font-mono"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-gradient-to-r from-cyber-pink to-cyber-purple text-white hover:brightness-110 font-bold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>Sincronizar</span>
                  <Plus className="w-4 h-4" />
                </button>
              </form>
            )}
            <div className="text-[10px] text-cyber-secondary">
              *Respetamos tu privacidad ciberespacial. Ningún dato de parches neuronales será compartido.
            </div>
          </div>

          {/* Social media connections section */}
          <div className="glass-panel border border-white/10 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between gap-6 font-mono">
            <div className="absolute top-0 left-0 w-32 h-32 bg-cyber-cyan/5 rounded-full filter blur-2xl" />
            <div>
              <h3 className="text-xl font-black font-orbitron text-white uppercase flex items-center gap-2">
                <span>COMUNIDAD EN LAS REDES</span>
              </h3>
              <p className="text-xs text-cyber-secondary leading-relaxed mt-2">
                Únete a la red global de simulación. Comparte setups de ciberestaciones, debate overclocking y recibe asistencia por chat clínico directo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="https://wa.me/573227142196"
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 rounded-xl font-mono text-xs flex items-center gap-2.5 justify-center transition-all group"
              >
                <div className="p-1 rounded-lg bg-[#25D366]/20">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start leading-tight">
                  <span className="font-bold text-white uppercase text-[10px]">WhatsApp</span>
                  <span className="text-[9px]">Chatear</span>
                </div>
              </a>

              <a
                href="https://instagram.com/neuralgear"
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-gradient-to-tr from-[#962fbf]/10 to-[#fa7e1e]/10 hover:from-[#962fbf]/20 hover:to-[#fa7e1e]/20 text-[#fbad50] border border-[#fbad50]/30 rounded-xl font-mono text-xs flex items-center gap-2.5 justify-center transition-all"
              >
                <div className="p-1 rounded-lg bg-[#fa7e1e]/20">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start leading-tight">
                  <span className="font-bold text-white uppercase text-[10px]">Instagram</span>
                  <span className="text-[9px]">Sintonizar</span>
                </div>
              </a>

              <a
                href="https://x.com/neuralgear"
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-white/5 hover:bg-white/10 text-white border border-white/20 rounded-xl font-mono text-xs flex items-center gap-2.5 justify-center transition-all"
              >
                <div className="p-1 rounded-lg bg-white/10">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start leading-tight">
                  <span className="font-bold text-white uppercase text-[10px]">Red X</span>
                  <span className="text-[9px]">Transmisión</span>
                </div>
              </a>
            </div>

            <div className="text-[10px] text-cyber-secondary uppercase tracking-widest text-right">
              ORGANIZACIÓN NEURAL GEAR COLOMBIA
            </div>
          </div>

        </div>
      </section>

      {/* 12. PAYMENTS BANNER / MEDIOS DE PAGO */}
      <section id="contacto" className="py-12 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 text-mono text-xs flex flex-col gap-8 relative overflow-hidden bg-cyber-dark/80">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyber-cyan/5 to-transparent rounded-full filter blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-cyber-pink/5 to-transparent rounded-full filter blur-3xl pointer-events-none" />
          
          {/* Header section with high-tech badge and title */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-white/10 pb-6 text-center md:text-left">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-center md:justify-start gap-2 text-cyber-cyan mb-1">
                <CreditCard className="w-5 h-5 text-cyber-pink animate-pulse" />
                <span className="font-orbitron font-extrabold tracking-widest text-[10px] uppercase bg-cyber-pink/10 px-2 py-0.5 rounded text-cyber-pink border border-cyber-pink/20">PASARELA TRANSACCIONAL HOLOGRÁFICA</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black font-orbitron tracking-wider text-white uppercase">
                MÓDULO DE ADQUISICIÓN Y PAGO DIRECTO
              </h2>
              <p className="text-xs text-cyber-secondary mt-1 font-mono">
                Adquiere tus implantes cibernéticos con procesamiento instantáneo en Colombia.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-cyber-dark px-4 py-2.5 rounded-xl border border-white/5 shadow-inner">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[9px] text-cyber-secondary font-mono tracking-widest uppercase">SERVIDOR CENTRAL CONECTADO</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Side: Receipt Simulator Column */}
            <div className="lg:col-span-5 bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between text-left relative overflow-hidden">
              <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                  <span className="text-cyber-cyan font-bold uppercase tracking-wider text-[10px] font-orbitron">CÁLCULO DE VALOR DE CARGA</span>
                  <span className="text-[8px] bg-cyber-cyan/10 text-cyber-cyan px-1.5 py-0.5 rounded font-mono">SECURE REF: {Math.floor(Math.random() * 900000 + 100000)}</span>
                </div>

                <div className="flex flex-col gap-3">
                  {cart.length > 0 ? (
                    <>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[9px] text-cyber-secondary uppercase">Implantes en tu Holo-Carro:</span>
                        <div className="max-h-[110px] overflow-y-auto pr-1 flex flex-col gap-1">
                          {cart.map((item) => (
                            <div key={item.product.id} className="flex justify-between items-center text-[10px] bg-white/5 p-2 rounded border border-white/5">
                              <span className="text-white truncate max-w-[150px] font-bold uppercase">{item.product.name} (x{item.quantity})</span>
                              <span className="text-cyber-pink font-mono">{formatCOP(item.product.price * item.quantity)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center text-[10px] text-cyber-secondary mt-2">
                        <span>Despacho Express por Dron:</span>
                        <span className="text-white font-mono">{deliveryCost === 0 ? "GRATUITO" : formatCOP(deliveryCost)}</span>
                      </div>
                      
                      <div className="border-t border-white/10 pt-3 mt-2 flex justify-between items-baseline">
                        <span className="font-orbitron font-extrabold text-white text-[11px] uppercase">VALOR TOTAL DE ADQUISICIÓN:</span>
                        <span className="font-orbitron font-black text-cyber-cyan text-base">{formatCOP(finalTotal)}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col gap-1 bg-[#1a112c]/30 border border-cyber-purple/20 p-3 rounded-xl">
                        <span className="text-[9px] text-cyber-purple font-bold uppercase">PAQUETE DE PREAJUSTE COMERCIAL RECOMENDADO:</span>
                        <span className="text-white font-orbitron font-bold text-xs uppercase mt-1">COMBO INTEGRACIÓN RETINAL V3</span>
                        <p className="text-[9px] text-cyber-secondary mt-1 leading-relaxed">
                          Incluye Neural Vision X HUD, auriculares Titan Audio y calibrador táctico Nova.
                        </p>
                        <div className="flex justify-between items-center border-t border-white/5 pt-2 mt-2">
                          <span className="text-cyber-secondary text-[9px]">Suscripción + Envío Dron:</span>
                          <span className="text-emerald-400 text-[9px] font-bold">¡INCLUIDO Y GRATIS!</span>
                        </div>
                      </div>
                      
                      <div className="border-t border-white/5 pt-3 flex justify-between items-baseline">
                        <span className="font-orbitron font-extrabold text-white text-[11px] uppercase">VALOR PREESTABLECIDO:</span>
                        <span className="font-orbitron font-black text-cyber-cyan text-md">{formatCOP(399900)}</span>
                      </div>
                      <div className="text-[8px] text-cyber-secondary italic mt-1 text-center">
                        *Agrega implantes del catálogo a tu holo-carro para actualizar este simulador en vivo.
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 mt-4 flex flex-col gap-2">
                <span className="text-[9px] text-cyber-secondary uppercase">INDICADOR DE SEGURIDAD MILITAR</span>
                <div className="flex items-center gap-2 bg-cyber-pink/5 p-2 rounded-xl border border-cyber-pink/15">
                  <Shield className="w-3.5 h-3.5 text-cyber-pink shrink-0" />
                  <span className="text-[9px] text-cyber-secondary leading-tight font-mono">
                    Encriptación SHA-256 cuántica activa. Los pagos son procesados directamente por la plataforma destino oficial elegida.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Separate Vibrant Neon Payment Buttons Column */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4 text-left">
              <span className="text-cyber-secondary uppercase tracking-wider text-[10px] font-bold font-orbitron">
                SELECCIONA TU CANAL DE PAGO OFICIAL PARA ABRIR EL ENLACE:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* NEQUI SEPARATED BUTTON */}
                <a 
                  href="https://www.nequi.com.co/"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative rounded-2xl bg-gradient-to-b from-[#1b0a2c] to-[#0a0515] hover:from-[#351052] hover:to-[#0a0515] border border-[#e91e63]/40 hover:border-[#e91e63] p-5 flex flex-col justify-between h-[160px] transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(233,30,99,0.3)] hover:-translate-y-1 cursor-pointer"
                >
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#e91e63] animate-ping" />
                  
                  {/* Neon brand details */}
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#e91e63]/15 flex items-center justify-center border border-[#e91e63]/30">
                      <Smartphone className="w-4 h-4 text-[#e91e63]" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-cyber-secondary group-hover:text-[#e91e63] transition-colors" />
                  </div>

                  <div className="flex flex-col gap-1 mt-auto">
                    <span className="text-[14px] font-black font-orbitron text-white tracking-wide group-hover:text-[#e91e63] transition-colors">NEQUI</span>
                    <span className="text-[8px] text-[#e91e63] font-bold uppercase tracking-wider bg-[#e91e63]/10 px-1.5 py-0.5 rounded self-start mt-0.5">TRANSFERENCIA</span>
                    <p className="text-[9px] text-cyber-secondary mt-1.5 leading-tight">Abre la app de Nequi para enviar de forma inmediata.</p>
                  </div>
                </a>

                {/* DAVIPLATA SEPARATED BUTTON */}
                <a 
                  href="https://www.daviplata.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative rounded-2xl bg-gradient-to-b from-[#250808] to-[#0a0303] hover:from-[#500c0c] hover:to-[#0a0303] border border-[#ff3333]/40 hover:border-[#ff3333] p-5 flex flex-col justify-between h-[160px] transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(255,51,51,0.3)] hover:-translate-y-1 cursor-pointer"
                >
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#ff3333] animate-ping" style={{ animationDelay: '0.3s' }} />
                  
                  {/* Neon brand details */}
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#ff3333]/15 flex items-center justify-center border border-[#ff3333]/30">
                      <Smartphone className="w-4 h-4 text-[#ff3333]" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-cyber-secondary group-hover:text-[#ff3333] transition-colors" />
                  </div>

                  <div className="flex flex-col gap-1 mt-auto">
                    <span className="text-[14px] font-black font-orbitron text-white tracking-wide group-hover:text-[#ff3333] transition-colors">DAVIPLATA</span>
                    <span className="text-[8px] text-[#ff3333] font-bold uppercase tracking-wider bg-[#ff3333]/10 px-1.5 py-0.5 rounded self-start mt-0.5">BILLETERA ROJA</span>
                    <p className="text-[9px] text-cyber-secondary mt-1.5 leading-tight">Transfiere al instante desde tu cuenta Daviplata.</p>
                  </div>
                </a>

                {/* PSE SEPARATED BUTTON */}
                <a 
                  href="https://www.pse.com.co/persona"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative rounded-2xl bg-gradient-to-b from-[#051829] to-[#010a12] hover:from-[#0a355c] hover:to-[#010a12] border border-[#00e5ff]/40 hover:border-[#00e5ff] p-5 flex flex-col justify-between h-[160px] transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:-translate-y-1 cursor-pointer"
                >
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-ping" style={{ animationDelay: '0.6s' }} />
                  
                  {/* Neon brand details */}
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-[#00e5ff]/15 flex items-center justify-center border border-[#00e5ff]/30">
                      <Building2 className="w-4 h-4 text-[#00e5ff]" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-cyber-secondary group-hover:text-[#00e5ff] transition-colors" />
                  </div>

                  <div className="flex flex-col gap-1 mt-auto">
                    <span className="text-[14px] font-black font-orbitron text-white tracking-wide group-hover:text-[#00e5ff] transition-colors">PSE</span>
                    <span className="text-[8px] text-[#00e5ff] font-bold uppercase tracking-wider bg-[#00e5ff]/10 px-1.5 py-0.5 rounded self-start mt-0.5">BOTÓN MULTIBANCO</span>
                    <p className="text-[9px] text-cyber-secondary mt-1.5 leading-tight">Paga desde cualquier entidad financiera en Colombia.</p>
                  </div>
                </a>

              </div>

              {/* Quick instructions block */}
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[10px]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00FF55]" />
                  <span className="text-white font-bold font-mono">PASOS PARA EL DESPACHO POR DRON DE TU IMPLANTE:</span>
                </div>
                <p className="text-cyber-secondary text-[9px] text-right sm:max-w-[400px]">
                  1. Completa tu pago seguro en el canal de tu preferencia. <br />
                  2. Envíanos el comprobante holográfico vía WhatsApp al <span className="text-cyber-cyan font-bold">+57 322 714 2196</span> para coordinar el despegue inmediato.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 13. GLOBAL INTERACTIVE SHOPPING CART DRAWER OVERLAY */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-[#080B16]/80 backdrop-blur-sm flex justify-end" id="cart-drawer-overlay">
          
          <div className="w-full max-w-lg bg-cyber-dark border-l border-white/10 h-full flex flex-col relative text-left">
            
            {/* Header control */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between font-mono bg-[#0c1020]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-cyber-pink" />
                <h3 className="font-bold font-orbitron text-white text-md uppercase">HOLO-CARRO DE COMPRAS</h3>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {checkoutStep === 'cart' && (
              <div className="flex-1 flex flex-col justify-between overflow-y-auto font-mono">
                
                {/* Cart list content */}
                <div className="p-6 flex-1 flex flex-col gap-4 overflow-y-auto">
                  {cart.length === 0 ? (
                    <div className="my-auto text-center py-12 flex flex-col items-center gap-4">
                      <ShoppingBag className="w-16 h-16 text-white/10 animate-bounce" />
                      <p className="text-xs text-cyber-secondary">Tus ranuras neurales están vacías. No hay implantes sincronizados.</p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="px-4 py-2 bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-xs font-bold uppercase rounded-lg hover:bg-cyber-cyan/25 cursor-pointer"
                      >
                        Ver el catálogo futurista
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div 
                        key={item.product.id} 
                        className="p-4 bg-white/5 border border-white/5 rounded-2xl flex gap-4 items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-cyber-dark rounded-xl border border-white/10 flex items-center justify-center shrink-0 overflow-hidden relative">
                            <img 
                              src={item.product.image} 
                              alt={item.product.name}
                              className="absolute inset-0 w-full h-full object-cover opacity-50"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent" />
                            <div className="relative z-10 shadow-[0_0_8px_rgba(0,0,0,0.8)]">
                              {item.product.category === 'gafas' && <Glasses className="w-5 h-5 text-cyber-pink drop-shadow-[0_0_3px_rgba(255,79,163,0.5)]" />}
                              {item.product.category === 'casco' && <Tv className="w-5 h-5 text-cyber-cyan drop-shadow-[0_0_3px_rgba(0,229,255,0.5)]" />}
                              {item.product.category === 'auriculares' && <Headphones className="w-5 h-5 text-cyber-purple drop-shadow-[0_0_3px_rgba(106,92,255,0.5)]" />}
                              {item.product.category === 'guante' && <Hand className="w-5 h-5 text-cyber-pink drop-shadow-[0_0_3px_rgba(255,79,163,0.5)]" />}
                            </div>
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="font-bold text-white text-xs uppercase tracking-wide truncate max-w-[160px] font-orbitron">{item.product.name}</span>
                            <span className="text-[10px] text-cyber-pink mt-0.5">{formatCOP(item.product.price)}</span>
                          </div>
                        </div>

                        {/* Quantity management row */}
                        <div className="flex items-center gap-3">
                          <div className="flex items-center bg-cyber-dark rounded-xl border border-white/10 px-1 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="p-1 hover:text-cyber-pink transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs text-white font-bold px-2">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, 1)}
                              disabled={item.quantity >= item.product.stock}
                              className="p-1 hover:text-cyber-cyan transition-colors disabled:opacity-30 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => handleRemoveFromCart(item.product.id)}
                            className="p-2 text-gray-500 hover:text-red-400 transition-colors"
                            title="Eliminar implante"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Subtotals & Proceed to Checkout Form */}
                {cart.length > 0 && (
                  <div className="p-6 border-t border-white/10 bg-[#0c1020] flex flex-col gap-4 text-xs">
                    
                    <div className="flex justify-between">
                      <span className="text-cyber-secondary">Subtotal implantes:</span>
                      <span className="text-white font-bold">{formatCOP(subtotal)}</span>
                    </div>
                    <div className="flex justify-between items-center text-emerald-400">
                      <span>Ahorro masivo aplicado (COP):</span>
                      <span className="font-bold font-orbitron uppercase text-[10px]">¡YA INCLUIDO EN PRECIO ECONÓMICO!</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-cyber-secondary">Despacho Dron Express:</span>
                      <span className="text-white">{deliveryCost === 0 ? <span className="text-emerald-400 font-bold uppercase text-[10px]">¡ENVÍO GRATUITO!</span> : formatCOP(deliveryCost)}</span>
                    </div>

                    <div className="border-t border-white/5 pt-3 flex justify-between text-base items-center">
                      <span className="font-orbitron font-bold text-white uppercase">TOTAL INTEGRACIÓN:</span>
                      <span className="font-orbitron font-black text-cyber-cyan text-lg">{formatCOP(finalTotal)}</span>
                    </div>

                    <button
                      onClick={() => setCheckoutStep('checkout')}
                      className="w-full mt-2 py-3.5 bg-gradient-to-r from-cyber-pink to-cyber-purple text-white hover:brightness-110 font-bold uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(255,79,163,0.3)]"
                    >
                      <span>COMPLETAR CON MEDIO DE PAGO</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

              </div>
            )}

            {checkoutStep === 'checkout' && (
              <form onSubmit={handleConfirmCheckout} className="flex-1 flex flex-col justify-between overflow-y-auto font-mono">
                
                <div className="p-6 flex-1 flex flex-col gap-5 overflow-y-auto">
                  <div className="flex items-center gap-2 text-cyber-cyan mb-2">
                    <CreditCard className="w-4 h-4" />
                    <span className="text-xs uppercase font-bold font-orbitron">MÓDULO DE ADQUISICIÓN SEGURA</span>
                  </div>

                  {/* Customer Information Credentials */}
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] text-cyber-secondary uppercase font-bold tracking-wider">Nombre Completo del Receptor *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Carlos Mario Restrepo"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-cyber-dark text-white text-xs px-4 py-3 rounded-lg border border-white/10 focus:outline-none focus:border-cyber-cyan"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] text-cyber-secondary uppercase font-bold tracking-wider">Teléfono / WhatsApp Canal Militar *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Ej: +57 322 714 2196"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full bg-cyber-dark text-white text-xs px-4 py-3 rounded-lg border border-white/10 focus:outline-none focus:border-cyber-cyan"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] text-cyber-secondary uppercase font-bold tracking-wider">Dirección Física de Entrega en Colombia *</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="Ej: Calle 45 #12-34 Torre 2 Apto 501, Medellín"
                      value={userAddress}
                      onChange={(e) => setUserAddress(e.target.value)}
                      className="w-full bg-cyber-dark text-white text-xs px-4 py-3 rounded-lg border border-white/10 focus:outline-none focus:border-cyber-cyan resize-none"
                    />
                  </div>

                  {/* Payment Method Selector */}
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] text-cyber-secondary uppercase font-bold tracking-wider">Medio de Pago Soportado *</label>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('pse')}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center cursor-pointer ${
                          paymentMethod === 'pse'
                            ? 'bg-cyber-cyan/15 border-cyber-cyan text-cyber-cyan font-bold'
                            : 'bg-[#0c1020] border-white/5 text-cyber-secondary hover:border-white/20'
                        }`}
                      >
                        <Building2 className="w-4 h-4" />
                        <span className="text-[10px]">Nequi / Daviplata</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('credit_card')}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center cursor-pointer ${
                          paymentMethod === 'credit_card'
                            ? 'bg-cyber-purple/15 border-cyber-purple text-cyber-purple font-bold'
                            : 'bg-[#0c1020] border-white/5 text-cyber-secondary hover:border-white/20'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span className="text-[10px]">T. Crédito</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('transfer')}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center relative cursor-pointer ${
                          paymentMethod === 'transfer'
                            ? 'bg-cyber-pink/15 border-cyber-pink text-cyber-pink font-bold'
                            : 'bg-[#0c1020] border-white/5 text-cyber-secondary hover:border-white/20'
                        }`}
                      >
                        <span className="absolute -top-1.5 -right-1 bg-cyber-pink text-white text-[7px] font-bold px-1.5 py-0.5 rounded uppercase">
                          -5% Dcto
                        </span>
                        <Smartphone className="w-4 h-4" />
                        <span className="text-[9px]">Transferencia</span>
                      </button>
                    </div>

                    {/* Detail inputs according to selected payment method */}
                    {paymentMethod === 'pse' && (
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col gap-2 mt-1">
                        <span className="text-[9px] text-cyber-secondary uppercase">SINCRO DE ENLACE NEQUI / DAVIPLATA COLOMBIA</span>
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={pseBank}
                            onChange={(e) => setPseBank(e.target.value)}
                            className="bg-[#0c1020] text-white text-xs px-3 py-2 rounded border border-white/10"
                          >
                            <option value="nequi">Nequi</option>
                            <option value="daviplata">Daviplata</option>
                          </select>
                          <input
                            type="tel"
                            required
                            placeholder="Teléfono Celular (3XXXXXXXXX)"
                            className="bg-[#0c1020] text-white text-xs px-3 py-2 rounded border border-white/10"
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'credit_card' && (
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col gap-2 mt-1">
                        <span className="text-[9px] text-cyber-secondary uppercase">Pasarela Transaccional Segura Encriptada</span>
                        <input
                          type="text"
                          required
                          placeholder="Número Tarjeta (XXXX XXXX XXXX XXXX)"
                          className="w-full bg-cyber-dark text-white text-xs px-3 py-2 rounded border border-white/10"
                        />
                      </div>
                    )}

                    {paymentMethod === 'transfer' && (
                      <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col gap-1.5 mt-1 text-[11px] text-cyber-secondary leading-relaxed">
                        <span className="text-[9px] text-cyber-pink font-bold uppercase block">CUENTAS DE REPARTO EXCLUSIVO WIZAVS (-5% APLICADO):</span>
                        <div className="text-white font-mono flex flex-col gap-1">
                          <div>• <span className="text-cyber-cyan">Bancolombia Ahorros:</span> No. 129-4560-1234</div>
                          <div>• <span className="text-cyber-cyan">Nequi / Daviplata:</span> +57 322 714 2196</div>
                        </div>
                        <div className="text-[9px] italic mt-1 text-cyber-secondary">
                          *Envíanos el comprobante holográfico por WhatsApp para programar de inmediato el despacho del dron.
                        </div>
                      </div>
                    )}

                  </div>

                </div>

                {/* Confirm pricing summary or trigger action */}
                <div className="p-6 border-t border-white/10 bg-[#0c1020] flex flex-col gap-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-cyber-secondary">Subtotal implantes:</span>
                    <span className="text-white font-bold">{formatCOP(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-xs text-cyber-pink">
                      <span>Descuento de Transferencia (5%):</span>
                      <span className="font-bold">- {formatCOP(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs">
                    <span className="text-cyber-secondary">Despacho Dron Express:</span>
                    <span className="text-white font-bold">{deliveryCost === 0 ? "GRATUITO" : formatCOP(deliveryCost)}</span>
                  </div>
                  
                  <div className="border-t border-white/5 pt-2 flex justify-between items-center text-sm mb-2">
                    <span className="font-orbitron font-bold text-white uppercase">TOTAL NETO:</span>
                    <span className="font-orbitron font-black text-cyber-cyan text-lg">{formatCOP(finalTotal)}</span>
                  </div>

                  {checkoutError && (
                    <div className="bg-cyber-pink/10 border border-cyber-pink/30 rounded-lg p-2.5 text-center text-[10px] text-cyber-pink uppercase font-bold animate-pulse">
                      {checkoutError}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="flex-1 py-3 bg-white/5 text-gray-400 hover:text-white border border-white/10 font-bold uppercase tracking-wider text-xs rounded-xl transition-all cursor-pointer text-center"
                    >
                      Atrás
                    </button>
                    <button
                      type="submit"
                      className="flex-2 py-3 bg-gradient-to-r from-cyber-pink to-cyber-purple text-white hover:brightness-110 font-bold uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_0_15px_rgba(255,79,163,0.3)]"
                    >
                      <span>CONFIRMAR COMPRA</span>
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </form>
            )}

            {checkoutStep === 'success' && (
              <div className="flex-1 p-8 flex flex-col justify-center items-center text-center gap-6 font-mono">
                <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center animate-pulse">
                  <CheckCircle className="w-12 h-12" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-black font-orbitron text-white uppercase">¡MUTACIÓN RETINAL EXITOSA!</h3>
                  <p className="text-xs text-cyber-cyan">Su orden ha sido sincronizada de forma segura en la blockchain de WIZAVS.</p>
                </div>

                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-left w-full text-xs flex flex-col gap-2.5">
                  <span className="text-[10px] text-cyber-pink font-bold uppercase tracking-wider block">INFORMACIÓN DETALLADA:</span>
                  <div>
                    <span className="text-cyber-secondary">RECEPTOR NEURAL:</span>
                    <p className="font-bold text-white text-[11px] mt-0.5">{fullName}</p>
                  </div>
                  <div>
                    <span className="text-cyber-secondary">CANAL CLÍNICO MÓVIL:</span>
                    <p className="font-bold text-white text-[11px] mt-0.5">{userPhone}</p>
                  </div>
                  <div>
                    <span className="text-cyber-secondary">MÉTODO DE PAGO CONECTADO:</span>
                    <p className="font-bold text-cyber-cyan text-[11px] mt-0.5 uppercase">{paymentMethod === 'pse' ? 'Nequi / Daviplata' : paymentMethod === 'credit_card' ? 'Tarjeta de Crédito' : 'Transferencia Directa (-5%)'}</p>
                  </div>
                  <div className="pt-2 border-t border-white/5 flex justify-between font-bold">
                    <span className="text-white">TOTAL CANCELADO:</span>
                    <span className="text-cyber-cyan font-bold">{formatCOP(finalTotal)}</span>
                  </div>
                </div>

                <p className="text-[11px] text-cyber-secondary leading-relaxed max-w-sm">
                  Hemos enviado una confirmación instantánea a su canal electrónico. Los drones de reparto iniciarán despegue en menos de 10 minutos. Para acelerar el proceso de calibración, puedes conectarte directamente al robot NOVA en el chat táctico o escribir a WhatsApp en +573227142196.
                </p>

                <button
                  onClick={finishOrder}
                  className="w-full mt-4 py-3.5 bg-gradient-to-r from-cyber-cyan to-cyber-purple text-white hover:brightness-110 font-bold uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>VOLVER A LA TIENDA RECREATIVO</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>

        </div>
      )}

      {/* 14. IN-APP FLOATING INTERACTIVE AI CHATBOT PORTAL ("NOVA AI") */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-mono">
        
        {/* Expanded Floating holo-chat window */}
        {isChatOpen && (
          <div className="w-[350px] sm:w-[400px] h-[500px] rounded-3xl glass-panel border border-[#00E5FF]/30 shadow-[0_0_25px_rgba(0,229,255,0.25)] overflow-hidden flex flex-col hover:border-[#00E5FF]/60 transition-colors" id="nova-ai-console">
            
            {/* Header console title bar */}
            <div className="p-4 bg-gradient-to-r from-cyber-dark to-cyber-purple/40 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-left">
                <div className="relative w-8 h-8 rounded-full bg-cyber-cyan/15 border border-cyber-cyan flex items-center justify-center p-0.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-cyber-cyan absolute top-0.5 right-0.5 animate-pulse" />
                  <PixelMarioIcon className="w-5 h-5 animate-pulse z-10" />
                </div>
                <div className="flex flex-colleading-tight text-left">
                  <span className="text-xs font-black font-orbitron tracking-widest text-white leading-none">NOVA v3.7 AI</span>
                  <span className="text-[9px] text-cyber-cyan tracking-wider font-mono">ASISTENTE HOLOGRÁFICO DE CATÁLOGO</span>
                </div>
              </div>
              
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Main scrollable body area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-[#080b16]/95">
              
              {chatMessages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start text-left'}`}
                >
                  <div 
                    className={`px-3.5 py-2 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user' 
                        ? 'bg-gradient-to-r from-cyber-purple to-cyber-pink text-white rounded-br-none' 
                        : 'bg-white/5 border border-white/10 text-white/95 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[8px] text-cyber-secondary mt-1 tracking-wider px-1 uppercase">
                    {msg.sender === 'user' ? 'RECEPTOR' : 'NOVA'} • {msg.timestamp}
                  </span>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex items-center gap-2 self-start bg-white/5 border border-white/5 p-3 rounded-2xl rounded-bl-none max-w-[85%]">
                  <div className="flex space-x-1">
                    <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-cyber-purple animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-cyber-pink animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-[10px] text-cyber-cyan uppercase font-mono tracking-wider">Sincronizando...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick action shortcuts panel */}
            <div className="p-2 border-t border-white/5 bg-[#0a0d1a] overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
              {["Ver productos VR", "Comparar audífonos", "Consultar garantías", "Hablar con un asesor"].map((act, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickAction(act)}
                  className="px-2.5 py-1 bg-white/5 hover:bg-cyber-cyan/15 text-cyber-secondary hover:text-cyber-cyan text-[10px] font-bold rounded-full border border-white/5 hover:border-cyber-cyan/30 transition-all cursor-pointer uppercase shrink-0"
                >
                  {act}
                </button>
              ))}
            </div>

            {/* Input message form bottom trigger */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(chatInput); }}
              className="p-3 bg-[#0c1020] border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Pregunta a NOVA por implantes..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={isChatLoading}
                className="flex-1 bg-cyber-dark text-white text-xs px-3.5 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-cyber-cyan disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || isChatLoading}
                className="p-2.5 bg-cyber-cyan/10 hover:bg-cyber-cyan text-cyber-cyan hover:text-black border border-cyber-cyan/30 hover:border-transparent rounded-xl transition-all disabled:opacity-20 cursor-pointer"
                title="Transmitir"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        )}

        {/* Closed hover bubble trigger with dynamic pulsing */}
        {!isChatOpen && (
          <button
            onClick={() => setIsChatOpen(true)}
            className="group relative p-4 bg-gradient-to-r from-cyber-cyan to-cyber-purple text-white rounded-full shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_25px_rgba(255,79,163,0.5)] transform hover:scale-105 active:scale-95 transition-all cursor-pointer"
            id="nova-hologram-quick-trigger"
          >
            {/* Pulsing ring indicator */}
            <span className="absolute inset-0 rounded-full bg-cyber-cyan filter blur-sm opacity-30 animate-pulse" />
            <PixelMarioIcon className="w-7 h-7 relative z-10 animate-bounce" />
          </button>
        )}

      </div>

      {/* 14b. SECCIÓN DE MÚSICA DE FONDO FUTURISTA FLOTANTE (Symmetrical Cockpit on bottom left) */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 font-mono" id="floating-cyber-synthesizer">
        {/* Cinematic Hero Video Playback Controls Card */}
        {activeSection === 'inicio' && (
          <div className="glass-panel border border-white/10 p-3 rounded-2xl flex items-center gap-3 shadow-[0_0_15px_rgba(0,229,255,0.15)] bg-[#050816]/95 backdrop-blur-md max-w-[260px] mb-1 transition-all duration-300">
            <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 flex items-center justify-center shrink-0 border border-cyber-cyan/20">
              <Video className="w-4 h-4 text-cyber-cyan animate-pulse" />
            </div>
            <div className="flex flex-col text-left mr-2 min-w-[90px]">
              <span className="text-[9px] font-bold font-orbitron text-white tracking-widest leading-none">FONDO CINE</span>
              <span className="text-[7px] text-cyber-secondary font-mono mt-0.5 uppercase leading-none">
                {videoPlaying ? "CINE PLAY" : "CINE PAUSE"} • {videoMuted ? "MUTED" : "UNMUTED"}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {/* Play/Pause Button */}
              <button
                onClick={toggleVideoPlayback}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all border cursor-pointer ${
                  videoPlaying 
                    ? 'bg-cyber-cyan/10 border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/25' 
                    : 'bg-white/5 border-white/10 text-white hover:bg-white/15'
                }`}
                title={videoPlaying ? "Pausar Video" : "Reproducir Video"}
              >
                {videoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              {/* Mute/Unmute Button */}
              <button
                onClick={toggleVideoMute}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all border cursor-pointer ${
                  !videoMuted 
                    ? 'bg-cyber-pink/10 border-cyber-pink/30 text-cyber-pink hover:bg-cyber-pink/25' 
                    : 'bg-white/5 border-white/10 text-white hover:bg-white/15'
                }`}
                title={videoMuted ? "Activar Sonido del Video" : "Silenciar Video"}
              >
                {videoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}

        {/* Products Section Video Playback & Volume Controls Card */}
        {activeSection === 'productos' && (
          <div className="glass-panel border border-cyber-pink/25 p-3 rounded-2xl flex flex-col gap-2.5 shadow-[0_0_15px_rgba(255,79,163,0.15)] bg-[#050816]/95 backdrop-blur-md w-[260px] mb-1 transition-all duration-300">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-cyber-pink/10 flex items-center justify-center shrink-0 border border-cyber-pink/20">
                  <Video className="w-4 h-4 text-cyber-pink animate-pulse" />
                </div>
                <div className="flex flex-col text-left mr-1 min-w-[90px]">
                  <span className="text-[9px] font-bold font-orbitron text-white tracking-widest leading-none">FONDO PRODUCTOS</span>
                  <span className="text-[7px] text-cyber-secondary font-mono mt-0.5 uppercase leading-none">
                    {productsVideoPlaying ? "CINE PLAY" : "CINE PAUSE"} • {productsVideoMuted ? "MUTED" : `${productsVideoVolume}%`}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {/* Play/Pause Button */}
                <button
                  onClick={toggleProductsVideoPlayback}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all border cursor-pointer ${
                    productsVideoPlaying 
                      ? 'bg-cyber-pink/10 border-cyber-pink/30 text-cyber-pink hover:bg-cyber-pink/25' 
                      : 'bg-white/5 border-white/10 text-white hover:bg-white/15'
                  }`}
                  title={productsVideoPlaying ? "Pausar Video" : "Reproducir Video"}
                >
                  {productsVideoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                {/* Mute/Unmute Button */}
                <button
                  onClick={toggleProductsVideoMute}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all border cursor-pointer ${
                    !productsVideoMuted 
                      ? 'bg-cyber-cyan/10 border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/25' 
                      : 'bg-white/5 border-white/10 text-white hover:bg-white/15'
                  }`}
                  title={productsVideoMuted ? "Activar Sonido" : "Silenciar"}
                >
                  {productsVideoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Premium slider level range with highlighted percentage */}
            <div className="flex items-center gap-2 px-1">
              <span className="text-[8px] text-cyber-secondary font-mono">VOL</span>
              <input
                type="range"
                min="0"
                max="100"
                value={productsVideoVolume}
                onChange={(e) => handleProductsVolumeChange(Number(e.target.value))}
                className="flex-1 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyber-pink focus:outline-none"
                style={{
                  background: `linear-gradient(to right, #00FF55 0%, #00FF55 ${productsVideoVolume}%, rgba(255, 255, 255, 0.1) ${productsVideoVolume}%, rgba(255, 255, 255, 0.1) 100%)`
                }}
              />
              <span className="text-[8px] text-white font-mono w-6 text-right">{productsVideoVolume}%</span>
            </div>
          </div>
        )}

        <AudioSynthesizer enabled={true} autoplay={false} title="Cyber Pac-Man Theme" volume={30} />
      </div>

      {/* Global Cyber Click Spark Layer */}
      <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
        {clickSparks.map(spark => (
          <div
            key={spark.id}
            className="absolute"
            style={{ left: spark.x, top: spark.y }}
          >
            {/* Pulsing ring */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyber-cyan cyber-click-ring" />
            {/* Sparks bursting out in 4 directions */}
            <div className="absolute w-1 h-3 bg-cyber-cyan rounded-full cyber-click-spark-ul" />
            <div className="absolute w-1 h-3 bg-cyber-cyan rounded-full cyber-click-spark-ur" />
            <div className="absolute w-1 h-3 bg-cyber-cyan rounded-full cyber-click-spark-dl" />
            <div className="absolute w-1 h-3 bg-cyber-cyan rounded-full cyber-click-spark-dr" />
            {/* Central core glow */}
            <div className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_8px_#00E5FF] animate-ping" />
          </div>
        ))}
      </div>

      {/* 15. BRAND FOOTER (Visual identity, credits, design boundaries preserved) */}
      <footer className="mt-20 border-t border-white/5 py-12 bg-cyber-dark/80 relative z-30 font-mono text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-orbitron font-bold text-white tracking-widest text-sm text-transparent bg-clip-text bg-gradient-to-r from-cyber-pink to-cyber-cyan">
              © 2026 {BRANDING.title}
            </span>
            <span className="text-[10px] text-cyber-secondary uppercase">
              TIENDA TECNOLÓGICA CIBERPUNK v{BRANDING.version} COLOMBIA
            </span>
          </div>

          {/* Legal links map */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] text-cyber-secondary uppercase">
            <a href="#inicio" className="hover:text-white transition-colors">Política de Privacidad</a>
            <a href="#inicio" className="hover:text-white transition-colors">Términos y Condiciones</a>
            <a href="#contacto" className="hover:text-white transition-colors">Soporte Técnico</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
