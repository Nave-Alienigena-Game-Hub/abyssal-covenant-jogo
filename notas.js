const botoes = document.querySelectorAll("[data-lang]");
const menu = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

function aplicar(lang) {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.title = lang === "en" ? "Abyssal Covenant patch notes" : "Notas de versão do Abyssal Covenant";
  botoes.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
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
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("aberto");
    menu.setAttribute("aria-expanded", "false");
  }));
}
