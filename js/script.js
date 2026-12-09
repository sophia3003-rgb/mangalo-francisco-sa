
// MENU PARA CELULARES
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", () => {
    menu.classList.toggle("aberto");

    const aberto = menu.classList.contains("aberto");

    botaoMenu.setAttribute("aria-expanded", aberto);
    botaoMenu.setAttribute(
      "aria-label",
      aberto ? "Fechar menu" : "Abrir menu"
    );

    botaoMenu.textContent = aberto ? "✕" : "☰";
  });
}

// ATUALIZAR O ANO AUTOMATICAMENTE
const campoAno = document.querySelector("#ano");

if (campoAno) {
  campoAno.textContent = new Date().getFullYear();
}
