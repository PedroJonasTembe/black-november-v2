/* ==========================================================================
   Textos da interface (botões, rótulos, mensagens) em PT e EN.
   Os conteúdos (combos, portefólio, FAQ...) estão em src/config/site.js.
   ========================================================================== */
const L = (pt, en) => ({ pt, en });

export const ui = {
  nav: {
    combos: L("Combos", "Packages"),
    portfolio: L("Portefólio", "Portfolio"),
    faq: L("FAQ", "FAQ"),
    reserve: L("Reservar", "Book now"),
    open: L("Abrir menu", "Open menu"),
    close: L("Fechar menu", "Close menu"),
    home: L("Ir para o início", "Go to top"),
    language: L("Idioma", "Language"),
    langPt: L("Português", "Portuguese"),
    langEn: L("Inglês", "English"),
  },
  hero: {
    pill: L("Uma campanha especial para os noivos", "A special campaign for couples"),
    off: L("de desconto nos combos de casamento", "off our wedding packages"),
    ctaPrimary: L("Explorar os combos", "Explore packages"),
    ctaSecondary: L("Ver os nossos trabalhos", "See our work"),
    validUntil: L("Válido até", "Valid until"),
    ended: L("Campanha encerrada em", "Campaign ended on"),
  },
  countdown: {
    label: L("A promoção termina em", "The offer ends in"),
    sub: L("Garanta 20% de desconto no vosso combo.", "Lock in 20% off your package."),
    ended: L("Campanha terminada", "Campaign ended"),
    endedSub: L("Consulte as condições actuais com a nossa equipa.", "Ask our team about current conditions."),
    d: L("Dias", "Days"),
    h: L("Horas", "Hours"),
    m: L("Minutos", "Minutes"),
    s: L("Segundos", "Seconds"),
  },
  packages: {
    oldPrice: L("Preço normal", "Regular price"),
    save: L("Poupa", "Save"),
    included: L("Incluído no combo", "Included in the package"),
    want: L("Quero o combo", "I want the"),
    wantSuffix: L("", "package"),
    ask: L("Consultar combo", "Ask about"),
  },
  portfolio: {
    viewWork: L("Ver trabalho completo", "View full work"),
    viewInvite: L("Ver convite", "View invitation"),
    pending: L("Trabalho a inserir", "Coming soon"),
    swipe: L("Deslize para ver mais", "Swipe to see more"),
    play: L("Reproduzir", "Play"),
    photos: L("fotos", "photos"),
  },
  slider: {
    prev: L("Foto anterior", "Previous photo"),
    next: L("Foto seguinte", "Next photo"),
    pause: L("Pausar apresentação automática", "Pause slideshow"),
    resume: L("Retomar apresentação automática", "Resume slideshow"),
    choose: L("Escolher foto", "Choose photo"),
    photo: L("Foto", "Photo"),
    of: L("de", "of"),
    empty: L("Sem fotos neste álbum", "No photos in this album"),
    gallery: L("galeria de fotos", "photo gallery"),
    close: L("Fechar galeria", "Close gallery"),
  },
  faq: {
    eyebrow: L("Informações importantes", "Good to know"),
    title: L("Perguntas *frequentes*.", "Frequently asked *questions*."),
    intro: L(
      "Tudo o que precisa de saber antes de reservar. Não encontrou a resposta? Envie-nos o pedido e esclarecemos pelo WhatsApp.",
      "Everything you need to know before booking. Can't find your answer? Send us a request and we'll reply on WhatsApp.",
    ),
  },
  reserve: {
    formTitle: L("Pedido de reserva", "Booking request"),
    formSub: L("Responde em menos de 1 minuto.", "Takes less than a minute."),
    name: L("Nome do casal ou responsável", "Couple's or contact name"),
    namePh: L("Ex.: Ana e João", "e.g. Ana & John"),
    date: L("Data prevista do casamento", "Expected wedding date"),
    place: L("Local do casamento", "Wedding location"),
    placePh: L("Ex.: Maputo", "e.g. Maputo"),
    combo: L("Combo pretendido", "Package"),
    comboPh: L("Seleccione o combo", "Select a package"),
    help: L("Preciso de ajuda para escolher", "I need help choosing"),
    submit: L("Enviar pedido pelo WhatsApp", "Send request via WhatsApp"),
    required: L("obrigatório", "required"),
    ok: L("Abrimos o WhatsApp com o seu pedido. Toque em Enviar para concluir.", "We opened WhatsApp with your request. Tap Send to finish."),
    noNumber: L(
      "Contacto WhatsApp ainda não configurado. Defina VITE_WHATSAPP_NUMBER na Vercel ou o número em src/config/site.js.",
      "WhatsApp number not configured yet. Set VITE_WHATSAPP_NUMBER on Vercel or the number in src/config/site.js.",
    ),
    note: L(
      "Ainda não sabe a data ou o local? Deixe em branco — a equipa ajuda a definir. O pedido não constitui uma reserva confirmada; os dados só são enviados quando enviar a mensagem no WhatsApp.",
      "Not sure about the date or venue yet? Leave it blank — our team will help. This request is not a confirmed booking; your details are only sent when you send the WhatsApp message.",
    ),
    discountUntil: L("de desconto até", "off until"),
  },
  whatsapp: {
    hello: L("Olá, equipa Raízes × Limïntso! 👋", "Hello, Raízes × Limïntso team! 👋"),
    intro: L(
      "Vi a campanha *{campaign}* no vosso site e quero reservar o *Combo {combo}* com {pct}% de desconto.",
      "I saw the *{campaign}* campaign on your website and I'd like to book the *{combo} Package* with {pct}% off.",
    ),
    introHelp: L(
      "Vi a campanha *{campaign}* no vosso site e gostaria de ajuda para escolher o combo ideal para o nosso casamento.",
      "I saw the *{campaign}* campaign on your website and I'd like help choosing the right package for our wedding.",
    ),
    introExpired: L(
      "Vi os vossos combos de casamento no site e gostaria de saber as condições actuais do *Combo {combo}*.",
      "I saw your wedding packages on the website and I'd like to know the current conditions for the *{combo} Package*.",
    ),
    introExpiredHelp: L(
      "Vi os vossos combos de casamento no site e gostaria de ajuda para escolher o mais indicado.",
      "I saw your wedding packages on the website and I'd like help choosing the right one.",
    ),
    name: L("Nome", "Name"),
    date: L("Data do casamento", "Wedding date"),
    place: L("Local", "Location"),
    tbd: L("ainda por definir", "to be defined"),
    ask: L("Podem confirmar a disponibilidade e os próximos passos para a reserva?", "Could you confirm availability and the next steps to book?"),
    thanks: L("Obrigado(a)!", "Thank you!"),
  },
  floating: {
    cta: L("Reservar com 20%", "Book with 20% off"),
    ctaExpired: L("Consultar disponibilidade", "Check availability"),
    top: L("Voltar ao topo", "Back to top"),
  },
  footer: {
    rights: L("Todos os direitos reservados.", "All rights reserved."),
    tagline: L(
      "Convites digitais, fotografia e vídeo de casamento — do primeiro anúncio às memórias de uma vida.",
      "Digital invitations, wedding photography and film — from the first announcement to memories for a lifetime.",
    ),
  },
};
