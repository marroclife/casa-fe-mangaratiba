/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Flame,
  ShieldCheck,
  Sparkles,
  Leaf,
  ShoppingBag,
  Search,
  MapPin,
  Clock,
  Phone,
  X,
  ChevronRight,
  Info,
  Check,
  Eye,
  Trash2,
  Lock,
  Compass,
  ArrowRight,
  Menu
} from "lucide-react";
import { CATALOG_ITEMS, CATEGORIES, LINEAGES, REVIEWS } from "./data";
import { CatalogItem } from "./types";

export default function App() {
  // Navigation & States
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLineage, setSelectedLineage] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CatalogItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CatalogItem | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Virtual Candle States (Mentalização)
  const [candleName, setCandleName] = useState("");
  const [candleColor, setCandleColor] = useState<"gold" | "white" | "red-black" | "green">("gold");
  const [candleIntention, setCandleIntention] = useState("");
  const [isCandleLit, setIsCandleLit] = useState(false);
  const [litCandles, setLitCandles] = useState<
    { id: string; name: string; color: string; intention: string; date: string }[]
  >([]);

  // Smooth local feedback
  const [addedItemEffect, setAddedItemEffect] = useState<string | null>(null);

  // Load candles from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("casafe_candles");
    if (saved) {
      try {
        setLitCandles(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Filter products based on Category, Lineage and Search
  const filteredProducts = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      const matchCategory = selectedCategory
        ? item.category.toLowerCase().replace(/\s/g, "-") === selectedCategory
        : true;
      const matchLineage =
        selectedLineage === "Todos" ? true : item.lineage === selectedLineage;
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.spiritualMeaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchLineage && matchSearch;
    });
  }, [selectedCategory, selectedLineage, searchQuery]);

  // Shopping Cart Actions
  const addToCart = (item: CatalogItem) => {
    if (!cart.some((cartItem) => cartItem.id === item.id)) {
      setCart([...cart, item]);
      setAddedItemEffect(item.id);
      setTimeout(() => setAddedItemEffect(null), 1000);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Light Candle Action
  const handleLightCandle = (e: FormEvent) => {
    e.preventDefault();
    if (!candleName || !candleIntention) return;

    const newCandels = [
      {
        id: Math.random().toString(),
        name: candleName,
        color: candleColor,
        intention: candleIntention,
        date: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      },
      ...litCandles,
    ].slice(0, 5); // Keep the last 5 virtual candles

    setLitCandles(newCandels);
    localStorage.setItem("casafe_candles", JSON.stringify(newCandels));
    setIsCandleLit(true);

    // Reset fields
    setCandleName("");
    setCandleIntention("");

    // Turn off lighting state after 5 seconds of zen
    setTimeout(() => {
      setIsCandleLit(false);
    }, 6000);
  };

  // Compile WhatsApp URL
  const getWhatsAppLink = (itemsList: CatalogItem[]): string => {
    const phoneNumber = "5521999918086"; // WhatsApp oficial da Casa Fé Mangaratiba
    const greeting = "Salve as Forças! Olá, Casa Fé Mangaratiba. Encontrei estes instrumentos sagrados no seu Templo Digital e gostaria de consultar a disponibilidade para minha jornada:";
    
    const itemsText = itemsList
      .map((item, idx) => `${idx + 1}. *${item.name}* (${item.category}) - R$ ${item.price.toFixed(2)}`)
      .join("%0A");

    const total = itemsList.reduce((sum, item) => sum + item.price, 0);
    const footerText = `%0A%0A*Total Estimado:* R$ ${total.toFixed(2)}%0A*Entrega esperada para Mangaratiba/RJ*. Como posso prosseguir com o pedido?`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(greeting)}%0A%0A${encodeURIComponent(itemsText)}${footerText}`;
  };

  // General Direct Contact WhatsApp URL
  const generalWhatsAppUrl = "https://wa.me/5521999918086?text=" + encodeURIComponent("Salve as Forças! Gostaria de conversar sobre atendimento espiritual, artigos sob encomenda ou agendar uma entrega em Mangaratiba.");

  return (
    <div className="min-h-screen font-sans bg-cream-light text-mystic selection:bg-gold selection:text-burgundy-dark relative overflow-x-hidden">
      
      {/* Background Subtle Sparkle Dust Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      {/* Top Banner (Especial Regional) */}
      <div id="top-bar" className="bg-burgundy-dark text-gold text-[10px] md:text-xs font-serif tracking-widest text-center py-2 px-4 border-b border-gold/20 flex justify-center items-center gap-2">
        <Compass size={14} className="animate-spin-slow text-gold animate-ambient" />
        <span>ENTREGAS RESPEITOSAS EM MANGARATIBA, MURIQUI E PRAIA DO SACO • AXÉ E PROTEÇÃO NA PORTA DA SUA CASA</span>
      </div>

      {/* Sticky Top Header */}
      <header id="nav-header" className="sticky top-0 z-40 bg-mystic-dark/95 backdrop-blur-md border-b border-gold/30 shadow-lg text-cream transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 md:h-24 flex items-center justify-between">
          
          {/* Logo & Slogan Frame */}
          <a href="#home" className="flex flex-col items-start gap-0.5 group">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-gold group-hover:text-gold-light transition-colors duration-300 flex items-center gap-1.5 text-glow-gold">
              CASA FÉ
            </span>
            <span className="font-serif text-[8px] sm:text-[9px] text-cream/70 tracking-[0.25em] font-light leading-none ">
              MANGARATIBA • SANCTUÁRIO
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-serif tracking-widest text-cream/90">
            <a href="#home" className="hover:text-gold transition-colors duration-200">INÍCIO</a>
            <a href="#essencia" className="hover:text-gold transition-colors duration-200">A ESSÊNCIA</a>
            <a href="#catalogo" className="hover:text-gold transition-colors duration-200">PORTAL DE ARTIGOS</a>
            <a href="#firmeza" className="hover:text-gold transition-colors duration-200">ALTAR VIRTUAL</a>
            <a href="#entrega" className="hover:text-gold transition-colors duration-200">ENTREGAS</a>
            <a href="#visita" className="hover:text-gold transition-colors duration-200">CONTATO</a>
          </nav>

          {/* Right Accessories (Basket Counter & Call) */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Shopping Bag trigger button */}
            <button
              id="btn-cart-trigger"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-burgundy rounded-full hover:bg-burgundy-light transition-colors duration-300 border border-gold/40 text-gold shadow-md flex items-center gap-2 cursor-pointer"
              aria-label="Abrir Kit de Fé"
            >
              <ShoppingBag size={18} />
              <span className="font-serif text-xs font-bold bg-gold text-burgundy-dark rounded-full w-5 h-5 flex items-center justify-center absolute -top-1.5 -right-1.5 border border-burgundy shadow-sm">
                {cart.length}
              </span>
              <span className="hidden lg:inline text-xs font-serif tracking-wider pr-1">Meu Kit</span>
            </button>

            {/* Quick Contact Header Button */}
            <a
              id="header-cta-whatsapp"
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 text-xs font-serif tracking-wider bg-gold hover:bg-gold-light text-burgundy-dark font-semibold py-2.5 px-4 rounded transition-all duration-300 shadow-md border border-gold-light"
            >
              <Phone size={14} />
              <span>CONSULTA DE FÉ</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 bg-burgundy rounded-full hover:bg-burgundy-light transition-colors duration-300 border border-gold/40 text-gold shadow-md flex items-center justify-center cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-gold/20 bg-mystic-dark bg-opacity-95 backdrop-blur-md text-cream relative z-30 overflow-hidden shadow-lg"
          >
            <nav className="flex flex-col p-6 space-y-4 font-serif text-sm tracking-widest text-center">
              <a
                href="#home"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-gold transition-colors duration-200 py-2 border-b border-white/5 block"
              >
                INÍCIO
              </a>
              <a
                href="#essencia"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-gold transition-colors duration-200 py-2 border-b border-white/5 block"
              >
                A ESSÊNCIA
              </a>
              <a
                href="#catalogo"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-gold transition-colors duration-200 py-2 border-b border-white/5 block"
              >
                PORTAL DE ARTIGOS
              </a>
              <a
                href="#firmeza"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-gold transition-colors duration-200 py-2 border-b border-white/5 block"
              >
                ALTAR VIRTUAL
              </a>
              <a
                href="#entrega"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-gold transition-colors duration-200 py-2 border-b border-white/5 block"
              >
                ENTREGAS
              </a>
              <a
                href="#visita"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-gold transition-colors duration-200 py-2 block"
              >
                CONTATO
              </a>
              
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 text-xs bg-gold hover:bg-gold-light text-burgundy-dark font-semibold py-3 px-4 rounded transition-all duration-300 shadow-md border border-gold-light mt-4"
              >
                <Phone size={14} />
                <span>CONSULTA DE FÉ</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[85vh] md:min-h-[90vh] bg-mystic-dark flex items-center justify-center text-cream overflow-hidden">
        {/* Dynamic ambient candle fire glow backdrop */}
        <div className="absolute inset-0 bg-radial from-burgundy-dark/95 via-mystic-dark/98 to-mystic-dark/100 z-0 pointer-events-none" />
        
        {/* Hero image background of temple with high-end framing */}
        <img
          src="https://picsum.photos/seed/casafe-hero-sanctuary/1920/1080"
          alt="Interior sagrado da Casa Fé Mangaratiba com iluminação dourada e incenso"
          className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity scale-105 pointer-events-none"
          referrerPolicy="no-referrer"
        />

        {/* Parallax elements or glow highlights in margins */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-burgundy/10 rounded-full filter blur-[120px] pointer-events-none animate-ambient" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center z-10 flex flex-col items-center">
          
          {/* Slogan above H1 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-burgundy-dark/80 border border-gold/30 shadow-md"
          >
            <span className="w-1.5 h-1.5 bg-gold rounded-full animate-ping" />
            <span className="font-serif italic text-gold text-xs sm:text-sm tracking-widest uppercase">
              &ldquo;Aqui a sua Fé está em Casa!&rdquo;
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3.5xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.15]"
          >
            Sua fé tem um lugar <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold font-serif text-glow-gold">
              para chamar de casa
            </span>
          </motion.h1>

          {/* Introduction paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-2xl text-base sm:text-lg text-cream/80 mb-10 leading-relaxed font-sans font-light"
          >
            Seja bem-vindo à <strong>Casa Fé Mangaratiba</strong>, um abrigo espiritual que vai muito além de uma loja de artigos religiosos. Consagramos e guardamos utensílios sagrados para que a sua conexão divina esteja ancorada com força, acolhimento e absoluto respeito.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              id="hero-cta-catalogo"
              href="#catalogo"
              className="w-full sm:w-auto text-center font-serif text-sm tracking-widest bg-burgundy hover:bg-burgundy-light text-gold border border-gold/50 font-medium py-4 px-8 rounded shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              EXPLORAR CATÁLOGO
            </a>
            
            <a
              id="hero-cta-whatsapp"
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center font-serif text-sm tracking-widest bg-mystic hover:bg-mystic-light text-cream border border-cream/20 py-4 px-8 rounded shadow-lg transition-all duration-300 hover:border-gold/50 cursor-pointer flex items-center justify-center gap-2"
            >
              <Phone size={16} className="text-gold" />
              <span>FALAR COM NOSSO ZELADOR</span>
            </a>
          </motion.div>

          {/* Guardian Exu Caveira energetic protection statement (Authority/Guarda vibe) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="mt-14 max-w-lg p-4 rounded bg-mystic-dark/60 border border-burgundy/40 backdrop-blur-sm self-center flex items-center gap-3"
          >
            <Eye size={18} className="text-burgundy animate-pulse shrink-0" />
            <p className="text-left text-[11px] sm:text-xs text-cream/70 leading-relaxed">
              <strong className="text-gold font-serif">FORÇA DE GUARDA:</strong> Ancoramos energias fortes sob a proteção ancestral de Exu Caveira. Sombras dissipadas, caminhos selados e blindados contra as perturbações externas.
            </p>
          </motion.div>
        </div>

        {/* Subtle Bottom Divider Ribbon */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-burgundy via-gold to-burgundy" />
      </section>

      {/* The Essence Storytelling Section */}
      <section id="essencia" className="py-20 md:py-28 bg-cream border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Title */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="font-serif italic text-burgundy text-sm tracking-widest block mb-2 uppercase">NOSSA MISSÃO SACRADA</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy mb-4">A Essência do nosso Templo Físico e Digital</h2>
            <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
            <p className="text-mystic/80 text-sm sm:text-base leading-relaxed">
              Na Casa Fé Mangaratiba, acreditamos que artigos sagrados são mais do que objetos materiais: são instrumentos canalizadores de oração, axé e forças curativas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Storytelling Media Block (Left) - Using generated detail image */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-2 bg-gradient-to-tr from-burgundy to-gold rounded-lg opacity-40 blur-sm -z-10" />
              <div className="relative rounded-lg overflow-hidden border-2 border-gold shadow-2xl bg-burgundy-dark">
                <img
                  src="https://picsum.photos/seed/casafe-sacred-detail/800/600"
                  alt="Instrumentos sagrados — cristais, guias, fumaça de defumação"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Gold Border Accent */}
                <div className="absolute inset-3 border border-gold/30 pointer-events-none" />
                
                {/* Card overlay with micro quote */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-mystic-dark to-transparent p-6 text-cream">
                  <span className="text-gold text-xs font-serif uppercase tracking-widest">Matéria & Espírito</span>
                  <p className="italic text-xs text-cream/90 mt-1">
                    &ldquo;Cada folha, cada cera derretida, cada cristal contém a centelha viva do Criador.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Text story content block (Right) */}
            <div className="lg:col-span-7 space-y-8">
              <h3 className="font-serif text-2xl font-bold text-mystic">
                Aqui a sua Fé está em Casa: O Encontro entre <span className="text-burgundy">Acolhimento</span> e <span className="text-gold-dark font-semibold">Proteção</span>
              </h3>
              
              <div className="space-y-6 text-mystic/80 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  Fundada no coração de <strong>Mangaratiba</strong>, a nossa loja nasceu do desejo de servir como um ponto seguro de apoio ao desenvolvimento místico e espiritual da nossa comunidade. Sabemos o quão difícil é encontrar egrégoras respeitadas e instrumentos rituais confeccionados de forma séria e sem deturpações.
                </p>
                <p>
                  Por isso, estabelecemos um pacto com nossos clientes: transformamos o processo comercial na aquisição de um <strong>parceiro de jornada espiritual</strong>. Seja você iniciado nas correntes de matriz africana (Umbanda/Candomblé), devoto do cristianismo místico, praticante esotérico ou amante da cristaloterapia: você tem um lugar seguro aqui.
                </p>
              </div>

              {/* Icon-driven list of 4 core energy paths */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-burgundy/10 border border-burgundy/30 flex items-center justify-center shrink-0 text-burgundy">
                    <Flame size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-mystic text-sm mb-1">Acolhimento Sagrado</h4>
                    <p className="text-xs text-mystic/70 leading-relaxed">Espaço caloroso, livre de preconceitos, feito para instruir, acolher e tirar dúvidas de fé.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0 text-gold-dark">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-mystic text-sm mb-1">Guarda e Proteção</h4>
                    <p className="text-xs text-mystic/70 leading-relaxed">Ancoramento da força dos Orixás e dos Guardiões das almas para blindar o seu caminho.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-700">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-mystic text-sm mb-1">Cura e Natureza</h4>
                    <p className="text-xs text-mystic/70 leading-relaxed">Ervas desidratadas ritualmente nos horários e luas ideais para banhos purificadores de vitalidade.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-700">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-mystic text-sm mb-1">Brilho e Prosperidade</h4>
                    <p className="text-xs text-mystic/70 leading-relaxed">Magia cigana e cristais da abundância para expandir a fortuna, magnetismo e inteligência financeira.</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Categories (Visual Category Cards) */}
      <section className="py-20 bg-mystic-dark text-cream relative">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold via-burgundy to-gold" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="font-serif italic text-gold text-xs sm:text-sm tracking-widest block mb-2 uppercase">SELEÇÃO ESSENCIAL</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">Linhas e Categorias Sagradas</h2>
            <div className="w-16 h-0.5 bg-burgundy mx-auto mb-6" />
            <p className="max-w-2xl mx-auto text-cream/70 text-sm sm:text-base">
              Navegue pelos caminhos de luz. Escolha uma categoria para abrir instantaneamente no Portal de Artigos com o filtro selecionado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map((cat) => {
              const IconComp = {
                Flame: Flame,
                ShieldCheck: ShieldCheck,
                Sparkles: Sparkles,
                Leaf: Leaf,
              }[cat.icon] || Sparkles;

              const isCatActive = selectedCategory === cat.id;

              return (
                <div
                  key={cat.id}
                  id={`card-cat-${cat.id}`}
                  onClick={() => {
                    setSelectedCategory(isCatActive ? null : cat.id);
                    // Smooth scroll to catalog
                    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`group relative p-8 rounded-lg cursor-pointer transition-all duration-300 border h-80 flex flex-col justify-between overflow-hidden ${
                    isCatActive
                      ? "bg-burgundy border-gold shadow-gold/20 shadow-xl"
                      : "bg-mystic-light/50 border-gold/10 hover:border-gold/40 hover:bg-mystic-light"
                  }`}
                >
                  {/* Subtle glowing abstract background */}
                  <div className={`absolute inset-0 ${cat.bgPattern} opacity-60 pointer-events-none group-hover:scale-110 transition-transform duration-500`} />

                  <div className="space-y-4 relative z-10">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 ${
                      isCatActive
                        ? "bg-gold text-burgundy-dark border-gold"
                        : "bg-burgundy-dark/50 text-gold border-gold/30"
                    }`}>
                      <IconComp size={24} />
                    </div>
                    
                    <h3 className="font-serif text-xl font-bold tracking-wide group-hover:text-gold transition-colors duration-200">
                      {cat.name}
                    </h3>
                  </div>

                  <div className="space-y-4 relative z-10">
                    <p className="text-xs text-cream/75 leading-relaxed font-light">
                      {cat.description}
                    </p>
                    
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-serif text-gold group-hover:translate-x-1.5 transition-transform duration-300">
                      <span>VER PRODUTOS</span>
                      <ChevronRight size={14} />
                    </span>
                  </div>

                  {/* Corner Accent Line */}
                  <div className={`absolute bottom-0 right-0 w-2 h-2 rounded-tl bg-gold transition-opacity duration-300 ${
                    isCatActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`} />
                </div>
              );
            })}
          </div>

          {/* Quick Clear Filter if active */}
          {selectedCategory && (
            <div className="mt-10 text-center">
              <button
                id="btn-clear-category"
                onClick={() => setSelectedCategory(null)}
                className="font-serif text-xs px-4 py-2 bg-burgundy-dark hover:bg-burgundy border border-gold/30 text-gold rounded transition-colors duration-200 cursor-pointer"
              >
                LIMPAR FILTRO DE CATEGORIAS (MOSTRAR TUDO)
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Structured Digital Catalog (Portal de Artigos) */}
      <section id="catalogo" className="py-20 md:py-28 bg-cream-light border-y border-gold/10 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Title Grid */}
          <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-16 border-b border-gold/10 pb-8">
            <div className="mb-6 md:mb-0 max-w-2xl">
              <span className="font-serif italic text-burgundy text-xs sm:text-sm tracking-widest block mb-2 uppercase">SEU INSTRUMENTO SAGRADO</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy">O Portal de Artigos de Fé</h2>
              <p className="text-mystic/70 text-sm mt-3 font-light">
                Cada item catalogado é acompanhado de sua consagrada <strong className="text-burgundy">Explicação Espiritual</strong> e <strong className="text-burgundy">Sugestão de Uso</strong>. Monte seu Kit de Fé adicionando os itens desejados ao carrinho e chame nosso zelador para a preparação respeitosa.
              </p>
            </div>

            {/* Quick search tool widget */}
            <div className="relative w-full md:w-80 shrink-0">
              <input
                id="search-catalog"
                type="text"
                placeholder="Buscar por nome, axé ou intenção..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white text-mystic placeholder-mystic/40 rounded border border-gold/30 focus:border-burgundy focus:ring-1 focus:ring-burgundy outline-none text-sm transition-all duration-300 shadow-sm"
              />
              <Search size={18} className="absolute left-3.5 top-3.5 text-gold-dark" />
              {searchQuery && (
                <button
                  id="btn-clear-search"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-3.5 text-mystic/30 hover:text-mystic"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Filtering Mechanism by Spiritual Lineage */}
          <div className="mb-12">
            <span className="block font-serif text-xs text-mystic/60 tracking-widest uppercase mb-4 text-center md:text-left">
              FILTRAR POR SINTONIA / LINHAGEM ESPIRITUAL:
            </span>
            <div className="flex flex-wrap gap-2.5 justify-center md:justify-start">
              {LINEAGES.map((lin) => {
                const isActive = selectedLineage === lin;
                return (
                  <button
                    key={lin}
                    id={`btn-filter-${lin.toLowerCase().replace(/\s/g, "-")}`}
                    onClick={() => {
                      setSelectedLineage(lin);
                    }}
                    className={`font-serif text-xs tracking-wider px-4 py-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-burgundy text-gold border-gold font-medium shadow-md shadow-burgundy/10"
                        : "bg-white text-mystic/80 border-gold/20 hover:border-gold/50 hover:bg-cream"
                    }`}
                  >
                    {lin}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Active State Filters Indicator */}
          {(selectedCategory || selectedLineage !== "Todos" || searchQuery) && (
            <div className="mb-8 flex flex-wrap items-center gap-3 bg-white/70 backdrop-blur-sm border border-gold/25 p-4 rounded-lg text-xs">
              <span className="font-semibold text-mystic/70 uppercase font-serif tracking-widest">Filtros Ativos:</span>
              
              {selectedCategory && (
                <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded inline-flex items-center gap-1">
                  <span>Categoria: {CATEGORIES.find(c => c.id === selectedCategory)?.name}</span>
                  <button onClick={() => setSelectedCategory(null)} className="hover:text-black font-bold">✕</button>
                </span>
              )}

              {selectedLineage !== "Todos" && (
                <span className="bg-red-100 text-red-900 px-3 py-1 rounded inline-flex items-center gap-1">
                  <span>Linhagem: {selectedLineage}</span>
                  <button onClick={() => setSelectedLineage("Todos")} className="hover:text-black font-bold">✕</button>
                </span>
              )}

              {searchQuery && (
                <span className="bg-gray-100 text-gray-900 px-3 py-1 rounded inline-flex items-center gap-1">
                  <span>Busca: &ldquo;{searchQuery}&rdquo;</span>
                  <button onClick={() => setSearchQuery("")} className="hover:text-black font-bold">✕</button>
                </span>
              )}

              <button
                id="btn-reset-filters-all"
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedLineage("Todos");
                  setSearchQuery("");
                }}
                className="ml-auto text-burgundy hover:underline font-semibold font-serif uppercase tracking-wider"
              >
                Limpar Todos os Filtros
              </button>
            </div>
          )}

          {/* Empty State layout */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-white border border-gold/20 rounded-lg max-w-lg mx-auto p-8 shadow-sm">
              <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto text-gold mb-4 border border-gold/20">
                <Search size={28} />
              </div>
              <h3 className="font-serif text-lg font-bold text-mystic mb-2">Artigo não encontrado no Portal</h3>
              <p className="text-xs text-mystic/60 leading-relaxed max-w-sm mx-auto mb-6">
                Não encontrou o que procurava? Nosso estoque físico é vasto e encomendamos artigos específicos (firmezas, guias de ferro, estátuas exclusivas) sob medida no seu orixá.
              </p>
              <a
                id="empty-cta-whatsapp"
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-serif text-xs bg-gold hover:bg-gold-light text-burgundy-dark font-bold py-3.5 px-6 rounded shadow transition-all duration-300"
              >
                <Phone size={14} />
                <span>PEDIR SOB ENCOMENDA NO WHATSAPP</span>
              </a>
            </div>
          ) : (
            /* Catalog Grid of items */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((item) => {
                // Check if this item is inside selection/basket
                const isItemInCart = cart.some((cartItem) => cartItem.id === item.id);
                const showAddedEffect = addedItemEffect === item.id;

                return (
                  <motion.div
                    key={item.id}
                    id={`product-card-${item.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="group bg-white rounded-lg border border-gold/20 overflow-hidden shadow-sm hover:shadow-xl hover:border-gold/50 flex flex-col justify-between transition-all duration-300"
                  >
                    
                    {/* Image Area with badges */}
                    <div className="relative aspect-video bg-mystic overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Linear Dark-smoke overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                      {/* Lineage Badge */}
                      <span className="absolute top-3 left-3 bg-burgundy-dark/90 text-gold text-[9px] font-serif tracking-widest px-2.5 py-1.5 rounded uppercase border border-gold/20 shadow-sm max-w-[85%] truncate">
                        {item.lineage.split(" (")[0]}
                      </span>

                      {/* Price Badge */}
                      <div className="absolute bottom-3 right-3 bg-mystic-dark/95 border border-gold/40 text-gold font-serif text-xs font-bold py-1.5 px-3 rounded shadow-md">
                        R$ {item.price.toFixed(2)}
                      </div>

                      {item.isPopular && (
                        <span className="absolute top-3 right-3 bg-gold text-burgundy-dark text-[8px] font-serif font-bold tracking-wider px-2 py-1 rounded">
                          MAIS PROCURADO
                        </span>
                      )}
                    </div>

                    {/* Content Detail Info area */}
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-[10px] text-burgundy uppercase font-serif tracking-widest font-semibold block">
                          {item.category}
                        </span>
                        
                        <h3 className="font-serif text-base font-bold text-mystic group-hover:text-burgundy transition-colors duration-200 line-clamp-1">
                          {item.name}
                        </h3>

                        <p className="text-xs text-mystic/60 font-light line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Mini Meaning Excerpt */}
                      <div className="mt-4 pt-3.5 border-t border-gold/10 flex items-start gap-1.5 text-[11px] text-mystic/70 leading-relaxed italic bg-cream/30 p-2 rounded">
                        <Info size={14} className="text-gold-dark shrink-0 mt-0.5" />
                        <span className="line-clamp-2">
                          <strong className="not-italic text-burgundy-dark font-serif font-bold">Significado:</strong> &ldquo;{item.spiritualMeaning}&rdquo;
                        </span>
                      </div>
                    </div>

                    {/* Item Card Footer Actions */}
                    <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                      <button
                        id={`btn-product-detail-${item.id}`}
                        onClick={() => setSelectedProduct(item)}
                        className="py-2.5 px-3 bg-cream hover:bg-gold/10 text-mystic-light border border-gold/20 rounded font-serif text-[10px] sm:text-xs tracking-wider transition-all duration-200 cursor-pointer text-center"
                      >
                        SABER MAIS
                      </button>

                      <button
                        id={`btn-add-kit-${item.id}`}
                        onClick={() => addToCart(item)}
                        disabled={isItemInCart}
                        className={`py-2.5 px-3 rounded font-serif text-[10px] sm:text-xs tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 ${
                          isItemInCart
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200/50"
                            : showAddedEffect
                            ? "bg-gold text-burgundy-dark border border-gold scale-95"
                            : "bg-burgundy hover:bg-burgundy-light text-gold border border-gold/30 hover:shadow-lg"
                        }`}
                      >
                        {isItemInCart ? (
                          <>
                            <Check size={12} />
                            <span>NO MEU KIT</span>
                          </>
                        ) : showAddedEffect ? (
                          <span>ADICIONADO!</span>
                        ) : (
                          <>
                            <ShoppingBag size={12} />
                            <span>ADICIONAR</span>
                          </>
                        )}
                      </button>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Testimonial Quotes Slider Area (Caminho de Fé) */}
          <div className="mt-28 py-12 px-6 sm:px-12 bg-burgundy-dark text-cream rounded-xl border border-gold/30 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-gold/10 to-transparent pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-radial from-burgundy/20 to-transparent pointer-events-none" />

            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="font-serif italic text-gold text-xs tracking-widest block mb-1 uppercase">TESTEMUNHOS REAIS</span>
              <h3 className="font-serif text-2xl font-bold">Relatos de quem encontrou acolhimento</h3>
              <div className="w-12 h-0.5 bg-gold mx-auto mt-3" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {REVIEWS.map((rev) => (
                <div key={rev.id} className="bg-mystic-dark/40 border border-gold/10 p-6 rounded-lg flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Rating stars layout */}
                    <div className="flex text-gold gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Sparkles key={i} size={12} fill="currentColor" />
                      ))}
                    </div>
                    
                    <p className="text-xs text-cream/80 italic font-light leading-relaxed">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gold/15">
                    <h4 className="font-serif text-xs font-bold text-gold tracking-wide">{rev.name}</h4>
                    <span className="text-[10px] text-cream/55 block">{rev.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Firming/Mentalization Zone (Altar Virtual) */}
      <section id="firmeza" className="py-20 md:py-24 bg-mystic-dark text-cream relative">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-burgundy via-gold to-burgundy" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <span className="font-serif italic text-gold text-xs sm:text-sm tracking-widest block mb-2 uppercase">SINTONIA & EGRÉGORA</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">Firmar Pensamento e Acender Vela Virtual</h2>
          <div className="w-16 h-0.5 bg-burgundy mx-auto mb-6" />
          <p className="max-w-xl mx-auto text-cream/70 text-sm mb-12 leading-relaxed font-light">
            O plano espiritual responde ao poder do seu foco mental. Faça uma pausa respeitosa em sua rotina, escolha um elemento de cor, digite sua prece secreta e acenda a vela para firmar seu pensamento em nossa egrégora de luz.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-left">
            
            {/* Candle Fire interactive rendering screen (Left) */}
            <div className="md:col-span-5 bg-mystic/40 border border-gold/25 p-8 rounded-lg flex flex-col items-center justify-center min-h-[380px] relative overflow-hidden backdrop-blur-sm shadow-inner">
              
              {/* Flame element */}
              <AnimatePresence mode="wait">
                {isCandleLit ? (
                  <motion.div
                    key="active-candle-flame"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="flex flex-col items-center"
                  >
                    {/* Animated custom SVG element representing spiritual candle flame */}
                    <div className="relative w-16 h-36 flex items-end justify-center mb-6">
                      
                      {/* Virtual Candle Body */}
                      <div className={`w-10 h-24 rounded-t-sm shadow-xl absolute bottom-0 border border-white/5 ${
                        candleColor === "gold" ? "bg-gradient-to-t from-amber-700 via-gold to-gold-light" : ""
                      } ${
                        candleColor === "white" ? "bg-gradient-to-t from-gray-300 via-cream to-white" : ""
                      } ${
                        candleColor === "red-black" ? "bg-gradient-to-b from-mystic via-red-950 to-red-600" : ""
                      } ${
                        candleColor === "green" ? "bg-gradient-to-t from-emerald-800 via-emerald-500 to-emerald-400" : ""
                      }`} />

                      {/* Wick */}
                      <div className="w-[2px] h-3 bg-mystic-dark absolute bottom-24" />

                      {/* Glowing Flare Halo */}
                      <div className="w-14 h-14 bg-amber-500/25 rounded-full filter blur-md absolute bottom-24 animate-pulse" />

                      {/* Flame Cone */}
                      <motion.div
                        animate={{
                          scaleY: [1, 1.15, 1, 1.05, 1],
                          scaleX: [1, 0.95, 1.05, 0.9, 1],
                          rotate: [-1, 2, -2, 1, 0],
                        }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-5 h-8 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full absolute bottom-26 origin-bottom shadow-[0_0_15px_#f59e0b] filter cursor-none pointer-events-none"
                      />
                    </div>

                    <div className="text-center max-w-[200px] space-y-1">
                      <span className="font-serif italic text-[10px] text-gold tracking-widest block">ALTAR FIRMADO</span>
                      <h4 className="font-serif font-bold text-sm text-white leading-none whitespace-normal break-words">
                        {litCandles[0]?.name || "Iniciado"}
                      </h4>
                      <p className="text-[10px] text-cream/60 leading-tight">
                        Intensão: &ldquo;{litCandles[0]?.intention || ""}&rdquo;
                      </p>
                    </div>

                  </motion.div>
                ) : (
                  <motion.div
                    key="inactive-candle-flame"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-mystic-dark/50">
                      <Flame size={28} className="animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-white mb-1">Pronto para firmeza</h4>
                      <p className="text-[11px] text-cream/55 max-w-[200px] leading-relaxed">
                        Preencha o pergaminho ao lado para ascensão da chama mística.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Ambient particle glow overlay */}
              {isCandleLit && (
                <div className="absolute inset-0 border border-gold rounded-lg shadow-[0_0_25px_rgba(212,175,55,0.25)] pointer-events-none transition-all duration-1000" />
              )}
            </div>

            {/* Candle Lighting Form pergaminho container (Right) */}
            <form onSubmit={handleLightCandle} className="md:col-span-7 space-y-6 bg-mystic-light/40 border border-gold/10 p-6 rounded-lg">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label id="lbl-candle-name" className="block text-[11px] uppercase tracking-widest text-gold font-serif mb-2">SEU NOME DE FÉ / SOU DE:</label>
                  <input
                    id="input-candle-name"
                    type="text"
                    required
                    disabled={isCandleLit}
                    placeholder="Ex: Clara de Oxum"
                    value={candleName}
                    onChange={(e) => setCandleName(e.target.value)}
                    className="w-full px-3 py-2.5 bg-mystic border border-gold/25 rounded outline-none text-xs focus:border-gold text-cream"
                  />
                </div>

                <div>
                  <label id="lbl-candle-color" className="block text-[11px] uppercase tracking-widest text-gold font-serif mb-2">COR DA CHAMA SAGRADA:</label>
                  <select
                    id="select-candle-color"
                    disabled={isCandleLit}
                    value={candleColor}
                    onChange={(e) => setCandleColor(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-mystic border border-gold/25 rounded outline-none text-xs focus:border-gold text-cream"
                  >
                    <option value="gold">Dourada (Prosperidade Mística / Oxum)</option>
                    <option value="white">Branca (Paz Suprema / Oxalá)</option>
                    <option value="red-black">Preta & Vermelha (Guarda Caminhos / Exu)</option>
                    <option value="green">Verde (Cura Floresta / Caboclo)</option>
                  </select>
                </div>
              </div>

              <div>
                <label id="lbl-candle-intention" className="block text-[11px] uppercase tracking-widest text-gold font-serif mb-2">SUA INTENÇÃO OU ORAÇÃO SILENCIOSA:</label>
                <textarea
                  id="textarea-candle-intention"
                  required
                  rows={3}
                  disabled={isCandleLit}
                  maxLength={120}
                  placeholder="Escreva brevemente o que você busca firmar (Ex: Proteção para os caminhos, paz na saúde e purificação familiar...)"
                  value={candleIntention}
                  onChange={(e) => setCandleIntention(e.target.value)}
                  className="w-full px-3 py-2.5 bg-mystic border border-gold/25 rounded outline-none text-xs focus:border-gold text-cream resize-none"
                />
              </div>

              <button
                id="btn-candle-submit"
                type="submit"
                disabled={isCandleLit || !candleName || !candleIntention}
                className={`w-full py-3.5 rounded font-serif text-xs font-semibold tracking-widest border transition-all duration-300 cursor-pointer ${
                  isCandleLit
                    ? "bg-mystic border-white/10 text-white/40 cursor-not-allowed"
                    : "bg-gold hover:bg-gold-light text-burgundy-dark border-gold-light focus:ring-1 focus:ring-gold"
                }`}
              >
                {isCandleLit ? "ANCORANDO PENSAMENTOS EM SILÊNCIO..." : "ACENDER VELA E ACESSAR A EGRÉGORA"}
              </button>

              {/* Lit candles log */}
              <div className="pt-4 border-t border-gold/15">
                <span className="block text-[10px] uppercase tracking-widest text-cream/40 font-serif mb-3">CONEXÕES RECENTES NESTE ALTAR:</span>
                <div className="space-y-2 max-h-[100px] overflow-y-auto pr-1">
                  {litCandles.length === 0 ? (
                    <p className="text-[10px] text-cream/30 italic">Nenhuma vela acesa recentemente.</p>
                  ) : (
                    litCandles.map((cand) => (
                      <div key={cand.id} className="flex justify-between items-center bg-mystic-dark/30 p-2 rounded text-[10px] border border-white/5">
                        <span className="text-white flex items-center gap-1.5 font-medium">
                          {/* Miniature colored bullet representing the intention */}
                          <span className={`w-1.5 h-1.5 rounded-full inline-block shrink-0 ${
                            cand.color === "gold" ? "bg-gold" : ""
                          } ${
                            cand.color === "white" ? "bg-cream-light" : ""
                          } ${
                            cand.color === "red-black" ? "bg-red-600 animate-pulse" : ""
                          } ${
                            cand.color === "green" ? "bg-emerald-500" : ""
                          }`} />
                          {cand.name}
                        </span>
                        <span className="text-cream/50 truncate max-w-[200px] italic">
                          &ldquo;{cand.intention}&rdquo;
                        </span>
                        <span className="text-gold font-mono shrink-0">{cand.date}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </form>
          </div>

          {/* Secure disclaimer for mentalization area */}
          <p className="mt-8 text-[11px] text-cream/40 italic">
            *Nota espiritual: Este altar digital foi consagrado sob as intenções de união e axé positivo. Respeitamos todas as crenças e vertentes do amor sagrado.
          </p>

        </div>
      </section>

      {/* Delivery Experience in Mangaratiba */}
      <section id="entrega" className="py-20 md:py-28 bg-cream border-y border-gold/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Delivery Copy and Explainer (Left) */}
            <div className="space-y-8">
              <div className="space-y-2">
                <span className="font-serif italic text-burgundy text-xs sm:text-sm tracking-widest block uppercase">ENTREGA SAGRADA</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy leading-tight">Experiência de Entrega Especializada e Respeitosa</h2>
                <div className="w-16 h-0.5 bg-gold mt-2" />
              </div>

              <p className="text-mystic/80 text-sm sm:text-base leading-relaxed font-light">
                Sabemos o valor ritualístico de cada artigo religioso que entra em sua casa. Tratá-los de forma rústica ou descuidada em transportadoras frias pode dissipar sua egrégora consagrada. É por isso que nossa entrega em <strong>Mangaratiba, RJ</strong> corporifica respeito profundo do início ao fim:
              </p>

              {/* Delivery timeline details */}
              <div className="space-y-6">
                
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-gold/10 text-gold-dark border border-gold/30 flex items-center justify-center shrink-0 font-serif font-bold text-xs mt-0.5">
                    1
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-mystic text-sm mb-1">Preparo de Axé (Defumação)</h3>
                    <p className="text-xs text-mystic/70 leading-relaxed">
                      Antes de selar a embalagem, o artigo passa sob uma breve defumação mística de lavanda ou alfazema para transmutar poeira externa e sintonizar com suas vibrações pessoais.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-gold/10 text-gold-dark border border-gold/30 flex items-center justify-center shrink-0 font-serif font-bold text-xs mt-0.5">
                    2
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-mystic text-sm mb-1">Embalagem Blindada com Seda</h3>
                    <p className="text-xs text-mystic/70 leading-relaxed">
                      Livre de plásticos desnecessários e impactos severos. Imagens finas e filtros de cristais são envoltos manualmente em papéis suaves de seda vermelha ou branca para não arranhar sua potência material.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-gold/10 text-gold-dark border border-gold/30 flex items-center justify-center shrink-0 font-serif font-bold text-xs mt-0.5">
                    3
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-mystic text-sm mb-1">Zeladoria Regional de Entrega</h3>
                    <p className="text-xs text-mystic/70 leading-relaxed">
                      Motoristas parceiros locais que compreendem a natureza pacífica do serviço fazem trajetos seguros por Praia do Saco, Muriqui, Ibicuí e centro de Mangaratiba, reduzindo chacoalhões e danos rituais.
                    </p>
                  </div>
                </div>

              </div>

              {/* Quick direct CTA link to WhatsApp to request catalog details or shipping prices */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a
                  id="delivery-cta-whatsapp"
                  href="https://wa.me/5521999918086?text=Olá,%20gostaria%20de%2520entender%20como%20agendar%20uma%20entrega%20de%20artigos%20religiosos%20aqui%20em%20Mangaratiba."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 font-serif text-xs bg-burgundy hover:bg-burgundy-light text-gold border border-gold/40 py-4 px-6 rounded shadow-lg font-medium tracking-wider transition-colors duration-200 cursor-pointer"
                >
                  <Phone size={14} />
                  <span>NEGOCIAR ENTREGA PERSONALIZADA</span>
                </a>
              </div>
            </div>

            {/* Delivery graphics timeline mockup (Right) */}
            <div className="relative p-6 sm:p-10 bg-white border border-gold/20 rounded-xl shadow-xl flex flex-col justify-between min-h-[420px] overflow-hidden text-mystic-light">
              <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-burgundy/5 to-transparent pointer-events-none" />
              
              <div className="space-y-4">
                <span className="font-serif italic text-gold-dark text-xs tracking-widest block uppercase">SIMPLIFICADO</span>
                <h3 className="font-serif text-xl font-bold text-burgundy">Fluxo do Seu Templo ao Seu Lar</h3>
                <p className="text-xs text-mystic/60 leading-relaxed font-light">
                  Veja como é simples ordenar seus instrumentos sagrados com entrega respeitosa no mesmo dia em pontos estratégicos de Mangaratiba.
                </p>
              </div>

              <div className="mt-8 space-y-6 relative border-l-2 border-gold/20 pl-6 ml-3">
                
                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 bg-burgundy border-2 border-gold w-4.5 h-4.5 rounded-full" />
                  <h4 className="font-serif text-xs font-bold text-mystic uppercase">1. Seleção no Portal</h4>
                  <p className="text-[11px] text-mystic/60 leading-tight">Escolha suas velas, imagens ou ervas no catálogo online e monte o Kit.</p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 bg-burgundy border-2 border-gold w-4.5 h-4.5 rounded-full" />
                  <h4 className="font-serif text-xs font-bold text-mystic uppercase">2. Checkout via Zap</h4>
                  <p className="text-[11px] text-mystic/60 leading-tight">Clique em enviar. O site vai compilar a lista exata em uma única mensagem elegante.</p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 bg-burgundy border-2 border-gold w-4.5 h-4.5 rounded-full" />
                  <h4 className="font-serif text-xs font-bold text-mystic uppercase">3. Preparação com Oração</h4>
                  <p className="text-[11px] text-mystic/60 leading-tight">Nossa equipe aromatiza e embala pessoalmente com o máximo respeito astral.</p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[31px] top-0.5 bg-gold border-2 border-burgundy w-4.5 h-4.5 rounded-full" />
                  <h4 className="font-serif text-xs font-bold text-gold-dark uppercase tracking-wide">4. Axé em sua Porta</h4>
                  <p className="text-[11px] text-mystic/60 leading-tight">Entrega rápida, silenciosa e cuidadosa em sua morada com todo respaldo espiritual.</p>
                </div>

              </div>
              
              <div className="mt-8 pt-4 border-t border-gold/15 flex items-center justify-between text-[11px] text-mystic/60">
                <span>Tempos previstos de entrega:</span>
                <strong className="text-burgundy">Sob consulta imediata</strong>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Custom Simulated Google Map Widget & Shop Presentation (Visita / Presença Física) */}
      <section id="visita" className="py-20 md:py-28 bg-mystic-dark text-cream relative scroll-mt-10">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold via-burgundy to-gold" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Store Information Card & hours (Left) */}
            <div className="lg:col-span-5 space-y-8 ">
              <div className="space-y-2">
                <span className="font-serif italic text-gold text-xs sm:text-sm tracking-widest block uppercase">PRESENÇA FÍSICA</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">Venha respirar o aroma de nosso Templo Sagrado</h2>
                <div className="w-16 h-0.5 bg-burgundy mt-2" />
              </div>

              <p className="text-cream/80 text-sm leading-relaxed font-light">
                Nossa loja de artigos religiosos está sediada em um ambiente pacífico e acolhedor em <strong>Mangaratiba, RJ</strong>. Convidamos você a compartilhar um café de ervas aromáticas conosco, escolher seus amuletos de segurança pessoalmente e ser acolhido com toda dignidade que sua crença merece.
              </p>

              {/* Informative details badges rows */}
              <div className="space-y-4">
                
                <div className="flex items-start gap-4 p-4 rounded-lg bg-mystic border border-gold/10">
                  <MapPin className="text-gold shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-serif font-bold text-xs text-gold uppercase tracking-widest">ENDEREÇO DO AXÉ:</h4>
                    <p className="text-xs text-cream/75 leading-relaxed mt-1">
                      Avenida de Conexão Espiritual, nº 37 — Centro <br />
                      Mangaratiba, RJ • Cep 23860-000
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-lg bg-mystic border border-gold/10">
                  <Clock className="text-gold shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-serif font-bold text-xs text-gold uppercase tracking-widest">HORÁRIO DOS CAMINHOS ABERTOS:</h4>
                    <p className="text-xs text-cream/75 leading-relaxed mt-1">
                      <strong>Segunda a Sexta:</strong> 09h00 às 19h00 <br />
                      <strong>Sábados:</strong> 09h00 às 15h00 <br />
                      <span className="text-gold text-[10px] sm:text-xs">Fechado aos domingos para limpeza espiritual.</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-lg bg-mystic border border-gold/10">
                  <Phone className="text-emerald-500 shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-serif font-bold text-xs text-gold uppercase tracking-widest">ZELADORIA & PEDIDOS:</h4>
                    <p className="text-xs text-cream/75 leading-relaxed mt-1">
                      <strong>WhatsApp:</strong> (21) 99999-9999 <br />
                      <strong>E-mail:</strong> contato@casafe.com.br
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Custom Google Maps Widget container (Right) */}
            <div className="lg:col-span-7">
              <div className="relative rounded-lg overflow-hidden border border-gold/30 shadow-2xl bg-mystic min-h-[380px] sm:min-h-[440px] flex flex-col justify-between">
                
                {/* Simulated gorgeous elegant styled Map Area */}
                <div className="absolute inset-0 bg-neutral-900 flex flex-col justify-center items-center p-8 text-center bg-[radial-gradient(#1A1A1A_2px,transparent_2px)] [background-size:16px_16px] pointer-events-none">
                  
                  {/* Styled Map Interface with vector elements */}
                  <div className="relative w-full max-w-md h-52 bg-mystic-dark border border-gold/20 rounded shadow-md overflow-hidden flex justify-center items-center">
                    
                    {/* Simulated streets network with custom colored elements */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-10 left-0 w-full h-[2px] bg-gold" />
                      <div className="absolute top-28 left-0 w-full h-[2.5px] bg-gold" />
                      <div className="absolute top-0 left-20 w-[2px] h-full bg-gold" />
                      <div className="absolute top-0 left-64 w-[2px] h-full bg-gold" />
                      <div className="absolute top-20 left-10 w-24 h-24 border border-gold rounded-full" />
                    </div>

                    {/* Ocean / Cost simulation of Mangaratiba */}
                    <div className="absolute bottom-0 inset-x-0 h-10 bg-radial from-burgundy/10 to-transparent" />

                    {/* Pulse Anchor pin */}
                    <div className="relative z-10 flex flex-col items-center">
                      <span className="absolute -top-1 w-6 h-6 bg-gold/15 border border-gold/30 rounded-full animate-ping" />
                      <div className="w-10 h-10 bg-burgundy border-2 border-gold rounded-full flex items-center justify-center text-gold shadow-md">
                        <Flame size={18} className="animate-pulse" />
                      </div>
                      
                      <div className="bg-mystic-dark border border-gold/40 rounded px-2.5 py-1.5 mt-2 shadow-lg text-[10px] font-serif text-gold tracking-widest uppercase">
                        CASA FÉ MANGARATIBA
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 relative z-10">
                    <h3 className="font-serif font-bold text-sm text-gold tracking-widest uppercase">COMO CHEGAR NO TEMPLO</h3>
                    <p className="text-xs text-cream/60 max-w-sm leading-normal">
                      Localizados na avenida central de Mangaratiba, próximo à Igreja Matriz de Nossa Senhora da Guia e ao píer principal de embarque.
                    </p>
                  </div>

                </div>

                {/* Bottom Interactive bar to copy address or open directions */}
                <div className="relative z-10 bg-mystic-dark/95 border-t border-gold/25 p-4 flex flex-col sm:flex-row gap-3 items-center justify-between mt-auto">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-serif tracking-widest text-gold-dark block leading-none mb-1">Rotas diretas</span>
                    <span className="text-xs text-cream/70">Avenida de Conexão Espiritual, 37 • Centro</span>
                  </div>
                  
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button
                      id="btn-copy-address"
                      onClick={() => {
                        navigator.clipboard.writeText("Avenida de Conexão Espiritual, nº 37, Centro, Mangaratiba, RJ");
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2500);
                      }}
                      className="w-full sm:w-auto font-serif text-[10px] sm:text-xs tracking-wider px-3.5 py-2 border border-white/10 hover:border-gold/40 rounded text-cream transition-colors duration-200 cursor-pointer"
                    >
                      {copied ? "Copiado! ✨" : "Copiar Endereço"}
                    </button>
                    
                    <a
                      id="link-google-maps"
                      href="https://maps.google.com/?q=Mangaratiba+RJ+Centro"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto text-center font-serif text-[10px] sm:text-xs font-bold tracking-widest px-3.5 py-2 bg-gold hover:bg-gold-light text-burgundy-dark rounded transition-colors duration-200 shadow"
                    >
                      Navegar no Waze/Maps
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Floating omnipresent Gold-themed WhatsApp button (Conversion-First mandate) */}
      <a
        id="floating-whatsapp-trigger"
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-burgundy text-gold p-4 rounded-full border-2 border-gold shadow-2xl hover:bg-burgundy-light hover:scale-110 active:scale-95 transition-all duration-300 md:bottom-8 md:right-8 flex items-center justify-center glow-gold animate-bounce"
        aria-label="Fale conosco no WhatsApp"
      >
        <Phone size={24} />
      </a>

      {/* FOOTER */}
      <footer className="bg-mystic-dark border-t border-gold/20 py-12 text-cream/50 text-xs text-center relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <span className="font-serif text-lg font-bold text-gold tracking-widest text-glow-gold">CASA FÉ MANGARATIBA</span>
          
          <p className="max-w-md mx-auto text-[11px] text-cream/40 leading-relaxed font-light">
            Sua fé tem um lugar para chamar de casa. Artigos religiosos, incensos selecionados, velas rituais, cristais nativos e estátuas raras. <br />
            Mangaratiba, Rio de Janeiro • Todos os direitos reservados.
          </p>

          <div className="py-2 flex justify-center items-center gap-6 text-[10px] font-serif uppercase tracking-widest text-gold-dark font-medium border-t border-b border-gold/10 max-w-sm mx-auto">
            <span>Yemanjá</span>
            <span>•</span>
            <span>Exu Caveira</span>
            <span>•</span>
            <span>Caboclos</span>
            <span>•</span>
            <span>Ogum</span>
          </div>

          <p className="text-[10px] text-cream/30">
            © 2026 Casa Fé Mangaratiba. Desenvolvido sob axé, dedicação e ancestralidade divina.
          </p>
        </div>
      </footer>

      {/* PORTAL PRODUCT OVERLAY MODAL (Saber Mais / Significado Detail) */}
      <AnimatePresence>
        {selectedProduct && (
          <div
            id="portal-product-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-mystic-dark/90 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="bg-white border-2 border-gold rounded-lg max-w-2xl w-full text-mystic overflow-hidden relative shadow-2xl flex flex-col md:flex-row"
            >
              
              {/* Product Picture Modal portion */}
              <div className="md:w-1/2 bg-mystic relative aspect-video md:aspect-auto">
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                
                {/* Visual Lineage Ribbon */}
                <div className="absolute top-4 left-4 bg-burgundy text-gold border border-gold/30 text-[9px] font-serif tracking-widest font-semibold px-2.5 py-1.5 uppercase rounded">
                  {selectedProduct.lineage}
                </div>

                <div className="absolute bottom-4 left-4 text-cream">
                  <span className="text-[10px] uppercase font-serif text-gold font-bold block">{selectedProduct.category}</span>
                  <p className="text-sm font-semibold italic text-cream/90">&ldquo;Aqui sua Fé está protegida&rdquo;</p>
                </div>
              </div>

              {/* Product Text info portion */}
              <div className="p-6 md:w-1/2 flex flex-col justify-between space-y-6">
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-serif text-burgundy font-bold uppercase tracking-widest">{selectedProduct.category}</span>
                    <button
                      id="btn-close-product-modal"
                      onClick={() => setSelectedProduct(null)}
                      className="p-1 rounded-full bg-cream hover:bg-gold/20 text-mystic-light transition"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-burgundy-dark">{selectedProduct.name}</h3>
                  <div className="text-xl font-serif text-mystic font-extrabold pb-2 border-b border-gold/10">
                    R$ {selectedProduct.price.toFixed(2)}
                  </div>

                  {/* Spiritual Meaning Description Text */}
                  <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
                    
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-xs text-burgundy uppercase tracking-wider">Significado Espiritual:</h4>
                      <p className="text-xs text-mystic/85 leading-relaxed font-light bg-cream/40 p-2.5 rounded border border-gold/10">
                        {selectedProduct.spiritualMeaning}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-xs text-gold-dark uppercase tracking-wider">Como utilizar / Consagrar:</h4>
                      <p className="text-xs text-mystic/85 leading-relaxed font-light italic">
                        {selectedProduct.popularUse}
                      </p>
                    </div>

                  </div>
                </div>

                {/* Modal actions CTAs */}
                <div className="pt-4 border-t border-gold/10 grid grid-cols-1 gap-2.5">
                  <button
                    id="btn-modal-add-kit"
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    disabled={cart.some((c) => c.id === selectedProduct.id)}
                    className="w-full py-3 bg-burgundy hover:bg-burgundy-light text-gold font-serif text-xs font-bold tracking-widest rounded border border-gold/20 transition cursor-pointer text-center"
                  >
                    {cart.some((c) => c.id === selectedProduct.id)
                      ? "JÁ ESTÁ NO SEU KIT DE FÉ"
                      : "ADICIONAR AO MEU KIT DE FÉ"}
                  </button>
                  
                  <button
                    id="btn-modal-close"
                    onClick={() => setSelectedProduct(null)}
                    className="w-full py-2.5 bg-cream hover:bg-cream-dark text-mystic-light font-serif text-xs tracking-wider rounded text-center cursor-pointer"
                  >
                    VOLTAR AO PORTAL
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SACRED BASKET DRAWER / SLIDEOUT (Meu Kit de Fé Side Navigation) */}
      <AnimatePresence>
        {isCartOpen && (
          <div
            id="drawer-cart-backdrop"
            className="fixed inset-0 z-50 bg-mystic-dark/80 backdrop-blur-xs flex justify-end"
          >
            {/* Smooth side entrance panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              className="w-full max-w-md bg-white text-mystic h-full shadow-2xl border-l border-gold flex flex-col justify-between relative"
            >
              
              {/* Header of Drawer */}
              <div className="p-6 bg-burgundy-dark text-cream border-b border-gold flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={20} className="text-gold" />
                  <div>
                    <h3 className="font-serif font-bold text-base tracking-wide text-white">Meu Kit de Fé</h3>
                    <span className="text-[10px] text-gold uppercase tracking-wider font-semibold">Instrumentos para sua Jornada</span>
                  </div>
                </div>
                
                <button
                  id="btn-close-cart-drawer"
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-full bg-mystic border border-gold/30 hover:bg-mystic-light transition text-gold hover:text-white"
                  aria-label="Fechar"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body of Drawer with items */}
              <div className="p-6 flex-grow overflow-y-auto space-y-4">
                {cart.length === 0 ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="w-16 h-16 bg-cream border border-gold/20 rounded-full flex items-center justify-center text-gold mx-auto">
                      <ShoppingBag size={24} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif font-bold text-sm text-mystic">Seu Kit de Fé está vazio</h4>
                      <p className="text-xs text-mystic/50 max-w-[240px] mx-auto leading-relaxed">
                        Navegue pelas categorias e adicione artigos sagrados para solicitar a separação em Mangaratiba.
                      </p>
                    </div>
                    
                    <button
                      id="btn-drawer-explore"
                      onClick={() => setIsCartOpen(false)}
                      className="font-serif text-xs px-4 py-2 bg-burgundy text-gold border border-gold/30 rounded shadow transition hover:bg-burgundy-light cursor-pointer"
                    >
                      EXPLORAR ARTIGOS
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <span className="block text-[10px] text-mystic/50 font-serif uppercase tracking-widest">ÍTENS SELECIONADOS:</span>
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        id={`cart-item-${item.id}`}
                        className="flex items-center gap-3 p-3 bg-cream/40 border border-gold/15 rounded-lg select-none"
                      >
                        {/* Image bullet */}
                        <div className="w-12 h-12 rounded overflow-hidden shrink-0 border border-gold/25 bg-mystic">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover pointer-events-none"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Title & category */}
                        <div className="flex-grow min-w-0">
                          <span className="text-[9px] text-burgundy font-serif font-bold uppercase tracking-wider block">
                            {item.category}
                          </span>
                          
                          <h4 className="font-serif text-xs font-bold text-mystic-dark truncate leading-tight">
                            {item.name}
                          </h4>
                          
                          <span className="text-xs font-mono font-bold text-gold-dark mt-0.5 block">
                            R$ {item.price.toFixed(2)}
                          </span>
                        </div>

                        {/* Remove item button */}
                        <button
                          id={`btn-cart-remove-${item.id}`}
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 text-mystic/30 hover:text-red-600 transition duration-200"
                          aria-label="Remover do Kit"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer of Drawer with compiler WhatsApp action link */}
              {cart.length > 0 && (
                <div className="p-6 bg-cream border-t border-gold/20 space-y-4">
                  <div className="space-y-1.5 border-b border-gold/15 pb-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-mystic/60">Itens selecionados:</span>
                      <strong className="text-mystic-light font-bold font-mono">{cart.length} utensílios</strong>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <span className="text-xs uppercase font-serif tracking-widest text-burgundy font-bold">Total do Axé:</span>
                      <strong className="text-lg font-serif font-extrabold text-burgundy-dark leading-none">
                        R$ {cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
                      </strong>
                    </div>
                  </div>

                  {/* Compilation action CTA */}
                  <div className="space-y-2">
                    <a
                      id="btn-cart-whatsapp-checkout"
                      href={getWhatsAppLink(cart)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 bg-burgundy hover:bg-burgundy-light text-gold font-serif text-xs font-bold tracking-widest uppercase rounded border border-gold/30 shadow-lg cursor-pointer text-center flex items-center justify-center gap-2 transition"
                    >
                      <Phone size={14} />
                      <span>FECHAR KIT E CHAMAR ZAP</span>
                    </a>

                    <div className="flex justify-between gap-2">
                      <button
                        id="btn-cart-clear-all"
                        onClick={clearCart}
                        className="w-1/2 py-2 border border-mystic/10 hover:bg-mystic/5 text-mystic/60 font-serif text-[10px] tracking-wider rounded text-center cursor-pointer"
                      >
                        Limpar Sacola
                      </button>
                      
                      <button
                        id="btn-cart-keep-exploring"
                        onClick={() => setIsCartOpen(false)}
                        className="w-1/2 py-2 bg-white border border-gold/20 text-mystic-light font-serif text-[10px] hover:bg-gray-50 tracking-wider rounded text-center cursor-pointer"
                      >
                        Espiar Outros
                      </button>
                    </div>
                  </div>

                  {/* Delivery notification label */}
                  <p className="text-[10px] text-mystic/40 text-center leading-normal">
                    *Será enviada a lista de artigos para agendarmos o preparo com Axé em Mangaratiba, RJ. Pagamentos via Pix ou na entrega.
                  </p>

                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
