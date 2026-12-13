
const formulario = document.getElementById("formCardapio");
const resultado = document.getElementById("resultado");
const carregando = document.getElementById("carregando");
const botao = document.getElementById("btnGerar");

formulario.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Coleta os dados do formulário
    const dados = {
        objetivo: document.getElementById("objetivo").value,
        preferencias: document.getElementById("preferencias").value,
        restricoes: document.getElementById("restricoes").value,
        orcamento: document.getElementById("orcamento").value,
        refeicoes: document.getElementById("refeicoes").value,
        alimentos: document.getElementById("alimentos").value
    };

    // Exibe o carregamento
    carregando.hidden = false;
    resultado.textContent = "";
    botao.disabled = true;
    botao.textContent = "Gerando cardápio...";

    try {

        // Envia os dados para o servidor
        const resposta = await fetch("/api/cardapio", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
        });

        const conteudo = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                conteudo.erro || "Erro ao gerar o cardápio."
            );
        }

        if (!conteudo.cardapio) {
            throw new Error(
                "A inteligência artificial não retornou um cardápio."
            );
        }

        // Formata a resposta da inteligência artificial
        resultado.classList.add("cardapio-formatado");

        if (typeof marked !== "undefined" &&
            typeof DOMPurify !== "undefined") {

            resultado.innerHTML = DOMPurify.sanitize(
                marked.parse(conteudo.cardapio)
            );

        } else {
            resultado.textContent = conteudo.cardapio;
        }

    } catch (erro) {

        resultado.classList.remove("cardapio-formatado");

        resultado.textContent =
            "Não foi possível gerar o cardápio. " +
            erro.message;

        console.error(erro);

    } finally {

        carregando.hidden = true;
        botao.disabled = false;
        botao.textContent = "✨ Gerar meu cardápio";

    }

});
