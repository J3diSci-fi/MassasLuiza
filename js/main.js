// ====== CONFIGURAÇÃO (edite aqui) ======
const WHATSAPP = "5587981568934"; // DDI+DDD+número, só dígitos
const MENSAGEM = "Olá! Vi o site da Massas Luiza e gostaria de fazer um pedido.";
// =======================================

document.querySelectorAll("[data-whatsapp]").forEach(a => {
  a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(MENSAGEM);
  a.target = "_blank";
  a.rel = "noopener";
});

// Menu mobile
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  btn.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("aberto");
  btn.setAttribute("aria-expanded", "false");
}));

document.getElementById("ano").textContent = new Date().getFullYear();
