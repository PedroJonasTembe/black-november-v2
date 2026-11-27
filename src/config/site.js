/* ==========================================================================
   ✏️  CONFIGURAÇÃO E CONTEÚDOS — É AQUI QUE EDITA O SITE
   Textos em dois idiomas: L("português", "english").
   Altere apenas o que está entre aspas. Não apague vírgulas, chaves ou aspas.
   Depois de guardar: git add -A · git commit · git push (a Vercel publica sozinha).
   ========================================================================== */
const L = (pt, en) => ({ pt, en });

/* 1) WHATSAPP — número internacional, só dígitos, sem "+" nem espaços (ex.: "258841234567").
      Pode deixar "" aqui e definir VITE_WHATSAPP_NUMBER na Vercel. */
const WHATSAPP_FALLBACK = "";

export const whatsapp = String(import.meta.env.VITE_WHATSAPP_NUMBER || WHATSAPP_FALLBACK).replace(/\D/g, "");

/* 2) CAMPANHA */
export const campaign = {
  name: "Black November",
  year: 2026,
  fim: "2026-12-01T00:00:00+02:00", // o contador chega a zero aqui (+02:00 = Maputo)
  validoAte: "30/11/2026",
  desconto: 20,
};

/* Destaques por baixo dos botões do topo */
export const heroFacts = [
  { value: `${campaign.desconto}%`, label: L("OFF em todos os combos", "OFF every package") },
  { value: L("3 em 1", "3 in 1"), label: L("Convite, Pre-Wedding e casamento", "Invitation, pre-wedding & wedding") },
  { value: campaign.validoAte.slice(0, 5), label: L("Último dia da campanha", "Last day of the campaign") },
];

/* 3) SERVIÇOS — "Do convite às memórias" */
export const servicesIntro = {
  eyebrow: L("Uma história. Uma experiência completa.", "One story. One complete experience."),
  title: L("Do convite às *memórias*.", "From invitation to *memories*."),
  intro: L(
    "Reunimos a criatividade da Raízes e a experiência digital da Limïntso para acompanhar os momentos mais importantes da vossa história.",
    "We bring together Raízes' creativity and Limïntso's digital expertise to accompany the most important moments of your story.",
  ),
};
export const services = [
  {
    n: "01",
    title: L("Anuncie o grande dia", "Announce the big day"),
    text: L(
      "Um Save the Date em vídeo e um Web-Convite personalizado para partilhar a alegria com os convidados.",
      "A Save the Date video and a personalised Web-Invitation to share the joy with your guests.",
    ),
  },
  {
    n: "02",
    title: L("Celebre a vossa história", "Celebrate your story"),
    text: L(
      "Uma sessão Pre-Wedding com fotografia e vídeo para guardar a essência do casal.",
      "A pre-wedding session with photography and film to capture the essence of the couple.",
    ),
  },
  {
    n: "03",
    title: L("Reviva cada momento", "Relive every moment"),
    text: L(
      "Cobertura profissional de fotografia e vídeo no dia do casamento, para recordar o que realmente importa.",
      "Professional photo and video coverage on your wedding day, to remember what truly matters.",
    ),
  },
];

/* 4) COMBOS — preço promocional e poupança são calculados a partir dos itens e do desconto */
export const packagesIntro = {
  eyebrow: L(`${campaign.name} · ${campaign.desconto}% OFF`, `${campaign.name} · ${campaign.desconto}% OFF`),
  title: L("Escolha o vosso *combo*.", "Choose your *package*."),
  intro: L(
    "Três opções para diferentes experiências. O mesmo compromisso com a qualidade.",
    "Three options for different experiences. The same commitment to quality.",
  ),
  note: L(
    "Valores promocionais em meticais. A confirmação da disponibilidade e das condições de reserva é feita pela equipa comercial.",
    "Promotional prices in meticais (MZN). Availability and booking terms are confirmed by our sales team.",
  ),
};
export const combos = [
  {
    id: "Crystal",
    label: L("O essencial", "The essentials"),
    title: L("Combo Crystal", "Crystal Package"),
    items: [
      { text: L("Save the Date em vídeo + Web-Convite Crystal", "Save the Date video + Crystal Web-Invitation"), price: 7999 },
      { text: L("Pre-Wedding completo (foto e vídeo)", "Full pre-wedding (photo & video)"), price: 11999 },
      { text: L("Cobertura de casamento: foto e vídeo, 1 dia, até 10h", "Wedding coverage: photo & video, 1 day, up to 10h"), price: 29999 },
    ],
  },
  {
    id: "Emerald",
    label: L("Experiência ampliada", "Extended experience"),
    title: L("Combo Emerald", "Emerald Package"),
    featured: true,
    items: [
      { text: L("Save the Date em vídeo + Web-Convite Emerald", "Save the Date video + Emerald Web-Invitation"), price: 15999 },
      { text: L("Pre-Wedding completo (foto e vídeo)", "Full pre-wedding (photo & video)"), price: 11999 },
      { text: L("Cobertura de casamento: foto e vídeo, 1 dia, até 10h + Drone", "Wedding coverage: photo & video, 1 day, up to 10h + drone"), price: 39999 },
    ],
  },
  {
    id: "Diamond",
    label: L("A opção premium", "The premium option"),
    title: L("Combo Diamond", "Diamond Package"),
    items: [
      { text: L("Save the Date em vídeo + Web-Convite Diamond", "Save the Date video + Diamond Web-Invitation"), price: 24999 },
      { text: L("Pre-Wedding completo (foto e vídeo)", "Full pre-wedding (photo & video)"), price: 11999 },
      { text: L("Cobertura de casamento: foto e vídeo, 1 dia, até 10h + Drone", "Wedding coverage: photo & video, 1 day, up to 10h + drone"), price: 39999 },
    ],
  },
];

/* 5) PORTEFÓLIO
      layout "story"   → vídeos verticais em moldura de telemóvel (ficheiros em public/videos/)
      layout "phone"   → mockups de Web-Convites (public/images/convites/)
      layout "gallery" → slider automático com as fotos de src/assets/portfolio/<album>/
                         (adicionar/remover/reordenar fotos: ver src/lib/albums.js) */
export const portfolio = [
  {
    id: "bn-savethedate",
    eyebrow: L("01 / Save the Date", "01 / Save the Date"),
    title: L("O anúncio que *emociona*.", "The announcement that *moves*."),
    intro: L(
      "Vídeos Save the Date em formato vertical, pensados para partilhar no WhatsApp e nas redes sociais e anunciar o grande dia com estilo.",
      "Vertical Save the Date videos, made to share on WhatsApp and social media and announce the big day in style.",
    ),
    layout: "story",
    items: [
      {
        key: "std1",
        title: L("Save the Date 01", "Save the Date 01"),
        text: L("Elegante, a preto e branco, junto ao mar.", "Elegant, black & white, by the sea."),
        media: { src: "/videos/save-the-date-01.mp4", poster: "/videos/save-the-date-01.jpg" },
      },
      {
        key: "std2",
        title: L("Save the Date 02", "Save the Date 02"),
        text: L("Romântico, com colagem de fotos e natureza.", "Romantic, with a photo collage and nature."),
        media: { src: "/videos/save-the-date-02.mp4", poster: "/videos/save-the-date-02.jpg" },
      },
      {
        key: "std3",
        title: L("Save the Date 03", "Save the Date 03"),
        text: L("Luminoso, com mensagem e detalhes do casal.", "Bright, with a message and the couple's details."),
        media: { src: "/videos/save-the-date-03.mp4", poster: "/videos/save-the-date-03.jpg" },
      },
    ],
  },
  {
    id: "bn-convites",
    eyebrow: L("02 / Web-Convites", "02 / Web-Invitations"),
    title: L("O primeiro olhar sobre o vosso *casamento*.", "The first glimpse of your *wedding*."),
    intro: L(
      "Explore exemplos de convites digitais e descubra como a vossa história pode ganhar vida online.",
      "Explore examples of digital invitations and see how your story can come to life online.",
    ),
    layout: "phone",
    items: [
      {
        key: "convites1",
        title: L("Convite Crystal", "Crystal Invitation"),
        text: L("Design personalizado e experiência digital.", "Personalised design and digital experience."),
        media: { src: "/images/convites/phone-crystal.webp", link: "https://internal2.limintso.com/api/convidados/s/ZRmrDL" },
      },
      {
        key: "convites2",
        title: L("Convite Emerald", "Emerald Invitation"),
        text: L("Uma experiência de convite mais completa.", "A more complete invitation experience."),
        media: { src: "/images/convites/phone-emerald.webp", link: "https://internal2.limintso.com/api/convidados/s/lMFgdm" },
      },
      {
        key: "convites3",
        title: L("Convite Diamond", "Diamond Invitation"),
        text: L("Uma apresentação digital premium.", "A premium digital presentation."),
        media: { src: "/images/convites/phone-diamond.webp", link: "https://internal3.limintso.com/api/convidados/s/LUMyay" },
      },
    ],
  },
  {
    id: "bn-pre",
    eyebrow: L("03 / Pre-Wedding", "03 / Pre-Wedding"),
    title: L("Antes do sim, a vossa *história*.", "Before the “I do”, your *story*."),
    intro: L(
      "Uma sessão dedicada ao casal, com fotografias e vídeos que celebram a cumplicidade e a emoção antes do grande dia.",
      "A session dedicated to the couple, with photos and videos that celebrate their bond before the big day.",
    ),
    layout: "gallery",
    items: [
      {
        key: "pre1",
        title: L("Ensaio Pre-Wedding 01", "Pre-Wedding Shoot 01"),
        text: L("Retratos íntimos e cheios de cumplicidade.", "Intimate portraits full of connection."),
        media: { album: "pre-wedding-01", link: "https://raizesphotografia.pixieset.com/share/6b096904b46c0" },
      },
      {
        key: "pre2",
        title: L("Ensaio Pre-Wedding 02", "Pre-Wedding Shoot 02"),
        text: L("Elegância clássica em estúdio.", "Classic elegance in the studio."),
        media: { album: "pre-wedding-02", link: "https://raizesphotografia.pixieset.com/share/6b0968e91b4e3" },
      },
      {
        key: "pre3",
        title: L("Ensaio Pre-Wedding 03", "Pre-Wedding Shoot 03"),
        text: L("Um retrato do casal antes do grande dia.", "A portrait of the couple before the big day."),
        media: { album: "pre-wedding-03", link: "https://raizesphotografia.pixieset.com/share/6b09678aa16bd/" },
      },
    ],
  },
  {
    id: "bn-fotos",
    eyebrow: L("04 / Wedding Photography", "04 / Wedding Photography"),
    title: L("Momentos que ficam *para sempre*.", "Moments that last *forever*."),
    intro: L(
      "Dos preparativos à celebração, registamos os detalhes, os encontros e as emoções que tornam cada casamento único.",
      "From the preparations to the celebration, we capture the details, the encounters and the emotions that make every wedding unique.",
    ),
    layout: "gallery",
    items: [
      {
        key: "fotos1",
        title: L("Casamento 01", "Wedding 01"),
        text: L("Retratos, primeira dança e celebração.", "Portraits, first dance and celebration."),
        media: { album: "casamento-01", link: "https://raizesphotografia.pixieset.com/share/6b096d77ddcda" },
      },
      {
        key: "fotos2",
        title: L("Casamento 02", "Wedding 02"),
        text: L("Cerimónia, cortejo e emoções.", "Ceremony, procession and emotions."),
        media: { album: "casamento-02", link: "https://raizesphotografia.pixieset.com/share/6b09bcd94ec75" },
      },
      {
        key: "fotos3",
        title: L("Casamento 03", "Wedding 03"),
        text: L("Celebração ao ar livre e detalhes.", "Outdoor celebration and details."),
        media: { album: "casamento-03", link: "https://raizesphotografia.pixieset.com/share/6b096e9687006" },
      },
    ],
  },
];

/* 6) PERGUNTAS FREQUENTES */
export const faq = [
  {
    q: L("Até quando posso aproveitar a promoção?", "Until when can I take advantage of the offer?"),
    a: L(
      `A campanha Black November é válida até 30 de Novembro de ${campaign.year}.`,
      `The Black November campaign is valid until 30 November ${campaign.year}.`,
    ),
  },
  {
    q: L("O meu casamento será depois de Novembro. Posso aderir?", "My wedding is after November. Can I still join?"),
    a: L(
      "Sim. Indique a data do casamento no formulário para que a nossa equipa confirme a disponibilidade e as condições da campanha.",
      "Yes. Enter your wedding date in the form so our team can confirm availability and the campaign conditions.",
    ),
  },
  {
    q: L("Qual é a diferença entre os combos?", "What is the difference between the packages?"),
    a: L(
      "Os combos diferenciam-se pelo pacote de Web-Convite e pela cobertura de casamento. Emerald e Diamond incluem drone; todos incluem Pre-Wedding e cobertura de até 10 horas num dia.",
      "The packages differ in the Web-Invitation tier and the wedding coverage. Emerald and Diamond include a drone; all include a pre-wedding session and up to 10 hours of coverage on one day.",
    ),
  },
  {
    q: L("Como funciona o pagamento e a reserva?", "How do payment and booking work?"),
    a: L(
      "Após recebermos o seu pedido, a equipa comercial confirmará a disponibilidade, as condições de pagamento e os passos para formalizar a reserva.",
      "Once we receive your request, our sales team will confirm availability, payment terms and the steps to secure your booking.",
    ),
  },
  {
    q: L("O serviço inclui deslocações ou horas adicionais?", "Does the service include travel or extra hours?"),
    a: L(
      "Deslocações, horas adicionais e outros serviços fora do combo devem ser confirmados com a equipa comercial.",
      "Travel, extra hours and other services outside the package must be confirmed with our sales team.",
    ),
  },
];

/* 7) PASSOS junto ao formulário */
export const steps = [
  {
    title: L("Escolha o combo", "Choose your package"),
    text: L("Crystal, Emerald ou Diamond — ou peça ajuda para decidir.", "Crystal, Emerald or Diamond — or ask us to help you decide."),
  },
  {
    title: L("Envie o pedido", "Send your request"),
    text: L("Preencha o formulário e envie a mensagem pelo WhatsApp.", "Fill in the form and send the message via WhatsApp."),
  },
  {
    title: L("Confirme a reserva", "Confirm your booking"),
    text: L("A equipa confirma a disponibilidade e as condições de pagamento.", "Our team confirms availability and payment terms."),
  },
];

export const brand = {
  logo: "/images/logo-raizes-limintso-light.png",
  logoAlt: "Raízes Agência Digital × Limïntso Web-Convites",
  footerLine: "Raízes Agência Digital × Limïntso Web-Convites",
  country: L("Moçambique", "Mozambique"),
};
