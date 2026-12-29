/* Constantes para o lançamento. Troque quando a loja e o trailer existirem. */
const STEAM_STORE_URL = ""; // ex.: https://store.steampowered.com/app/SEU_APP_ID/Abyssal_Covenant/
const TRAILER_URL = ""; // ex.: https://www.youtube.com/watch?v=...

const TEXTOS = {
  pt: {
    title: "Abyssal Covenant — desça ao Abismo",
    description: "Roguelike de construção de baralho. Seis heróis, três atos, sozinho ou em grupo de 2 a 5.",
    skip: "Ir para o conteúdo",
    navGame: "O jogo",
    navHeroes: "Heróis",
    navActs: "Atos",
    navMedia: "Mídia",
    navNotes: "Notas",
    menu: "Menu",
    kicker: "Em breve na Steam",
    tagline: "Monte o baralho, escolha o caminho e desça. Sozinho, ou com até quatro aliados.",
    wish: "Lista de desejos na Steam",
    wishSoon: "Steam em breve",
    play: "Jogar a versão de teste",
    note: "A página da loja ainda não tem endereço público. Enquanto isso, a versão de teste 68 continua aberta para Windows.",
    noteLive: "A página da loja já está no ar. A versão de teste continua disponível para quem quiser descer antes.",
    scroll: "Descer",
    factHeroes: "heróis",
    factActs: "atos",
    factCoop: "jogadores",
    factGenre: "cartas e ruína",
    pitchKicker: "O pacto",
    pitchTitle: "O inimigo anuncia o golpe. Você responde com a mão.",
    pitchLead: "Abyssal Covenant é um roguelike de construção de baralho em fantasia sombria. Cada luta mostra a intenção do inimigo. Cada caminho cobra um preço. Cada pacto pode salvar a partida ou afundar o grupo.",
    f1t: "Baralho que muda na descida",
    f1p: "Cartas, relíquias, poções e eventos entram na run. O que você guarda no fim de uma luta decide a próxima.",
    f2t: "Três atos, um mapa novo",
    f2p: "O caminho se ramifica a cada partida. Combate, elite, loja, fogueira, baú e salas desconhecidas até o chefe.",
    f3t: "Sozinho ou em grupo",
    f3p: "De 2 a 5 jogadores. No mapa, o caminho vai a voto. Na luta, o grupo age junto e só cai quando todos caem.",
    heroesKicker: "Os seis",
    heroesTitle: "Cada herói desce com outro pacto.",
    heroesLead: "Toque em um herói para ler o que ele faz na luta. Dá para repetir herói no grupo.",
    actsKicker: "A descida",
    actsTitle: "Das ruínas afogadas até a nave.",
    actsLead: "A campanha atravessa três atos. O que parece maldição, aos poucos, mostra outra origem.",
    a1s: "Ato I",
    a1t: "Ruínas Afogadas",
    a1p: "Catacumbas, água parada e o primeiro contato. As três primeiras lutas ensinam o preço de cada carta.",
    a2s: "Ato II",
    a2t: "Floresta Amaldiçoada",
    a2p: "Raízes, pedra partida e uma ilha de destroços. A transformação deixa de ser só rumor.",
    a3s: "Ato III",
    a3t: "A Nave",
    a3p: "O fundo do pacto. Arquitetura antiga, luz fria e o que esperava debaixo do mundo.",
    mediaKicker: "Do jogo",
    mediaTitle: "A mesa, a luta e o mercado.",
    mediaLead: "Capturas da versão atual. O trailer entra neste espaço quando o vídeo estiver publicado.",
    trailerTitle: "Trailer",
    trailerEmpty: "O trailer ainda não tem link público. Quando o vídeo existir, ele aparece aqui.",
    trailerWatch: "Assistir ao trailer",
    playKicker: "Versão de teste",
    playTitle: "A descida já está aberta no Windows.",
    step1: "Baixe o launcher",
    step1p: "Se o Windows avisar que não conhece o programa, use Mais informações e Executar assim mesmo.",
    step2: "Instale e jogue",
    step2p: "O launcher atualiza o jogo sozinho. Prefere o arquivo direto? Baixe o zip.",
    step3: "Chame o grupo",
    step3p: "No menu, abra o modo coop. Quem cria a sala manda o código.",
    know: "Bom saber",
    req: "O computador precisa",
    reqp: "Windows de 64 bits, internet e espaço para o jogo, que passa de 900 MB nesta versão de teste.",
    host: "Quem cria a sala",
    hostp: "Se essa pessoa fechar o jogo, a partida termina. Quem cai pode voltar com o mesmo convite.",
    pressKicker: "Imprensa",
    pressTitle: "Material para quem for cobrir o lançamento.",
    pressLead: "Logo, capturas e esta página. O kit completo e o contato de imprensa entram quando o dono publicar.",
    pressLogo: "Baixar o logo",
    pressShot: "Ver as capturas",
    closeTitle: "O Abismo está aberto.",
    closeLead: "Coloque o jogo na lista de desejos. A descida começa quando a porta da Steam abrir.",
    footer: "Um jogo de Guilherme Faccioli e Paulo Serra.",
    zip: "Baixar o zip",
    close: "Fechar",
    lang: "Idioma"
  },
  en: {
    title: "Abyssal Covenant — descend into the Abyss",
    description: "A dark-fantasy roguelike deckbuilder. Six heroes, three acts, alone or in a party of 2 to 5.",
    skip: "Skip to content",
    navGame: "The game",
    navHeroes: "Heroes",
    navActs: "Acts",
    navMedia: "Media",
    navNotes: "Notes",
    menu: "Menu",
    kicker: "Coming to Steam",
    tagline: "Build the deck, choose the path, and descend. Alone, or with up to four allies.",
    wish: "Wishlist on Steam",
    wishSoon: "Steam soon",
    play: "Play the test build",
    note: "The store page does not have a public address yet. Meanwhile, test build 68 stays open for Windows.",
    noteLive: "The store page is live. The test build remains available for anyone who wants to descend early.",
    scroll: "Descend",
    factHeroes: "heroes",
    factActs: "acts",
    factCoop: "players",
    factGenre: "cards and ruin",
    pitchKicker: "The covenant",
    pitchTitle: "The enemy announces the blow. You answer with your hand.",
    pitchLead: "Abyssal Covenant is a dark-fantasy roguelike deckbuilder. Every fight shows the enemy's intent. Every path has a price. Every pact can save the run or sink the party.",
    f1t: "A deck that changes on the way down",
    f1p: "Cards, relics, potions, and events enter the run. What you keep after a fight decides the next one.",
    f2t: "Three acts, a new map",
    f2p: "The path branches every run. Combat, elite, shop, campfire, chest, and unknown rooms, all the way to the boss.",
    f3t: "Alone or together",
    f3p: "Two to five players. On the map, the path is a vote. In a fight, the party acts together and falls only when everyone falls.",
    heroesKicker: "The six",
    heroesTitle: "Each hero descends under a different pact.",
    heroesLead: "Choose a hero to read what they do in a fight. A party may repeat a hero.",
    actsKicker: "The descent",
    actsTitle: "From the drowned ruins to the ship.",
    actsLead: "The campaign crosses three acts. What looks like a curse slowly shows another origin.",
    a1s: "Act I",
    a1t: "Drowned Ruins",
    a1p: "Catacombs, still water, and first contact. The opening fights teach the price of every card.",
    a2s: "Act II",
    a2t: "Cursed Forest",
    a2p: "Roots, broken stone, and a wrecked isle. The transformation stops being only a rumor.",
    a3s: "Act III",
    a3t: "The Ship",
    a3p: "The bottom of the pact. Old architecture, cold light, and what waited under the world.",
    mediaKicker: "From the game",
    mediaTitle: "The table, the fight, and the market.",
    mediaLead: "Captures from the current build. The trailer takes this space when the video is published.",
    trailerTitle: "Trailer",
    trailerEmpty: "The trailer does not have a public link yet. When the video exists, it appears here.",
    trailerWatch: "Watch the trailer",
    playKicker: "Test build",
    playTitle: "The descent is already open on Windows.",
    step1: "Download the launcher",
    step1p: "If Windows says it does not recognize the program, use More info and Run anyway.",
    step2: "Install and play",
    step2p: "The launcher updates the game on its own. Prefer the archive? Download the zip.",
    step3: "Call the party",
    step3p: "In the menu, open co-op. Whoever creates the room shares the code.",
    know: "Good to know",
    req: "The computer needs",
    reqp: "64-bit Windows, internet, and room for the game, which is over 900 MB in this test build.",
    host: "Whoever creates the room",
    hostp: "If that person closes the game, the run ends. Anyone who drops can return with the same invite.",
    pressKicker: "Press",
    pressTitle: "Material for anyone covering the launch.",
    pressLead: "Logo, captures, and this page. The full kit and press contact go up when the owner publishes them.",
    pressLogo: "Download the logo",
    pressShot: "See the captures",
    closeTitle: "The Abyss is open.",
    closeLead: "Put the game on your wishlist. The descent begins when the Steam door opens.",
    footer: "A game by Guilherme Faccioli and Paulo Serra.",
    zip: "Download the zip",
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
    sanguinario: ["O Sanguinário", "Sangue", "Guarda sangue e gasta em golpes e defesas fortes. Um aristocrata ritualista: a lâmina completa o que a mão já começou."],
    carrasco: ["O Carrasco", "Fratura e sentença", "Troca a própria vida por força e deixa o inimigo marcado. Executor de um pacto cinzento, com o cutelo sempre à frente."],
    extraterrestre: ["O Extraterrestre", "Previsão", "Lê o golpe antes dele cair. Quanto mais prevê, mais a luta muda de lado."],
    elementalista: ["A Elementalista", "Os quatro elementos", "Uma carta prepara o inimigo. A seguinte transforma o que a primeira deixou: água, fogo, terra e vento."],
    ninja: ["O Ninja", "Combo", "Cada carta jogada sobe o combo. Nos degraus certos, o turno vira dele."],
    contramestre: ["O Contramestre", "Oferenda", "Descarta para agradar o chefinho. A carta oferecida acontece de graça, e o papagaio cobra a conta."]
  },
  en: {
    sanguinario: ["The Sanguinary", "Blood", "Stores blood and spends it on heavy strikes and guards. A ritual aristocrat: the blade finishes what the hand began."],
    carrasco: ["The Executioner", "Fracture and sentence", "Trades his own life for strength and marks the enemy. Bound to a grey pact, cleaver always in front."],
    extraterrestre: ["The Extraterrestrial", "Insight", "Reads the blow before it lands. The more it foresees, the more the fight turns."],
    elementalista: ["The Elementalist", "Four elements", "One card prepares the enemy. The next transforms what the first left behind: water, fire, earth, and wind."],
    ninja: ["The Ninja", "Combo", "Every card played raises the combo. At the right steps, the turn becomes theirs."],
    contramestre: ["The Boatswain", "Offering", "Discards to please the little boss. The offered card resolves for free, and the parrot keeps the bill."]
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
