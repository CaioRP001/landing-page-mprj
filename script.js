const modal = document.getElementById("modalImagem");
const imagemModal = document.getElementById("imagemModal");
const tituloModal = document.getElementById("tituloModal");
const botaoFechar = document.getElementById("fecharModal");

document.querySelectorAll(".botao-popup").forEach((botao) => {
    botao.addEventListener("click", () => {
        const caminhoImagem = botao.dataset.imagem;
        const titulo = botao.dataset.titulo;

        imagemModal.src = caminhoImagem;
        imagemModal.alt = titulo;
        tituloModal.textContent = titulo;

        modal.showModal();
    });
});

botaoFechar.addEventListener("click", () => {
    modal.close();
});

// Fecha o pop-up quando o usuário clica fora da caixa.
modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        modal.close();
    }
});