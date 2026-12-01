import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  Check,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Clock3,
  Headphones,
  Menu,
  MessageSquareText,
  Package,
  Radio,
  Search,
  ShieldCheck,
  ShoppingBag,
  Signal,
  Sparkles,
  Star,
  Send,
  Truck,
  UserRound,
  WalletCards,
  X,
  Zap,
} from "lucide-react";

type ProductVariant = {
  slug: string;
  name: string;
  price: number;
  install: number;
  oldPrice: number;
  image: string;
  reference?: string;
};

type ProductAddon = {
  slug: string;
  name: string;
  price: number;
  image: string;
};

type Product = {
  id: string;
  category: string;
  name: string;
  description: string;
  accent: string;
  icon: "signal" | "radio" | "camera" | "package";
  badge?: string;
  stock: number;
  variants: ProductVariant[];
  addons?: ProductAddon[];
};

const products: Product[] = [
  {
    id: "starlink",
    category: "Internet via satélite",
    name: "Kit Starlink",
    description: "Internet rápida onde a rede ainda não chega.",
    accent: "lime",
    icon: "signal",
      badge: "Mais procurado",
      stock: 18,
      variants: [
      { slug: "starlink", name: "Standard", price: 42990, install: 5500, oldPrice: 48490, image: "/manus-storage/starlink-kit-user_66402321.jpg" },
      { slug: "starlink-mini", name: "Mini", price: 29990, install: 4500, oldPrice: 34490, image: "/manus-storage/starlink-mini_ff2e621c.webp" },
      ],
    addons: [
      { slug: "starlink-router-mini", name: "Router Mini", price: 3990, image: "/manus-storage/starlink-router-mini-user_73af64ea.jpg" },
      { slug: "starlink-router-3", name: "Router 3", price: 5990, image: "/manus-storage/starlink-router-3-user_d0e176c8.jpg" },
    ],
  },
  {
    id: "dstv",
    category: "Entretenimento",
    name: "Kit DStv",
    description: "Canais para toda a família, pronto a ligar.",
    accent: "orange",
    icon: "radio",
    stock: 32,
    variants: [
      { slug: "dstv-explora", name: "Explora", price: 4990, install: 2500, oldPrice: 7490, image: "/manus-storage/dstv-kit-user_856903a2.jpg" },
      { slug: "dstv-hd-single", name: "HD Single", price: 2990, install: 2200, oldPrice: 5190, image: "/manus-storage/dstv-hd-single_9ba9ab0c.jpg" },
    ],
  },
  {
    id: "gotv",
    category: "Entretenimento",
    name: "Kit GOtv",
    description: "Diversão diária com instalação sem complicações.",
    accent: "blue",
    icon: "radio",
    stock: 26,
    variants: [
      { slug: "gotv", name: "GOtv Full Kit", price: 2690, install: 2000, oldPrice: 4690, image: "/manus-storage/gotv-kit-user_45ccc404.jpg" },
    ],
  },
  {
    id: "camera",
    category: "Segurança",
    name: "Câmera Wi‑Fi HD",
    description: "Vê a tua casa e negócio a partir do telemóvel.",
    accent: "cream",
    icon: "camera",
    stock: 11,
    variants: [
      { slug: "camera-tapo-c200", name: "Interior · Tapo C200", price: 3990, install: 2500, oldPrice: 6490, image: "/manus-storage/camera-indoor-tapo-c200_0370e2c2.png", reference: "Interior · rotação 360°" },
      { slug: "camera-tapo-c320ws", name: "Exterior · Tapo C320WS", price: 5990, install: 3000, oldPrice: 8990, image: "/manus-storage/camera-outdoor-tapo-c320ws_c5ba6aa8.jpg", reference: "Exterior · 2K QHD" },
      { slug: "camera-tapo-c500", name: "PTZ · Tapo C500", price: 7490, install: 3500, oldPrice: 10990, image: "/manus-storage/camera-ptz-tapo-c500_fde793e9.jpg", reference: "Exterior · pan/tilt" },
    ],
  },
  {
    id: "zap",
    category: "Entretenimento",
    name: "Kit ZAP",
    description: "Televisão por satélite com instalação simples.",
    accent: "dark",
    icon: "radio",
    stock: 16,
    variants: [
      { slug: "zap", name: "Kit ZAP", price: 3990, install: 2500, oldPrice: 6490, image: "/manus-storage/zap-kit-user_5ecc0a72.jpg", reference: "Kit com descodificador e antena" },
    ],
  },
  {
    id: "accessories",
    category: "Acessórios",
    name: "Acessórios",
    description: "Referências para completar o teu sistema de TV.",
    accent: "cream",
    icon: "package",
    stock: 28,
    variants: [
      { slug: "remote-gotv", name: "Remote GOtv", price: 450, install: 0, oldPrice: 650, image: "/manus-storage/remote-gotv-user_941a1658.jpg", reference: "Compatível com GOtv" },
      { slug: "cable-gotv-10m", name: "Cabo GOtv · 10 m", price: 350, install: 0, oldPrice: 500, image: "/manus-storage/cables-tv-user_708a8c91.jpg", reference: "Cabo de antena 10 m" },
      { slug: "cable-dstv-16m", name: "Cabo DStv · 16 m", price: 600, install: 0, oldPrice: 800, image: "/manus-storage/cables-tv-user_708a8c91.jpg", reference: "Cabo de antena 16 m" },
      { slug: "lnb-dstv-4", name: "LNB DStv · 4 saídas", price: 850, install: 0, oldPrice: 1100, image: "/manus-storage/lnb-4-user_ef680a45.jpg", reference: "LNB Smart Quad" },
      { slug: "lnb-dstv-2", name: "LNB DStv · 2 saídas", price: 600, install: 0, oldPrice: 800, image: "/manus-storage/lnb-2-user_2e6fef20.jpg", reference: "LNB Smart Twin" },
      { slug: "lnb-simple", name: "LNB Simple", price: 450, install: 0, oldPrice: 600, image: "/manus-storage/lnb-simple-user_82c66b57.jpg", reference: "LNB universal" },
      { slug: "remote-dstv-hd-single", name: "Remote DStv HD Single", price: 550, install: 0, oldPrice: 750, image: "/manus-storage/remote-dstv-hd-user_f4c2090d.jpg", reference: "Comando original" },
      { slug: "remote-dstv-explora", name: "Remote DStv Explora", price: 750, install: 0, oldPrice: 950, image: "/manus-storage/remote-dstv-explora-user_cb594b1d.jpg", reference: "Comando Explora" },
      { slug: "dstv-antenna-kit", name: "Kit de antena DStv", price: 2500, install: 1500, oldPrice: 3500, image: "/manus-storage/dstv-antenna-kit-user_91f3ee4e.jpg", reference: "Antena e acessórios" },
    ],
  },
];

const formatMzn = (amount: number) =>
  new Intl.NumberFormat("pt-MZ", { maximumFractionDigits: 0 }).format(amount) + " MT";

const discounted = (variant: ProductVariant, withInstall: boolean, addonPrice = 0) =>
  withInstall ? Math.round((variant.price + variant.install + addonPrice) * 0.8) : variant.price + addonPrice;

function ProductVisual({ product, variant = product.variants[0] }: { product: Product; variant?: ProductVariant }) {
  const Icon = product.icon === "camera" ? Camera : product.icon === "radio" ? Radio : product.icon === "package" ? Package : Signal;
  const hasPhoto = Boolean(variant.image);
  return (
    <div className={`product-visual product-visual-${product.accent}${hasPhoto ? " has-photo" : ""}`}>
      {hasPhoto && <img className="product-photo" src={variant.image} alt={`${product.name} ${variant.name}`} />}
      <div className="visual-grid" />
      <div className="visual-orbit visual-orbit-one" />
      <div className="visual-orbit visual-orbit-two" />
      <div className="visual-icon"><Icon size={31} strokeWidth={1.7} /></div>
      <span className="visual-code">BT / {variant.slug.toUpperCase()}</span>
    </div>
  );
}

function Countdown() {
  const saleEnd = useMemo(() => new Date("2026-11-30T23:59:59+02:00"), []);
  const [remaining, setRemaining] = useState(() => Math.max(0, saleEnd.getTime() - Date.now()));

  useEffect(() => {
    const interval = window.setInterval(() => setRemaining(Math.max(0, saleEnd.getTime() - Date.now())), 1000);
    return () => window.clearInterval(interval);
  }, [saleEnd]);

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const unit = (value: number, label: string) => <div className="time-unit"><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>;

  return <div className="countdown" aria-label="Tempo restante da campanha">{unit(days, "dias")}<span className="time-separator">:</span>{unit(hours, "hrs")}<span className="time-separator">:</span>{unit(minutes, "min")}<span className="time-separator">:</span>{unit(seconds, "seg")}</div>;
}

function BuyModal({ product, initialVariant, onClose }: { product: Product; initialVariant?: ProductVariant; onClose: () => void }) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(initialVariant ?? product.variants[0]);
  const [selectedAddon, setSelectedAddon] = useState<ProductAddon | undefined>();
  const [withInstall, setWithInstall] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState("");
  const addonPrice = selectedAddon?.price ?? 0;
  const total = discounted(selectedVariant, withInstall, addonPrice);
  const createOrder = trpc.orders.create.useMutation();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    createOrder.mutate({
      productSlug: selectedVariant.slug,
      extraAccessorySlug: selectedAddon?.slug as "starlink-router-mini" | "starlink-router-3" | undefined,
      withInstallation: withInstall,
      customerName: String(form.get("name") ?? ""),
      customerEmail: String(form.get("email") ?? ""),
      customerPhone: String(form.get("phone") ?? ""),
      province: String(form.get("province") ?? ""),
      address: String(form.get("address") ?? ""),
      notes: [selectedAddon ? `Extra: ${selectedAddon.name}` : "", String(form.get("notes") ?? "")].filter(Boolean).join(" · ") || undefined,
    }, {
      onSuccess: (result) => {
        setTrackingCode(result.trackingCode);
        setSubmitted(true);
        toast.success("Pedido registado", { description: "O código de rastreio já está disponível. O próximo passo é confirmar o pré-pagamento." });
      },
      onError: (error) => toast.error("Não foi possível registar o pedido", { description: error.message }),
    });
  };

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="order-modal" role="dialog" aria-modal="true" aria-labelledby="order-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Fechar"><X size={18} /></button>
        {!submitted ? <>
          <div className="modal-kicker"><Sparkles size={15} /> BLACK FRIDAY / 20% OFF</div>
          <h2 id="order-title">Pedir {product.name}</h2>
          <p className="modal-lede">Preenche os dados. Nós confirmamos disponibilidade e combinamos a entrega em 3–14 dias.</p>
          <div className="order-summary">
            <div className="summary-product"><ProductVisual product={product} variant={selectedVariant} /><div><strong>{selectedVariant.name}</strong><span>{product.name} · {product.category}</span></div></div>
            <div className="variant-picker"><span>Escolhe a referência</span><div>{product.variants.map((variant) => <button key={variant.slug} className={selectedVariant.slug === variant.slug ? "variant-chip active" : "variant-chip"} onClick={() => setSelectedVariant(variant)}>{variant.name}</button>)}</div></div>
            <div className="option-row">
              <button className={withInstall ? "option-card active" : "option-card"} onClick={() => setWithInstall(true)}><span>Com instalação</span><strong>{formatMzn(total)}</strong><small>20% de desconto aplicado</small></button>
              <button className={!withInstall ? "option-card active" : "option-card"} onClick={() => setWithInstall(false)}><span>Sem instalação</span><strong>{formatMzn(selectedVariant.price + addonPrice)}</strong><small>Kit sem serviço</small></button>
            </div>
            {product.addons && <div className="addon-picker"><span>Extras Starlink (opcional)</span><div className="addon-grid"><button type="button" className={!selectedAddon ? "addon-card active" : "addon-card"} onClick={() => setSelectedAddon(undefined)}><span>Sem extra</span><strong>Incluído</strong></button>{product.addons.map((addon) => <button type="button" key={addon.slug} className={selectedAddon?.slug === addon.slug ? "addon-card active" : "addon-card"} onClick={() => setSelectedAddon(addon)}><img src={addon.image} alt="" /><span>{addon.name}</span><strong>+{formatMzn(addon.price)}</strong></button>)}</div></div>}
          </div>
          <form className="order-form" onSubmit={handleSubmit}>
            <div className="form-grid"><label>Nome completo<input required name="name" placeholder="Ex.: Amélia José" /></label><label>Telefone<input required name="phone" placeholder="+258 84 000 0000" /></label></div>
            <div className="form-grid"><label>Email<input required type="email" name="email" placeholder="nome@email.com" /></label><label>Província<select name="province" defaultValue="Maputo"><option>Maputo</option><option>Matola</option><option>Gaza</option><option>Inhambane</option><option>Sofala</option><option>Manica</option><option>Tete</option><option>Zambézia</option><option>Nampula</option><option>Cabo Delgado</option><option>Niassa</option></select></label></div>
            <label>Endereço de entrega<textarea required name="address" placeholder="Rua, bairro, referência e cidade" rows={2} /></label>
            <label>Observações (opcional)<textarea name="notes" placeholder="Horário preferido, ponto de referência ou outras notas" rows={2} /></label>
            <label className="check-line"><input type="checkbox" required /> <span>Confirmo que o pedido funciona por pré-pagamento e aceito ser contactado pela equipa Buytou.</span></label>
            <button className="primary-button wide" type="submit" disabled={createOrder.isPending}>{createOrder.isPending ? "A registar pedido..." : "Continuar para pagamento"} {!createOrder.isPending && <ArrowRight size={17} />}</button>
          </form>
        </> : <div className="success-state"><div className="success-mark"><Check size={30} /></div><div className="modal-kicker">PEDIDO REGISTADO · {trackingCode}</div><h2>Estamos quase lá.</h2><p>Guardámos o teu pedido de <strong>{selectedVariant.name}</strong>. A equipa Buytou vai confirmar o stock e enviar as instruções de pré-pagamento para o teu contacto. Depois do pagamento, a fatura ficará disponível para download e será enviada por email.</p><div className="success-detail"><span>Total estimado</span><strong>{formatMzn(total)}</strong></div><button className="primary-button wide" onClick={onClose}>Voltar às ofertas <ArrowRight size={17} /></button></div>}
      </div>
    </div>
  );
}

function TrackOrder() {
  const [code, setCode] = useState("");
  const tracking = trpc.tracking.lookup.useQuery({ code: code || "BT-00000" }, { enabled: false, retry: false });
  const [tracked, setTracked] = useState<typeof tracking.data>();
  const handleTrack = async () => {
    if (!code.trim()) {
      toast.error("Introduz um código de rastreio");
      return;
    }
    const result = await tracking.refetch();
    if (result.data) setTracked(result.data);
    else toast.error("Código não encontrado", { description: "Confirma o código enviado pela Buytou e tenta novamente." });
  };
  return <div className="track-card">
    <div className="track-visual"><div className="signal-stack"><Signal size={23} /><span /><span /><span /></div><span className="track-visual-label">AO TEU LADO<br />ATÉ CHEGAR</span></div>
    <div className="track-copy"><div className="section-label">RASTREAR ENCOMENDA</div><h2>Onde está o teu kit?</h2><p>Introduz o código enviado depois da confirmação do pedido e acompanha cada passo.</p><div className="track-form"><input value={code} onChange={(event) => { setCode(event.target.value.toUpperCase()); setTracked(undefined); }} placeholder="Ex.: BT-24011" aria-label="Código de rastreio" /><button className="secondary-button" onClick={handleTrack} disabled={tracking.isFetching}>Rastrear <ArrowRight size={16} /></button></div>{tracked && <div className="tracking-result"><div className="status-dot" /><div><strong>{tracked.message}</strong><span>{tracked.code} · Estado: {tracked.status} · Entrega prevista em {tracked.eta}</span></div><ChevronRight size={17} /></div>}</div>
  </div>;
}

const featuredReviews = [
  { name: "Marta C.", location: "Matola", product: "Kit Starlink", text: "O pedido foi simples e a instalação ficou muito bem feita. A equipa explicou tudo e a internet ficou estável desde o primeiro dia.", rating: 5, initials: "MC" },
  { name: "Edson M.", location: "Maputo", product: "Kit DStv Explora", text: "Gostei da clareza do preço e do acompanhamento. Recebi o código de rastreio e a entrega aconteceu dentro do prazo.", rating: 5, initials: "EM" },
  { name: "Lídia A.", location: "Nampula", product: "Câmera Tapo C200", text: "A câmera chegou bem embalada e a instalação foi rápida. Agora consigo acompanhar a minha casa pelo telemóvel.", rating: 4, initials: "LA" },
  { name: "Júlio P.", location: "Beira", product: "Kit GOtv", text: "Foi fácil escolher entre as opções e o atendimento foi muito atencioso. O kit chegou completo e a imagem está excelente.", rating: 5, initials: "JP" },
  { name: "Sónia R.", location: "Chimoio", product: "Router Starlink 3", text: "Com o Router 3 a cobertura melhorou bastante em casa. A equipa Buytou ajudou-me a perceber qual era o extra certo.", rating: 5, initials: "SR" },
  { name: "Américo N.", location: "Pemba", product: "Kit ZAP", text: "A encomenda foi acompanhada do início ao fim. Gostei de receber informações claras sobre o prazo e a entrega.", rating: 4, initials: "AN" },
];

function ReviewStars({ rating, interactive = false, onChange }: { rating: number; interactive?: boolean; onChange?: (value: number) => void }) {
  return <div className={interactive ? "review-stars interactive" : "review-stars"} aria-label={`${rating} de 5 estrelas`}>{[1, 2, 3, 4, 5].map((star) => interactive ? <button type="button" key={star} aria-label={`${star} estrela${star > 1 ? "s" : ""}`} onClick={() => onChange?.(star)}><Star size={16} fill={star <= rating ? "currentColor" : "none"} /></button> : <Star key={star} size={15} fill={star <= rating ? "currentColor" : "none"} />)}</div>;
}

function ReviewsSection() {
  const [rating, setRating] = useState(5);
  const [reviewSent, setReviewSent] = useState(false);
  const [reviewPage, setReviewPage] = useState(0);
  const reviewsPerPage = 3;
  const reviewPageCount = Math.ceil(featuredReviews.length / reviewsPerPage);
  const visibleReviews = featuredReviews.slice(reviewPage * reviewsPerPage, (reviewPage + 1) * reviewsPerPage);
  const goToReviewPage = (page: number) => setReviewPage((page + reviewPageCount) % reviewPageCount);
  useEffect(() => {
    const interval = window.setInterval(() => setReviewPage((current) => (current + 1) % reviewPageCount), 7000);
    return () => window.clearInterval(interval);
  }, [reviewPageCount]);
  const handleReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReviewSent(true);
    toast.success("Obrigado pela avaliação", { description: "O teu testemunho foi enviado para a equipa Buytou." });
  };
  return <section className="reviews-section"><div className="container"><div className="reviews-heading"><div><div className="section-label">EXPERIÊNCIAS REAIS</div><h2>Quem compra,<br /><span>recomenda.</span></h2></div><div className="reviews-score"><strong>4,9</strong><ReviewStars rating={5} /><span>Baseado em +120 avaliações</span><a className="all-reviews-link" href="/avaliacoes">Ver todos os testemunhos <ArrowRight size={13} /></a></div></div><div className="reviews-layout"><div className="testimonials-area"><AnimatePresence mode="wait" initial={false}><motion.div key={reviewPage} className="testimonials-grid" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: .38, ease: "easeOut" }}>{visibleReviews.map((review) => <article className="testimonial-card" key={review.name}><div className="testimonial-top"><span className="testimonial-avatar">{review.initials}</span><div><strong>{review.name}</strong><span>{review.location} · cliente Buytou</span></div><ReviewStars rating={review.rating} /></div><p>“{review.text}”</p><div className="testimonial-product"><Check size={13} /> {review.product}</div></article>)}</motion.div></AnimatePresence><div className="reviews-controls"><button type="button" className="review-arrow" onClick={() => goToReviewPage(reviewPage - 1)} aria-label="Avaliações anteriores"><ChevronLeft size={17} /></button><div className="review-dots" aria-label="Páginas de avaliações">{Array.from({ length: reviewPageCount }, (_, index) => <button type="button" key={index} className={index === reviewPage ? "active" : ""} onClick={() => goToReviewPage(index)} aria-label={`Ver avaliações ${index + 1}`} />)}</div><span>{String(reviewPage + 1).padStart(2, "0")} / {String(reviewPageCount).padStart(2, "0")}</span><button type="button" className="review-arrow" onClick={() => goToReviewPage(reviewPage + 1)} aria-label="Próximas avaliações"><ChevronRight size={17} /></button></div></div><div className="review-form-card"><div className="review-form-kicker"><MessageSquareText size={16} /> A TUA EXPERIÊNCIA</div>{reviewSent ? <div className="review-success"><div className="success-mark"><Check size={22} /></div><h3>Obrigado pelo teu testemunho.</h3><p>A tua avaliação foi recebida e ajuda outras famílias a escolher melhor.</p></div> : <form onSubmit={handleReview}><h3>Já compraste connosco?</h3><p>Conta como foi a tua experiência com a Buytou.</p><label>Nome<input required name="reviewName" placeholder="O teu nome" /></label><label>Produto ou serviço<input required name="reviewProduct" placeholder="Ex.: Kit Starlink" /></label><div className="rating-field"><span>A tua avaliação</span><ReviewStars rating={rating} interactive onChange={setRating} /></div><label>Comentário<textarea required name="reviewText" minLength={10} placeholder="Escreve aqui o teu testemunho..." rows={3} /></label><button className="primary-button wide" type="submit">Enviar avaliação <Send size={15} /></button></form>}</div></div></div></section>;
}

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<{ product: Product; variant: ProductVariant } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [variantSelections, setVariantSelections] = useState<Record<string, string>>({});
  const filteredProducts = products.filter((product) => `${product.name} ${product.category} ${product.variants.map((variant) => `${variant.name} ${variant.reference ?? ""}`).join(" ")}`.toLowerCase().includes(query.toLowerCase()));
  const selectedVariantFor = (product: Product) => product.variants.find((variant) => variant.slug === variantSelections[product.id]) ?? product.variants[0];

  const scrollTo = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return <div className="site-shell">
    <div className="top-strip"><span><Zap size={13} /> BLACK FRIDAY · 20% EM KIT + INSTALAÇÃO</span></div>
      <header className="site-header container">
      <a className="brand" href="/" aria-label="Buytou início"><span className="brand-mark"><Signal size={19} /></span><span>buytou</span></a>
      <nav className={menuOpen ? "main-nav open" : "main-nav"}><button onClick={() => scrollTo("ofertas")}>Ofertas</button><button onClick={() => scrollTo("como-funciona")}>Como funciona</button><button onClick={() => scrollTo("rastreio")}>Rastrear pedido</button><a href="/admin">Admin</a></nav>
      <div className="header-actions"><button className="icon-button" aria-label="Pesquisar" onClick={() => setSearchOpen(!searchOpen)}><Search size={18} /></button><button className="account-button" onClick={() => startLogin()}><UserRound size={17} /> Entrar / criar conta</button><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu"><Menu size={21} /></button></div>
    </header>
    {searchOpen && <div className="search-row container"><Search size={17} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar kits, câmeras, ZAP ou acessórios..." /><button onClick={() => { setQuery(""); setSearchOpen(false); }} aria-label="Fechar pesquisa"><X size={17} /></button></div>}

    <main>
      <section className="hero container">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> OFERTA LIMITADA · 30 NOV 2026</div><h1>Fica online.<br /><em>Fica seguro.</em><br /><span>Fica Buytou.</span></h1><p className="hero-lede">Kits de internet, TV e segurança com instalação onde estiveres em Moçambique. Escolhe o teu. A gente trata do resto.</p><div className="hero-cta-row"><button className="primary-button" onClick={() => scrollTo("ofertas")}>Comprar agora <ArrowRight size={18} /></button><button className="text-button" onClick={() => scrollTo("como-funciona")}>Como funciona <ChevronDown size={16} /></button></div><div className="hero-proof"><div className="avatar-stack"><span>JM</span><span>AN</span><span>LC</span><span>+</span></div><span><strong>+2.500</strong> famílias já ligadas pela Buytou</span></div></div>
        <div className="hero-offer"><div className="hero-product-image"><img src="/manus-storage/starlink-kit-user_66402321.jpg" alt="Kit Starlink completo" /><span>FOTO DO KIT</span></div><div className="offer-content"><div className="offer-topline"><span>BLACK FRIDAY · 2026</span><span><Clock3 size={14} /> TERMINA EM</span></div><div className="offer-discount"><span className="discount-number">20</span><span className="discount-percent">%</span><span className="discount-label">DE DESCONTO<br /><b>NO KIT + INSTALAÇÃO</b></span></div><div className="offer-divider" /><p>Instalação profissional e entrega em todo Moçambique.</p><Countdown /><button className="offer-button" onClick={() => setSelectedProduct({ product: products[0], variant: products[0].variants[0] })}>Ver Kit Starlink <ArrowRight size={17} /></button><div className="offer-foot"><BadgeCheck size={15} /> Desconto aplicado no checkout</div></div></div>
      </section>

      <section className="trust-bar"><div className="container trust-items"><span><Truck size={19} /> Entrega nacional</span><span><ShieldCheck size={19} /> Compra com confiança</span><span><WalletCards size={19} /> Pré-pagamento seguro</span><span><Headphones size={19} /> Suporte local</span></div></section>

      <section className="section container" id="ofertas"><div className="section-heading"><div><div className="section-label">ESCOLHE O TEU SETUP</div><h2>Ofertas que <span>fazem sentido.</span></h2></div><div className="section-heading-right"><p>Preço claro. Instalação opcional. Tudo entregue à tua porta.</p><div className="stock-note"><span className="live-dot" /> Stock atualizado hoje</div></div></div><div className="products-grid">{filteredProducts.map((product, index) => { const variant = selectedVariantFor(product); return <article className={`product-card product-card-${index}`} key={product.id}><div className="product-card-top"><span className="category-tag">{product.category}</span>{product.badge && <span className="product-badge">{product.badge}</span>}</div><ProductVisual product={product} variant={variant} /><div className="product-card-body"><div className="product-name-row"><div><h3>{product.name}</h3><p>{product.description}</p></div><span className="product-arrow"><ArrowRight size={18} /></span></div><div className="variant-list" aria-label={`Referências de ${product.name}`}>{product.variants.map((option) => <button key={option.slug} className={variant.slug === option.slug ? "variant-chip active" : "variant-chip"} onClick={() => setVariantSelections((current) => ({ ...current, [product.id]: option.slug }))}>{option.name}</button>)}</div><div className="selected-reference">{variant.reference ?? "Referência selecionada"}</div><div className="product-meta"><div><span>A partir de</span><strong>{formatMzn(variant.price)}</strong><del>{formatMzn(variant.oldPrice)}</del></div><span className="stock-count">{product.stock} em stock</span></div><button className="product-button" onClick={() => setSelectedProduct({ product, variant })}>Escolher este kit <ArrowRight size={16} /></button></div></article>; })}</div>{filteredProducts.length === 0 && <div className="empty-search"><Search size={20} /><p>Nenhum produto encontrado. Tenta “Starlink”, “câmera” ou “DStv”.</p></div>}</section>

      <section className="steps-section" id="como-funciona"><div className="container"><div className="section-heading compact"><div><div className="section-label">SEM COMPLICAÇÕES</div><h2>Do clique à instalação<br /><span>em 3 passos.</span></h2></div><p>Uma experiência simples para resolver o essencial: estar ligado.</p></div><div className="steps-grid"><div className="step"><span className="step-number">01</span><div className="step-icon"><ShoppingBag size={22} /></div><h3>Escolhe o teu kit</h3><p>Seleciona o produto e decide se queres instalação. O preço atualiza na hora.</p></div><div className="step step-featured"><span className="step-number">02</span><div className="step-icon"><WalletCards size={22} /></div><h3>Confirma o pedido</h3><p>Preenche o endereço, confirma o contacto e faz o pré-pagamento com segurança.</p><span className="step-note">3–14 DIAS DE ENTREGA</span></div><div className="step"><span className="step-number">03</span><div className="step-icon"><Signal size={22} /></div><h3>Fica ligado</h3><p>Recebe a fatura, o código de rastreio e, se escolheste, a visita do instalador.</p></div></div></div></section>

      <section className="section container" id="rastreio"><TrackOrder /></section>
      <ReviewsSection />
      <section className="newsletter-section"><div className="container newsletter-inner"><div><div className="section-label">NÃO PERCAS A PRÓXIMA</div><h2>Boas ligações,<br /><span>direto no teu email.</span></h2></div><div className="newsletter-form"><p>Recebe novidades, stock e ofertas da Buytou.</p><div><input type="email" placeholder="O teu melhor email" /><button className="primary-button" onClick={() => toast.success("Inscrição feita", { description: "Vamos manter-te a par das próximas ofertas Buytou." })}>Quero receber <ArrowRight size={16} /></button></div><small>Sem spam. Só coisas que valem a pena.</small></div></div></section>
    </main>

    <footer className="site-footer"><div className="container footer-main"><div><a className="brand footer-brand" href="/"><span className="brand-mark"><Signal size={19} /></span><span>buytou</span></a><p>Conectividade que chega.<br />Em todo Moçambique.</p></div><div className="footer-col"><span>Explorar</span><button onClick={() => scrollTo("ofertas")}>Ofertas Black Friday</button><button onClick={() => scrollTo("como-funciona")}>Como funciona</button><button onClick={() => scrollTo("rastreio")}>Rastrear pedido</button></div><div className="footer-col"><span>Ajuda</span><a href="/contacto">Contacto</a><a href="/sobre-nos">Sobre nós</a><a href="/politica-de-devolucao">Política de devolução</a><a href="/termos">Termos</a><a href="/privacidade">Privacidade</a><a href="/admin">Área admin</a></div><div className="footer-end"><span>FEITO PARA MOÇAMBIQUE</span><div className="footer-signal"><Signal size={30} /></div></div></div><div className="container footer-bottom"><span>© 2026 Buytou. Todos os direitos reservados.</span><span>Maputo · Moçambique</span></div></footer>
    {selectedProduct && <BuyModal product={selectedProduct.product} initialVariant={selectedProduct.variant} onClose={() => setSelectedProduct(null)} />}
  </div>;
}
