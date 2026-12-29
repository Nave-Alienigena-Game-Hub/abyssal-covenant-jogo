/* Constantes para o lançamento. Troque quando a loja e o trailer existirem. */
const STEAM_STORE_URL = ""; // ex.: https://store.steampowered.com/app/SEU_APP_ID/Abyssal_Covenant/
const TRAILER_URL = ""; // ex.: https://www.youtube.com/watch?v=...
const DISCORD_URL = "https://discord.gg/Xc8qsedcmc";

const TEXTOS = {
  pt: {
    title: "Abyssal Covenant — um jogo de cartas e aventura",
    description: "Um jogo de cartas para jogar sozinho ou com amigos.",
    skip: "Ir para o conteúdo",
    navGame: "O jogo",
    navHeroes: "Heróis",
    navActs: "Atos",
    navMedia: "Fotos",
    navNotes: "Novidades",
    navCommunity: "Comunidade",
    menu: "Menu",
    kicker: "Em breve na Steam",
    tagline: "Escolha as cartas e desça, sozinho ou com amigos.",
    wish: "Quero jogar na Steam",
    wishSoon: "Steam em breve",
    play: "Baixar a versão de teste",
    howNow: "Como jogar agora",
    note: "A loja da Steam ainda não abriu. Você já pode baixar a versão de teste no Windows.",
    noteLive: "O jogo já está na loja, e você também pode jogar agora.",
    scroll: "Ver o jogo",
    factHeroes: "heróis",
    factActs: "caminhos",
    factCoop: "pessoas",
    factGenre: "cartas e aventura",
    pitchKicker: "Como se joga",
    pitchTitle: "Veja o golpe do inimigo e responda com suas cartas.",
    pitchLead: "Um jogo de cartas e aventura, sozinho ou com amigos.",
    f1t: "Cartas novas a cada luta",
    f1p: "Depois da luta, escolha uma carta para a próxima.",
    f2t: "Três caminhos até o fim",
    f2p: "O mapa muda, com lutas, lojas e surpresas até o chefe.",
    f3t: "Sozinho ou com amigos",
    f3p: "Jogue sozinho ou com amigos, escolhendo o caminho juntos.",
    heroesKicker: "Os heróis",
    heroesTitle: "Cada herói joga de um jeito.",
    heroesLead: "Toque em um herói para ver como ele joga.",
    actsKicker: "A aventura",
    actsTitle: "Das ruínas até a nave.",
    actsLead: "Três lugares, cada um com suas lutas e seu chefe.",
    a1s: "Primeiro caminho",
    a1t: "Ruínas Afogadas",
    a1p: "Aqui você aprende a jogar, luta após luta.",
    a2s: "Segundo caminho",
    a2t: "A ilha ou a floresta",
    a2p: "Depois das ruínas, o grupo escolhe a ilha ou a floresta.",
    a2f: "A floresta",
    a2i: "A ilha",
    a3s: "Terceiro caminho",
    a3t: "A Nave",
    a3p: "O último lugar, com luz fria e o fim da descida.",
    mediaKicker: "Do jogo",
    mediaTitle: "Veja como é jogar.",
    mediaLead: "Fotos do jogo, e o vídeo quando estiver pronto.",
    trailerTitle: "Vídeo",
    trailerEmpty: "O vídeo aparece aqui quando estiver pronto.",
    trailerWatch: "Assistir ao vídeo",
    playKicker: "Versão de teste",
    playTitle: "Baixe a versão de teste e jogue no Windows.",
    step1: "Baixe o jogo",
    step1p: "Se o computador pedir, confirme para conseguir abrir o jogo.",
    step2: "Abra e jogue",
    step2p: "O jogo se instala e se atualiza sozinho, para você só jogar.",
    step3: "Chame os amigos",
    step3p: "No menu, chame os amigos e passe o código da sala.",
    know: "Bom saber",
    req: "O computador precisa",
    reqp: "Um computador com Windows, internet e espaço livre. No celular, esta versão ainda não abre.",
    host: "Quem abre a sala",
    hostp: "Quem sair pode voltar com o mesmo convite.",
    closeTitle: "A aventura está quase aí.",
    closeLead: "A loja da Steam ainda não abriu. Enquanto isso, baixe a versão de teste.",
    communityTitle: "Comunidade",
    communityLead: "Jogue com a galera, ache parceiros, conte problemas e dê sua opinião sobre a versão de teste.",
    communityOpen: "Abrir Discord",
    discordName: "Discord",
    discordAria: "Abrir o Discord da comunidade",
    close: "Fechar",
    lang: "Idioma",
    prev: "Foto anterior",
    next: "Próxima foto",
    top: "Voltar ao topo"
  },
  en: {
    title: "Abyssal Covenant — a card game and adventure",
    description: "A card game to play alone or with friends.",
    skip: "Skip to content",
    navGame: "The game",
    navHeroes: "Heroes",
    navActs: "Acts",
    navMedia: "Pictures",
    navNotes: "What's new",
    navCommunity: "Community",
    menu: "Menu",
    kicker: "Coming to Steam",
    tagline: "Choose your cards and go down, alone or with friends.",
    wish: "I want to play on Steam",
    wishSoon: "Steam soon",
    play: "Download the test version",
    howNow: "How to play now",
    note: "The Steam store is not open yet. You can already download the test version on Windows.",
    noteLive: "The game is in the store, and you can also play now.",
    scroll: "See the game",
    factHeroes: "heroes",
    factActs: "paths",
    factCoop: "people",
    factGenre: "cards and adventure",
    pitchKicker: "How to play",
    pitchTitle: "See the enemy hit coming and answer with your cards.",
    pitchLead: "A card game and adventure, alone or with friends.",
    f1t: "New cards after each fight",
    f1p: "After a fight, choose a card for the next one.",
    f2t: "Three paths to the end",
    f2p: "The map changes, with fights, shops, and surprises to the boss.",
    f3t: "Alone or with friends",
    f3p: "Play alone or with friends, choosing the path together.",
    heroesKicker: "The heroes",
    heroesTitle: "Each hero plays in a different way.",
    heroesLead: "Tap a hero to see how they play.",
    actsKicker: "The adventure",
    actsTitle: "From the ruins to the ship.",
    actsLead: "Three places, each with its fights and its boss.",
    a1s: "First path",
    a1t: "Drowned Ruins",
    a1p: "Here you learn to play, fight after fight.",
    a2s: "Second path",
    a2t: "The island or the forest",
    a2p: "After the ruins, the group chooses the island or the forest.",
    a2f: "The forest",
    a2i: "The island",
    a3s: "Third path",
    a3t: "The Ship",
    a3p: "The last place, with cold light and the end of the way down.",
    mediaKicker: "From the game",
    mediaTitle: "See what play looks like.",
    mediaLead: "Pictures from the game, and the video when it is ready.",
    trailerTitle: "Video",
    trailerEmpty: "The video appears here when it is ready.",
    trailerWatch: "Watch the video",
    playKicker: "Test version",
    playTitle: "Download the test version and play on Windows.",
    step1: "Download the game",
    step1p: "If the computer asks, confirm so you can open the game.",
    step2: "Open and play",
    step2p: "The game installs and updates itself, so you can just play.",
    step3: "Call your friends",
    step3p: "In the menu, call your friends and share the room code.",
    know: "Good to know",
    req: "The computer needs",
    reqp: "A Windows computer, internet, and free space. This version does not open on a phone yet.",
    host: "Whoever opens the room",
    hostp: "Anyone who leaves can come back with the same invite.",
    closeTitle: "The adventure is almost here.",
    closeLead: "The Steam store is not open yet. Until then, download the test version.",
    communityTitle: "Community",
    communityLead: "Play with others, find people to play with, tell us what went wrong, and share your thoughts on the test version.",
    communityOpen: "Open Discord",
    discordName: "Discord",
    discordAria: "Open the community Discord",
    close: "Close",
    lang: "Language",
    prev: "Previous picture",
    next: "Next picture",
    top: "Back to top"
  }
};

const GALERIA = {
  pt: ["Combate", "Conheça o mercador do abismo", "Mercado", "Cartas", "Mapa", "Menu"],
  en: ["Combat", "Meet the abyss merchant", "Market", "Cards", "Map", "Menu"]
};

const GALERIA_ALT = {
  pt: [
    "Luta no cemitério, com o Carrasco e a mão de cartas",
    "Conheça o mercador do abismo",
    "Mercado do Abismo: compre cartas, relíquias e poções",
    "Recompensa de cartas do Ninja",
    "Mapa do Ato I: escolha seu caminho entre lutas, tesouros e lojas",
    "Menu principal do Abyssal Covenant"
  ],
  en: [
    "A fight in the graveyard, with the Executioner and a hand of cards",
    "Meet the abyss merchant",
    "Abyss Market: buy cards, relics, and potions",
    "The Ninja's card reward",
    "Act I map: choose your path among fights, treasures, and shops",
    "Abyssal Covenant main menu"
  ]
};

const HEROIS = {
  pt: {
    sanguinario: ["O Sanguinário", "Sangue", "Guarda força para golpes e defesas fortes."],
    carrasco: ["O Carrasco", "Força", "Luta com força e deixa o inimigo marcado."],
    extraterrestre: ["O Extraterrestre", "Olhar à frente", "Tenta ver o golpe antes dele chegar."],
    elementalista: ["A Elementalista", "Quatro forças", "Usa água, fogo, terra e vento nas cartas."],
    ninja: ["O Ninja", "Sequência", "Cada carta jogada deixa a próxima mais forte."],
    contramestre: ["O Contramestre", "Presente", "Entrega cartas para ganhar a ajuda do papagaio."]
  },
  en: {
    sanguinario: ["The Sanguinary", "Blood", "Saves strength for heavy hits and strong guards."],
    carrasco: ["The Executioner", "Strength", "Fights with strength and leaves the enemy marked."],
    extraterrestre: ["The Extraterrestrial", "Looking ahead", "Tries to see the hit before it lands."],
    elementalista: ["The Elementalist", "Four forces", "Uses water, fire, earth, and wind in her cards."],
    ninja: ["The Ninja", "A chain", "Each card played makes the next one stronger."],
    contramestre: ["The Boatswain", "A gift", "Gives cards away to earn the parrot's help."]
  }
};

const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

function idiomaAtual() {
  const salvo = localStorage.getItem("abyssal-lang");
  if (salvo === "en" || salvo === "pt") return salvo;
  return "pt";
}

function aplicarIdioma(lang) {
  const t = TEXTOS[lang];
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.title = t.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t.description);
  $$("[data-i18n]").forEach((el) => {
    const chave = el.getAttribute("data-i18n");
    if (t[chave]) el.textContent = t[chave];
  });
  $$("[data-i18n-aria]").forEach((el) => {
    const chave = el.getAttribute("data-i18n-aria");
    if (t[chave]) el.setAttribute("aria-label", t[chave]);
  });
  $$("[data-lang]").forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
  $$(".heroi").forEach((btn) => {
    const dados = HEROIS[lang][btn.dataset.heroi];
    if (!dados) return;
    btn.querySelector("h3").textContent = dados[0];
    btn.querySelector(".papel").textContent = dados[1];
    btn.querySelector(".heroi-corpo p:last-child").textContent = dados[2];
  });
  $$(".quadro span").forEach((el, i) => { if (GALERIA[lang][i]) el.textContent = GALERIA[lang][i]; });
  $$(".quadro img").forEach((el, i) => { if (GALERIA_ALT[lang][i]) el.alt = GALERIA_ALT[lang][i]; });
  const ativo = $(".heroi[aria-pressed='true']");
  if (ativo) mostrarHeroi(ativo.dataset.heroi, lang);
  localStorage.setItem("abyssal-lang", lang);
  atualizarSteam(lang);
  atualizarTrailer(lang);
}

function atualizarDiscord() {
  $$("[data-discord]").forEach((el) => el.setAttribute("href", DISCORD_URL));
}

function atualizarSteam(lang) {
  const t = TEXTOS[lang];
  const pronto = Boolean(STEAM_STORE_URL);
  $$("[data-steam]").forEach((el) => {
    if (pronto) {
      el.setAttribute("href", STEAM_STORE_URL);
      el.removeAttribute("aria-disabled");
    } else {
      el.setAttribute("href", el.closest("#steam") ? "#jogar" : "#steam");
    }
    const rotulo = el.querySelector("[data-steam-label]");
    if (rotulo) rotulo.textContent = pronto ? t.wish : t.wishSoon;
  });
  const nota = $("#nota-steam");
  if (nota) nota.textContent = pronto ? t.noteLive : t.note;
}

function atualizarTrailer(lang) {
  const t = TEXTOS[lang];
  const caixa = $("#trailer");
  if (!caixa) return;
  if (TRAILER_URL) {
    caixa.innerHTML = `<p><a class="btn btn-ouro" href="${TRAILER_URL}" rel="noopener">${t.trailerWatch}</a></p>`;
  } else {
    caixa.innerHTML = `<div><h3>${t.trailerTitle}</h3><p>${t.trailerEmpty}</p></div>`;
  }
}

function mostrarHeroi(id, lang = idiomaAtual(), revelarFicha = false) {
  const dados = HEROIS[lang][id];
  if (!dados) return;
  $$(".heroi").forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.heroi === id)));
  $("#ficha-nome").textContent = dados[0];
  $("#ficha-papel").textContent = dados[1];
  $("#ficha-texto").textContent = dados[2];
  $("#ficha-img").src = `img/heroes/${id}.webp`;
  $("#ficha-img").alt = dados[0];
  if (revelarFicha && matchMedia("(max-width: 720px), (max-height: 500px) and (max-width: 980px)").matches) {
    $("#ficha")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
}

function nevoa() {
  const canvas = $("#nevoa");
  if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  const pontos = [];
  function tamanho() {
    canvas.width = canvas.clientWidth * devicePixelRatio;
    canvas.height = canvas.clientHeight * devicePixelRatio;
  }
  function nascer() {
    pontos.length = 0;
    const n = Math.min(70, Math.floor(canvas.clientWidth / 18));
    for (let i = 0; i < n; i++) {
      pontos.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: (Math.random() * 1.6 + 0.3) * devicePixelRatio,
        v: (Math.random() * 0.25 + 0.05) * devicePixelRatio,
        a: Math.random() * 0.35 + 0.08
      });
    }
  }
  function quadro() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pontos) {
      p.y -= p.v;
      p.x += Math.sin(p.y * 0.01) * 0.15;
      if (p.y < -4) { p.y = canvas.height + 4; p.x = Math.random() * canvas.width; }
      ctx.beginPath();
      ctx.fillStyle = `rgba(186, 230, 224, ${p.a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(quadro);
  }
  tamanho();
  nascer();
  quadro();
  addEventListener("resize", () => { tamanho(); nascer(); });
}

function paralaxe() {
  const fundo = $(".hero-fundo");
  const hero = $(".hero");
  const marca = $(".hero-marca");
  const frente = $(".hero .frase");
  const texto = $$(".hero .frase, .hero .acoes, .hero .nota");
  if (!fundo || !hero) return;
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)");
  const estreito = matchMedia("(max-width: 720px)");
  const baixo = matchMedia("(max-height: 500px) and (max-width: 980px)");
  let pedido = 0;

  const parado = () => reduzir.matches || estreito.matches || baixo.matches;

  const medirMarca = () => {
    if (!marca) return;
    const antes = marca.style.position;
    marca.style.position = "static";
    const topo = marca.getBoundingClientRect().top + scrollY;
    marca.style.position = antes;
    hero.style.setProperty("--marca-topo", `${topo}px`);
  };

  const soltarTexto = () => {
    texto.forEach((el) => {
      el.style.opacity = "1";
      el.style.pointerEvents = "";
    });
  };

  const enquadrar = () => {
    if (parado()) {
      fundo.style.backgroundSize = "";
      fundo.style.height = "";
      fundo.style.transform = "translate3d(0,0,0)";
      soltarTexto();
      return;
    }
    const folga = Math.round(innerHeight * 0.16);
    const escala = Math.max(innerWidth / 1920, (innerHeight + folga) / 1080);
    fundo.style.height = `${innerHeight + folga}px`;
    fundo.style.backgroundSize = `${Math.ceil(1920 * escala)}px ${Math.ceil(1080 * escala)}px`;
  };

  const aplicar = () => {
    pedido = 0;
    if (parado()) {
      fundo.style.transform = "translate3d(0,0,0)";
    } else {
      const folga = Math.round(innerHeight * 0.16);
      const y = Math.min(Math.max(scrollY, 0), hero.offsetHeight);
      const desloca = Math.min(folga, y * 0.18);
      fundo.style.transform = `translate3d(0, ${-desloca}px, 0)`;
    }
    if (parado() || !marca || !frente) {
      soltarTexto();
      return;
    }
    const vao = frente.getBoundingClientRect().top - marca.getBoundingClientRect().bottom;
    const opacidade = Math.max(0, Math.min(1, vao / 16));
    texto.forEach((el) => {
      el.style.opacity = String(opacidade);
      el.style.pointerEvents = opacidade < 0.05 ? "none" : "";
    });
  };

  const pedir = () => {
    if (!pedido) pedido = requestAnimationFrame(aplicar);
  };

  const atualizar = () => {
    enquadrar();
    medirMarca();
    aplicar();
  };

  atualizar();
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", atualizar);
  reduzir.addEventListener("change", atualizar);
  estreito.addEventListener("change", atualizar);
  baixo.addEventListener("change", atualizar);
}

function revelar() {
  $$(".luz").forEach((el) => el.classList.add("vista"));
}

function marcarSecao() {
  const links = $$('.nav a[href^="#"]');
  const secoes = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if (!secoes.length) return;
  const atualizar = () => {
    const linha = 110;
    let atual = null;
    secoes.forEach((secao) => {
      if (secao.getBoundingClientRect().top <= linha) atual = secao.id;
    });
    links.forEach((link) => {
      const ativo = atual && link.getAttribute("href") === `#${atual}`;
      if (ativo) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };
  atualizar();
  addEventListener("scroll", atualizar, { passive: true });
}

function voltarTopo() {
  const btn = $("#voltar-topo");
  if (!btn) return;
  const atualizar = () => { btn.hidden = scrollY < 700; };
  atualizar();
  addEventListener("scroll", atualizar, { passive: true });
  btn.addEventListener("click", () => {
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}

function galeria() {
  const dialogo = $("#lupa");
  const quadros = $$(".quadro");
  if (!dialogo || !quadros.length) return;
  let atual = 0;
  let toqueX = 0;
  let lugar = 0;

  function mostrar(i) {
    atual = (i + quadros.length) % quadros.length;
    const btn = quadros[atual];
    const img = btn.querySelector("img");
    $("#lupa-img").src = btn.dataset.full;
    $("#lupa-img").alt = img.alt;
    $("#lupa-legenda").textContent = btn.querySelector("span").textContent;
  }

  function abrir(i) {
    lugar = scrollY;
    mostrar(i);
    document.body.classList.add("lupa-aberta");
    dialogo.showModal();
    scrollTo(0, lugar);
    $("#lupa-fecha")?.focus();
  }

  function fechar() {
    dialogo.close();
    document.body.classList.remove("lupa-aberta");
    scrollTo(0, lugar);
  }

  quadros.forEach((btn, i) => btn.addEventListener("click", () => abrir(i)));
  $("#lupa-fecha")?.addEventListener("click", fechar);
  $("#lupa-antes")?.addEventListener("click", () => mostrar(atual - 1));
  $("#lupa-depois")?.addEventListener("click", () => mostrar(atual + 1));
  dialogo.addEventListener("close", () => {
    document.body.classList.remove("lupa-aberta");
    scrollTo(0, lugar);
  });
  dialogo.addEventListener("click", (e) => { if (e.target === dialogo) fechar(); });
  dialogo.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); mostrar(atual - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); mostrar(atual + 1); }
  });
  dialogo.addEventListener("touchstart", (e) => { toqueX = e.changedTouches[0].clientX; }, { passive: true });
  dialogo.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) < 40) return;
    mostrar(atual + (dx < 0 ? 1 : -1));
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  atualizarDiscord();
  aplicarIdioma(idiomaAtual());
  $$("[data-lang]").forEach((btn) => btn.addEventListener("click", () => aplicarIdioma(btn.dataset.lang)));
  $$(".heroi").forEach((btn) => btn.addEventListener("click", () => mostrarHeroi(btn.dataset.heroi, idiomaAtual(), true)));
  mostrarHeroi("carrasco");

  const menu = $(".menu-btn");
  const nav = $(".nav");
  const fecharMenu = () => {
    nav?.classList.remove("aberto");
    menu?.setAttribute("aria-expanded", "false");
  };
  menu?.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    menu.setAttribute("aria-expanded", String(aberto));
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));
  addEventListener("keydown", (e) => { if (e.key === "Escape") fecharMenu(); });
  addEventListener("click", (e) => {
    if (!nav?.classList.contains("aberto")) return;
    if (nav.contains(e.target) || menu?.contains(e.target)) return;
    fecharMenu();
  });

  galeria();
  marcarSecao();
  voltarTopo();
  nevoa();
  paralaxe();
  revelar();
});
