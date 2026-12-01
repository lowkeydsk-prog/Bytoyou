import { ArrowLeft, ArrowRight, Check, ChevronDown, Mail, MapPin, MessageCircle, PackageCheck, ShieldCheck, Signal, Sparkles, Truck } from "lucide-react";
import { Link } from "wouter";

type InfoKind = "contacto" | "sobre-nos" | "politica-de-devolucao" | "termos" | "privacidade";
type InfoSection = { title: string; body: string; bullets?: string[] };
type InfoPageData = { eyebrow: string; title: string; intro: string; image: string; imageAlt: string; label: string; sections: InfoSection[]; facts: { value: string; label: string }[]; faq: { question: string; answer: string }[]; cta: { label: string; href: string } };

const content: Record<InfoKind, InfoPageData> = {
  contacto: {
    eyebrow: "FALA CONNOSCO",
    title: "Estamos aqui para ajudar.",
    intro: "Dúvidas sobre um kit, instalação, stock ou entrega? A equipa Buytou responde de forma simples e direta.",
    image: "/manus-storage/async-images/tUNBtnSiCTcwcGjh0hSXZA/image-1.webp",
    imageAlt: "Atendimento Buytou com equipamento e caderno sobre uma mesa",
    label: "ATENDIMENTO LOCAL, RESPOSTAS CLARAS",
    sections: [
      { title: "Escolhe o canal mais conveniente", body: "Entra em contacto com a Buytou para confirmar disponibilidade, esclarecer dúvidas sobre referências ou acompanhar uma encomenda.", bullets: ["WhatsApp e telefone: +258 84 000 0000", "Email: suporte@buytou.co.mz", "Horário: segunda a sábado, das 8h às 17h"] },
      { title: "Antes de nos escrever", body: "Para respondermos mais depressa, indica o teu nome, código de rastreio (se já tens um) e a província ou cidade de entrega. Para assistência técnica, junta uma fotografia do equipamento e uma descrição breve do problema." },
      { title: "Entrega e instalação", body: "Atendemos clientes em todo Moçambique. Após o pré-pagamento, confirmamos a disponibilidade, o prazo estimado de 3–14 dias e a melhor janela para instalação, quando escolhida." },
    ],
    facts: [{ value: "3–14", label: "dias de entrega" }, { value: "11", label: "províncias cobertas" }, { value: "08–17h", label: "atendimento" }],
    faq: [{ question: "Posso pedir ajuda antes de comprar?", answer: "Sim. A nossa equipa pode ajudar a escolher a referência e explicar a diferença entre as opções com ou sem instalação." }, { question: "Como acompanho o pedido?", answer: "Usa o código de rastreio recebido após o registo do pedido na secção Rastrear pedido da Home." }],
    cta: { label: "Ver ofertas Buytou", href: "/" },
  },
  "sobre-nos": {
    eyebrow: "A BUYTOU",
    title: "Conectividade que chega.",
    intro: "A Buytou torna mais simples comprar kits de internet, televisão, segurança e acessórios em Moçambique.",
    image: "/manus-storage/async-images/tUNBtnSiCTcwcGjh0hSXZA/image-2.webp",
    imageAlt: "Equipamento de conectividade num rooftop ao amanhecer em Moçambique",
    label: "FEITO PARA A VIDA REAL EM MOÇAMBIQUE",
    sections: [
      { title: "O que fazemos", body: "Selecionamos soluções práticas de Starlink, DStv, GOtv, ZAP, câmeras e acessórios, com preços claros e opção de instalação profissional. A experiência foi pensada para ser simples: escolhes a referência, preenches os dados e nós confirmamos o próximo passo." },
      { title: "A nossa promessa", body: "Acompanhar cada pedido desde a escolha até à entrega, com comunicação local, código de rastreio e suporte quando precisares.", bullets: ["Catálogo organizado por necessidade", "Instalação opcional e explicada antes do pedido", "Entrega nacional com acompanhamento"] },
      { title: "Uma equipa próxima", body: "Conhecemos a importância de ter internet, entretenimento e segurança a funcionar no momento certo. Por isso, combinamos informação objetiva, apoio humano e uma operação preparada para diferentes cidades e contextos." },
    ],
    facts: [{ value: "+2.500", label: "famílias ligadas" }, { value: "5", label: "áreas de solução" }, { value: "100%", label: "foco em Moçambique" }],
    faq: [{ question: "A Buytou instala em todo o país?", answer: "A cobertura de entrega é nacional. A disponibilidade de instalação é confirmada caso a caso conforme a cidade, produto e agenda técnica." }, { question: "Que produtos posso encontrar?", answer: "Starlink, DStv, GOtv, ZAP, câmeras Tapo e acessórios para completar o teu sistema." }],
    cta: { label: "Conhecer o catálogo", href: "/#ofertas" },
  },
  "politica-de-devolucao": {
    eyebrow: "COMPRA COM CONFIANÇA",
    title: "Política de devolução.",
    intro: "Queremos que a tua compra seja segura. Fala connosco assim que identificares qualquer problema.",
    image: "/manus-storage/async-images/tUNBtnSiCTcwcGjh0hSXZA/image-3.webp",
    imageAlt: "Kit tecnológico embalado cuidadosamente para entrega",
    label: "UM PROCESSO JUSTO E TRANSPARENTE",
    sections: [
      { title: "1. Comunica o pedido", body: "Pedidos de devolução ou troca devem ser comunicados até 7 dias após a entrega, através do nosso contacto, com o código do pedido e fotografias do produto quando aplicável." },
      { title: "2. Avaliamos as condições", body: "O artigo deve estar completo, sem danos causados por uso incorreto e, sempre que possível, na embalagem original. Produtos instalados podem exigir uma avaliação técnica antes da decisão.", bullets: ["Produto e acessórios completos", "Sem sinais de dano por instalação ou uso indevido", "Embalagem e comprovativo do pedido disponíveis"] },
      { title: "3. Confirmamos a solução", body: "Depois da validação, explicamos a opção aplicável: troca, reparação ou reembolso. Custos de instalação já realizada podem não ser reembolsáveis quando o serviço foi prestado corretamente." },
      { title: "Artigos com defeito", body: "Se o produto apresentar um problema à chegada, não o desmontes nem tentes reparar. Contacta-nos para orientarmos a recolha de informação e os próximos passos." },
    ],
    facts: [{ value: "7 dias", label: "prazo para comunicar" }, { value: "1º", label: "passo: guardar o código" }, { value: "100%", label: "avaliação humana" }],
    faq: [{ question: "Posso devolver um produto já instalado?", answer: "Pode ser necessária uma avaliação técnica. Contacta-nos primeiro para não alterar o estado do equipamento." }, { question: "Como é feito o reembolso?", answer: "Após a validação, informamos o prazo e método de reembolso aplicável ao caso e ao meio de pagamento usado." }],
    cta: { label: "Falar com a equipa", href: "/contacto" },
  },
  termos: {
    eyebrow: "CONDIÇÕES DE SERVIÇO",
    title: "Termos de utilização.",
    intro: "Ao fazer um pedido na Buytou, confirmas que leste e aceitas estas condições gerais.",
    image: "/manus-storage/async-images/tUNBtnSiCTcwcGjh0hSXZA/image-4.webp",
    imageAlt: "Caderno e instrumentos numa composição editorial organizada",
    label: "CLAREZA ANTES DE CADA PEDIDO",
    sections: [
      { title: "Pedidos e pré-pagamento", body: "O pedido fica sujeito à confirmação de stock, dados de entrega e pré-pagamento. O código de rastreio identifica o pedido e deve ser guardado pelo cliente. O registo do pedido não equivale à confirmação de pagamento." },
      { title: "Preços e disponibilidade", body: "Os preços podem variar conforme a campanha, produto, instalação e disponibilidade. A equipa confirma o total antes de avançar com a entrega. A promoção de 20% aplica-se ao kit + instalação quando indicada na campanha." },
      { title: "Entrega e instalação", body: "O prazo estimado é de 3–14 dias, sujeito a stock, localização e confirmação do pagamento. O cliente deve garantir acesso seguro ao local e condições mínimas para a instalação escolhida." },
      { title: "Responsabilidade do cliente", body: "O cliente deve fornecer contactos, endereço e referências corretos. A Buytou não se responsabiliza por atrasos causados por dados incompletos, falta de acesso ao local ou alterações solicitadas depois da confirmação." },
    ],
    facts: [{ value: "3–14", label: "dias estimados" }, { value: "20%", label: "campanha em kit + instalação" }, { value: "1", label: "código por pedido" }],
    faq: [{ question: "O que acontece depois do pedido?", answer: "Confirmamos disponibilidade e enviamos as instruções de pré-pagamento. Só depois da confirmação do provedor avançamos para a preparação." }, { question: "Posso alterar o endereço?", answer: "Contacta-nos assim que possível. Alterações dependem do estado de preparação e da rota de entrega." }],
    cta: { label: "Voltar ao catálogo", href: "/" },
  },
  privacidade: {
    eyebrow: "OS TEUS DADOS",
    title: "Privacidade em primeiro lugar.",
    intro: "Usamos os dados fornecidos para processar pedidos, organizar entregas, prestar suporte e manter o teu rastreio atualizado.",
    image: "/manus-storage/async-images/tUNBtnSiCTcwcGjh0hSXZA/image-5.webp",
    imageAlt: "Composição abstrata de vidro fosco e camadas translúcidas",
    label: "DADOS USADOS COM PROPÓSITO",
    sections: [
      { title: "Dados que recolhemos", body: "Podemos recolher nome, email, telefone, província, endereço, detalhes do pedido e informações necessárias ao atendimento. Recolhemos apenas o que é necessário para cumprir o serviço solicitado." },
      { title: "Como usamos os dados", body: "Os dados são usados para confirmar pedidos, emitir documentação, contactar o cliente, organizar entrega e melhorar a operação da Buytou.", bullets: ["Processar e acompanhar encomendas", "Enviar instruções e comunicações de serviço", "Prestar suporte e resolver ocorrências"] },
      { title: "Partilha e conservação", body: "Não vendemos os teus dados pessoais. Podemos partilhar os dados estritamente necessários com parceiros envolvidos na entrega, instalação, pagamento ou comunicação do pedido. Conservamos os dados pelo tempo necessário às finalidades de serviço e obrigações aplicáveis." },
      { title: "Os teus direitos", body: "Para atualizar, consultar ou esclarecer o uso dos teus dados, contacta suporte@buytou.co.mz. Podemos pedir confirmação da identidade antes de alterar ou eliminar informações." },
    ],
    facts: [{ value: "Só o necessário", label: "recolha responsável" }, { value: "Sem venda", label: "dos teus dados" }, { value: "Sempre", label: "canal de contacto" }],
    faq: [{ question: "Posso pedir correção dos meus dados?", answer: "Sim. Envia o pedido para suporte@buytou.co.mz com a informação que queres corrigir." }, { question: "Receberei publicidade?", answer: "Apenas comunicações de novidades ou ofertas quando optares por recebê-las. Podes pedir para deixar de receber a qualquer momento." }],
    cta: { label: "Contactar a Buytou", href: "/contacto" },
  },
};

const navItems: { href: string; label: string }[] = [
  { href: "/sobre-nos", label: "Sobre nós" },
  { href: "/contacto", label: "Contacto" },
  { href: "/politica-de-devolucao", label: "Devoluções" },
  { href: "/termos", label: "Termos" },
  { href: "/privacidade", label: "Privacidade" },
];

export default function InfoPage({ kind }: { kind: InfoKind }) {
  const page = content[kind];
  return <div className="info-shell">
    <header className="info-header container"><Link className="brand" href="/"><span className="brand-mark"><Signal size={19} /></span><span>buytou</span></Link><Link className="back-link" href="/"><ArrowLeft size={16} /> Voltar à loja</Link></header>
    <main className="info-main container">
      <div className="info-breadcrumb"><Link href="/">Buytou</Link><span>/</span><span>{page.eyebrow}</span></div>
      <section className="info-hero info-hero-rich"><div className="info-hero-copy"><div className="section-label">{page.eyebrow}</div><h1>{page.title}</h1><p>{page.intro}</p><Link className="primary-button" href={page.cta.href}>{page.cta.label} <ArrowRight size={16} /></Link></div><div className="info-hero-image"><img src={page.image} alt={page.imageAlt} /><span>{page.label}</span></div></section>
      <div className="info-facts">{page.facts.map((fact) => <div key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</div>
      <div className="info-layout"><nav className="info-nav"><span className="info-nav-label">NESTA PÁGINA</span>{navItems.map((item) => <Link className={item.href === `/${kind}` ? "active" : ""} href={item.href} key={item.href}>{item.label}</Link>)}</nav><div className="info-content"><div className="info-content-intro"><Sparkles size={18} /><span>Informação Buytou</span></div>{page.sections.map((section, index) => <section key={section.title}><div className="info-section-index">{String(index + 1).padStart(2, "0")}</div><div><h2>{section.title}</h2><p>{section.body}</p>{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}><Check size={15} />{bullet}</li>)}</ul>}</div></section>)}<div className="info-faq"><div className="section-label">RESPOSTAS RÁPIDAS</div><h2>O essencial, sem letras pequenas.</h2>{page.faq.map((item) => <details key={item.question}><summary>{item.question}<ChevronDown size={17} /></summary><p>{item.answer}</p></details>)}</div>{kind === "contacto" && <div className="contact-cards"><a href="mailto:suporte@buytou.co.mz"><Mail size={18} /><span>Email<br /><strong>suporte@buytou.co.mz</strong></span></a><a href="https://wa.me/258840000000" target="_blank" rel="noreferrer"><MessageCircle size={18} /><span>WhatsApp<br /><strong>+258 84 000 0000</strong></span></a><div><MapPin size={18} /><span>Base de atendimento<br /><strong>Maputo · Moçambique</strong></span></div></div>}{kind !== "contacto" && <div className="info-trust-row"><span><ShieldCheck size={17} /> Compra com confiança</span><span><Truck size={17} /> Entrega nacional</span><span><PackageCheck size={17} /> Suporte local</span></div>}<Link className="info-bottom-cta" href={page.cta.href}>{page.cta.label} <ArrowRight size={16} /></Link></div></div>
    </main>
    <footer className="info-footer container">© 2026 Buytou · Feito para Moçambique <span>·</span> <Link href="/">Voltar à loja</Link></footer>
  </div>;
}
