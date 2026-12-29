/* Constantes para o lançamento. Troque quando a loja e o trailer existirem. */
const STEAM_STORE_URL = ""; // ex.: https://store.steampowered.com/app/SEU_APP_ID/Abyssal_Covenant/
const TRAILER_URL = ""; // ex.: https://www.youtube.com/watch?v=...

const TEXTOS = {
  pt: {
    title: "Abyssal Covenant — um jogo de cartas e aventura",
    description: "Um jogo de cartas para jogar sozinho ou com amigos. Seis heróis e três caminhos.",
    skip: "Ir para o conteúdo",
    navGame: "O jogo",
    navHeroes: "Heróis",
    navActs: "Atos",
    navMedia: "Mídia",
    navNotes: "Novidades",
    menu: "Menu",
    kicker: "Em breve na Steam",
    tagline: "Escolha suas cartas, siga o caminho e desça. Sozinho, ou com amigos.",
    wish: "Quero jogar na Steam",
    wishSoon: "Steam em breve",
    play: "Jogar agora",
    note: "A loja da Steam ainda não abriu. Enquanto isso, dá para jogar no Windows.",
    noteLive: "O jogo já está na Steam. Também dá para jogar agora no Windows.",
    scroll: "Ver o jogo",
    factHeroes: "heróis",
    factActs: "caminhos",
    factCoop: "pessoas",
    factGenre: "cartas e aventura",
    pitchKicker: "Como se joga",
    pitchTitle: "O inimigo mostra o que vai fazer. Você responde com as cartas.",
    pitchLead: "Abyssal Covenant é um jogo de cartas e aventura. Cada luta é um pouco diferente. Você escolhe o caminho, ganha cartas novas e segue em frente. Dá para jogar sozinho ou com amigos.",
    f1t: "Cartas novas a cada luta",
    f1p: "Depois de uma luta, você escolhe uma carta. O que você guarda ajuda na luta seguinte.",
    f2t: "Três caminhos até o fim",
    f2p: "O mapa muda a cada partida. Há lutas, lojas, descanso e surpresas até o chefe.",
    f3t: "Sozinho ou com amigos",
    f3p: "Dá para jogar sozinho ou em grupo. No mapa, todos escolhem juntos. Na luta, todos jogam juntos.",
    heroesKicker: "Os heróis",
    heroesTitle: "Cada herói joga de um jeito.",
    heroesLead: "Toque em um herói para saber como ele joga. No grupo, duas pessoas podem escolher o mesmo herói.",
    actsKicker: "A aventura",
    actsTitle: "Das ruínas até a nave.",
    actsLead: "A aventura passa por três lugares. Cada um tem suas lutas e seu chefe.",
    a1s: "Primeiro caminho",
    a1t: "Ruínas Afogadas",
    a1p: "Pedra molhada e água parada. Aqui você aprende a jogar, luta após luta.",
    a2s: "Segundo caminho",
    a2t: "A ilha ou a floresta",
    a2p: "Depois das ruínas, o grupo escolhe o próximo lugar. A história começa a aparecer.",
    a3s: "Terceiro caminho",
    a3t: "A Nave",
    a3p: "O último lugar. Luz fria, pedra antiga e o fim da descida.",
    mediaKicker: "Do jogo",
    mediaTitle: "Veja como é jogar.",
    mediaLead: "Fotos do jogo. O vídeo aparece aqui quando estiver pronto.",
    trailerTitle: "Vídeo",
    trailerEmpty: "O vídeo ainda não está pronto. Quando estiver, ele aparece aqui.",
    trailerWatch: "Assistir ao vídeo",
    playKicker: "Jogar agora",
    playTitle: "Dá para jogar agora no Windows.",
    step1: "Baixe o jogo",
    step1p: "Se o Windows perguntar, escolha Mais informações e depois Executar assim mesmo.",
    step2: "Abra e jogue",
    step2p: "O programa instala o jogo e busca as novidades sozinho. Se preferir, baixe o jogo em um arquivo.",
    step3: "Chame os amigos",
    step3p: "No menu, escolha jogar com amigos. Quem abre a sala passa o código.",
    know: "Bom saber",
    req: "O computador precisa",
    reqp: "Um computador com Windows, internet e espaço livre.",
    host: "Quem abre a sala",
    hostp: "Se essa pessoa fechar o jogo, a partida acaba. Quem sair pode voltar com o mesmo convite.",
    pressKicker: "Para a imprensa",
    pressTitle: "Fotos e logo para quem quiser falar do jogo.",
    pressLead: "Aqui estão o logo e as fotos. O contato entra quando estiver pronto.",
    pressLogo: "Baixar o logo",
    pressShot: "Ver as fotos",
    closeTitle: "A aventura está quase aí.",
    closeLead: "Guarde o jogo na sua lista da Steam. Ela começa quando a loja abrir.",
    zip: "Baixar o jogo",
    close: "Fechar",
    lang: "Idioma"
  },
  en: {
    title: "Abyssal Covenant — a card game and adventure",
    description: "A card game to play alone or with friends. Six heroes and three paths.",
    skip: "Skip to content",
    navGame: "The game",
    navHeroes: "Heroes",
    navActs: "Acts",
    navMedia: "Media",
    navNotes: "What's new",
    menu: "Menu",
    kicker: "Coming to Steam",
    tagline: "Choose your cards, follow the path, and go down. Alone, or with friends.",
    wish: "I want to play on Steam",
    wishSoon: "Steam soon",
    play: "Play now",
    note: "The Steam store is not open yet. Until then, you can play on Windows.",
    noteLive: "The game is on Steam. You can also play now on Windows.",
    scroll: "See the game",
    factHeroes: "heroes",
    factActs: "paths",
    factCoop: "people",
    factGenre: "cards and adventure",
    pitchKicker: "How to play",
    pitchTitle: "The enemy shows what it will do. You answer with your cards.",
    pitchLead: "Abyssal Covenant is a card game and an adventure. Every fight is a little different. You choose the path, earn new cards, and keep going. You can play alone or with friends.",
    f1t: "New cards after each fight",
    f1p: "After a fight, you choose a card. What you keep helps in the next fight.",
    f2t: "Three paths to the end",
    f2p: "The map changes every game. There are fights, shops, rest, and surprises, all the way to the boss.",
    f3t: "Alone or with friends",
    f3p: "Play alone or in a group. On the map, everyone chooses together. In a fight, everyone plays together.",
    heroesKicker: "The heroes",
    heroesTitle: "Each hero plays in a different way.",
    heroesLead: "Tap a hero to see how they play. In a group, two people can choose the same hero.",
    actsKicker: "The adventure",
    actsTitle: "From the ruins to the ship.",
    actsLead: "The adventure goes through three places. Each one has its fights and its boss.",
    a1s: "First path",
    a1t: "Drowned Ruins",
    a1p: "Wet stone and still water. Here you learn to play, fight after fight.",
    a2s: "Second path",
    a2t: "The island or the forest",
    a2p: "After the ruins, the group chooses the next place. The story starts to show.",
    a3s: "Third path",
    a3t: "The Ship",
    a3p: "The last place. Cold light, old stone, and the end of the way down.",
    mediaKicker: "From the game",
    mediaTitle: "See what play looks like.",
    mediaLead: "Pictures from the game. The video appears here when it is ready.",
    trailerTitle: "Video",
    trailerEmpty: "The video is not ready yet. When it is, it appears here.",
    trailerWatch: "Watch the video",
    playKicker: "Play now",
    playTitle: "You can play now on Windows.",
    step1: "Download the game",
    step1p: "If Windows asks, choose More info and then Run anyway.",
    step2: "Open and play",
    step2p: "The program installs the game and gets updates on its own. If you prefer, download the game as one file.",
    step3: "Call your friends",
    step3p: "In the menu, choose to play with friends. Whoever opens the room shares the code.",
    know: "Good to know",
    req: "The computer needs",
    reqp: "A Windows computer, internet, and free space.",
    host: "Whoever opens the room",
    hostp: "If that person closes the game, the game ends. Anyone who leaves can come back with the same invite.",
    pressKicker: "For the press",
    pressTitle: "Pictures and a logo for anyone who wants to talk about the game.",
    pressLead: "Here are the logo and the pictures. The contact goes up when it is ready.",
    pressLogo: "Download the logo",
    pressShot: "See the pictures",
    closeTitle: "The adventure is almost here.",
    closeLead: "Save the game on your Steam list. It begins when the store opens.",
    zip: "Download the game",
    close: "Close",
    lang: "Language"
  }
};

const GALERIA = {
  pt: ["Combate", "Pacto", "Mercado", "Cartas", "Ruínas", "Menu"],
  en: ["Combat", "Pact", "Market", "Cards", "Ruins", "Menu"]
};

const HEROIS = {
  pt: {
    sanguinario: ["O Sanguinário", "Sangue", "Ele guarda força e usa em golpes e defesas fortes."],
    carrasco: ["O Carrasco", "Força", "Ele luta com força e deixa o inimigo marcado."],
    extraterrestre: ["O Extraterrestre", "Olhar à frente", "Ele tenta ver o golpe antes dele chegar."],
    elementalista: ["A Elementalista", "Quatro forças", "Ela usa água, fogo, terra e vento. Uma carta prepara. A seguinte completa."],
    ninja: ["O Ninja", "Sequência", "Cada carta que ele joga deixa a próxima mais forte."],
    contramestre: ["O Contramestre", "Presente", "Ele entrega cartas para ganhar a ajuda do papagaio."]
  },
  en: {
    sanguinario: ["The Sanguinary", "Blood", "He saves strength and spends it on heavy hits and strong guards."],
    carrasco: ["The Executioner", "Strength", "He fights with strength and leaves the enemy marked."],
    extraterrestre: ["The Extraterrestrial", "Looking ahead", "It tries to see the hit before it lands."],
    elementalista: ["The Elementalist", "Four forces", "She uses water, fire, earth, and wind. One card prepares. The next one finishes."],
    ninja: ["The Ninja", "A chain", "Each card he plays makes the next one stronger."],
    contramestre: ["The Boatswain", "A gift", "He gives cards away to earn the parrot's help."]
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
  const ativo = $(".heroi[aria-pressed='true']");
  if (ativo) mostrarHeroi(ativo.dataset.heroi, lang);
  localStorage.setItem("abyssal-lang", lang);
  atualizarSteam(lang);
  atualizarTrailer(lang);
}

function atualizarSteam(lang) {
  const t = TEXTOS[lang];
  const pronto = Boolean(STEAM_STORE_URL);
  $$("[data-steam]").forEach((el) => {
    if (pronto) {
      el.setAttribute("href", STEAM_STORE_URL);
      el.removeAttribute("aria-disabled");
    } else {
      el.setAttribute("href", "#steam");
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

function mostrarHeroi(id, lang = idiomaAtual()) {
  const dados = HEROIS[lang][id];
  if (!dados) return;
  $$(".heroi").forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.heroi === id)));
  $("#ficha-nome").textContent = dados[0];
  $("#ficha-papel").textContent = dados[1];
  $("#ficha-texto").textContent = dados[2];
  $("#ficha-img").src = `img/heroes/${id}.webp`;
  $("#ficha-img").alt = dados[0];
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
  if (!fundo || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  addEventListener("scroll", () => {
    const y = Math.min(scrollY, innerHeight);
    fundo.style.transform = `scale(1.08) translate3d(0, ${y * 0.18}px, 0)`;
  }, { passive: true });
}

function revelar() {
  const itens = $$(".luz");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    itens.forEach((el) => el.classList.add("vista"));
    return;
  }
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) e.target.classList.add("vista"); });
  }, { threshold: 0.16 });
  itens.forEach((el) => obs.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarIdioma(idiomaAtual());
  $$("[data-lang]").forEach((btn) => btn.addEventListener("click", () => aplicarIdioma(btn.dataset.lang)));
  $$(".heroi").forEach((btn) => btn.addEventListener("click", () => mostrarHeroi(btn.dataset.heroi)));
  mostrarHeroi("carrasco");

  const menu = $(".menu-btn");
  const nav = $(".nav");
  menu?.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    menu.setAttribute("aria-expanded", String(aberto));
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("aberto");
    menu?.setAttribute("aria-expanded", "false");
  }));

  const dialogo = $("#lupa");
  $$(".quadro").forEach((btn) => btn.addEventListener("click", () => {
    $("#lupa-img").src = btn.dataset.full;
    $("#lupa-img").alt = btn.querySelector("img").alt;
    dialogo.showModal();
  }));
  $("#lupa-fecha")?.addEventListener("click", () => dialogo.close());

  nevoa();
  paralaxe();
  revelar();
});
