const DISCORD_URL = "https://discord.gg/Xc8qsedcmc";
const botoes = document.querySelectorAll("[data-lang]");
const menu = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

function aplicar(lang) {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.title = lang === "en" ? "What's new in Abyssal Covenant" : "Novidades do Abyssal Covenant";
  const topoBtn = document.querySelector("#voltar-topo");
  if (topoBtn) topoBtn.setAttribute("aria-label", lang === "en" ? "Back to top" : "Voltar ao topo");
  document.querySelectorAll("[data-discord]").forEach((el) => {
    el.setAttribute("href", DISCORD_URL);
    el.setAttribute("aria-label", lang === "en" ? "Open the community Discord" : "Abrir o Discord da comunidade");
  });
  botoes.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
  const grupo = document.querySelector(".idioma");
  if (grupo) grupo.setAttribute("aria-label", lang === "en" ? "Language" : "Idioma");
  localStorage.setItem("abyssal-lang", lang);
}

const salvo = localStorage.getItem("abyssal-lang");
aplicar(salvo === "en" ? "en" : "pt");

botoes.forEach((btn) => btn.addEventListener("click", () => aplicar(btn.dataset.lang)));

if (menu && nav) {
  menu.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    menu.setAttribute("aria-expanded", String(aberto));
  });
  const fecharMenu = () => {
    nav.classList.remove("aberto");
    menu.setAttribute("aria-expanded", "false");
  };
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));
  addEventListener("keydown", (e) => { if (e.key === "Escape") fecharMenu(); });
  addEventListener("click", (e) => {
    if (!nav.classList.contains("aberto")) return;
    if (nav.contains(e.target) || menu.contains(e.target)) return;
    fecharMenu();
  });
}

const topo = document.querySelector("#voltar-topo");
if (topo) {
  const atualizar = () => { topo.hidden = scrollY < 700; };
  atualizar();
  addEventListener("scroll", atualizar, { passive: true });
  topo.addEventListener("click", () => {
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}
