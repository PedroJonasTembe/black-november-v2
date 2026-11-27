# Black November 2026 — React + Vite (Vercel)

Migração da página Black November (Raízes Agência Digital × Limïntso Web-Convites) do
WordPress/Elementor para React, mantendo o mesmo design, textos, secções e funcionamento.

## Começar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta dist/
npm run preview  # testa a versão de produção
```

## Publicar na Vercel

1. Crie um repositório no GitHub e envie esta pasta (`git init`, `git add .`, `git commit`, `git push`).
2. Na Vercel: **Add New → Project → Import** o repositório. A Vercel detecta o Vite sozinha
   (build `npm run build`, saída `dist`, já definido em `vercel.json`).
3. Em **Settings → Environment Variables** crie `VITE_WHATSAPP_NUMBER` com o número
   (só dígitos, ex.: `258841234567`) e faça **Redeploy**.
4. (Opcional) **Settings → Domains** para ligar o seu domínio.

Cada `git push` publica automaticamente uma nova versão.

## Idiomas (PT / EN)

As bandeiras no header traduzem o site inteiro. Todos os textos estão em dois idiomas:

- Conteúdos (combos, portefólio, FAQ, passos): `src/config/site.js` → `L("português", "english")`
- Textos da interface (botões, rótulos, mensagens): `src/i18n/ui.js`

A escolha do visitante fica guardada no browser. A mensagem do WhatsApp segue o idioma escolhido.

Nos títulos, `*palavras*` aparecem em letra manuscrita vermelha e `==palavra==` numa caixa vermelha.

## Onde editar

Quase tudo está num único ficheiro: **`src/config/site.js`** (substitui o antigo `BN_CONFIG`).

| O que mudar | Onde |
|---|---|
| Número de WhatsApp | variável `VITE_WHATSAPP_NUMBER` na Vercel (ou `WHATSAPP_FALLBACK`) |
| Data de fim do contador, "válido até", % de desconto | `campaign` |
| Combos e preços (promoção e poupança são calculadas) | `combos` |
| Fotos, convites, filmes, links das galerias | `portfolio` |
| Vídeos Save the Date | ficheiros em `public/videos/` + `portfolio[0].items` |
| Perguntas frequentes | `faq` |

### Fotos do Pre-Wedding e dos Casamentos (sliders automáticos)

Cada cartão mostra um slider com as fotos da pasta `src/assets/portfolio/<álbum>/`:

- **Adicionar** → copie a foto (JPG/PNG/WebP, pode ser a original da câmara) para a pasta.
- **Remover** → apague o ficheiro.
- **Ordem** → por nome: `01`, `02`, `03`… (a `01` é a primeira). Renomeie para reordenar.
- **Substituir** → grave a nova foto com o mesmo nome.

No build as fotos são redimensionadas e convertidas em WebP automaticamente.
Depois: `git add -A`, `git commit`, `git push`.

Para acrescentar um vídeo Save the Date: copie o `.mp4` para `public/videos/`, uma imagem de
capa `.jpg` ao lado, e acrescente um item à secção `bn-savethedate`.

## Estrutura

```
public/
  images/            logótipo, capas dos web-convites, imagem de partilha (og)
  videos/            vídeos Save the Date + capas
src/
  config/site.js     conteúdo e configuração (o único ficheiro a editar no dia-a-dia)
  context/           estado da campanha (terminada?) e combo escolhido
  hooks/             contador, secção activa do menu, barra de progresso
  lib/               detecção de media, WhatsApp, formatação de meticais, scroll
  components/
    layout/          Ticker, Header (3 links + idioma + Reservar), Footer, FloatingCta
    sections/        Hero, Countdown, Services, Packages/PlanCard, Portfolio, Faq, Reserve
    ui/              PhotoSlider, Lightbox, StoryVideo, InviteMockup, LangSwitch, RichText…
  i18n/              idioma activo (LanguageContext) e textos da interface (ui.js)
  assets/portfolio/  fotos dos álbuns (lidas automaticamente)
  styles/
    tokens.css       cores, fontes, raios, sombras (vermelho/preto/branco)
    base.css         tipografia, botões, etiquetas, animações
    layout.css       faixa, header, footer, botões flutuantes
    sections.css     topo, contador, serviços, combos, FAQ, reserva
    portfolio.css    vídeos em telemóvel, convites, sliders, galeria
```

## Base de dados

Não é necessária: o formulário não guarda dados — monta a mensagem e abre o WhatsApp, como no
original. O site é 100% estático, por isso é rápido e não tem custos de servidor na Vercel.
Se no futuro quiser guardar os pedidos (painel de leads), a forma mais simples é uma função
em `api/` na Vercel a gravar no Vercel Postgres/Neon ou Supabase.
